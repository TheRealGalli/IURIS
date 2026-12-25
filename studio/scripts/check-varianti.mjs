// Verifica le varianti delle domande a risposta multipla (src/lib/varianti.ts): l'ordine interno
// delle opzioni-elenco cambia solo quando è sicuro, senza cambiare parole, maiuscole o significato.
// Prove unitarie + una passata su tutte le domande multiple reali delle materie del manifest.
// Opzioni: --esempi [N]   stampa N esempi variati e N scartati «di confine» per materia.
//          --materia slug  limita la passata (e gli esempi) a una materia.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

const argv = process.argv.slice(2);
const iEsempi = argv.indexOf('--esempi');
const nEsempi = iEsempi < 0 ? 0 : Number(argv[iEsempi + 1]) || 8;
const iMateria = argv.indexOf('--materia');
const soloMateria = iMateria < 0 ? null : argv[iMateria + 1];

/** Generatore pseudo-casuale riproducibile (mulberry32). */
function semeCasuale(seme) {
  let a = seme >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Controlli indipendenti dall'euristica del modulo: anche se l'euristica sbagliasse, queste regole
// non devono mai essere violate da un'opzione variata.
const ORDINE = /\bordine\b|\bordinat|rispettiv|sequenz|succession|cronolog|gerarch|crescent|\bprim[oaie]\b|\bpoi\b|\bdopo\b|\bprima\b|\bultim[oaie]\b|\bfasi?\b|dal più|dal meno|corrispond/i;
const sacco = (s) => s.replace(/\.$/, '').split(/[\s,]+/).filter((w) => w && w !== 'e' && w !== 'ed').map((w) => w.toLocaleLowerCase('it')).sort().join(' ');
/** Parole con maiuscola non in prima posizione: devono restare maiuscole (nomi propri). */
// Il punto chiude l’intera opzione e cambia parola quando l’elenco viene riordinato.
const paroleElenco = (s) => s.replace(/\.$/, '').split(/[\s,]+/);
const maiuscoleInterne = (s) => paroleElenco(s).slice(1).filter((w) => /^\p{Lu}/u.test(w));

function violazioni(q, originale, variata) {
  const v = [];
  if (sacco(originale) !== sacco(variata)) v.push('parole diverse');
  if (/\d|[()«»"]/.test(originale)) v.push('cifre o parentesi in un elenco variato');
  if (/\[\[/.test(originale)) v.push('collegamento in un elenco variato');
  if (ORDINE.test(q.domanda)) v.push('la domanda parla di ordine');
  if (/\.$/.test(originale) !== /\.$/.test(variata)) v.push('punto finale perso o aggiunto');
  if (/^\p{Lu}/u.test(originale) !== /^\p{Lu}/u.test(variata)) v.push('iniziale maiuscola/minuscola cambiata');
  if ((originale.match(/,/g) ?? []).length !== (variata.match(/,/g) ?? []).length) v.push('numero di virgole cambiato');
  if ((originale.match(/ ed? /g) ?? []).length !== (variata.match(/ ed? /g) ?? []).length) v.push('congiunzione persa o aggiunta');
  if (/ ed [^eèé]/i.test(variata)) v.push('« ed » davanti a consonante o a vocale diversa da e');
  if (/ e [eèé]/i.test(variata) && !/ e [eèé]/i.test(originale)) v.push('« e » davanti a «e» introdotta');
  // Un nome proprio (maiuscolo dentro l'opzione) resta maiuscolo dovunque finisca.
  for (const w of maiuscoleInterne(originale)) {
    if (!paroleElenco(variata).includes(w)) v.push(`nome proprio «${w}» minuscolato`);
  }
  return v;
}

let server;
try {
  server = await createServer({
    root: fileURLToPath(new URL('../', import.meta.url)),
    logLevel: 'error',
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  const { analizzaMultipla, componiElenco, leggiElenco, lessicoDelCorso, opzioniVariate } = await server.ssrLoadModule('/src/lib/varianti.ts');
  let prove = 0;
  const prova = (nome, fn) => {
    try { fn(); prove++; } catch (error) { error.message = `${nome}: ${error.message}`; throw error; }
  };
  /** Tutte le varianti che escono con molti semi diversi. */
  const tutte = (q, giri = 200, lessico) => {
    const viste = q.opzioni.map(() => new Set());
    for (let s = 1; s <= giri; s++) opzioniVariate(q, semeCasuale(s), lessico).forEach((t, i) => viste[i].add(t));
    return viste;
  };

  prova('punto finale e nomi propri negli elenchi', () => {
    const q = { domanda: 'Quali sono le istituzioni?' };
    const originale = 'Commissione, Consiglio e Parlamento.';
    assert.deepEqual(violazioni(q, originale, 'Commissione, Parlamento e Consiglio.'), []);
    assert(violazioni(q, originale, 'Commissione, parlamento e Consiglio.').some(v => v.includes('minuscolato')));
    assert(violazioni(q, originale, 'Commissione, Parlamento e Consiglio').some(v => v.includes('punto finale')));
  });

  // ── Prove unitarie ────────────────────────────────────────────────────────────────────────
  prova('triade di giuristi: i nomi cambiano posto, le parole restano', () => {
    const q = { domanda: 'Chi forma la «triade» di giuristi di metà II sec. a.C.?', opzioni: [
      'Publio Mucio Scevola, Manio Manilio, Marco Giunio Bruto',
      'Antistio Labeone, Ateio Capitone, Masurio Sabino',
      'Quinto Mucio Scevola, Servio Sulpicio Rufo, Aquilio Gallo',
      'Gaio, Pomponio e Ulpiano',
    ], corretta: 0 };
    const viste = tutte(q);
    for (let i = 0; i < 4; i++) assert.equal(viste[i].size, 6, `opzione ${i}: tutte e sei le permutazioni`);
    assert(viste[3].has('Ulpiano, Gaio e Pomponio'));
    assert(!/Bruto$/.test([...viste[0]].find((t) => !t.endsWith('Bruto')) ?? 'Bruto'), 'Bruto non è sempre ultimo');
  });
  prova('generatore iniettabile: stesso seme, stessa variante', () => {
    const q = { domanda: 'Quali sono gli elementi dello Stato?', opzioni: ['territorio, popolo e sovranità', 'popolo, autorità e valori', 'Regioni, Province e Comuni'] };
    assert.deepEqual(opzioniVariate(q, semeCasuale(7)), opzioniVariate(q, semeCasuale(7)));
  });
  prova('opzioni in minuscolo che completano la domanda restano minuscole', () => {
    const q = { domanda: 'Lo Stato è dato dall\'unione di:', opzioni: ['territorio, popolo e sovranità', 'popolo, autorità e valori', 'Regioni, Province e Comuni', 'Parlamento, Governo e magistratura'] };
    const v = tutte(q);
    assert(v[0].has('sovranità, territorio e popolo'));
    for (const t of v[2]) assert.match(t, /^(Regioni|Province|Comuni), (Regioni|Province|Comuni) e (Regioni|Province|Comuni)$/);
  });
  prova('maiuscola d\'inizio: si sposta sul nuovo primo elemento, i nomi propri restano maiuscoli', () => {
    const q = { domanda: 'Quali atti europei non sono vincolanti?', opzioni: ['Regolamenti e direttive', 'Pareri e raccomandazioni', 'Direttive e decisioni'], spiegazione: 'Non vincolano i pareri e le raccomandazioni; vincolano regolamenti, direttive e decisioni.' };
    const v = tutte(q);
    assert.deepEqual([...v[1]].sort(), ['Pareri e raccomandazioni', 'Raccomandazioni e pareri']);
    assert.deepEqual([...v[0]].sort(), ['Direttive e regolamenti', 'Regolamenti e direttive']);
    const n = { domanda: 'Quali giuristi furono allievi di Labeone?', opzioni: ['Proculo e Nerva', 'Sabino e Cassio'] };
    assert.deepEqual([...tutte(n)[0]].sort(), ['Nerva e Proculo', 'Proculo e Nerva']);
  });
  prova('articolo iniziale: «Il» diventa «il» quando l\'elemento va in mezzo', () => {
    const el = leggiElenco('Il Senato, la Camera e il Governo');
    assert.notEqual(typeof el, 'string');
    const a = analizzaMultipla({ domanda: 'Quali organi?', opzioni: ['Il Senato, la Camera e il Governo', 'La Corte e il CSM'] });
    assert.equal(componiElenco(a.elenchi[0], [2, 0, 1]), 'Il Governo, il Senato e la Camera');
  });
  prova('eufonia: « ed » solo davanti a «e»', () => {
    const a = analizzaMultipla({ domanda: 'Quali Regioni?', opzioni: ['Toscana, Umbria ed Emilia-Romagna', 'Calabria, Abruzzo e Lazio'] });
    assert.equal(componiElenco(a.elenchi[0], [2, 1, 0]), 'Emilia-Romagna, Umbria e Toscana');
    assert.equal(componiElenco(a.elenchi[0], [0, 2, 1]), 'Toscana, Emilia-Romagna e Umbria');
    assert.equal(componiElenco(a.elenchi[1], [1, 0, 2]), 'Abruzzo, Calabria e Lazio');
    assert.equal(componiElenco(a.elenchi[1], [0, 2, 1]), 'Calabria, Lazio e Abruzzo');
  });
  prova('punto finale conservato', () => {
    const a = analizzaMultipla({ domanda: 'Chi?', opzioni: ['Gaio, Paolo e Ulpiano.', 'Celso, Giuliano e Marcello.'] });
    assert.equal(componiElenco(a.elenchi[0], [2, 1, 0]), 'Ulpiano, Paolo e Gaio.');
  });
  prova('sequenze, corrispondenze e incisi non si toccano', () => {
    const casi = [
      { domanda: 'Quale sequenza è corretta?', opzioni: ['Nomina, giuramento, fiducia', 'Fiducia, nomina, giuramento'] },
      { domanda: 'Indica nell\'ordine i re di Roma', opzioni: ['Romolo, Numa e Tullo', 'Numa, Romolo e Anco'] },
      { domanda: 'Chi furono rispettivamente il fondatore e il successore?', opzioni: ['Romolo e Numa', 'Numa e Romolo'] },
      { domanda: 'Chi furono il fondatore e il successore?', opzioni: ['Romolo e Numa', 'Numa e Anco'] },
      { domanda: 'Quali date?', opzioni: ['27 dicembre 1947, 1 gennaio 1948', '2 giugno 1946, 25 giugno 1946'] },
      { domanda: 'Quale norma?', opzioni: ['Art. 2, comma 1', 'Art. 3, comma 2'] },
      { domanda: 'Chi era?', opzioni: ['Gaio, giurista del II secolo', 'Paolo, giurista severiano'] },
      { domanda: 'Chi conferisce la delega?', opzioni: ['Il Governo, con un decreto-legge', 'Il Parlamento, con una legge'] },
      { domanda: 'Quanto?', opzioni: ['1.000,50 euro', '2.000,10 euro'] },
      { domanda: 'Quali?', opzioni: ['Gaio (giurista), Paolo e Ulpiano', 'Celso, Giuliano e Marcello'] },
      { domanda: 'Come si qualifica?', opzioni: ['Facoltativo e non vincolante', 'Obbligatorio ma non vincolante'] },
    ];
    for (const q of casi) {
      assert.equal(analizzaMultipla(q).variabile, false, q.domanda);
      for (let s = 1; s < 30; s++) assert.deepEqual(opzioniVariate(q, semeCasuale(s)), q.opzioni, q.domanda);
    }
  });
  prova('una sola opzione a elenco non basta', () => {
    const q = { domanda: 'Che cosa tutela?', opzioni: ['La libertà e la segretezza', 'Il domicilio', 'La salute', 'Il lavoro'] };
    assert.equal(analizzaMultipla(q).variabile, false);
  });
  prova('lessico del corso: decide la maiuscola che la domanda da sola lascia incerta', () => {
    const q = { domanda: 'Quali atti europei non sono vincolanti?', opzioni: ['Regolamenti e direttive', 'Pareri e raccomandazioni', 'Direttive e decisioni'] };
    assert.equal(analizzaMultipla(q).elenchi[1], null, 'senza lessico: incerta, coppia ferma');
    const corso = { unita: [{ lezioni: [{ sintesi: 'Gli atti sono i [[regolamento|regolamenti]], le direttive, le decisioni, i pareri e le raccomandazioni.' }] }], concetti: [], domande: [] };
    const lessico = lessicoDelCorso(corso);
    assert.equal(lessicoDelCorso(corso), lessico, 'il lessico è calcolato una volta per corso');
    assert.deepEqual([...tutte(q, 50, lessico)[1]].sort(), ['Pareri e raccomandazioni', 'Raccomandazioni e pareri']);
    // Una parola scritta in entrambi i modi nel corso («Stato» e «stato») resta incerta.
    const ambiguo = lessicoDelCorso({ unita: [{ lezioni: [{ sintesi: 'Lo Stato è nato. Il potere è stato diviso tra Stato e mercato.' }] }] });
    const s = { domanda: 'Quali poli?', opzioni: ['Stato e mercato', 'Chiesa e impero'] };
    assert.equal(analizzaMultipla(s, ambiguo).elenchi[0], null);
  });
  prova('maiuscola incerta: il primo elemento resta fermo, gli altri si mescolano', () => {
    // «Parlamento» e «magistratura» senza indizi: «Parlamento» potrebbe essere nome proprio.
    const q = { domanda: 'Quali poteri?', opzioni: ['Parlamento, magistratura e esercito', 'Consiglio, giunta e sindaco'] };
    const a = analizzaMultipla(q);
    assert.equal(a.elenchi[0].iniziale, 'incerta');
    for (const t of tutte(q)[0]) assert.match(t, /^Parlamento, /);
    assert.equal(tutte(q)[0].size, 2);
  });

  // ── Passata sulle domande reali ───────────────────────────────────────────────────────────
  const manifest = JSON.parse(await readFile(new URL('../public/content/manifest.json', import.meta.url), 'utf8'));
  const slugs = manifest.materie.filter((m) => m.disponibile !== false).map((m) => m.slug)
    .filter((s) => !soloMateria || s === soloMateria);
  if (!soloMateria) assert(slugs.length >= 7, `attese almeno 7 materie, trovate ${slugs.length}`);
  const errori = [];
  const righe = [];
  let totMultiple = 0, totVariate = 0;
  for (const slug of slugs) {
    const corso = JSON.parse(await readFile(new URL(`../public/content/${slug}/corso.json`, import.meta.url), 'utf8'));
    const multiple = corso.domande.filter((q) => q.tipo === 'multipla');
    // Come nell'app (Domande.tsx): il lessico delle maiuscole viene da tutto il corso.
    const lessico = lessicoDelCorso(corso);
    const variate = [], confine = [];
    for (const q of multiple) {
      const a = analizzaMultipla(q, lessico);
      if (!a.variabile) {
        // «di confine»: almeno un'opzione con virgole o « e » che sembra un elenco.
        if (q.opzioni.some((o) => typeof leggiElenco(o) !== 'string')) confine.push({ q, motivo: a.motivo, motivi: a.motivi });
        const v = opzioniVariate(q, semeCasuale(1), lessico);
        if (v.some((t, i) => t !== q.opzioni[i])) errori.push(`${slug} ${q.id}: non variabile ma testi cambiati`);
        continue;
      }
      variate.push(q);
      const viste = tutte(q, 60, lessico);
      viste.forEach((set, i) => {
        if (!a.elenchi[i]) {
          if (set.size !== 1 || !set.has(q.opzioni[i])) errori.push(`${slug} ${q.id} opz. ${i}: un'opzione non elenco è cambiata`);
          return;
        }
        if (set.size < 2) errori.push(`${slug} ${q.id} opz. ${i}: elenco dichiarato variabile ma sempre uguale`);
        for (const t of set) for (const v of violazioni(q, q.opzioni[i], t)) errori.push(`${slug} ${q.id} opz. ${i}: ${v} — «${q.opzioni[i]}» → «${t}»`);
      });
      // Opzioni distinte devono restare distinte (nessuna variante coincide con un'altra opzione).
      const una = opzioniVariate(q, semeCasuale(3), lessico);
      if (new Set(una).size !== una.length) errori.push(`${slug} ${q.id}: due opzioni variate coincidono`);
    }
    totMultiple += multiple.length; totVariate += variate.length;
    righe.push(`${slug}: ${multiple.length} multiple, ${variate.length} variate (${(100 * variate.length / Math.max(1, multiple.length)).toFixed(1)}%), ${confine.length} di confine non variate`);
    if (nEsempi) {
      console.log(`\n=== ${slug}: variate ===`);
      for (const q of variate.slice(0, nEsempi)) {
        const v = opzioniVariate(q, semeCasuale(5), lessico), an = analizzaMultipla(q, lessico);
        console.log(`  ${q.id} | ${q.domanda}`);
        q.opzioni.forEach((o, i) => console.log(`     ${an.elenchi[i] ? `~ ${o}  →  ${v[i]}` : `= ${o}   [${an.motivi[i]}]`}`));
      }
      console.log(`=== ${slug}: di confine, non variate ===`);
      for (const { q, motivo, motivi } of confine.slice(0, nEsempi)) {
        console.log(`  ${q.id} | ${q.domanda}  [${motivo}]`);
        q.opzioni.forEach((o, i) => console.log(`       ${o}   [${motivi[i] ?? 'elenco'}]`));
      }
    }
  }
  prova('nessuna variante viola le regole di sicurezza', () => {
    assert.equal(errori.length, 0, `\n${errori.slice(0, 40).join('\n')}${errori.length > 40 ? `\n… e altri ${errori.length - 40}` : ''}`);
  });
  for (const r of righe) console.log(r);
  console.log(`Varianti verificate: ${prove} prove, ${totVariate}/${totMultiple} domande multiple con elenchi rimescolati.`);
} finally {
  await server?.close();
}
