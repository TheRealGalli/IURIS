// Qualità delle domande: glossario adatto al tipo di voce, cronologia leggibile, completamenti verificabili,
// coerenza interna (vero/falso, risposta multipla, ordine cronologico) ed errori di fatto già corretti.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('../', import.meta.url));
const server = await createServer({ root, configFile: false, logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
const errori = [];
const E = (w, m) => errori.push(`${w}: ${m}`);
// frasi già corrette nella revisione: non devono ricomparire
const ERRATI = [
  [/procedimento chimico/i, 'il palinsesto di Gaio fu scoperto da Niebuhr nel 1816; i reagenti lo danneggiarono'],
  [/(?:oggi|esposta|è) (?:a|in) S\. Giovanni in Laterano/i, 'la Lex de imperio Vespasiani è ai Musei Capitolini'],
  [/scoperta ad \{?\{?Autun/i, "l'Epitome Gai è tramandata nella Lex Romana Visigothorum"],
  [/provocatio ad populum introdotta dalla Lex Valeria del 300/i, 'la provocatio risale per tradizione al 509 a.C.'],
];
// inizi che non rispondono a «Chi era…?» o «Che cos'è…?»
const INIZIO_VAGO = /^(Le sue|Il suo|La sua|I suoi|Nelle dispense|Negli appunti|In questa unità|Citat[oa]|Nel capitolo|Qui |Vi si|Il testo l[oa] |Incampo|Per Incampo|Cotta |Moro )/;
// Una scheda deve poter essere capita da sola, senza dedurre l'era dal titolo della lezione.
const SECOLO = /\b(?:[IVX]+(?:\s*[–-]\s*[IVX]+)?\s*(?:secol[oi]|sec\.)|secol[oi]\s+[IVX]+(?:[–-][IVX]+)?\b)/g;
const ERA = /^\W*(?:[ad]\.\s*C\.|(?:avanti|dopo) Cristo)/i;
const CAMPI_TESTO = ['domanda', 'risposta', 'affermazione', 'spiegazione', 'testo', 'consegna', 'traccia', 'opzioni', 'elementi', 'coppie'];
let ordini = 0, conDataSeparata = 0;
let domande = 0, glossario = 0, cronologia = 0, completa = 0, tracce = 0, conEsame = 0;
try {
  const { indicizza } = await server.ssrLoadModule('/src/lib/data.ts');
  const { rispostaCompletaGiusta } = await server.ssrLoadModule('/src/lib/completa.ts');
  const esameLib = await server.ssrLoadModule('/src/lib/esame.ts');
  const ordina = await server.ssrLoadModule('/src/lib/ordina.ts');
  const { CORSI } = await server.ssrLoadModule('/src/data/corsi.ts');
  for (const slug of fs.readdirSync(new URL('../public/content/', import.meta.url)).filter((f) => !f.includes('.') && fs.existsSync(new URL(`../public/content/${f}/corso.json`, import.meta.url)))) {
    const corso = JSON.parse(fs.readFileSync(new URL(`../public/content/${slug}/corso.json`, import.meta.url), 'utf8'));
    const idx = indicizza(corso);
    const ids = new Set();
    // Tracce d'esame dei docenti (esame.json): ognuna porta a lezioni, voci e almeno una domanda aperta della stessa fonte.
    const idTracce = new Set();
    for (const t of corso.esame?.tracce ?? []) {
      const w = `${slug}/${t.id}`;
      tracce++;
      if (idTracce.has(t.id)) E(w, 'traccia ripetuta');
      idTracce.add(t.id);
      if (!idx.fontiEsame.has(t.fonte)) E(w, `fonte «${t.fonte}» inesistente`);
      if (!t.testo?.trim()) E(w, 'traccia senza testo');
      if (!t.lezioni.length) E(w, 'traccia senza lezioni: non porta in nessun punto degli appunti');
      if (!t.concetti.length) E(w, 'traccia senza voci collegate');
      for (const l of t.lezioni) if (!idx.lezioneById.has(l)) E(w, `lezione «${l}» inesistente`);
      for (const c of t.concetti) if (!idx.concettoById.has(c)) E(w, `voce «${c}» inesistente`);
      if (!t.domande.length) E(w, `nessuna domanda aperta con "esame": ["${t.fonte}"] nelle lezioni della traccia`);
      for (const id of t.domande) {
        const q = idx.domandaById.get(id);
        if (!q || q.tipo !== 'aperta' || !q.esame?.includes(t.fonte)) E(w, `la domanda «${id}» non è un'aperta della stessa fonte`);
      }
    }
    for (const f of corso.esame?.fonti ?? []) {
      const w = `${slug}/esame/${f.id}`;
      if (esameLib.senzaDocente(f)) {
        if (esameLib.nomeFonte(f) !== 'Quiz del fascicolo' || !f.corsi.length) E(w, 'fascicolo senza etichetta neutra o corso');
      } else if (!/^prof\. \p{Lu}/u.test(esameLib.nomeFonte(f))) E(w, `docente «${f.docente}» non leggibile come «prof. Cognome»`);
      if (/@|prof\.|dott\./i.test(f.docente)) E(w, 'il docente va scritto con nome e cognome, senza titoli né indirizzi');
      for (const c of f.corsi) if (!CORSI.some((x) => x.id === c)) E(w, `corso «${c}» inesistente`);
      if (!(corso.esame.tracce.some((t) => t.fonte === f.id))) E(w, 'fonte senza tracce');
    }
    for (const q of idx.domandaById.values()) {
      const w = `${slug}/${q.id}`;
      domande++;
      if (ids.has(q.id)) E(w, 'id ripetuto');
      ids.add(q.id);
      for (const campo of CAMPI_TESTO) {
        const testi = typeof q[campo] === 'string' ? [q[campo]] : Array.isArray(q[campo]) ? q[campo].flat(Infinity) : [];
        for (const testo of testi) {
          const visibile = testo.replace(/\{\{([^}]+)\}\}/g, (_, alternative) => alternative.split('|')[0]).replace(/\*\*/g, '');
          for (const m of visibile.matchAll(SECOLO)) {
            if (!ERA.test(visibile.slice(m.index + m[0].length))) E(w, `${campo}: manca a.C. o d.C. dopo «${m[0]}»`);
          }
        }
      }
      // «Ordina»: sulla scheda si vede solo il nome; un anno o un secolo rimasto nel nome darebbe la risposta
      if (q.tipo === 'ordina') {
        ordini++;
        for (const v of ordina.vociOrdina(q.elementi)) {
          if (v.data) conDataSeparata++;
          if (ordina.contieneData(v.nome)) E(w, `ordina: la voce mostrata contiene una data: «${v.nome}» (scrivere «Nome (data)»)`);
        }
      }
      if (q.esame) {
        conEsame++;
        if (!Array.isArray(q.esame) || !q.esame.length) E(w, '"esame" deve elencare almeno una fonte');
        else for (const f of q.esame) if (!idx.fontiEsame.has(f)) E(w, `"esame" cita la fonte «${f}», che non è in esame.json`);
        if (q.tipo === 'aperta' && (!q.traccia || !(q.punti?.length >= 2))) E(w, 'una domanda d’esame aperta vuole traccia e punti');
      }
      // programma.json: una domanda essenziale non è anche messa da parte (il sync toglie «essenziale»), e le schede
      // generate (glossario, cronologia) non sono mai essenziali: il loro grado si calcola nell'app (lib/grado.ts).
      if (q.essenziale && q.facoltativa) E(w, 'domanda sia essenziale sia facoltativa');
      if (q.essenziale && (q.glossario || q.cronologia)) E(w, 'una scheda di glossario o cronologia non porta «essenziale»');
      const tutto = JSON.stringify(q);
      for (const [re, perche] of ERRATI) if (re.test(tutto)) E(w, `errore già corretto ricomparso (${perche})`);
      if (q.glossario && !q.inversa) {
        glossario++;
        const c = idx.concettoById.get(q.glossario);
        if (c.tipo === 'persona' && !/^Chi (era|è)\s/.test(q.domanda)) E(w, 'di una persona si chiede «Chi era…?»');
        if (c.tipo !== 'persona' && /^Chi /.test(q.domanda)) E(w, '«Chi…?» solo per le persone');
        if (['persona', 'opera'].includes(c.tipo) && /^Che cosa significa/.test(q.domanda)) E(w, 'persone e opere non si «significano»');
        if (INIZIO_VAGO.test(q.risposta)) E(w, `la risposta non dice che cos'è la voce: «${q.risposta.slice(0, 50)}…»`);
        if (q.risposta.length < 40) E(w, 'risposta troppo breve');
      }
      if (q.cronologia && q.tipo === 'flashcard') {
        cronologia++;
        if (!/^(Quando|In quale periodo) si colloca («[^«»]+»|.*«.+».*)\?$/.test(q.domanda) || /\?\?|««|»»/.test(q.domanda)) E(w, `domanda di data malformata: ${q.domanda}`);
      }
      if (q.tipo === 'verofalso') {
        const s = (q.spiegazione ?? '').trim().toLowerCase();
        if ((s.startsWith('vero') && !q.vero) || (s.startsWith('falso') && q.vero)) E(w, 'spiegazione in contrasto con vero/falso');
      }
      if (q.tipo === 'multipla') {
        if (!(q.corretta >= 0 && q.corretta < q.opzioni.length)) E(w, 'indice della risposta corretta fuori dalle opzioni');
        if (new Set(q.opzioni.map((o) => o.trim().toLowerCase())).size !== q.opzioni.length) E(w, 'opzioni ripetute');
      }
      if (q.tipo === 'completa') {
        completa++;
        const buchi = [...q.testo.matchAll(/\{\{([^}]*)\}\}/g)].map((m) => m[1].split('|'));
        if (!buchi.length) E(w, 'completamento senza spazi da riempire');
        for (const alt of buchi) {
          if (alt.some((a) => !a.trim())) E(w, 'alternativa vuota in un completamento');
          if (!rispostaCompletaGiusta(alt, alt[0])) E(w, `la soluzione «${alt[0]}» non è accettata`);
        }
        for (const m of q.testo.matchAll(/\{\{([^}]+)\}\}/g)) {
          if (/\b[ad]\.\s*C\./i.test(m[1]) && !ERA.test(q.testo.slice(m.index + m[0].length))) E(w, 'nei completamenti l’era deve essere visibile fuori dallo spazio da riempire');
        }
      }
    }
  }
  // docenti delle tracce d'esame: «prof. Cognome», e prima le domande del docente del corso scelto
  assert.equal(esameLib.prof('Michele Lobuono'), 'prof. Lobuono');
  assert.equal(esameLib.prof('S.R. Alessandrì'), 'prof. Alessandrì');
  assert.equal(esameLib.prof('Maria De Luca'), 'prof. De Luca');
  assert.equal(esameLib.prof('Starace'), 'prof. Starace');
  assert.equal(esameLib.prof('Maria Luisa Lo Giacco'), 'prof. Lo Giacco');
  assert.equal(esameLib.prof('Paola Francesca Rizzi'), 'prof. Rizzi');
  {
    const q = (id, esame) => ({ id, tipo: 'aperta', esame });
    const finto = { corso: { domande: [q('a', ['x']), q('b', ['y']), q('c', ['x', 'y']), q('d', undefined), q('e', ['z'])] },
      fontiEsame: new Map([['x', { id: 'x', docente: 'A B', corsi: ['uno'] }], ['y', { id: 'y', docente: 'C D', corsi: ['due'] }]]) };
    const uno = esameLib.domandeEsame(finto, 'uno'), tre = esameLib.domandeEsame(finto, 'tre');
    assert.deepEqual([uno.mie.map((x) => x.id), uno.altre.map((x) => x.id)], [['a', 'c'], ['b']], 'prima le tracce del docente del corso');
    assert.deepEqual([tre.mie.length, tre.altre.map((x) => x.id)], [0, ['a', 'b', 'c']], 'senza docente del corso sono tutte di altre classi');
    assert.deepEqual(esameLib.fontiOrdinate(finto, ['x', 'y', 'x'], 'due').map((f) => f.id), ['y', 'x']);
  }
  // separazione della data finale nelle voci da ordinare
  {
    const sep = (v) => { const x = ordina.separaData(v); return [x.nome, x.data]; };
    assert.deepEqual(sep('XII Tavole (451–450 a.C.)'), ['XII Tavole', '451–450 a.C.']);
    assert.deepEqual(sep('Lex Aebutia (fine II sec. a.C.)'), ['Lex Aebutia', 'fine II sec. a.C.']);
    assert.deepEqual(sep('Scuola storica di Savigny (XIX secolo d.C.)'), ['Scuola storica di Savigny', 'XIX secolo d.C.']);
    assert.deepEqual(sep('Costituzione (22 dicembre 1947)'), ['Costituzione', '22 dicembre 1947']);
    assert.deepEqual(sep('Hart, The Concept of Law (1961)'), ['Hart, The Concept of Law', '1961']);
    for (const v of ['Codice civile (libro IV)', 'Contratto (art. 1321)', 'Prôta (libri 1–4)', 'Kelsen, Dottrina pura (1ª ed.)', 'Legge (n. 400)'])
      assert.deepEqual(sep(v), [v, null], `«${v}» non è una data`);
    assert.deepEqual(ordina.vociOrdina(['Lex Valeria (509 a.C.)', 'Lex Valeria (300 a.C.)', 'Lex Hortensia (287 a.C.)']).map((v) => v.nome),
      ['Lex Valeria (509 a.C.)', 'Lex Valeria (300 a.C.)', 'Lex Hortensia'], 'due nomi uguali restano interi');
    assert.equal(ordina.contieneData('Legge n. 1261 sull’indennità'), false);
    assert.equal(ordina.contieneData('Promulgazione come legge n. 112/2004'), true);
    assert.equal(ordina.titoloSenzaAnno('Legge n. 47/1948 sulla stampa', 1948), 'Legge n. 47 sulla stampa');
    assert.equal(ordina.titoloSenzaAnno('Direttiva 1999/44/CE sulla vendita dei beni di consumo', 1999), 'Direttiva sulla vendita dei beni di consumo');
    assert.equal(ordina.titoloSenzaAnno('Sentenza n. 2 del 2004 sullo statuto calabrese', 2004), 'Sentenza n. 2 sullo statuto calabrese');
  }
  // il confronto dei completamenti accetta forme equivalenti, non risposte diverse
  assert.equal(rispostaCompletaGiusta(['18', 'diciotto'], 'Diciotto'), true);
  assert.equal(rispostaCompletaGiusta(['438'], '438 d.C.'), true);
  assert.equal(rispostaCompletaGiusta(['16'], 'sedici'), true);
  assert.equal(rispostaCompletaGiusta(['438'], '439'), false);
  assert.equal(rispostaCompletaGiusta(['95 a.C.', '95'], '95 d.C.'), false);
  assert.equal(rispostaCompletaGiusta(['Gaio'], ''), false);
  // forme equivalenti e refusi: si accettano, ma mai un'altra parola del corso né un termine di segno opposto
  const { valutaLacuna, contestoCompleta } = await server.ssrLoadModule('/src/lib/completa.ts');
  const ctx = { parole: new Set(['attore', 'autore', 'legittimo', 'illegittimo', 'pretore', 'console']) };
  assert.equal(valutaLacuna(['Pretore'], 'pretore', ctx), 'esatta');
  assert.equal(valutaLacuna(['pretore'], 'PRETORE', ctx), 'esatta');
  assert.equal(valutaLacuna(['console'], 'consoli', ctx), 'equivalente');
  assert.equal(valutaLacuna(['tribuno della plebe'], 'tribuni plebe', ctx), 'equivalente');
  assert.equal(valutaLacuna(['norma fondamentale'], 'fondamentale norma', ctx), 'equivalente');
  assert.equal(valutaLacuna(['compravendita', 'emptio venditio'], 'Emptio-venditio', ctx), 'esatta');
  assert.equal(valutaLacuna(['compravendita'], 'emptio venditio', ctx), null, 'i sinonimi stanno nei contenuti');
  assert.equal(valutaLacuna(['pretore'], 'pretroe', ctx), 'refuso');
  assert.equal(valutaLacuna(['giurisprudenza'], 'giurisprudensa', ctx), 'refuso');
  assert.equal(valutaLacuna(['attore'], 'autore', ctx), null, 'un\'altra parola del corso non è un refuso');
  assert.equal(valutaLacuna(['illegittimo'], 'legittimo', ctx), null);
  assert.equal(valutaLacuna(['legittimità'], 'illegittimità', ctx), null, 'il prefisso che nega non è un refuso');
  assert.equal(valutaLacuna(['dolo'], 'dono', ctx), null, 'niente refusi sulle parole corte');
  assert.equal(valutaLacuna(['1948'], '1949', ctx), null); assert.equal(valutaLacuna(['art. 2043'], 'art. 2034', ctx), null);
  assert.equal(valutaLacuna(['Gaio'], '   ', ctx), null);
  // sui corsi veri: la soluzione di una lacuna non deve valere per un'altra lacuna con una soluzione diversa
  for (const slug of fs.readdirSync(new URL('../public/content/', import.meta.url)).filter((f) => !f.includes('.') && fs.existsSync(new URL(`../public/content/${f}/corso.json`, import.meta.url)))) {
    const corso = JSON.parse(fs.readFileSync(new URL(`../public/content/${slug}/corso.json`, import.meta.url), 'utf8'));
    const c = contestoCompleta(corso), soluzioni = new Map();
    for (const q of corso.domande) if (q.tipo === 'completa') for (const m of q.testo.matchAll(/\{\{([^}]+)\}\}/g)) {
      const alt = m[1].split('|'); if (!soluzioni.has(alt[0])) soluzioni.set(alt[0], alt);
    }
    for (const [a, altA] of soluzioni) for (const [b] of soluzioni) {
      if (a === b || valutaLacuna(altA, a) == null) continue;
      const esito = valutaLacuna(altA, b, c);
      if (esito === 'refuso') errori.push(`${slug}: «${b}» sarebbe accettata come refuso di «${a}»`);
      if (process.env.CONFLITTI && esito === 'equivalente') console.log(`${slug}: «${b}» ≈ «${a}»`);
    }
  }
} finally {
  await server.close();
}
if (errori.length) {
  console.error(`✗ Domande: ${errori.length} problemi\n  ${errori.slice(0, 40).join('\n  ')}`);
  process.exit(1);
}
console.log(`Domande verificate: ${domande} (glossario ${glossario}, date ${cronologia}, completamenti ${completa}, d'esame ${conEsame} per ${tracce} tracce dei docenti; ${ordini} da ordinare, ${conDataSeparata} voci con la data mostrata solo dopo la verifica); secoli con era esplicita, nessun errore di forma o di fatto noto.`);
