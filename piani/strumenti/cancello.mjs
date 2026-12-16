#!/usr/bin/env node
// Cancello di qualità per le materie nuove (anni 2–5, dicembre 2026). Regole: piani/fase-anni/brief*.md;
// soglie: piani/fase-anni/analisi/barra-qualita.md (§ 2 e § 4). Lavora sui file, senza sync.
//
//   node piani/strumenti/cancello.mjs "<Cartella>" --stadio piano
//   node piani/strumenti/cancello.mjs "<Cartella>" --blocco g3 [--stadio scrittura|verifica|oltre]
//   node piani/strumenti/cancello.mjs "<Cartella>" --stadio chiusura
//
// Opzioni: --dettagli (tutti i problemi), --json (solo il risultato), --senza-registro (non scrive lavoro/stato.json).
// Per le materie del 1° anno o percorsi diversi: --piano=<file> --fonte=<file> --extra=<file> --iuris=<file>
//   --unita=u01,u02 --programma=<file>. Esce con 0 se verde, 1 se rosso, 2 per errori d'uso.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { validateUnit, validateOltre, validateEsame, contestoEsame, validateSchedeInverse, validateGlossario,
  domandeDellaTraccia, idsNoti, idsNuoviOltre } from '../../studio/scripts/validate-content.mjs';

const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const argv = process.argv.slice(2);
const opz = Object.fromEntries(argv.filter((a) => a.startsWith('--')).map((a) => { const [k, ...v] = a.slice(2).split('='); return [k, v.length ? v.join('=') : true]; }));
const posiz = argv.filter((a) => !a.startsWith('--'));
// «--blocco g3» e «--stadio verifica» (con lo spazio) valgono come «--blocco=g3»
for (const k of ['blocco', 'stadio', 'piano', 'fonte', 'extra', 'iuris', 'unita', 'programma']) {
  const i = argv.indexOf(`--${k}`);
  if (i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--')) { opz[k] = argv[i + 1]; const j = posiz.indexOf(argv[i + 1]); if (j >= 0) posiz.splice(j, 1); }
}
const cartella = posiz[0];
if (!cartella) { console.log('uso: node piani/strumenti/cancello.mjs "<Cartella materia>" [--blocco gN] [--stadio piano|scrittura|verifica|oltre|chiusura]'); process.exit(2); }
const BLOCCO = opz.blocco ?? null;
const STADIO = opz.stadio ?? (BLOCCO ? 'scrittura' : 'chiusura');
if (!['piano', 'scrittura', 'verifica', 'oltre', 'chiusura'].includes(STADIO)) { console.log(`stadio sconosciuto: ${STADIO}`); process.exit(2); }
if (['scrittura', 'verifica', 'oltre'].includes(STADIO) && !BLOCCO && !opz.unita) { console.log(`lo stadio ${STADIO} vuole --blocco gN`); process.exit(2); }

// ---------- soglie (barra-qualita.md) ----------
const S = {
  domandeLezione: [12, 16], ripassoLezione: 11, minTipo: { flashcard: 4, multipla: 2, verofalso: 2, completa: 1, aperta: 1 },
  sintesiMin: 550, sintesiMediana: 850, rapportoLezione: 0.5, rapportoBlocco: 0.65, titoletti: [3, 4], tabelle: 0.8,
  link100: 2.0, puntiChiave: [5, 10], memoria: [4, 9], paginePerLezione: [2, 6],
  defMin: 40, defMediana: { positivo: 90, storico: 80, teorico: 80 }, breveMax: [140, 180],
  relVoceBlocco: 2.0, relVoceMateria: 2.2, etichettaMax: 34, collegatoMax: 0.25,
  flRisp: [30, 48], apTraccia: [120, 160], spiegMU: [20, 35], spiegVF: [20, 30], spiegCO: 15, giustaLunga: 0.4,
  evDesc: [20, 25], mappaNodi: [40, 110], mappaFigli: 8, mappaProf: [3, 5], mappaTesto: 48, mappaNota: 95,
  oltre: { positivo: 0.55, storico: 0.55, teorico: 0.55 }, inverse: { positivo: 0.5, storico: 0.4, teorico: 0.4 },
  iurisRapporto: [0.85, 2.2], paroleBlocco: [6000, 8000], paroleBloccoDuro: [4000, 10000],
};
const CORSI = ['uniba-lmg-1-al', 'uniba-lmg-1-mz', 'uniba-ssg-1'];
const TIPI_CONCETTO = ['persona', 'magistratura', 'organo', 'gruppo', 'norma', 'fonte', 'opera', 'istituto', 'procedura', 'periodo', 'evento', 'concetto', 'luogo'];
const TIPI_REL = ['parte-di', 'crea', 'supera', 'influenza', 'contrasta', 'evolve-in', 'testimonia', 'interpreta', 'causa', 'esempio-di', 'collegato'];

// ---------- utilità ----------
const W = (s) => ((s ?? '').match(/[\p{L}\p{N}]+/gu) ?? []).length;
const pulisci = (s) => (s ?? '').replace(/\[\[([^\]|]+)\|([^\]]*)\]\]/g, '$2').replace(/\[\[([^\]|]+)\]\]/g, '$1');
const links = (s) => [...(s ?? '').matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)].map((m) => m[1].trim());
const med = (a) => { if (!a.length) return 0; const b = [...a].sort((x, y) => x - y); const m = b.length >> 1; return b.length % 2 ? b[m] : Math.round((b[m - 1] + b[m]) / 2); };
const norm = (s) => (s ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const pct = (x) => `${Math.round(100 * x)}%`;
const leggi = (f, def) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { if (def !== undefined && !fs.existsSync(f)) return def; throw new Error(`${path.relative(R, f)}: ${e.message}`); } };
const pagineTesto = (f) => {
  const m = new Map(); if (!f || !fs.existsSync(f)) return m;
  const parti = fs.readFileSync(f, 'utf8').split(/^=== pagina (\d+) ===[ \t]*$/m);
  for (let i = 1; i < parti.length; i += 2) { const n = Number(parti[i]); m.set(n, (m.get(n) ?? '') + parti[i + 1]); }
  m.doppie = parti.filter((_, i) => i % 2).length - m.size;
  m.ordine = parti.filter((_, i) => i % 2).map(Number);
  return m;
};
const lista = (x) => (Array.isArray(x) ? x : x ? [x] : []);
const testoNR = (u) => lista(u.noteRedazione).join('\n');
const nRange = (p) => (Array.isArray(p) && p.length === 2 ? p[1] - p[0] + 1 : 0);

const RIMANDI = /\b(negli appunti|nelle dispense|la dispensa|le dispense|il riassunto|nel riassunto|come (abbiamo )?visto|in questa (unità|lezione)|nel capitolo|il manuale (dice|afferma|spiega)|secondo (gli appunti|il testo|il corso|la lezione|il riassunto)|il testo (dice|afferma|ricorda|spiega|definisce|presenta|chiama|parla|usa|cita)|(nel|il) corso (si |presenta|definisce|chiama|usa)|a lezione|nella lezione|il professore|la professoressa|il prof\.)/i;
const ID_INTERNI = /\bu\d{2}(?:-l\d+|-q\d{3})?\b/;
const SECOLO = /\b(?:[IVX]+(?:\s*[–-]\s*[IVX]+)?\s*(?:secol[oi]|sec\.)|secol[oi]\s+[IVX]+(?:[–-][IVX]+)?\b)/g;
const ERA = /^\W*(?:[ad]\.\s*C\.|(?:avanti|dopo) Cristo)/i;
const secoloSenzaEra = (t) => { for (const m of (t ?? '').matchAll(SECOLO)) if (!ERA.test(t.slice(m.index + m[0].length, m.index + m[0].length + 16))) return m[0]; return null; };
const DATI = /[\w.+-]+@[\w-]+\.[\w.]+|studocu|docsity|\bs?caricato da\b|downloaded by|uploaded by/i;

// Articoli: «art. 2082 c.c.», «artt. 13, 14 e 15 Cost.», «art. 21-nonies l. n. 241/1990» (elenco delle sigle in brief.md).
const NUM = String.raw`\d+(?:\s*[-–]?\s*(?:bis|ter|quater|quinquies|sexies|septies|octies|novies|nonies|decies|undecies|duodecies|terdecies))?`;
const LISTA = String.raw`${NUM}(?:\s*(?:,|e|ed|o|–|-)\s*${NUM})*`;
const QUAL = String.raw`(?:\s*,?\s*(?:(?:e\s+)?(?:ss\.|seguenti|segg\.)|(?:comm[ai]|co\.|lett(?:era|\.)|par(?:agrafo|\.)|n(?:um)?\.|numer[oi]|paragraf[oi])\s*(?:\d+|[a-z]\))(?:\s*[-–]?\s*(?:bis|ter|quater))?(?:\s*(?:,|e)\s*(?:\d+|[a-z]\)))*|(?:primo|secondo|terzo|quarto|quinto|sesto|settimo|ottavo|nono|decimo|ultimo|penultimo)\s+comma))*\s*,?\s*`;
const SIGLA = new RegExp('^' + String.raw`(?:Cost\.|c\.c\.|c\.p\.c\.|c\.p\.p\.|c\.p\.a\.|c\.p\.|c\.n\.|c\.d\.s\.|disp\.\s*(?:att\.|prel\.|trans\.|fin\.)(?:\s*(?:e\s*trans\.\s*)?(?:c\.c\.|c\.p\.c\.|c\.p\.p\.|c\.p\.|Cost\.))?|St\.\s*lav\.|TUE|TFUE|CDFUE|CEDU|CCII|TUB|TUF|TUIR|TUEL|TUIF|Carta\s+ONU|Statuto\s+CIG|cod\.\s*cons\.|CIC|CCEO|(?:l\.\s*cost\.|l\.|d\.lgs\.|d\.l\.|d\.P\.R\.|r\.d\.l\.|r\.d\.|d\.lgt\.|d\.m\.|d\.P\.C\.M\.|l\.\s*r\.)\s*(?:n\.\s*)?\d+(?:\/\d{4}|\s+del\s+\d{4})|(?:reg\.|dir\.|dec\.)\s*(?:\((?:UE|CE|CEE|Euratom)\)\s*)?(?:n\.\s*)?\d+\/\d+(?:\/(?:UE|CE|CEE))?|(?:del|della|dello|dell'|dell’|dei|delle|degli)\s*(?!Costituzione\b|Codice\s+(?:civile|penale|di\s+procedura))[A-ZÀ-Ý«"])`);
const RE_ART = new RegExp(String.raw`\b(artt?\.)\s*(${LISTA})(${QUAL})`, 'gi');
const articoliSenzaSigla = (t) => {
  const s = (t ?? '').replace(/«[^»]{0,1200}»/g, ' ');
  const out = [];
  for (const m of s.matchAll(RE_ART)) if (!SIGLA.test(s.slice(m.index + m[0].length))) out.push(s.slice(m.index, m.index + m[0].length + 14).replace(/\s+/g, ' ').trim());
  return out;
};

