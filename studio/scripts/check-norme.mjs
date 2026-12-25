#!/usr/bin/env node
// Controllo delle raccolte normative in «Norme/<id>/» (scaricate da norme-normattiva.py e norme-ue.py).
// Per ora si lancia a mano:
//   node studio/scripts/check-norme.mjs                 tutti gli atti, senza rete
//   node studio/scripts/check-norme.mjs codice-penale   un atto solo
//   node studio/scripts/check-norme.mjs --rete [N]      in più rilegge N articoli a caso per atto (10 di base) sulla
//                                                       pagina ufficiale (Normattiva o Cellar), una richiesta alla volta
//   node scripts/check-norme.mjs --build                (in check:build, senza rete) in più: registro src/lib/atti.json
//                                                       allineato, raccolte pubblicate in public/ e dist/, riconoscimento
//                                                       delle citazioni («art. 575 c.p.», «art. 267 TFUE»…)
// Controlli: articoli attesi (indice della fonte) contro scritti, nessun articolo vuoto, nessuna rubrica nel testo,
// abrogati coerenti, etichette uniche, segni redazionali rimasti, citazioni uniche tra gli atti (e diverse da «c.c.»
// e «Cost.»), aggiornamenti recenti noti. Esce con 1 se trova errori.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RADICE = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const NORME = join(RADICE, 'Norme');
const arg = process.argv.slice(2);
const RETE = arg.includes('--rete');
const BUILD = arg.includes('--build');
const CAMPIONE = Number(arg[arg.indexOf('--rete') + 1]) || 10;
const scelti = arg.filter((a) => !a.startsWith('--') && !/^\d+$/.test(a));
const leggi = (f) => JSON.parse(readFileSync(f, 'utf8'));

// articoli modificati di recente: il testo deve essere quello vigente
const RECENTI = [
  ['codice-penale', '323', { abrogato: true }, 'abuso d’ufficio abrogato dalla l. 114/2024'],
  ['codice-penale', '314-bis', { tema: /indebita destinazione/i }, 'peculato per distrazione, l. 112/2024'],
  ['codice-penale', '346-bis', { testo: /utilizzando intenzionalmente/i }, 'traffico di influenze come riscritto dalla l. 114/2024'],
  ['codice-penale', '577-bis', { tema: /femminicidio/i }, 'femminicidio, l. 2025'],
  ['codice-penale', '612-bis', { tema: /atti persecutori/i }],
  ['codice-procedura-civile', '171-bis', { tema: /verifiche preliminari/i }, 'riforma Cartabia (d.lgs. 149/2022)'],
  ['codice-procedura-civile', '163', { testo: /udienza di comparizione/i }, 'atto di citazione dopo la riforma Cartabia'],
  ['codice-procedura-civile', '281-decies', { testo: /procedimento semplificato/i }, 'rito semplificato di cognizione'],
  ['codice-procedura-civile', '473-bis', { testo: /./ }, 'procedimento in materia di persone, minorenni e famiglie'],
  ['codice-procedura-penale', '344-bis', { tema: /improcedibilit/i }, 'improcedibilità per superamento dei termini (l. 134/2021)'],
  ['codice-procedura-penale', '129-bis', { tema: /giustizia riparativa/i }, 'giustizia riparativa (d.lgs. 150/2022)'],
  ['codice-crisi', '2', { tema: /definizioni/i }],
  ['statuto-lavoratori', '18', { tema: /licenziamento/i }],
  ['l-241-1990', '21-octies', { tema: /annullabilit/i }],
  ['l-241-1990', '31', { abrogato: true }],
  ['tu-giustizia-tributaria', '131', { testo: /1° gennaio 2027/ }, 'il testo unico si applica dal 1° gennaio 2027'],
  ['tfue', '267', { testo: /in via pregiudiziale/ }],
  ['carta-ue', '47', { tema: /ricorso effettivo/i }],
];

const errori = [];
const avvisi = [];
const err = (id, m) => errori.push(`${id}: ${m}`);
const avv = (id, m) => avvisi.push(`${id}: ${m}`);