// ---------- raccolta dei problemi ----------
const sezioni = [];
let corrente = null;
const sez = (nome) => { corrente = { nome, err: [], avv: [], misure: {} }; sezioni.push(corrente); return corrente; };
const E = (m) => corrente.err.push(m);
const A = (m) => corrente.avv.push(m);
const M = (k, v) => { corrente.misure[k] = v; };
const elenca = (arr, n = 6) => arr.slice(0, n).join(', ') + (arr.length > n ? ` … (+${arr.length - n})` : '');

// ---------- dati della materia ----------
const dirMat = path.isAbsolute(cartella) ? cartella : path.join(R, cartella);
if (!fs.existsSync(dirMat)) { console.log(`cartella inesistente: ${dirMat}`); process.exit(2); }
const nomeCartella = path.basename(dirMat);
const slug = nomeCartella.trim().toLowerCase().replace(/\s+/g, '-');
const CONT = path.join(dirMat, '05 - Contenuti');
const LAV = path.join(dirMat, '00 - Appunti e fonti', 'lavoro');
const FILE_PIANO = opz.piano ? path.resolve(R, opz.piano) : path.join(LAV, 'piano.json');
const FONTE = opz.fonte ? path.resolve(R, opz.fonte) : path.join(LAV, 'fonte.txt');
const EXTRA = opz.extra ? path.resolve(R, opz.extra) : path.join(LAV, 'extra.txt');
let piano = null;
try { piano = leggi(FILE_PIANO, null); } catch (e) { sez('piano'); E(`piano.json non leggibile: ${e.message}`); }
const genere = piano?.materia?.genere ?? 'positivo';

const unitaTutte = new Map();
if (fs.existsSync(CONT)) for (const f of fs.readdirSync(CONT).filter((f) => /^u\d+\.json$/.test(f)).sort()) {
  try { unitaTutte.set(f.slice(0, -5), leggi(path.join(CONT, f))); } catch (e) { sez('formato'); E(`${f}: JSON non valido (${e.message})`); }
}
const bloccoPiano = BLOCCO ? piano?.blocchi?.find((b) => b.id === BLOCCO) : null;
if (BLOCCO && !bloccoPiano && !opz.unita) { console.log(`blocco ${BLOCCO} non trovato in ${path.relative(R, FILE_PIANO)}`); process.exit(2); }
const idsUnitaBlocco = opz.unita ? String(opz.unita).split(',') : bloccoPiano ? bloccoPiano.unita : [...unitaTutte.keys()];
const unitaSel = idsUnitaBlocco.map((id) => unitaTutte.get(id)).filter(Boolean);
const pianoVoci = new Map((piano?.voci ?? []).map((v) => [v.id, v]));
const TSV = new Map(), TSVnome = new Map();
for (const r of fs.readFileSync(path.join(R, 'piani/fase-anni/analisi/voci-1-anno.tsv'), 'utf8').split('\n').slice(1)) {
  const [id, materie, tipo, nome] = r.split('\t'); if (!id) continue;
  const nomi = (nome ?? '').split(' | ');
  TSV.set(id, { materie, tipo, nome: nomi[0], nomi: new Set(nomi.map(norm)) });
  for (const n of nomi) if (!TSVnome.has(norm(n))) TSVnome.set(norm(n), id);
}
const definite = new Map(); // id → [{ c, unita }]
for (const [uid, u] of unitaTutte) for (const c of u.concetti ?? []) (definite.get(c.id) ?? definite.set(c.id, []).get(c.id)).push({ c, unita: uid });
const bloccoDiUnita = new Map((piano?.blocchi ?? []).flatMap((b) => b.unita.map((u) => [u, b.id])));
const numBlocco = (b) => String(b).replace(/\D/g, '').padStart(2, '0');
const programmaFile = opz.programma ? path.resolve(R, opz.programma)
  : STADIO === 'chiusura' || !fs.existsSync(LAV) ? path.join(CONT, 'programma.json') : path.join(LAV, 'parziali', `${BLOCCO}-programma.json`);
let programma = null;
try { programma = leggi(programmaFile, null); } catch (e) { sez('programma'); E(e.message); }
const facoltative = new Set(programma?.facoltative ?? []), essenziali = new Set(programma?.essenziali ?? []), vociSec = new Set(programma?.vociSecondarie ?? []);
const iurisFile = opz.iuris ? path.resolve(R, opz.iuris)
  : STADIO === 'chiusura' ? path.join(LAV, 'testo-iuris', piano?.materia?.testoIuris ?? `${slug}-iuris.txt`) : path.join(LAV, 'testo-iuris', `${BLOCCO}.txt`);