function articoliDi(id) {
  const cart = join(NORME, id);
  const n = leggi(join(cart, 'norme.json'));
  const out = [];
  const gruppi = n.gruppi ?? n.libri.flatMap((l) => {
    const g = leggi(join(cart, l.file)).gruppi;
    const tot = g.reduce((s, x) => s + x.articoli.length, 0);
    if (tot !== l.articoli) err(id, `${l.file}: ${tot} articoli, l'indice del libro ne dichiara ${l.articoli}`);
    return g.map((x) => ({ ...x, libro: l.titolo }));
  });
  for (const g of gruppi) {
    if (!g.titolo && gruppi.length > 1) avv(id, `gruppo senza titolo (${g.articoli.length} articoli, dal ${g.articoli[0]?.n})`);
    for (const a of g.articoli) out.push({ ...a, gruppo: g.titolo });
  }
  return { n, arts: out };
}

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'`]/g, '').replace(/[^a-z0-9]/g, '');
const VERBO = /\b(?:è|sono|ha|hanno|può|possono|deve|devono|si|sia|siano|viene|vengono|chiunque|punito|puniti)\b/i;

function controlla(id) {
  const { n, arts } = articoliDi(id);
  const ind = existsSync(join(NORME, id, 'fonte', 'indice.json')) ? leggi(join(NORME, id, 'fonte', 'indice.json')) : null;
  for (const k of ['id', 'nome', 'atto', 'sigla', 'citazioni', 'fonte', 'vigenzaAl', 'aggiornamento']) if (!n[k]) err(id, `manca il campo «${k}»`);
  if (n.id !== id) err(id, `id «${n.id}» diverso dalla cartella`);
  if (n.articoli !== arts.length) err(id, `«articoli» = ${n.articoli}, scritti ${arts.length}`);
  // attesi contro scritti
  if (ind) {
    const attesi = ind.articoli.map((a) => a.n);
    const scritti = new Set(arts.map((a) => a.n));
    const mancano = attesi.filter((x) => !scritti.has(x));
    const unita = n.unita === 'comma';
    if (!unita && mancano.length) err(id, `${mancano.length} articoli dell'indice non scritti: ${mancano.slice(0, 15).join(', ')}`);
    if (!unita && arts.length !== attesi.length) err(id, `attesi ${attesi.length}, scritti ${arts.length}`);
    if (ind.etichetteNonLette?.some((e) => e.trim())) avv(id, `etichette dell'indice non lette: ${ind.etichetteNonLette.filter((e) => e.trim()).join(', ')}`);
  } else avv(id, 'manca fonte/indice.json: niente confronto con l\'elenco atteso');
  // etichette uniche
  const visti = new Map();
  for (const a of arts) visti.set(a.n, (visti.get(a.n) ?? 0) + 1);
  const doppi = [...visti].filter(([, k]) => k > 1).map(([x]) => x);
  if (doppi.length) err(id, `etichette doppie: ${doppi.join(', ')}`);
  for (const a of arts) {
    const dove = `art. ${a.n}`;
    if (!/^(?:\d+(?:-[a-z]+)?(?:\.\d+(?:-[a-z]+)?)?|[IVXLC]+|unico|protocollo)$/.test(a.n)) err(id, `${dove}: etichetta anomala`);
    if (a.abrogato) {
      if (a.commi.length) err(id, `${dove}: abrogato ma con testo`);
      continue;
    }
    if (!a.commi.length || a.commi.every((c) => !c.trim())) { err(id, `${dove}: vuoto e non abrogato`); continue; }
    const testo = a.commi.join(' ');
    if (a.commi.every((c) => /^(?:\d+(?:-[a-z]+)?\.\s*)?\([^()]*(?:abrogat|soppress)[^()]*\)$/i.test(c))) err(id, `${dove}: solo commi abrogati ma non segnato abrogato`);
    if (/\(\(|(?<!\b(?:letter[ae]|numer[oi]|punt[oi]) [a-z0-9]{1,2})\)\)\s|AGGIORNAMENTO \(|-{5,}|<[a-z/][^>]*>|&[a-z]+;|&#\d+;/.test(testo)) err(id, `${dove}: segni redazionali o HTML rimasti: «${(testo.match(/.{0,30}(?:\(\(|\)\)\s|AGGIORNAMENTO|-{5,}|<[a-z/][^>]*>|&[a-z]+;|&#\d+;).{0,30}/) || [''])[0]}»`);
    const c0 = a.commi[0].trim();
    if (/^\([^()]{2,250}\)\.?$/.test(c0) && !/abrogat|soppress/i.test(c0)) err(id, `${dove}: rubrica nel primo comma «${c0.slice(0, 80)}»`);
    else if (!a.tema && a.commi.length > 1 && c0.length < 160 && !/[.;:,]$/.test(c0) && !VERBO.test(c0) && /^[A-ZÀ-Ý]/.test(c0) && !/^\d/.test(c0))
      avv(id, `${dove}: forse rubrica nel primo comma «${c0.slice(0, 80)}»`);
    if (a.tema && (a.tema.length > 700 || /^\d+\.\s/.test(a.tema) || /\b(?:ABROGAT|SOPPRESS)/.test(a.tema))) err(id, `${dove}: rubrica anomala «${a.tema.slice(0, 80)}»`);
    for (const c of a.commi) if (/[A-Z]{4,}(?:\s+[A-Z]{2,}){4,}/.test(c) && !/\bUE\b|\bTFUE\b/.test(c)) { avv(id, `${dove}: testo in maiuscolo «${c.match(/[A-Z]{4,}(?:\s+[A-Z.,]{2,}){4,}/)[0].slice(0, 60)}»`); break; }
    if (/\bLa presente legge, munita del sigillo|Data a Roma, add/.test(testo)) err(id, `${dove}: formula finale o firme nel testo`);
  }
  return { n, arts };
}

const ids = scelti.length ? scelti : readdirSync(NORME).filter((d) => existsSync(join(NORME, d, 'norme.json'))).sort();
const tutti = {};
for (const id of ids) {
  if (!existsSync(join(NORME, id, 'norme.json'))) { err(id, 'manca norme.json'); continue; }
  tutti[id] = controlla(id);
}

// citazioni: uniche nel registro e diverse da quelle degli atti già nell'app
const proprietario = new Map([['c.c.', 'codice civile (Diritto Privato)'], ['cost.', 'Costituzione (Diritto Costituzionale)'], ['cod. civ.', 'codice civile (Diritto Privato)'], ['codice civile', 'codice civile (Diritto Privato)'], ['costituzione', 'Costituzione (Diritto Costituzionale)']]);
for (const [id, { n }] of Object.entries(tutti)) {
  for (const c of n.citazioni ?? []) {
    const k = c.toLowerCase();
    if (proprietario.has(k) && proprietario.get(k) !== id) err(id, `citazione «${c}» già di ${proprietario.get(k)}`);
    else proprietario.set(k, id);
  }
}

// aggiornamenti recenti noti
for (const [id, num, att, perche] of RECENTI) {
  if (!tutti[id]) continue;
  const a = tutti[id].arts.find((x) => x.n === num);
  const nota = perche ? ` (${perche})` : '';
  if (!a) { err(id, `art. ${num} assente${nota}`); continue; }
  if (att.abrogato && !a.abrogato) err(id, `art. ${num} dovrebbe essere abrogato${nota}`);
  if (att.tema && !att.tema.test(a.tema ?? '')) err(id, `art. ${num}: rubrica «${a.tema ?? ''}» inattesa${nota}`);
  if (att.testo && (a.abrogato || !att.testo.test(a.commi.join(' ')))) err(id, `art. ${num}: testo non aggiornato${nota}`);
}

// campione riletto sulla pagina ufficiale
async function rete() {
  const UA = 'Mozilla/5.0 (compatible; norme-studio/1.0)';
  const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
  const testoPagina = (h) => h.replace(/<div class="art_aggiornamento[\s\S]*$/, '').replace(/<[^>]+>/g, ' ')
    .replace(/&([a-z]+);/gi, (m, e) => ({ egrave: 'è', eacute: 'é', agrave: 'à', ograve: 'ò', ugrave: 'ù', igrave: 'ì', Egrave: 'È', Agrave: 'À', nbsp: ' ', quot: '"', amp: '&', laquo: '«', raquo: '»' }[e] ?? ' '))
    .replace(/\(\(\s*\d+[a-z]?\s*\)\)/g, '').replace(/\(\(|\)\)/g, '');
  for (const [id, { n, arts }] of Object.entries(tutti)) {
    const vivi = arts.filter((a) => !a.abrogato);
    const scelti = [...vivi].sort(() => Math.random() - 0.5).slice(0, CAMPIONE);
    let ok = 0; const ko = [];
    if (n.fonte?.cellar) {
      const r = await fetch(n.fonte.cellar, { headers: { 'User-Agent': UA, Accept: 'application/xhtml+xml', 'Accept-Language': 'it' } });
      const pag = norm(testoPagina(await r.text()));
      for (const a of scelti) (pag.includes(norm(a.commi.join(' ')).slice(0, 400)) ? ok++ : ko.push(a.n));
      await pausa(1000);
    } else {
      const ind = leggi(join(NORME, id, 'fonte', 'indice.json'));
      const url = new Map(ind.articoli.map((a) => [a.n, a.url]));
      const r0 = await fetch(n.fonte.url + `!vig=${new Date().toISOString().slice(0, 10)}`, { headers: { 'User-Agent': UA } });
      const cookie = (r0.headers.getSetCookie?.() ?? [r0.headers.get('set-cookie') ?? '']).map((c) => c.split(';')[0]).join('; ');
      await r0.text(); await pausa(800);
      for (const a of scelti) {
        const u = url.get(n.unita === 'comma' ? ind.articoli[0].n : a.n);
        if (!u) { ko.push(`${a.n} (senza indirizzo)`); continue; }
        const r = await fetch('https://www.normattiva.it' + u, { headers: { 'User-Agent': UA, Cookie: cookie } });
        const h = await r.text();
        await pausa(800);
        if (r.status !== 200 || !h.includes('bodyTesto')) { ko.push(`${a.n} (HTTP ${r.status})`); continue; }
        const pag = norm(testoPagina(h));
        // ogni comma del nostro testo deve stare nella pagina (i commi abrogati sono un avviso nostro)
        const commi = a.commi.filter((c) => !/^\(?(?:\d+\.\s*)?\((?:comma|lettera|articolo|numero)?[^()]*abrogat/i.test(c) && !/^\(.*abrogat.*\)$/i.test(c));
        const manca = commi.filter((c) => !pag.includes(norm(c.replace(/^\d+(?:-[a-z]+)?\.\s/, '')).slice(0, 300)));
        if (manca.length) ko.push(`${a.n} («${manca[0].slice(0, 50)}…»)`); else ok++;
      }
    }
    const riga = `${id}: campione ${ok}/${scelti.length} uguale alla pagina ufficiale`;
    if (ko.length) err(id, `${riga}; diversi: ${ko.join('; ')}`); else console.log(riga);
  }
}

if (RETE) await rete();

// --build: ciò che l'app usa delle raccolte (registro, file pubblicati, citazioni riconosciute)
async function build() {
  const { leggiRaccolte, registroDi, gruppiDi } = await import('./lib/atti.mjs');
  const { controllaCatalogo, leggiCatalogo } = await import('./lib/catalogo-materie.mjs');
  const { riconoscitore, citazioniNelTesto } = await import('../src/lib/citazioni.ts');
  const STUDIO = join(RADICE, 'studio');
  const raccolte = leggiRaccolte();
  const registro = registroDi(raccolte);
  const fileReg = join(STUDIO, 'src', 'lib', 'atti.json');
  if (!existsSync(fileReg) || JSON.stringify(leggi(fileReg)) !== JSON.stringify(registro)) err('registro', 'src/lib/atti.json non allineato a Norme/: rifai il sync (node scripts/sync-content.mjs)');
  for (const e of controllaCatalogo(leggiCatalogo())) err('catalogo', e);
  // raccolte pubblicate: public/content/_norme (sync) e, dopo la build, dist/content/_norme
  for (const radice of ['public', 'dist'].map((d) => join(STUDIO, d, 'content')).filter(existsSync)) {
    const dove = radice.includes(`${join('studio', 'dist')}`) ? 'dist' : 'public';
    for (const r of raccolte) {
      const f = join(radice, '_norme', r.id, 'norme.json');
      if (!existsSync(f)) { err(r.id, `non pubblicata in ${dove}/content/_norme/ (rifai sync e build)`); continue; }
      const pub = leggi(f);
      if (pub.articoli !== r.norme.articoli) err(r.id, `${dove}: ${pub.articoli} articoli pubblicati, ${r.norme.articoli} in Norme/`);
      for (const l of pub.libri ?? []) if (!existsSync(join(radice, '_norme', r.id, l.file))) err(r.id, `${dove}: manca ${l.file}`);
      if (pub.libri && pub.indice?.length !== r.norme.articoli) err(r.id, `${dove}: indice con ${pub.indice?.length} voci`);
    }
    // materie pubblicate con raccolte: i rimandi e il «programma» di ognuna
    const manifest = existsSync(join(radice, 'manifest.json')) ? leggi(join(radice, 'manifest.json')) : { materie: [] };
    for (const m of manifest.materie.filter((x) => x.disponibile)) {
      const corso = leggi(join(radice, m.slug, 'corso.json'));
      for (const rc of corso.raccolte ?? []) if (!existsSync(join(radice, m.slug, 'raccolte', `${rc.id}.json`))) err(m.slug, `${dove}: manca raccolte/${rc.id}.json`);
    }
  }
  // citazioni: le forme del brief (§ 4) portano all'atto giusto; c.c. e Cost. restano fuori dal registro
  const ric = riconoscitore(registro);
  const prova = (testo, atteso) => {
    const got = citazioniNelTesto(testo, ric).map((c) => `${c.atto.id}:${c.n}`).join(' ');
    if (got !== atteso) err('citazioni', `«${testo}» → «${got}», atteso «${atteso}»`);
  };
  prova('art. 575 c.p.', 'codice-penale:575');
  prova('artt. 2 e 3 St. lav.', 'statuto-lavoratori:2 statuto-lavoratori:3');
  prova('art. 267 TFUE', 'tfue:267');
  if (registro.some((r) => r.id === 'accordo-villa-madama')) {
    prova("art. 7 dell'Accordo del 1984", 'accordo-villa-madama:7');
    prova("art. 10 dell’Accordo di Villa Madama", 'accordo-villa-madama:10');
  }
  prova('art. 6 TUE', 'tue:6');
  prova('art. 47 CDFUE', 'carta-ue:47');
  prova('artt. 21-quinquies e 21-nonies l. n. 241/1990', 'l-241-1990:21-quinquies l-241-1990:21-novies');
  prova('art. 21-octies l. n. 241/1990', 'l-241-1990:21-octies');
  prova('art. 4 d.lgs. n. 23/2015', 'dlgs-23-2015:4');
  prova('art. 2, comma 1, lett. a), d.lgs. n. 81/2015', 'dlgs-81-2015:2');
  prova('art. 416-bis.1 c.p.', 'codice-penale:416-bis.1');
  prova('art. 183 c.p.c.', 'codice-procedura-civile:183');
  prova('art. 115 disp. att. c.p.c.', 'disp-att-cpc:115');
  prova('artt. 13-15 c.p.p.', 'codice-procedura-penale:13 codice-procedura-penale:14 codice-procedura-penale:15');
  prova('art. 1, comma 20, l. n. 76/2016', 'l-76-2016:20');
  prova('art. 2 CCII', 'codice-crisi:2');
  prova('art. 117 TUB', 'tub:117');
  prova('art. 94 TUF', 'tuf:94');
  prova('art. 3 TUIR', 'tuir:3');
  prova('art. 640 del codice penale', 'codice-penale:640');
  prova('art. 2043 c.c.', '');
  prova('art. 3 Cost.', '');
  prova('art. 12 disp. prel. c.c.', '');
  // ogni articolo citato nelle prove esiste nella raccolta
  const numeri = new Map(raccolte.map((r) => [r.id, new Set(gruppiDi(r).flatMap((x) => x.gruppi.flatMap((g) => g.articoli.map((a) => a.n))))]));
  for (const [id, n] of [['codice-penale', '575'], ['codice-penale', '416-bis.1'], ['tfue', '267'], ['l-76-2016', '20']]) if (!numeri.get(id)?.has(n)) err(id, `art. ${n} assente`);
  console.log(`Registro: ${registro.length} atti, ${registro.reduce((s, a) => s + a.citazioni.length, 0)} forme di citazione.`);
}
if (BUILD) await build();
for (const [id, { arts }] of Object.entries(tutti)) console.log(`${id.padEnd(28)} ${String(arts.length).padStart(5)} articoli, ${String(arts.filter((a) => a.abrogato).length).padStart(4)} abrogati, ${String(arts.filter((a) => !a.tema && !a.abrogato).length).padStart(4)} senza rubrica`);
if (avvisi.length) console.log(`\nAvvisi (${avvisi.length}):\n  ` + avvisi.slice(0, 80).map((x) => (x.length > 220 ? `${x.slice(0, 220)}…` : x)).join('\n  ') + (avvisi.length > 80 ? `\n  … e altri ${avvisi.length - 80}` : ''));
if (errori.length) { console.log(`\nErrori (${errori.length}):\n  ` + errori.join('\n  ')); process.exit(1); }
console.log('\nNessun errore.');