// ================= STADIO PIANO =================
function controllaPiano() {
  sez('piano');
  if (!piano) { E(`manca ${path.relative(R, FILE_PIANO)}`); return; }
  for (const k of ['materia', 'fonti', 'ossatura', 'unita', 'blocchi', 'voci', 'tracce', 'fontiEsame', 'aggiornamenti', 'classi']) if (piano[k] == null) E(`manca la chiave "${k}"`);
  const m = piano.materia ?? {};
  if (m.slug !== slug) E(`materia.slug "${m.slug}" diverso dallo slug della cartella "${slug}"`);
  if (!['positivo', 'storico', 'teorico'].includes(m.genere)) E('materia.genere: positivo | storico | teorico');
  if (!m.testoIuris || !/^[a-z0-9-]+-iuris\.txt$/.test(m.testoIuris)) E('materia.testoIuris: nome del testo unito, es. "internazionale-iuris.txt"');
  const fonte = pagineTesto(FONTE);
  const N = piano.ossatura?.pagine;
  if (!fonte.size) E(`manca ${path.relative(R, FONTE)} o non ha righe «=== pagina N ===»`);
  else {
    const attese = [...Array(N ?? 0)].map((_, i) => i + 1);
    const buchi = attese.filter((p) => !fonte.has(p));
    if (buchi.length || fonte.size !== N) E(`fonte.txt: ${fonte.size} pagine, attese 1–${N}${buchi.length ? `; mancano ${elenca(buchi)}` : ''}`);
    if (fonte.doppie) E(`fonte.txt: ${fonte.doppie} pagine ripetute`);
    const vuote = attese.filter((p) => fonte.has(p) && W(fonte.get(p)) < 15);
    if (vuote.length) A(`fonte.txt: pagine quasi vuote ${elenca(vuote)} (vanno dichiarate in ossatura.note)`);
    M('pagine', fonte.size); M('paroleFonte', [...fonte.values()].reduce((a, t) => a + W(t), 0));
    const t = fs.readFileSync(FONTE, 'utf8'); if (DATI.test(t)) E(`fonte.txt contiene dati personali o intestazioni («${t.match(DATI)[0]}»): vanno tolti`);
  }
  const extra = pagineTesto(EXTRA);
  if (!fs.existsSync(EXTRA)) E('manca lavoro/extra.txt (se non ci sono altre fonti: copia di fonte.txt)');
  else if (!extra.size) E('extra.txt senza righe «=== pagina N ===»: il controllo di originalità sarebbe a vuoto');
  else if (DATI.test(fs.readFileSync(EXTRA, 'utf8'))) E('extra.txt contiene dati personali o intestazioni: vanno tolti');
  if (!fs.existsSync(path.join(LAV, 'riservato.txt'))) A('manca lavoro/riservato.txt (nomi ed email visti nelle intestazioni dei PDF, uno per riga; vuoto se non ce ne sono)');
  // blocchi
  const bl = piano.blocchi ?? [];
  let cursore = 0;
  bl.forEach((b, i) => {
    if (b.id !== `g${i + 1}`) E(`blocco ${i + 1}: id "${b.id}", atteso "g${i + 1}"`);
    if (!Array.isArray(b.pagine) || b.pagine[0] !== cursore + 1) E(`${b.id}: comincia a p. ${b.pagine?.[0]}, atteso ${cursore + 1} (pagine contigue, senza buchi né sovrapposizioni)`);
    cursore = b.pagine?.[1] ?? cursore;
    const parole = [...Array(nRange(b.pagine))].reduce((a, _, k) => a + W(fonte.get(b.pagine[0] + k)), 0);
    if (fonte.size && bl.length > 1 && (parole < S.paroleBloccoDuro[0] || parole > S.paroleBloccoDuro[1])) E(`${b.id}: ${parole} parole di ossatura (limiti ${S.paroleBloccoDuro.join('–')}, obiettivo ${S.paroleBlocco.join('–')})`);
    else if (fonte.size && bl.length > 1 && (parole < S.paroleBlocco[0] || parole > S.paroleBlocco[1])) A(`${b.id}: ${parole} parole di ossatura (obiettivo ${S.paroleBlocco.join('–')})`);
    if (b.parole != null && fonte.size && Math.abs(b.parole - parole) > 0.1 * parole) A(`${b.id}: "parole" ${b.parole}, misurate ${parole}`);
  });
  if (N && cursore !== N) E(`i blocchi finiscono a p. ${cursore}, l'ossatura ha ${N} pagine`);
  // unità e lezioni
  const ids = new Set(bl.map((b) => b.id));
  const lezioni = new Set();
  let cu = 0;
  (piano.unita ?? []).forEach((u, i) => {
    const atteso = `u${String(i + 1).padStart(2, '0')}`;
    if (u.id !== atteso) E(`unità ${i + 1}: id "${u.id}", atteso "${atteso}" (numeri consecutivi, niente riservate)`);
    if (u.ordine !== i + 1) E(`${u.id}: ordine ${u.ordine}, atteso ${i + 1}`);
    if (!u.titolo) E(`${u.id}: manca il titolo`);
    if (!ids.has(u.blocco)) E(`${u.id}: blocco "${u.blocco}" inesistente`);
    else if (!bl.find((b) => b.id === u.blocco).unita?.includes(u.id)) E(`${u.id}: non è nell'elenco "unita" del blocco ${u.blocco}`);
    if (!Array.isArray(u.pagine) || u.pagine[0] !== cu + 1) E(`${u.id}: comincia a p. ${u.pagine?.[0]}, atteso ${cu + 1}`);
    cu = u.pagine?.[1] ?? cu;
    const b = bl.find((x) => x.id === u.blocco);
    if (b && (u.pagine[0] < b.pagine[0] || u.pagine[1] > b.pagine[1])) E(`${u.id}: pagine ${u.pagine.join('–')} fuori dal blocco ${b.id}`);
    if (nRange(u.pagine) > 16 || nRange(u.pagine) < 4) A(`${u.id}: ${nRange(u.pagine)} pagine (di norma 6–14)`);
    let cl = u.pagine?.[0] - 1;
    (u.lezioni ?? []).forEach((l, k) => {
      if (l.id !== `${u.id}-l${k + 1}`) E(`${u.id}: lezione ${k + 1} con id "${l.id}"`);
      lezioni.add(l.id);
      if (!Array.isArray(l.pagine) || l.pagine[0] !== cl + 1) E(`${l.id}: comincia a p. ${l.pagine?.[0]}, attesa ${cl + 1}`);
      cl = l.pagine?.[1] ?? cl;
      if (nRange(l.pagine) > S.paginePerLezione[1]) E(`${l.id}: ${nRange(l.pagine)} pagine (massimo ${S.paginePerLezione[1]})`);
      if (!l.titolo) E(`${l.id}: manca il titolo`);
    });
    if (!u.lezioni?.length) E(`${u.id}: nessuna lezione`);
    else if (cl !== u.pagine[1]) E(`${u.id}: le lezioni finiscono a p. ${cl}, l'unità a p. ${u.pagine[1]}`);
  });
  if (N && cu !== N) E(`le unità finiscono a p. ${cu}, l'ossatura ha ${N} pagine`);
  M('blocchi', bl.length); M('unita', piano.unita?.length ?? 0); M('lezioni', lezioni.size);
  // voci
  sez('voci del piano');
  const nomi = new Map();
  for (const v of piano.voci ?? []) {
    const w = `voce ${v.id}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v.id ?? '')) E(`${w}: id non valido`);
    if (!v.nome) E(`${w}: manca il nome`);
    if (!TIPI_CONCETTO.includes(v.tipo)) E(`${w}: tipo "${v.tipo}" non valido`);
    if (!ids.has(v.blocco)) E(`${w}: blocco "${v.blocco}" inesistente`);
    if (v.unita && bloccoDiUnita.get(v.unita) !== v.blocco) E(`${w}: l'unità ${v.unita} non è del blocco ${v.blocco}`);
    const t = TSV.get(v.id);
    if (t && !t.nomi.has(norm(v.nome)) && !v.riuso) E(`${w}: l'id esiste nel 1° anno come «${t.nome}» (${t.materie}): stesso istituto → "riuso" e stesso nome; altrimenti id diverso con suffisso di ambito`);
    if (t && v.riuso && !t.materie.split(',').map((x) => x.trim()).includes(v.riuso)) A(`${w}: "riuso": "${v.riuso}", ma nel 1° anno è in ${t.materie}`);
    if (!t && v.riuso) E(`${w}: "riuso" indicato ma l'id non esiste nel 1° anno`);
    const altro = TSVnome.get(norm(v.nome));
    if (altro && altro !== v.id && !v.nota) A(`${w}: «${v.nome}» esiste nel 1° anno con id ${altro} (riusalo, o spiega in "nota" perché è un'altra cosa)`);
    if (nomi.has(norm(v.nome))) E(`${w}: stesso nome di ${nomi.get(norm(v.nome))}`); else nomi.set(norm(v.nome), v.id);
  }
  if ((piano.voci ?? []).length !== pianoVoci.size) E('id di voce ripetuti nel piano');
  for (const b of bl) {
    const nv = (piano.voci ?? []).filter((v) => v.blocco === b.id).length;
    const nl = (piano.unita ?? []).filter((u) => u.blocco === b.id).reduce((a, u) => a + (u.lezioni?.length ?? 0), 0);
    if (nl && (nv / nl < 4 || nv / nl > 10)) A(`${b.id}: ${nv} voci per ${nl} lezioni (obiettivo 5–7 per lezione)`);
  }
  M('voci', pianoVoci.size); M('riusate', (piano.voci ?? []).filter((v) => v.riuso).length);
  // altre materie nuove con lo stesso id e un altro nome
  for (const d of fs.readdirSync(R, { withFileTypes: true })) {
    const f = path.join(R, d.name, '00 - Appunti e fonti', 'lavoro', 'piano.json');
    if (!d.isDirectory() || d.name === nomeCartella || !fs.existsSync(f)) continue;
    try { for (const v of leggi(f).voci ?? []) { const mia = pianoVoci.get(v.id); if (mia && norm(mia.nome) !== norm(v.nome)) A(`voce ${v.id}: in ${d.name.trim()} si chiama «${v.nome}», qui «${mia.nome}»`); } } catch { /* piano altrui illeggibile */ }
  }
  // tracce, fonti d'esame, aggiornamenti, classi
  sez('tracce, aggiornamenti, classi');
  const fontiE = new Set();
  for (const f of piano.fontiEsame ?? []) {
    fontiE.add(f.id);
    if (!f.docente || /prof/i.test(f.docente)) E(`fonte d'esame ${f.id}: "docente" = nome e cognome, senza «prof.»`);
    for (const c of f.corsi ?? []) if (!CORSI.includes(c)) E(`fonte d'esame ${f.id}: corso "${c}" non ammesso (${CORSI.join(', ')})`);
    if (!f.corsi?.length) E(`fonte d'esame ${f.id}: "corsi" vuoto`);
  }
  const vistiT = new Set();
  for (const t of piano.tracce ?? []) {
    const w = `traccia ${t.id}`;
    if (!new RegExp(`^esame-${t.fonte}-\\d{2,3}$`).test(t.id ?? '')) E(`${w}: id atteso "esame-${t.fonte}-NN"`);
    if (vistiT.has(t.id)) E(`${w}: ripetuta`); vistiT.add(t.id);
    if (!fontiE.has(t.fonte)) E(`${w}: fonte "${t.fonte}" non in fontiEsame`);
    if (!t.testo) E(`${w}: manca il testo`);
    if (t.senzaFonte) { if (!t.nota) E(`${w}: senzaFonte senza "nota"`); continue; }
    if (!t.lezioni?.length) E(`${w}: senza lezioni (o "senzaFonte": true con "nota")`);
    for (const l of t.lezioni ?? []) if (!lezioni.has(l)) E(`${w}: lezione ${l} inesistente nel piano`);
    if (!ids.has(t.blocco)) E(`${w}: blocco "${t.blocco}" inesistente`);
    for (const c of t.concetti ?? []) if (!pianoVoci.has(c)) E(`${w}: voce ${c} non nel piano`);
    if (!t.concetti?.length) E(`${w}: senza "concetti"`);
  }
  M('tracce', (piano.tracce ?? []).length); M('senzaFonte', (piano.tracce ?? []).filter((t) => t.senzaFonte).length);
  for (const a of piano.aggiornamenti ?? []) {
    const w = `aggiornamento ${a.id}`;
    if (!/^agg-\d{2,3}$/.test(a.id ?? '')) E(`${w}: id atteso "agg-NN"`);
    if (!ids.has(a.blocco)) E(`${w}: blocco "${a.blocco}" inesistente`);
    if (!a.tema || !a.oggi) E(`${w}: servono "tema" e "oggi"`);
    if (!/^https:\/\//.test(a.fonte?.url ?? '')) E(`${w}: serve "fonte": { titolo, url } su una fonte ufficiale`);
  }
  M('aggiornamenti', (piano.aggiornamenti ?? []).length);
  const classi = Object.keys(piano.classi ?? {});
  if (!classi.length) E('"classi" vuoto');
  for (const c of classi) if (!CORSI.includes(c)) E(`classe "${c}" non ammessa (${CORSI.join(', ')})`);
  // materia.json
  sez('materia.json');
  const mj = leggi(path.join(CONT, 'materia.json'), null);
  if (!mj) E('manca 05 - Contenuti/materia.json');
  else {
    for (const k of ['nome', 'breve', 'manuale', 'fonte', 'colore']) if (!mj[k]) E(`materia.json: manca "${k}"`);
    if (mj.fonte && mj.fonte.pagine !== N) E(`materia.json: fonte.pagine ${mj.fonte?.pagine}, l'ossatura ne ha ${N}`);
    if (mj.fonte && mj.fonte.file !== 'Testo IURIS') E('materia.json: fonte.file deve essere "Testo IURIS"');
    if (DATI.test(JSON.stringify(mj))) E('materia.json contiene dati personali');
    controllaColore(mj.colore);
  }
}
function controllaColore(colore) {
  if (!/^#[0-9a-f]{6}$/i.test(colore ?? '')) { E(`colore "${colore}" non valido (#rrggbb)`); return; }
  const usati = [];
  for (const d of fs.readdirSync(R, { withFileTypes: true })) {
    const f = path.join(R, d.name, '05 - Contenuti', 'materia.json');
    if (d.isDirectory() && d.name !== nomeCartella && fs.existsSync(f)) { try { const c = leggi(f).colore; if (c) usati.push([c.toLowerCase(), d.name.trim()]); } catch { /* */ } }
  }
  try { for (const m of fs.readFileSync(path.join(R, 'studio/src/data/corsi.ts'), 'utf8').matchAll(/#[0-9a-fA-F]{6}/g)) usati.push([m[0].toLowerCase(), 'corsi.ts']); } catch { /* */ }
  const doppio = usati.find(([c]) => c === colore.toLowerCase());
  if (doppio) E(`colore ${colore} già usato (${doppio[1]})`);
}

// ================= CONTROLLI DI BLOCCO =================
const vociDiBlocco = () => { // voci definite nelle unità selezionate (prima definizione)
  const m = new Map(); for (const u of unitaSel) for (const c of u.concetti ?? []) if (!m.has(c.id)) m.set(c.id, { c, unita: u.id }); return m;
};
const lezioniSel = () => unitaSel.flatMap((u) => (u.lezioni ?? []).map((l) => ({ ...l, unita: u.id })));
const domandeSel = () => unitaSel.flatMap((u) => (u.domande ?? []).map((q) => ({ ...q, unita: u.id })));
const testoDomanda = (q) => [q.domanda, q.risposta, q.affermazione, q.testo, q.spiegazione, q.traccia, q.consegna, ...(q.opzioni ?? []), ...(q.elementi ?? []), ...(q.coppie ?? []).flat(), ...(q.punti ?? []).map((p) => p.testo)].filter((x) => typeof x === 'string').join(' · ');

function controllaFormato() {
  sez('formato');
  const noti = new Set([...(fs.existsSync(CONT) ? idsNoti(CONT) : []), ...pianoVoci.keys()]);
  let nErr = 0, nAvv = 0;
  for (const id of idsUnitaBlocco) {
    const u = unitaTutte.get(id);
    if (!u) { E(`manca ${id}.json in 05 - Contenuti`); continue; }
    const { errors, warns } = validateUnit(u, `${id}.json`, noti);
    nErr += errors.length; nAvv += warns.length;
    for (const e of errors) E(`${id}: ${e}`);
    for (const w of warns) if (!/poche domande|sintesi corta|meglio spezzarla|non coperte/.test(w)) A(`${id} (validatore): ${w}`);
    const pu = piano?.unita?.find((x) => x.id === id);
    if (pu) {
      if (JSON.stringify(pu.pagine) !== JSON.stringify(u.pagine)) E(`${id}: pagine ${JSON.stringify(u.pagine)}, nel piano ${JSON.stringify(pu.pagine)}`);
      if (u.ordine !== pu.ordine) E(`${id}: ordine ${u.ordine}, nel piano ${pu.ordine}`);
      const lp = (pu.lezioni ?? []).map((l) => l.id).join(','), lu = (u.lezioni ?? []).map((l) => l.id).join(',');
      if (lp !== lu) A(`${id}: lezioni ${lu}, nel piano ${lp} (va detto nel resoconto)`);
    }
    if (!testoNR(u).trim()) E(`${id}: manca noteRedazione`);
    if (u.note && /\bpp?\.\s*\d|http|refus|appunti|dispensa|riassunto|\[\[/i.test(u.note)) E(`${id}: "note" è un avviso «Da sapere» per chi studia: niente pagine, link, refusi o riferimenti alla fonte`);
    else if (u.note && u.note.length > 400) A(`${id}: "note" di ${u.note.length} caratteri (1–2 frasi brevi)`);
    // copertura delle pagine dell'unità
    let c = u.pagine?.[0] - 1;
    for (const l of u.lezioni ?? []) { if (l.pagine?.[0] !== c + 1) E(`${l.id}: comincia a p. ${l.pagine?.[0]}, attesa ${c + 1} (lezioni contigue, senza buchi né sovrapposizioni)`); c = l.pagine?.[1]; }
    if (u.pagine && c !== u.pagine[1]) E(`${id}: le lezioni finiscono a p. ${c}, l'unità a p. ${u.pagine[1]}`);
  }
  M('unita', unitaSel.length); M('erroriValidatore', nErr); M('avvisiValidatore', nAvv);
}

function controllaIuris(file, pagine, completo) {
  sez('testo IURIS');
  if (!fs.existsSync(file)) { E(`manca ${path.relative(R, file)}`); return null; }
  const t = pagineTesto(file);
  const [da, a] = pagine ?? [Math.min(...t.keys()), Math.max(...t.keys())];
  const attese = [...Array(a - da + 1)].map((_, i) => da + i);
  const mancano = attese.filter((p) => !t.has(p)), fuori = [...t.keys()].filter((p) => p < da || p > a);
  if (mancano.length) E(`mancano le pagine ${elenca(mancano)}`);
  if (fuori.length) E(`pagine fuori dal blocco: ${elenca(fuori)}`);
  if (t.doppie) E(`${t.doppie} pagine ripetute`);
  if (t.ordine.some((p, i) => i && p < t.ordine[i - 1])) E('pagine non in ordine');
  const grezzo = fs.readFileSync(file, 'utf8');
  if (/^(?!=== pagina \d+ ===$)=+\s*pagina/im.test(grezzo)) E('righe di pagina non esatte (formato: «=== pagina N ===»)');
  // controlla-iuris.py: originalità, riferimenti della fonte, a vuoto
  if (!fs.existsSync(FONTE)) A(`manca ${path.relative(R, FONTE)}: originalità e completezza non controllate`);
  else {
    const args = [path.join(R, 'piani/strumenti/controlla-iuris.py'), file, `--fonte=${FONTE}`, `--extra=${fs.existsSync(EXTRA) ? EXTRA : FONTE}`, '--json', '--rigoroso'];
    const r = spawnSync('/usr/bin/python3', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    let righe = [];
    try { righe = JSON.parse(r.stdout); } catch { E(`controlla-iuris.py non ha risposto: ${(r.stdout || r.stderr).slice(0, 200)}`); }
    const conErr = righe.filter((x) => x.errori.length);
    for (const x of conErr) E(`p. ${x.pagina}: ${x.errori.join(' | ')}`);
    const tot = righe.reduce((s, x) => s + x.parole, 0), tf = righe.reduce((s, x) => s + (x.senzaFonte ? 0 : x.paroleFonte), 0);
    const cit = righe.reduce((s, x) => s + (x.citazioni ?? 0), 0);
    M('pagine', righe.length); M('parole', tot); M('paroleFonte', tf); M('rapporto', tf ? +(tot / tf).toFixed(2) : null); M('citazioni', tot ? pct(cit / tot) : '0%');
    if (tf && tot / tf < S.iurisRapporto[0]) E(`testo IURIS ${tot} parole per ${tf} di fonte (${(tot / tf).toFixed(2)}×): la riscrittura è ~1:1, minimo ${S.iurisRapporto[0]}×`);
    if (tf && tot / tf > S.iurisRapporto[1]) A(`testo IURIS ${(tot / tf).toFixed(2)}× la fonte: verificare che non sia gonfiato`);
    if (tot && cit / tot > 0.05) A(`citazioni tra «…» = ${pct(cit / tot)} del testo (massimo consigliato 5%)`);
    const corte = righe.filter((x) => !x.senzaFonte && x.paroleFonte > 150 && x.parole / x.paroleFonte < 0.7).map((x) => x.pagina);
    if (corte.length) A(`pagine molto più corte della fonte (< 0,7×): ${elenca(corte, 10)}`);
  }
  // regole d'impaginazione (estrazione degli Originali)
  const brevi = [], lunghi = [], numerici = [], spezzate = [], trattini = [], forma = [], secoli = [], art = [], dati = [], link = [];
  for (const [p, testo] of t) {
    const righe = testo.split('\n').map((x) => x.trim()).filter(Boolean);
    for (const r of righe) {
      if (/^\|/.test(r)) continue;
      if (/^- /.test(r)) trattini.push(p);
      if (/^\d{1,2} /.test(r) || /^> /.test(r)) numerici.push(p);
      if (!/^(#|•|\*\*|\|)/.test(r) && W(r) <= 12 && /^[A-ZÀ-Ý]/.test(r) && !/[.!?:;»)”"…]$/.test(r)) brevi.push(`p. ${p} «${r.slice(0, 40)}»`);
      if (!/^#/.test(r) && W(r) > 200) lunghi.push(p);
    }
    const ultima = righe.filter((r) => !/^#/.test(r)).at(-1);
    if (ultima && !/^\|/.test(ultima) && !/[.!?»)”"…]$/.test(ultima)) spezzate.push(p);
    const s = secoloSenzaEra(testo); if (s) secoli.push(`p. ${p} «${s}»`);
    const f = testo.match(RIMANDI); if (f) forma.push(`p. ${p} «${f[0]}»`);
    for (const x of articoliSenzaSigla(testo)) art.push(`p. ${p} «${x}»`);
    if (DATI.test(testo)) dati.push(p);
    if (/\[\[/.test(testo)) link.push(p);
  }
  if (brevi.length) E(`righe brevi senza punto finale (diventano titoli nell'Originale): ${elenca(brevi, 4)}`);
  if (lunghi.length) E(`capoversi oltre 200 parole alle pp. ${elenca(lunghi)}`);
  if (numerici.length) E(`capoversi che cominciano con un numero di 1–2 cifre o «> » alle pp. ${elenca(numerici)}`);
  if (spezzate.length) E(`pagine che finiscono a metà frase (mai spezzare una frase tra due pagine): ${elenca(spezzate)}`);
  if (trattini.length) E(`elenchi con «- » alle pp. ${elenca(trattini)} (usare «• »)`);
  if (forma.length) E(`riferimenti alla fonte o diario di lezione: ${elenca(forma, 4)}`);
  if (secoli.length) E(`secoli senza era: ${elenca(secoli, 4)}`);
  if (art.length) E(`articoli senza sigla: ${elenca(art, 4)}`);
  if (dati.length) E(`dati personali o intestazioni alle pp. ${elenca(dati)}`);
  if (link.length) E(`collegamenti [[…]] nel testo IURIS alle pp. ${elenca(link)} (li mette l'app)`);
  // le lezioni cominciano su una pagina che si apre con un titolo
  for (const l of lezioniSel()) {
    const p0 = t.get(l.pagine?.[0]); if (p0 == null) continue;
    const prima = p0.split('\n').map((x) => x.trim()).find(Boolean) ?? '';
    if (!/^#{2,3} /.test(prima)) E(`${l.id}: la p. ${l.pagine[0]} non si apre con un titolo ## o ### (ogni lezione comincia su un titolo)`);
    const prec = t.get(l.pagine[0] - 1);
    const fine = prec?.split('\n').map((x) => x.trim()).filter(Boolean).at(-1) ?? '';
    if (/:$/.test(fine)) E(`${l.id}: la pagina precedente finisce con «:»`);
  }
  return t;
}

function controllaSintesi(iuris) {
  sez('sintesi');
  const lz = lezioniSel();
  if (!lz.length) { E('nessuna lezione'); return; }
  const parole = [], rapporti = [];
  let nLink = 0, nParole = 0, conTabella = 0, totIuris = 0;
  for (const l of lz) {
    const s = l.sintesi ?? '', n = W(pulisci(s)); parole.push(n); nParole += n; nLink += links(s).length;
    const np = nRange(l.pagine);
    if (np > S.paginePerLezione[1]) E(`${l.id}: ${np} pagine (massimo ${S.paginePerLezione[1]})`);
    else if (np < S.paginePerLezione[0]) A(`${l.id}: una pagina sola (di norma 2–6)`);
    if (n < S.sintesiMin) E(`${l.id}: sintesi di ${n} parole (minimo ${S.sintesiMin})`);
    if (iuris?.size) {
      let pi = 0; for (let p = l.pagine[0]; p <= l.pagine[1]; p++) pi += W(iuris.get(p));
      totIuris += pi;
      if (pi && n / pi < S.rapportoLezione) E(`${l.id}: sintesi ${n} parole per ${pi} di testo IURIS (${(n / pi).toFixed(2)}, minimo ${S.rapportoLezione})`);
      if (pi) rapporti.push(n / pi);
    }
    const tit = (s.match(/^###\s/gm) ?? []).length;
    if (tit < S.titoletti[0]) E(`${l.id}: ${tit} titoletti ### (minimo ${S.titoletti[0]}, di norma 5–7)`); else if (tit < S.titoletti[1]) A(`${l.id}: ${tit} titoletti ###`);
    if (/^\|.*\|\s*$/m.test(s)) conTabella++;
    if (n && links(s).length / n * 100 < 1.5) A(`${l.id}: ${(links(s).length / n * 100).toFixed(1)} collegamenti ogni 100 parole`);
    const pk = l.puntiChiave?.length ?? 0, me = l.memoria?.length ?? 0;
    if (pk < S.puntiChiave[0] || pk > S.puntiChiave[1]) E(`${l.id}: ${pk} puntiChiave (6–9)`); else if (pk < 6 || pk > 9) A(`${l.id}: ${pk} puntiChiave (6–9)`);
    if (me < S.memoria[0] || me > S.memoria[1]) E(`${l.id}: ${me} voci di memoria (5–8)`); else if (me < 5 || me > 8) A(`${l.id}: ${me} voci di memoria (5–8)`);
    const nc = l.concetti?.length ?? 0; if (nc < 4 || nc > 16) A(`${l.id}: ${nc} voci nella lezione (5–15)`);
    if (!Number.isInteger(l.minuti)) E(`${l.id}: manca "minuti"`);
    const tutto = [s, ...(l.puntiChiave ?? []), ...(l.memoria ?? []).flatMap((m) => [m.voce, m.dettaglio])].join('\n');
    const r = pulisci(tutto).match(RIMANDI); if (r) E(`${l.id}: rimando al materiale o al corso («${r[0]}»)`);
    const id = pulisci(tutto).match(ID_INTERNI); if (id) E(`${l.id}: id interno nel testo («${id[0]}»): rimandi con numero d'unità e titolo`);
    const sec = secoloSenzaEra(pulisci(tutto)); if (sec) E(`${l.id}: secolo senza era («${sec}»)`);
    const art = articoliSenzaSigla(pulisci(tutto)); if (art.length) E(`${l.id}: articoli senza sigla: ${elenca(art.map((x) => `«${x}»`), 3)}`);
    if (/[→⇒]|\s->\s/.test(s.split('\n').filter((r) => !r.trim().startsWith('|')).join('\n'))) E(`${l.id}: frecce nella sintesi (frasi complete, niente stile da appunti)`);
  }
  M('lezioni', lz.length); M('sintesiMediana', med(parole)); M('sintesiMin', Math.min(...parole));
  M('link100', +(100 * nLink / Math.max(1, nParole)).toFixed(2)); M('tabelle', pct(conTabella / lz.length));
  if (totIuris) M('rapporto', +(nParole / totIuris).toFixed(2));
  if (med(parole) < S.sintesiMediana) E(`sintesi: mediana ${med(parole)} parole per lezione (minimo ${S.sintesiMediana})`);
  if (totIuris && nParole / totIuris < S.rapportoBlocco) E(`sintesi = ${(nParole / totIuris).toFixed(2)} delle parole del testo IURIS (minimo ${S.rapportoBlocco})`);
  if (!iuris?.size) A('testo IURIS non disponibile: rapporto sintesi/testo non misurato');
  if (100 * nLink / Math.max(1, nParole) < S.link100) E(`collegamenti [[…]]: ${(100 * nLink / nParole).toFixed(2)} ogni 100 parole (minimo ${S.link100})`);
  if (conTabella / lz.length < S.tabelle) E(`tabelle in ${pct(conTabella / lz.length)} delle lezioni (minimo 80%)`);
}

function controllaVoci() {
  sez('voci e relazioni');
  const mie = vociDiBlocco();
  const defs = [];
  const tuttiNomi = new Map([...definite].map(([id, d]) => [norm(d[0].c.nome), id]));
  for (const v of pianoVoci.values()) if (!tuttiNomi.has(norm(v.nome))) tuttiNomi.set(norm(v.nome), v.id);
  const inLezione = new Set(lezioniSel().flatMap((l) => l.concetti ?? []));
  const inDomanda = new Set(domandeSel().flatMap((q) => q.concetti ?? []));
  for (const [id, { c, unita }] of mie) {
    const w = `${unita} voce ${id}`;
    const n = W(pulisci(c.definizione)); defs.push(n);
    if (n < S.defMin) E(`${w}: definizione di ${n} parole (minimo ${S.defMin}, mediana ≥ ${S.defMediana[genere]})`); else if (n < 60) A(`${w}: definizione di ${n} parole`);
    if (/^(citat|negli appunti|nel testo|il testo|nel corso|secondo gli appunti|come visto)/i.test(pulisci(c.definizione).trim())) E(`${w}: la definizione deve cominciare dicendo che cos'è la voce`);
    if ((c.breve ?? '').length > S.breveMax[1]) E(`${w}: breve di ${c.breve.length} caratteri (≤ 140)`); else if ((c.breve ?? '').length > S.breveMax[0]) A(`${w}: breve di ${c.breve.length} caratteri (≤ 140)`);
    const sec = secoloSenzaEra(pulisci(`${c.breve} ${c.definizione}`)); if (sec) E(`${w}: secolo senza era («${sec}»)`);
    const art = articoliSenzaSigla(pulisci(`${c.breve} ${c.definizione}`)); if (art.length) E(`${w}: articoli senza sigla: ${elenca(art.map((x) => `«${x}»`), 3)}`);
    const r = pulisci(c.definizione).match(RIMANDI); if (r) E(`${w}: rimando al materiale («${r[0]}»)`);
    if (!inLezione.has(id)) E(`${w}: non è nei "concetti" di nessuna lezione`);
    if (!inDomanda.has(id) && !vociSec.has(id)) E(`${w}: nessuna domanda la cita nei "concetti"`);
    for (const al of c.alias ?? []) { const altro = tuttiNomi.get(norm(al)); if (altro && altro !== id) E(`${w}: l'alias «${al}» è il nome di ${altro}`); }
    // piano e id
    const pv = pianoVoci.get(id);
    if (piano && !pv) A(`${w}: voce nuova, non nel piano (va nel resoconto; controllato che non esista già?)`);
    if (pv) {
      if (BLOCCO && pv.blocco !== BLOCCO) E(`${w}: la definisce il blocco ${pv.blocco} (qui va solo citata)`);
      if (norm(pv.nome) !== norm(c.nome)) E(`${w}: nome «${c.nome}», nel piano «${pv.nome}»`);
      if (pv.tipo !== c.tipo) E(`${w}: tipo ${c.tipo}, nel piano ${pv.tipo}`);
    }
    const t = TSV.get(id);
    if (t && !t.nomi.has(norm(c.nome)) && !pv?.riuso) E(`${w}: id del 1° anno con un altro significato («${t.nome}», ${t.materie}): usare un id con suffisso di ambito`);
    const altro = TSVnome.get(norm(c.nome)); if (altro && altro !== id && !pv) A(`${w}: «${c.nome}» esiste nel 1° anno come ${altro}`);
    if ((definite.get(id) ?? []).filter((d) => d.unita !== unita).length) A(`${w}: definita anche in ${definite.get(id).filter((d) => d.unita !== unita).map((d) => d.unita).join(', ')} (una voce, una definizione)`);
  }
  M('voci', mie.size); M('definizioneMediana', med(defs));
  if (defs.length && med(defs) < S.defMediana[genere]) E(`definizioni: mediana ${med(defs)} parole (minimo ${S.defMediana[genere]} per una materia ${genere})`);
  // relazioni
  const rel = unitaSel.flatMap((u) => (u.relazioni ?? []).map((r) => ({ ...r, unita: u.id })));
  const coppieMateria = new Map();
  for (const [uid, u] of unitaTutte) for (const r of u.relazioni ?? []) { const k = [r.da, r.a].sort().join('|'); (coppieMateria.get(k) ?? coppieMateria.set(k, []).get(k)).push(uid); }
  const grado = new Map();
  for (const r of rel) {
    const w = `${r.unita}: ${r.da} → ${r.a}`;
    if (!r.etichetta) E(`${w}: manca l'etichetta`); else if (r.etichetta.length > S.etichettaMax) E(`${w}: etichetta lunga («${r.etichetta}», ≤ ${S.etichettaMax})`);
    if (!TIPI_REL.includes(r.tipo)) E(`${w}: tipo ${r.tipo}`);
    for (const x of [r.da, r.a]) grado.set(x, (grado.get(x) ?? 0) + 1);
    const k = [r.da, r.a].sort().join('|');
    if (coppieMateria.get(k).length > 1 && coppieMateria.get(k)[0] === r.unita) E(`${w}: coppia collegata più volte (${coppieMateria.get(k).join(', ')}): una relazione per coppia`);
  }
  for (const u of unitaSel) { const n = (u.relazioni ?? []).length, g = (u.relazioni ?? []).filter((r) => r.tipo === 'collegato').length; if (n && g / n > S.collegatoMax) A(`${u.id}: ${pct(g / n)} delle relazioni di tipo «collegato» (≤ 25%)`); }
  const isolate = [...mie.keys()].filter((id) => !grado.has(id));
  if (isolate.length) E(`voci senza relazioni: ${elenca(isolate)}`);
  const rv = rel.length / Math.max(1, mie.size);
  M('relazioni', rel.length); M('relazioniPerVoce', +rv.toFixed(2));
  if (mie.size && rv < S.relVoceBlocco) E(`${rel.length} relazioni per ${mie.size} voci (${rv.toFixed(2)} per voce, minimo ${S.relVoceBlocco})`);
}

function controllaId() {
  sez('id');
  const noti = new Set([...definite.keys(), ...pianoVoci.keys()]);
  const cit = new Map();
  const cita = (id, dove) => { if (!noti.has(id) && !cit.has(id)) cit.set(id, dove); };
  const nodi = (n, u) => { if (n?.concetto) cita(n.concetto, `${u} mappa`); for (const f of n?.figli ?? []) nodi(f, u); };
  for (const u of unitaSel) {
    for (const l of u.lezioni ?? []) { for (const id of [...(l.concetti ?? []), ...links(l.sintesi)]) cita(id, l.id); }
    for (const c of u.concetti ?? []) for (const id of links(c.definizione)) cita(id, `${u.id} voce ${c.id}`);
    for (const r of u.relazioni ?? []) { cita(r.da, `${u.id} relazione`); cita(r.a, `${u.id} relazione`); }
    for (const e of u.eventi ?? []) for (const id of e.concetti ?? []) cita(id, e.id);
    for (const q of u.domande ?? []) { for (const id of [...(q.concetti ?? []), ...links(q.traccia)]) cita(id, q.id); }
    nodi(u.mappa, u.id);
  }
  for (const [id, dove] of cit) E(`${id} (${dove}): né definito nella materia né nel piano`);
  if (!piano) A('senza piano.json: proprietà delle voci e aggiornamenti non controllati');
  // aggiornamenti del piano annotati nelle noteRedazione
  for (const a of (piano?.aggiornamenti ?? []).filter((x) => !BLOCCO || x.blocco === BLOCCO)) {
    if (!unitaSel.some((u) => testoNR(u).includes(a.id))) E(`${a.id} (${a.tema}): non citato nella noteRedazione di nessuna unità del blocco`);
  }
  M('citatiNonNoti', cit.size);
}

function controllaDomande() {
  sez('domande');
  const lz = lezioniSel(), dom = domandeSel();
  if (!programma) E(`manca ${path.relative(R, programmaFile)} (essenziali, facoltative, vociSecondarie, dateSecondarie del blocco)`);
  const perLez = new Map(lz.map((l) => [l.id, []]));
  for (const q of dom) perLez.get(q.lezione)?.push(q);
  const conta = {};
  for (const [lid, qs] of perLez) {
    const rip = qs.filter((q) => !facoltative.has(q.id));
    if (qs.length < S.domandeLezione[0]) E(`${lid}: ${qs.length} domande (13–15, mai sotto 12)`); else if (qs.length > S.domandeLezione[1] + 2) A(`${lid}: ${qs.length} domande (13–15)`);
    if (programma && rip.length < S.ripassoLezione) E(`${lid}: ${rip.length} domande nel ripasso (minimo ${S.ripassoLezione})`);
    const t = (x) => qs.filter((q) => q.tipo === x).length;
    const manca = Object.entries(S.minTipo).filter(([k, n]) => t(k) < n).map(([k, n]) => `${k} ${t(k)}/${n}`);
    if (manca.length) E(`${lid}: pochi tipi (${manca.join(', ')})`);
    if (t('flashcard') < 5) A(`${lid}: ${t('flashcard')} flashcard (5–6)`);
    const ess = qs.filter((q) => essenziali.has(q.id)).length;
    if (programma && ess < 3) E(`${lid}: ${ess} essenziali in programma (4–5)`); else if (programma && (ess < 4 || ess > 6)) A(`${lid}: ${ess} essenziali (4–5)`);
    const fac = qs.filter((q) => facoltative.has(q.id)).length; if (fac > 3) A(`${lid}: ${fac} facoltative (al massimo 2–3)`);
    const visti = new Set(); for (const q of qs) { const k = norm(q.domanda ?? q.affermazione ?? q.testo ?? q.consegna); if (visti.has(k)) E(`${q.id}: doppione di un'altra domanda della lezione`); visti.add(k); }
  }
  for (const u of unitaSel) {
    const rip = (u.domande ?? []).filter((q) => !facoltative.has(q.id));
    const t = (x) => (u.domande ?? []).filter((q) => q.tipo === x).length;
    if (t('ordina') < 1) E(`${u.id}: nessuna «ordina»`); if (t('abbina') < 1) E(`${u.id}: nessuna «abbina»`); else if (t('abbina') < 2) A(`${u.id}: una sola «abbina» (2 per unità)`);
    const vf = rip.filter((q) => q.tipo === 'verofalso'), f = vf.filter((q) => q.vero === false).length;
    if (vf.length && Math.abs(f - vf.length / 2) > Math.max(1, 0.1 * vf.length)) E(`${u.id}: ${f} vero/falso falsi su ${vf.length} (circa metà)`);
    const mu = rip.filter((q) => q.tipo === 'multipla' && q.opzioni?.length >= 3);
    const lunga = mu.filter((q) => { const l = q.opzioni.map((o) => o.length); return l[q.corretta] === Math.max(...l); }).length;
    if (mu.length && lunga / mu.length > S.giustaLunga) E(`${u.id}: la giusta è la più lunga in ${lunga} multiple su ${mu.length} (≤ 40%)`);
    const pos = {}; for (const q of mu) pos[q.corretta] = (pos[q.corretta] ?? 0) + 1;
    if (mu.length >= 4 && Math.max(...Object.values(pos)) / mu.length > 0.5) A(`${u.id}: risposta giusta delle multiple quasi sempre nella stessa posizione`);
  }
  const L = { fl: [], ap: [], mu: [], vf: [] }, livelli = {};
  for (const q of dom) {
    const w = q.id, EL = facoltative.has(q.id) ? A : E; // le lunghezze minime valgono per le domande del ripasso
    conta[q.tipo] = (conta[q.tipo] ?? 0) + 1; livelli[q.livello] = (livelli[q.livello] ?? 0) + 1;
    if (!q.pagine) E(`${w}: manca "pagine"`);
    if (!q.concetti?.length) E(`${w}: mancano i "concetti"`);
    const tx = pulisci(testoDomanda(q));
    const r = tx.match(RIMANDI); if (r) E(`${w}: rimando al materiale («${r[0]}»)`);
    const idi = tx.match(ID_INTERNI); if (idi) E(`${w}: id interno («${idi[0]}»)`);
    const sec = secoloSenzaEra(tx); if (sec) E(`${w}: secolo senza era («${sec}»)`);
    const art = articoliSenzaSigla(tx); if (art.length) E(`${w}: articoli senza sigla: ${elenca(art.map((x) => `«${x}»`), 2)}`);
    if (/\bpp?\.\s*\d/.test(tx)) E(`${w}: numero di pagina nel testo`);
    switch (q.tipo) {
      case 'flashcard': {
        const d = W(q.domanda), a = W(q.risposta); if (!facoltative.has(q.id)) L.fl.push(a);
        if (d < 6) EL(`${w}: domanda di ${d} parole (12–35)`); else if (d < 10 || d > 35) A(`${w}: domanda di ${d} parole (12–35)`);
        if (a < S.flRisp[0]) EL(`${w}: risposta di ${a} parole (mai sotto ${S.flRisp[0]}, mediana ≥ ${S.flRisp[1]})`);
        if (/^(no|sì|si)\.?$/i.test((q.risposta ?? '').trim().split(/[.,;]/)[0])) A(`${w}: risposta che comincia con un sì/no secco`);
        break;
      }
      case 'multipla': {
        if (q.opzioni?.length !== 4) E(`${w}: ${q.opzioni?.length} opzioni (4)`);
        const l = (q.opzioni ?? []).map((o) => o.length), c = l[q.corretta], altre = l.filter((_, i) => i !== q.corretta);
        if (altre.length && c > Math.max(...altre) && c / (altre.reduce((a, b) => a + b, 0) / altre.length) > 1.3) E(`${w}: la giusta è la più lunga (${(c / (altre.reduce((a, b) => a + b, 0) / altre.length)).toFixed(1)}× le altre)`);
        const s = W(q.spiegazione); if (!facoltative.has(q.id)) L.mu.push(s); if (s < S.spiegMU[0]) EL(`${w}: spiegazione di ${s} parole (≥ ${S.spiegMU[1]})`);
        if ((q.opzioni ?? []).some((o) => /tutte le precedenti|nessuna delle precedenti/i.test(o))) E(`${w}: opzione «tutte/nessuna delle precedenti»`);
        break;
      }
      case 'verofalso': {
        const a = W(q.affermazione); if (a < 10 || a > 35) A(`${w}: affermazione di ${a} parole (15–25)`);
        const s = W(q.spiegazione); if (!facoltative.has(q.id)) L.vf.push(s); if (s < S.spiegVF[0]) EL(`${w}: spiegazione di ${s} parole (≥ ${S.spiegVF[1]})`);
        if (/\b(sempre|mai)\b/i.test(q.affermazione ?? '') && q.vero === false) A(`${w}: falso costruito su «sempre/mai»`);
        break;
      }
      case 'completa': {
        const b = (q.testo?.match(/\{\{/g) ?? []).length; if (b > 2) A(`${w}: ${b} lacune (meglio una sola, tecnica)`);
        if (W(q.testo) < 15) A(`${w}: frase di ${W(q.testo)} parole (25–35)`);
        if (W(q.spiegazione) < S.spiegCO) EL(`${w}: spiegazione di ${W(q.spiegazione)} parole (≥ 25)`);
        break;
      }
      case 'aperta': {
        const d = W(q.domanda), tr = W(pulisci(q.traccia)); if (!facoltative.has(q.id)) L.ap.push(tr);
        if (d < 7) EL(`${w}: domanda di ${d} parole (stile orale, 15–25)`); else if (d < 12) A(`${w}: domanda di ${d} parole (stile orale con verbo e ambito, 15–25)`);
        if (tr < S.apTraccia[0]) EL(`${w}: traccia di ${tr} parole (mai sotto ${S.apTraccia[0]}, mediana ≥ ${S.apTraccia[1]})`); else if (tr > 300) A(`${w}: traccia di ${tr} parole (120–250)`);
        const np = q.punti?.length ?? 0; if (np < 3 || np > 6) E(`${w}: ${np} punti (4–6)`); else if (np < 4) A(`${w}: 3 punti (4–6)`);
        for (const p of q.punti ?? []) { if (W(p.testo) < 5) EL(`${w}: punto «${p.testo}» troppo corto (frase verificabile di 10–14 parole)`); if ((p.chiavi ?? []).some((k) => k !== k.toLowerCase())) E(`${w}: chiavi in maiuscolo`); }
        break;
      }
      case 'ordina': {
        if (W(q.consegna) < 8) EL(`${w}: consegna di ${W(q.consegna)} parole (≥ 12: che cosa e in quale ambito)`); else if (W(q.consegna) < 12) A(`${w}: consegna di ${W(q.consegna)} parole`);
        const n = q.elementi?.length ?? 0; if (n < 4 || n > 7) E(`${w}: ${n} elementi (4–7)`);
        if ((q.elementi ?? []).some((e) => /^\s*[\d.–-]+\s*(a\.C\.|d\.C\.)?\s*$/.test(e))) E(`${w}: elementi con date nude (forma «Nome (data)»)`);
        break;
      }
      case 'abbina': {
        if (W(q.consegna) < 8) EL(`${w}: consegna di ${W(q.consegna)} parole (≥ 12)`); else if (W(q.consegna) < 12) A(`${w}: consegna di ${W(q.consegna)} parole`);
        const n = q.coppie?.length ?? 0; if (n < 4 || n > 6) E(`${w}: ${n} coppie (4–6)`);
        break;
      }
      default: break;
    }
  }
  if (L.fl.length && med(L.fl) < S.flRisp[1]) E(`flashcard: risposta mediana ${med(L.fl)} parole (≥ ${S.flRisp[1]})`);
  if (L.ap.length && med(L.ap) < S.apTraccia[1]) E(`aperte: traccia mediana ${med(L.ap)} parole (≥ ${S.apTraccia[1]})`);
  if (L.mu.length && med(L.mu) < S.spiegMU[1]) A(`multiple: spiegazione mediana ${med(L.mu)} parole (≥ ${S.spiegMU[1]})`);
  if (L.vf.length && med(L.vf) < S.spiegVF[1]) A(`vero/falso: spiegazione mediana ${med(L.vf)} parole (≥ ${S.spiegVF[1]})`);
  const nd = dom.length || 1;
  if ((livelli.base ?? 0) / nd > 0.45 || (livelli.avanzato ?? 0) / nd < 0.08) A(`livelli: base ${pct((livelli.base ?? 0) / nd)}, medio ${pct((livelli.medio ?? 0) / nd)}, avanzato ${pct((livelli.avanzato ?? 0) / nd)} (≈ 30/50–55/15–20)`);
  // programma del blocco
  const idsDom = new Set(dom.map((q) => q.id));
  if (programma && STADIO !== 'chiusura' && !opz.programma) for (const id of [...facoltative, ...essenziali]) if (!idsDom.has(id)) E(`programma: ${id} non è una domanda del blocco`);
  for (const q of dom) if (q.esame && facoltative.has(q.id)) E(`${q.id}: domanda d'esame tra le facoltative`);
  // tracce d'esame del blocco
  const lezBlocco = new Set(lz.map((l) => l.id));
  const fontiE = new Set((piano?.fontiEsame ?? []).map((f) => f.id));
  for (const q of dom) for (const f of q.esame ?? []) if (piano && !fontiE.has(f)) E(`${q.id}: "esame" cita la fonte ${f}, che non è nel piano`);
  const tracce = (piano?.tracce ?? []).filter((t) => !t.senzaFonte && (STADIO === 'chiusura' || t.blocco === BLOCCO || (t.lezioni ?? []).some((l) => lezBlocco.has(l))));
  let coperte = 0;
  for (const t of tracce) { if (domandeDellaTraccia(t, dom).length) coperte++; else E(`${t.id} «${t.testo}»: nessuna aperta con "esame": ["${t.fonte}"] in ${elenca(t.lezioni ?? [], 3)}`); }
  M('domande', dom.length); M('perLezione', +(dom.length / Math.max(1, lz.length)).toFixed(1)); M('tracce', `${coperte}/${tracce.length}`);
  M('flRisposta', med(L.fl)); M('apTraccia', med(L.ap)); M('tipi', conta);
}

function controllaEventi() {
  sez('eventi');
  const ev = unitaSel.flatMap((u) => (u.eventi ?? []).filter((e) => !e.minore && !e.doppioneDi).map((e) => ({ ...e, unita: u.id })));
  const desc = [];
  const tutti = [...unitaTutte.values()].flatMap((u) => (u.eventi ?? []).map((e) => ({ ...e, unita: u.id })));
  for (const e of ev) {
    const w = `${e.unita} ${e.id}`, n = W(pulisci(e.descrizione)); desc.push(n);
    if (n < S.evDesc[0]) E(`${w}: descrizione di ${n} parole (≥ 25: che cosa è cambiato e perché conta)`);
    if (!e.concetti?.length) E(`${w}: senza "concetti"`);
    const sec = secoloSenzaEra(`${e.titolo} ${e.data} ${e.descrizione}`); if (sec) E(`${w}: secolo senza era («${sec}»)`);
    const art = articoliSenzaSigla(e.descrizione); if (art.length) E(`${w}: articoli senza sigla`);
    if (/^(l\.|d\.lgs\.|d\.l\.|legge n\.|d\.P\.R\.)\s*\d/i.test(e.titolo ?? '')) A(`${w}: titolo «${e.titolo}»: il fatto e il suo oggetto, non il numero dell'atto`);
    for (const x of tutti) if (x.id !== e.id && x.anno === e.anno && norm(x.titolo) === norm(e.titolo) && !e.doppioneDi && !x.doppioneDi) E(`${w}: stesso fatto di ${x.id} (${x.unita})`);
    const stessi = tutti.filter((x) => x.id === e.id && x.unita !== e.unita);
    if (stessi.some((x) => x.anno !== e.anno)) E(`${w}: stesso id in ${stessi.map((x) => x.unita).join(', ')} con un altro anno`);
    else if (stessi.length && e.unita === unitaSel.find((u) => (u.eventi ?? []).some((y) => y.id === e.id))?.id) A(`${w}: ripetuto in ${stessi.map((x) => x.unita).join(', ')} (un evento, un'unità)`);
  }
  if (desc.length && med(desc) < S.evDesc[1]) A(`descrizioni degli eventi: mediana ${med(desc)} parole (≥ 25)`);
  for (const u of unitaSel) { const n = (u.eventi ?? []).length; if (n < (genere === 'positivo' ? 3 : 2)) A(`${u.id}: ${n} eventi (5–9 per unità nel diritto positivo, se le date ci sono)`); }
  // anni che tornano nella sintesi senza evento
  const anniEv = new Set(tutti.flatMap((e) => { const a = [e.anno]; if (e.annoFine) for (let y = e.anno; y <= e.annoFine && a.length < 300; y++) a.push(y); return a; }));
  const conteggio = new Map();
  for (const l of lezioniSel()) for (const m of pulisci(l.sintesi).matchAll(/(?<![\/\d]|n\.\s)\b(1[0-9]{3}|20[0-2][0-9])\b(?!\s*\/)/g)) conteggio.set(Number(m[1]), (conteggio.get(Number(m[1])) ?? 0) + 1);
  const senza = [...conteggio].filter(([y, n]) => n >= 2 && !anniEv.has(y)).map(([y]) => y).sort();
  if (senza.length) A(`anni citati due o più volte senza evento: ${elenca(senza, 10)}`);
  M('eventi', ev.length); M('descrizioneMediana', med(desc));
}

function controllaMappe(voci) {
  sez('mappe');
  const nodiTot = [];
  for (const u of unitaSel) {
    if (!u.mappa) { E(`${u.id}: manca la mappa`); continue; }
    const inMappa = new Map(); let nodi = 0, conVoce = 0, prof = 0;
    const visita = (n, liv, padre) => {
      nodi++; prof = Math.max(prof, liv);
      if ((n.testo ?? '').length > S.mappaTesto) E(`${u.id}: etichetta lunga «${n.testo}» (≤ ${S.mappaTesto})`);
      if ((n.nota ?? '').length > S.mappaNota) E(`${u.id}: nota lunga sul nodo «${n.testo}» (≤ ${S.mappaNota})`);
      if ((n.figli?.length ?? 0) > S.mappaFigli) E(`${u.id}: «${n.testo}» ha ${n.figli.length} figli (≤ ${S.mappaFigli})`);
      if (liv > S.mappaProf[1]) E(`${u.id}: «${n.testo}» al livello ${liv} (≤ 5)`);
      if (n.concetto) {
        conVoce++;
        if (!voci.has(n.concetto)) E(`${u.id}: il nodo «${n.testo}» apre ${n.concetto}, che non è né definito né nel piano`);
        if (liv > 1) inMappa.set(n.concetto, [...(inMappa.get(n.concetto) ?? []), n.testo]);
        if (liv > 1 && /( · | \/ | ↔ | → | vs )/.test(n.testo ?? '')) E(`${u.id}: «${n.testo}» elenca più cose ma apre una voce sola`);
        if (padre?.concetto === n.concetto) E(`${u.id}: «${n.testo}» ripete la voce del padre`);
      }
      for (const f of n.figli ?? []) visita(f, liv + 1, n);
    };
    visita(u.mappa, 1, null);
    nodiTot.push(nodi);
    if (prof < S.mappaProf[0]) E(`${u.id}: mappa di ${prof} livelli (3–5, di norma 5)`);
    if (nodi < S.mappaNodi[0] || nodi > S.mappaNodi[1]) A(`${u.id}: ${nodi} nodi (50–90)`);
    if (nodi && conVoce / nodi < 0.45) A(`${u.id}: ${pct(conVoce / nodi)} dei nodi apre una voce (55–65%)`);
    for (const [id, t] of inMappa) if (t.length > 1) E(`${u.id}: la voce ${id} è su ${t.length} nodi (${t.map((x) => `«${x}»`).join(', ')})`);
    const fuori = (u.concetti ?? []).filter((c) => !inMappa.has(c.id) && u.mappa.concetto !== c.id).map((c) => c.id);
    if (fuori.length) E(`${u.id}: voci dell'unità fuori dalla mappa: ${elenca(fuori)}`);
  }
  M('nodiMediana', med(nodiTot));
}

function controllaDati(files) {
  sez('dati personali');
  let riservati = [];
  try { riservati = fs.readFileSync(path.join(LAV, 'riservato.txt'), 'utf8').split('\n').map((x) => x.trim()).filter((x) => x && !x.startsWith('#') && x.length >= 4); } catch { /* facoltativo */ }
  for (const f of files) {
    if (!fs.existsSync(f)) continue;
    const t = fs.readFileSync(f, 'utf8');
    const m = t.match(DATI); if (m) E(`${path.relative(R, f)}: «${m[0]}»`);
    for (const n of riservati) if (t.toLowerCase().includes(n.toLowerCase())) E(`${path.relative(R, f)}: contiene un nome di riservato.txt`);
  }
  M('file', files.filter((f) => fs.existsSync(f)).length);
}

function controllaVerifica() {
  sez('verifica');
  const f = path.join(R, 'piani/fase-anni/resoconti', `${slug}-verifica-${BLOCCO}.md`);
  if (!fs.existsSync(f)) E(`manca il resoconto ${path.relative(R, f)}`);
  for (const u of unitaSel) if (!/verific/i.test(testoNR(u))) E(`${u.id}: noteRedazione senza la riga «Verifica (dicembre 2026): …»`);
}

function controllaOltre(vociBlocco) {
  sez('approfondimenti e schede inverse');
  const fileO = path.join(CONT, `oltre-${numBlocco(BLOCCO)}.json`);
  const noti = new Set([...definite.keys(), ...(fs.existsSync(CONT) ? idsNuoviOltre(CONT, path.basename(fileO)) : [])]);
  let o = null;
  try { o = leggi(fileO, null); } catch (e) { E(e.message); }
  if (!o) E(`manca ${path.relative(R, fileO)}`);
  else {
    const { errors, warns } = validateOltre(o, noti);
    for (const e of errors) E(`oltre: ${e}`); for (const w of warns) A(`oltre: ${w}`);
    const conOltre = new Set(o.voci.filter((v) => v.oltre).map((v) => v.id));
    const quote = [...vociBlocco].filter((id) => conOltre.has(id)).length / Math.max(1, vociBlocco.size);
    if (quote < S.oltre[genere]) E(`«oltre» per ${pct(quote)} delle voci del blocco (≥ ${pct(S.oltre[genere])})`);
    const ow = o.voci.filter((v) => v.oltre).map((v) => W(pulisci(v.oltre)));
    for (const v of o.voci) { const n = W(pulisci(v.oltre)); if (v.oltre && (n < 80 || n > 250)) A(`oltre ${v.id}: ${n} parole (100–200)`); if (v.oltre && ((v.daSapere?.length ?? 0) < 2 || v.daSapere.length > 5)) A(`oltre ${v.id}: ${v.daSapere?.length ?? 0} righe daSapere (2–5)`); }
    for (const v of o.voci) { const sec = secoloSenzaEra(`${v.oltre} ${(v.daSapere ?? []).join(' ')}`); if (sec) E(`oltre ${v.id}: secolo senza era`); const art = articoliSenzaSigla(`${v.oltre} ${(v.daSapere ?? []).join(' ')}`); if (art.length) E(`oltre ${v.id}: articoli senza sigla: ${elenca(art, 2)}`); }
    M('oltre', pct(quote)); M('oltreMediana', med(ow));
  }
  const fileS = path.join(LAV, 'parziali', `${BLOCCO}-schede-inverse.json`);
  let s = null; try { s = leggi(fileS, null); } catch (e) { E(e.message); }
  if (!s) E(`manca ${path.relative(R, fileS)}`);
  else {
    const mappaVoci = new Map([...definite].map(([id, d]) => [id, d[0].c]));
    for (const e of validateSchedeInverse(s, mappaVoci).errors) E(`schede inverse: ${e}`);
    const quota = s.filter((x) => vociBlocco.has(x.concetto)).length / Math.max(1, vociBlocco.size);
    if (quota < S.inverse[genere]) E(`schede inverse per ${pct(quota)} delle voci del blocco (≥ ${pct(S.inverse[genere])})`);
    const persone = s.filter((x) => mappaVoci.get(x.concetto)?.tipo === 'persona').length; if (persone) A(`${persone} schede inverse su persone (solo termini tecnici)`);
    M('schedeInverse', pct(quota));
  }
}

// ================= CHIUSURA =================
function controllaChiusura() {
  sez('materia intera');
  for (const u of piano?.unita ?? []) if (!unitaTutte.has(u.id)) E(`manca ${u.id}.json`);
  for (const id of unitaTutte.keys()) if (piano && !piano.unita.some((u) => u.id === id)) E(`${id}.json non è nel piano`);
  for (const v of pianoVoci.values()) if (!definite.has(v.id)) E(`voce del piano mai definita: ${v.id}`);
  for (const [id, d] of definite) { const nomi = new Set(d.map((x) => `${norm(x.c.nome)}/${x.c.tipo}`)); if (nomi.size > 1) E(`${id}: nome o tipo diversi tra ${d.map((x) => x.unita).join(', ')}`); if (d.length > 1) A(`${id}: definita in ${d.map((x) => x.unita).join(', ')}`); }
  for (const f of ['norme.json']) if (fs.existsSync(path.join(CONT, f))) E(`${f}: niente raccolte normative nelle materie nuove (le gestisce il coordinatore)`);
  for (const f of ['concetti-extra.json', 'alias.json']) if (fs.existsSync(path.join(CONT, f))) A(`${f} presente: va detto nel resoconto`);
  const mj = leggi(path.join(CONT, 'materia.json'), null);
  if (!mj) E('manca materia.json'); else { controllaColore(mj.colore); if (piano && mj.fonte?.pagine !== piano.ossatura?.pagine) E(`materia.json: fonte.pagine ${mj.fonte?.pagine}, ossatura ${piano.ossatura?.pagine}`); }
  // relazioni con gli «oltre»
  const oltreFiles = fs.existsSync(CONT) ? fs.readdirSync(CONT).filter((f) => /^oltre.*\.json$/.test(f)) : [];
  const archi = new Map(); let tolti = 0;
  for (const u of unitaTutte.values()) for (const r of u.relazioni ?? []) archi.set([r.da, r.a].sort().join('|'), r);
  const conOltre = new Set();
  const noti = new Set([...definite.keys(), ...(fs.existsSync(CONT) ? idsNuoviOltre(CONT, null) : [])]);
  sez('approfondimenti');
  for (const f of oltreFiles) {
    let o; try { o = leggi(path.join(CONT, f)); } catch (e) { E(e.message); continue; }
    const { errors } = validateOltre(o, new Set([...noti])); for (const e of errors) E(`${f}: ${e}`);
    for (const v of o.voci ?? []) { if (v.oltre) conOltre.add(v.id); for (const r of v.collegamenti ?? []) archi.set([r.da, r.a].sort().join('|'), r); for (const r of v.togli ?? []) { archi.delete([r.da, r.a].sort().join('|')); tolti++; } }
  }
  const nv = definite.size || 1;
  M('oltre', pct([...definite.keys()].filter((id) => conOltre.has(id)).length / nv));
  if ([...definite.keys()].filter((id) => conOltre.has(id)).length / nv < S.oltre[genere]) E(`«oltre» per ${pct([...definite.keys()].filter((id) => conOltre.has(id)).length / nv)} delle voci (≥ ${pct(S.oltre[genere])})`);
  const rv = archi.size / nv; M('relazioniPerVoce', +rv.toFixed(2));
  if (rv < S.relVoceMateria) E(`${archi.size} relazioni (con gli «oltre») per ${nv} voci: ${rv.toFixed(2)} per voce (≥ ${S.relVoceMateria})`);
  // schede inverse, glossario
  sez('glossario e schede inverse');
  const mappaVoci = new Map([...definite].map(([id, d]) => [id, d[0].c]));
  const si = leggi(path.join(CONT, 'schede-inverse.json'), null);
  if (!si) E('manca schede-inverse.json');
  else { for (const e of validateSchedeInverse(si, mappaVoci).errors) E(`schede-inverse.json: ${e}`); const q = si.length / nv; M('schedeInverse', pct(q)); if (q < S.inverse[genere]) E(`schede inverse per ${pct(q)} delle voci (≥ ${pct(S.inverse[genere])})`); }
  const gl = leggi(path.join(CONT, 'glossario.json'), null);
  if (!gl) E('manca glossario.json');
  else {
    for (const e of validateGlossario(gl, mappaVoci).errors) E(`glossario.json: ${e}`);
    const conPremessa = new Set(gl.filter((g) => g.premessa || g.definizione).map((g) => g.concetto));
    const senza = [...mappaVoci.values()].filter((c) => c.tipo === 'persona' && !conPremessa.has(c.id)).map((c) => c.id);
    if (senza.length) E(`persone senza premessa: ${elenca(senza)}`);
    const vaghe = [...mappaVoci.values()].filter((c) => !conPremessa.has(c.id) && /^(citat|negli|nel testo|le sue|il suo|la sua)/i.test(pulisci(c.definizione).trim())).map((c) => c.id);
    if (vaghe.length) E(`definizioni che non dicono che cos'è la voce, senza premessa: ${elenca(vaghe)}`);
  }
  // programma
  sez('programma');
  if (!programma) E('manca programma.json');
  else {
    const dom = [...unitaTutte.values()].flatMap((u) => u.domande ?? []);
    const ids = new Set(dom.map((q) => q.id));
    for (const k of ['essenziali', 'facoltative']) for (const id of programma[k] ?? []) if (!ids.has(id)) E(`programma.${k}: ${id} inesistente`);
    for (const id of programma.vociSecondarie ?? []) if (!definite.has(id)) E(`programma.vociSecondarie: ${id} inesistente`);
    const evIds = new Set([...unitaTutte.values()].flatMap((u) => (u.eventi ?? []).map((e) => e.id)));
    for (const id of programma.dateSecondarie ?? []) if (!evIds.has(id)) E(`programma.dateSecondarie: ${id} inesistente`);
    const coperte = new Set(dom.filter((q) => !facoltative.has(q.id)).flatMap((q) => q.concetti ?? []));
    const scoperte = [...definite.keys()].filter((id) => !coperte.has(id) && !vociSec.has(id));
    if (scoperte.length) E(`voci senza domande nel ripasso (né secondarie): ${elenca(scoperte)}`);
    M('essenziali', essenziali.size); M('facoltative', facoltative.size); M('vociSecondarie', vociSec.size);
  }
  // esame.json
  sez('esame.json');
  const ej = leggi(path.join(CONT, 'esame.json'), null);
  const tracceP = (piano?.tracce ?? []).filter((t) => !t.senzaFonte);
  if (!ej) { if (tracceP.length) E(`manca esame.json (${tracceP.length} tracce nel piano)`); }
  else {
    const { errors, senzaDomanda, stats } = validateEsame(ej, contestoEsame(CONT));
    for (const e of errors) E(`esame.json: ${e}`);
    for (const id of senzaDomanda) E(`esame.json: ${id} senza domanda aperta con "esame"`);
    for (const f of ej.fonti ?? []) for (const c of f.corsi ?? []) if (!CORSI.includes(c)) E(`esame.json: corso ${c} non ammesso`);
    const inE = new Set((ej.tracce ?? []).map((t) => t.id));
    for (const t of tracceP) if (!inE.has(t.id)) E(`esame.json: manca la traccia ${t.id} del piano`);
    M('tracce', stats.tracce ?? 0);
  }
}

// ================= ESECUZIONE =================
const intestazione = `${nomeCartella.trim()} · ${STADIO}${BLOCCO ? ` · blocco ${BLOCCO}` : ''}`;
try {
  if (STADIO === 'piano') controllaPiano();
  else if (STADIO === 'oltre') {
    const voci = new Set((piano?.voci ?? []).filter((v) => v.blocco === BLOCCO).map((v) => v.id));
    for (const id of vociDiBlocco().keys()) voci.add(id);
    controllaOltre(voci);
    controllaDati([path.join(CONT, `oltre-${numBlocco(BLOCCO)}.json`), path.join(LAV, 'parziali', `${BLOCCO}-schede-inverse.json`)]);
  } else {
    controllaFormato();
    const iuris = (opz.iuris || fs.existsSync(LAV)) ? controllaIuris(iurisFile, STADIO === 'chiusura' ? (piano ? [1, piano.ossatura?.pagine] : null) : bloccoPiano?.pagine ?? null) : null;
    controllaSintesi(iuris);
    controllaVoci();
    controllaId();
    controllaDomande();
    controllaEventi();
    controllaMappe(new Set([...definite.keys(), ...pianoVoci.keys()]));
    controllaDati([...unitaSel.map((u) => path.join(CONT, `${u.id}.json`)), iurisFile, ...(BLOCCO ? [path.join(LAV, 'parziali', `${BLOCCO}-programma.json`), path.join(LAV, 'parziali', `${BLOCCO}-glossario.json`)] : fs.existsSync(CONT) ? fs.readdirSync(CONT).filter((f) => f.endsWith('.json')).map((f) => path.join(CONT, f)) : [])]);
    if (STADIO === 'verifica') controllaVerifica();
    if (STADIO === 'chiusura') {
      controllaChiusura();
      const r = spawnSync(process.execPath, [path.join(R, 'piani/strumenti/controlla-mappe-materia.mjs'), nomeCartella, '--dettagli'], { encoding: 'utf8', env: { ...process.env, IURIS: path.dirname(dirMat) } });
      sez('mappe e id (controlla-mappe-materia)');
      const righe = (r.stdout ?? '').split('\n').filter(Boolean);
      M('sintesi', righe[0]?.replace(/^# /, '') ?? '');
      for (const x of righe.filter((x) => x.startsWith('✗ ') && !/errori, \d+ avvisi$/.test(x))) (/non (è )?definita nella materia/.test(x) ? E : A)(x.slice(2));
      for (const x of righe.filter((x) => /^  [≠⇄] /.test(x))) A(x.trim());
      for (const x of righe.filter((x) => x.startsWith('! '))) A(x.slice(2));
    }
  }
} catch (e) { sez('esecuzione'); E(`il cancello si è fermato: ${e.stack?.split('\n').slice(0, 3).join(' ')}`); }

const errori = sezioni.reduce((a, s) => a + s.err.length, 0), avvisi = sezioni.reduce((a, s) => a + s.avv.length, 0);
const esito = errori ? 'rosso' : 'verde';
const misure = Object.fromEntries(sezioni.filter((s) => Object.keys(s.misure).length).map((s) => [s.nome, s.misure]));
const risultato = { materia: slug, stadio: STADIO, blocco: BLOCCO, esito, errori, avvisi, sezioniRosse: sezioni.filter((s) => s.err.length).map((s) => s.nome), misure };

// registro in lavoro/stato.json (scrittura atomica)
if (!opz['senza-registro'] && fs.existsSync(LAV) && !opz.piano && !opz.unita) {
  const f = path.join(LAV, 'stato.json');
  let st = {}; try { st = JSON.parse(fs.readFileSync(f, 'utf8')); } catch { /* nuovo */ }
  st.materia = slug; st.aggiornato = new Date().toISOString();
  const voce = { esito, errori, avvisi, data: st.aggiornato, misure };
  if (BLOCCO) ((st.blocchi ??= {})[BLOCCO] ??= {})[STADIO] = voce; else st[STADIO] = voce;
  const tmp = `${f}.${process.pid}.tmp`; fs.writeFileSync(tmp, JSON.stringify(st, null, 1)); fs.renameSync(tmp, f);
}

if (opz.json) { console.log(JSON.stringify(risultato)); process.exit(errori ? 1 : 0); }
const fmt = (m) => Object.entries(m).map(([k, v]) => `${k} ${typeof v === 'object' ? JSON.stringify(v) : v}`).join(', ');
console.log(`# Cancello · ${intestazione}`);
for (const s of sezioni) console.log(`${s.err.length ? '✗' : '✓'} ${s.nome}: ${s.err.length} errori, ${s.avv.length} avvisi${Object.keys(s.misure).length ? ` · ${fmt(s.misure)}` : ''}`);
const tuttiE = sezioni.flatMap((s) => s.err.map((e) => `✗ [${s.nome}] ${e}`)), tuttiA = sezioni.flatMap((s) => s.avv.map((e) => `! [${s.nome}] ${e}`));
const nE = opz.dettagli ? Infinity : 30, nA = opz.dettagli ? Infinity : 12;
if (tuttiE.length) console.log(`\n${tuttiE.slice(0, nE).join('\n')}${tuttiE.length > nE ? `\n… altri ${tuttiE.length - nE} errori (--dettagli)` : ''}`);
if (tuttiA.length) console.log(`\n${tuttiA.slice(0, nA).join('\n')}${tuttiA.length > nA ? `\n… altri ${tuttiA.length - nA} avvisi (--dettagli)` : ''}`);
console.log(`\n${esito.toUpperCase()}: ${errori} errori, ${avvisi} avvisi`);
console.log(`RISULTATO ${JSON.stringify({ esito, errori, avvisi, sezioniRosse: risultato.sezioniRosse })}`);
process.exit(errori ? 1 : 0);
