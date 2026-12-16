// Seconda rassegna delle domande (dicembre 2026): domande che si capiscono da sole e scelta delle «essenziali».
//   node piani/strumenti/rassegna-domande-2.mjs mostra "<Cartella>" <unita>    → sintesi e domande del ripasso, con i difetti trovati a macchina
//   node piani/strumenti/rassegna-domande-2.mjs verifica "<Cartella>" <unita>  → controlla piani/fase-domande-2/<slug>/<unita>.json
//   node piani/strumenti/rassegna-domande-2.mjs applica "<Cartella>" [--prova] → riscrive le domande sul posto e aggiorna programma.json
//   node piani/strumenti/rassegna-domande-2.mjs lotti ["<Cartella>"]             → unità e numero di domande nel ripasso (per dividere il lavoro)
// La proposta: { "riscritte": { "<id>": { campi di testo nuovi } }, "essenziali": [id], "daParte": [id], "note": "" }
// Gli id, il tipo, la lezione, le voci, le pagine e il campo esame non cambiano mai: si riscrive solo il testo.
import fs from 'node:fs';
import path from 'node:path';
import { validateUnit } from '../../studio/scripts/validate-content.mjs';
const radice = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const [modo, cartella, arg] = process.argv.slice(2);
// Materie di `lotti`: le sette del 1° anno, oppure quelle date (`lotti "<Cartella>"` o IURIS_MATERIE="A|B").
const MATERIE_1 = ['Diritto Costituzionale', 'Diritto Privato', 'Diritto Romano ', 'Filosofia del Diritto', 'Filosofia del Diritto MZ', 'Filosofia del Diritto SSG', 'Storia del Diritto Italiano'];
const MATERIE = cartella ? [cartella] : process.env.IURIS_MATERIE ? process.env.IURIS_MATERIE.split('|') : MATERIE_1;
const slugDi = (c) => c.trim().toLowerCase().replace(/\s+/g, '-');
const dirDi = (c) => path.join(radice, c, '05 - Contenuti');
const leggi = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const programmaDi = (c) => { const f = path.join(dirDi(c), 'programma.json'); return fs.existsSync(f) ? leggi(f) : { facoltative: [], vociSecondarie: [], dateSecondarie: [] }; };
const unitaDi = (c) => fs.readdirSync(dirDi(c)).filter((f) => /^u\d+\.json$/.test(f)).map((f) => f.slice(0, -5)).sort();
const CAMPI = { flashcard: ['domanda', 'risposta'], multipla: ['domanda', 'opzioni', 'corretta', 'spiegazione'], verofalso: ['affermazione', 'vero', 'spiegazione'],
  completa: ['testo', 'spiegazione'], aperta: ['domanda', 'traccia', 'punti'], ordina: ['consegna', 'elementi', 'spiegazione'], abbina: ['consegna', 'coppie'] };
const SIGLA = { flashcard: 'FL', multipla: 'MU', verofalso: 'VF', completa: 'CO', aperta: 'AP', ordina: 'OR', abbina: 'AB' };
// Testo che chi studia vede PRIMA di rispondere.
const fronte = (q) => [q.domanda, q.affermazione, q.testo, q.consegna, ...(q.opzioni ?? []), ...(q.elementi ?? []), ...(q.coppie ?? []).flat()].filter((x) => typeof x === 'string').join(' · ');
const tutto = (q) => [fronte(q), q.risposta, q.spiegazione, q.traccia, ...(q.punti ?? []).map((p) => p.testo)].filter((x) => typeof x === 'string').join(' · ');
const RIMANDI = /\b(negli appunti|nelle dispense|la dispensa|le dispense|come (abbiamo )?visto|in questa (unità|lezione)|nel capitolo|il manuale|secondo (gli appunti|il testo|il corso|la lezione)|il testo (dice|afferma|ricorda|spiega|definisce|presenta|chiama|parla|usa|cita)|(nel|il) corso (si |presenta|definisce|chiama|usa)|a lezione|nella lezione)\b/i;
const SECOLO = /\b(?:[IVX]+(?:\s*[–-]\s*[IVX]+)?\s*(?:secol[oi]|sec\.)|secol[oi]\s+[IVX]+(?:[–-][IVX]+)?\b)/g;
const ERA = /^\W*(?:[ad]\.\s*C\.|(?:avanti|dopo) Cristo)/i;
const secoloSenzaEra = (t) => { for (const m of t.matchAll(SECOLO)) if (!ERA.test(t.slice(m.index + m[0].length, m.index + m[0].length + 16))) return m[0]; return null; };
const piuLunga = (q) => { const l = q.opzioni.map((o) => o.length), c = l[q.corretta], altre = l.filter((_, i) => i !== q.corretta); return { prima: c > Math.max(...altre), rapporto: c / (altre.reduce((a, b) => a + b, 0) / altre.length) }; };
const parole = (s) => (s ?? '').trim().split(/\s+/).filter(Boolean).length;

/** Difetti che si vedono a macchina, per una domanda (avvisi per chi riscrive, errori nella verifica). */
function difetti(q) {
  const d = [];
  const r = RIMANDI.exec(tutto(q)); if (r) d.push(`rimando al materiale («${r[0]}»)`);
  const s = secoloSenzaEra(tutto(q)); if (s) d.push(`secolo senza era («${s}»)`);
  if (q.tipo === 'multipla' && q.opzioni?.length >= 3) { const p = piuLunga(q); if (p.prima && p.rapporto > 1.3) d.push(`la risposta giusta è la più lunga (${p.rapporto.toFixed(1)}× le altre)`); }
  return d;
}
function misure(domande) {
  const mu = domande.filter((q) => q.tipo === 'multipla' && q.opzioni?.length >= 3), vf = domande.filter((q) => q.tipo === 'verofalso');
  return { multiple: mu.length, giustaPiuLunga: mu.filter((q) => piuLunga(q).prima).length, vf: vf.length, false: vf.filter((q) => q.vero === false).length };
}

if (modo === 'lotti') {
  for (const c of MATERIE) { const fac = new Set(programmaDi(c).facoltative); console.log(JSON.stringify({ cartella: c, slug: slugDi(c), unita: unitaDi(c).map((u) => [u, leggi(path.join(dirDi(c), `${u}.json`)).domande.filter((q) => !fac.has(q.id)).length]) })); }
  process.exit(0);
}
const slug = slugDi(cartella), prog = programmaDi(cartella), facoltative = new Set(prog.facoltative);
const fileUnita = (u) => path.join(dirDi(cartella), `${u}.json`), fileProposta = (u) => path.join(radice, 'piani/fase-domande-2', slug, `${u}.json`);

if (modo === 'mostra') {
  const u = leggi(fileUnita(arg)), nel = u.domande.filter((q) => !facoltative.has(q.id));
  console.log(`# ${cartella.trim()} · ${arg} · ${u.titolo}\n`);
  for (const l of u.lezioni) {
    console.log(`\n## Lezione ${l.id} · ${l.titolo}\n\n${l.sintesi}\n\n### Domande nel ripasso della lezione ${l.id}`);
    for (const q of nel.filter((x) => x.lezione === l.id)) {
      const campi = Object.fromEntries(CAMPI[q.tipo].filter((k) => q[k] != null).map((k) => [k, q[k]]));
      const d = difetti(q);
      console.log(`\n${q.id} ${SIGLA[q.tipo]} ${q.livello}${q.esame ? ` ESAME(${q.esame.join(',')})` : ''}${q.concetti?.length ? ` voci: ${q.concetti.join(', ')}` : ''}${d.length ? `\n  ⚠ ${d.join('; ')}` : ''}\n${JSON.stringify(campi)}`);
    }
    const fuori = u.domande.filter((x) => x.lezione === l.id && facoltative.has(x.id));
    if (fuori.length) console.log(`\n### Già messe da parte (non toccarle): ${fuori.map((q) => `${q.id} ${SIGLA[q.tipo]} «${(fronte(q)).slice(0, 70)}»`).join(' | ')}`);
  }
  const m = misure(nel);
  console.log(`\n## Misure dell'unità (domande nel ripasso: ${nel.length})\nmultiple con la risposta giusta più lunga di tutte: ${m.giustaPiuLunga} su ${m.multiple} (obiettivo: al massimo il 40%)\nvero/falso falsi: ${m.false} su ${m.vf} (obiettivo: tra il 40% e il 60%)`);
  process.exit(0);
}

/** Applica la proposta a una copia dell'unità e la controlla. */
function controlla(u, prop) {
  const err = [], avv = [], byId = new Map(u.domande.map((q) => [q.id, q]));
  if (typeof prop.note !== 'string') err.push('manca "note"');
  const ris = prop.riscritte ?? {}, daParte = new Set(prop.daParte ?? []), ess = prop.essenziali;
  const nuove = u.domande.map((q) => {
    const r = ris[q.id]; if (!r) return q;
    for (const k of Object.keys(r)) if (!CAMPI[q.tipo].includes(k)) err.push(`${q.id}: il campo "${k}" non si può cambiare in una ${q.tipo} (ammessi: ${CAMPI[q.tipo].join(', ')})`);
    return { ...q, ...Object.fromEntries(Object.entries(r).filter(([k]) => CAMPI[q.tipo].includes(k))) };
  });
  for (const id of Object.keys(ris)) { if (!byId.has(id)) err.push(`riscritte: ${id} non esiste in questa unità`); else if (facoltative.has(id)) err.push(`riscritte: ${id} è già messa da parte, non va riscritta`); }
  // forma di ogni domanda riscritta
  for (const q of nuove) {
    if (!ris[q.id]) continue;
    const w = q.id;
    for (const k of CAMPI[q.tipo]) if (typeof q[k] === 'string' && !q[k].trim()) err.push(`${w}: "${k}" vuoto`);
    if (q.tipo === 'multipla') {
      if (!Array.isArray(q.opzioni) || q.opzioni.length !== 4 || q.opzioni.some((o) => typeof o !== 'string' || !o.trim())) err.push(`${w}: servono 4 opzioni di testo`);
      else if (new Set(q.opzioni).size !== 4) err.push(`${w}: opzioni doppie`);
      if (!Number.isInteger(q.corretta) || q.corretta < 0 || q.corretta > 3) err.push(`${w}: "corretta" deve essere 0–3`);
      if (!q.spiegazione) err.push(`${w}: manca la spiegazione`);
    }
    if (q.tipo === 'verofalso' && (typeof q.vero !== 'boolean' || !q.spiegazione)) err.push(`${w}: servono "vero" (booleano) e "spiegazione"`);
    if (q.tipo === 'completa' && !/\{\{[^}]+\}\}/.test(q.testo ?? '')) err.push(`${w}: il testo deve avere almeno una lacuna {{…}}`);
    if (q.tipo === 'aperta') {
      if (!Array.isArray(q.punti) || q.punti.length < 3 || q.punti.length > 6) err.push(`${w}: servono da 3 a 6 punti`);
      else for (const p of q.punti) if (!p.testo || !Array.isArray(p.chiavi) || !p.chiavi.length || p.chiavi.some((k) => typeof k !== 'string' || k !== k.toLowerCase())) err.push(`${w}: ogni punto vuole "testo" e "chiavi" in minuscolo`);
      if (parole(q.traccia) < 60) err.push(`${w}: traccia troppo corta (${parole(q.traccia)} parole)`);
    }
    if (q.tipo === 'ordina' && (!Array.isArray(q.elementi) || q.elementi.length < 4 || q.elementi.length > 7)) err.push(`${w}: servono 4–7 elementi`);
    if (q.tipo === 'abbina' && (!Array.isArray(q.coppie) || q.coppie.length < 4 || q.coppie.length > 6 || q.coppie.some((c) => !Array.isArray(c) || c.length !== 2))) err.push(`${w}: servono 4–6 coppie [sinistra, destra]`);
    if (q.tipo === 'flashcard' && parole(q.risposta) < 8) avv.push(`${w}: risposta molto breve`);
  }
  // messe da parte in più
  for (const id of daParte) {
    const q = byId.get(id);
    if (!q) err.push(`daParte: ${id} non esiste`); else if (q.esame) err.push(`daParte: ${id} è una domanda d'esame, resta nel ripasso`); else if (facoltative.has(id)) err.push(`daParte: ${id} è già messa da parte`);
    if (ris[id]) err.push(`${id}: o si riscrive o si mette da parte`);
  }
  const nel = nuove.filter((q) => !facoltative.has(q.id) && !daParte.has(q.id));
  for (const q of nel) for (const d of difetti(q)) err.push(`${q.id}: ${d}`);
  const m = misure(nel);
  if (m.multiple >= 4 && m.giustaPiuLunga / m.multiple > 0.4) err.push(`multiple: la risposta giusta è la più lunga in ${m.giustaPiuLunga} su ${m.multiple} (massimo 40%): accorcia la giusta o allunga i distrattori`);
  if (m.vf >= 6 && (m.false / m.vf < 0.4 || m.false / m.vf > 0.6)) err.push(`vero/falso: ${m.false} falsi su ${m.vf} (devono essere tra il 40% e il 60%): riscrivi qualche affermazione nel verso opposto`);
  // essenziali e misura per lezione
  if (!Array.isArray(ess)) err.push('manca "essenziali"');
  else {
    const set = new Set(ess);
    for (const id of set) { const q = byId.get(id); if (!q) err.push(`essenziali: ${id} non esiste`); else if (facoltative.has(id) || daParte.has(id)) err.push(`essenziali: ${id} è messa da parte`); }
    for (const l of u.lezioni) {
      const qs = nel.filter((q) => q.lezione === l.id), n = qs.filter((q) => set.has(q.id) || q.esame).length, prima = u.domande.filter((q) => q.lezione === l.id && !facoltative.has(q.id)).length;
      if (n < Math.min(3, qs.length) || n > Math.max(6, qs.filter((q) => q.esame).length)) err.push(`lezione ${l.id}: ${n} essenziali (devono essere da 3 a 6, contando le domande d'esame)`);
      if (qs.length < Math.min(prima, 9)) err.push(`lezione ${l.id}: restano ${qs.length} domande nel ripasso (minimo 9): troppe messe da parte`);
      if (prima - qs.length > 2) err.push(`lezione ${l.id}: al massimo 2 domande in più da mettere da parte`);
      if (!qs.some((q) => q.tipo === 'aperta') && u.domande.some((q) => q.lezione === l.id && q.tipo === 'aperta' && !facoltative.has(q.id))) err.push(`lezione ${l.id}: deve restare un'aperta`);
    }
  }
  // il validatore dei contenuti non deve trovare errori nuovi
  const primaErr = new Set(validateUnit(u, `${u.id}.json`).errors);
  for (const e of validateUnit({ ...u, domande: nuove }, `${u.id}.json`).errors) if (!primaErr.has(e)) err.push(`validatore: ${e}`);
  const prima = misure(u.domande.filter((q) => !facoltative.has(q.id)));
  return { err, avv, nuove, riga: `riscritte ${Object.keys(ris).length} su ${nel.length}, essenziali ${ess?.length ?? 0}, da parte +${daParte.size}; giusta più lunga ${prima.giustaPiuLunga}→${m.giustaPiuLunga}/${m.multiple}; falsi ${prima.false}→${m.false}/${m.vf}` };
}

if (modo === 'verifica') {
  const f = fileProposta(arg);
  if (!fs.existsSync(f)) { console.error(`✗ manca ${path.relative(radice, f)}`); process.exit(1); }
  let prop; try { prop = leggi(f); } catch (e) { console.error(`✗ JSON non valido: ${e.message}`); process.exit(1); }
  const { err, avv, riga } = controlla(leggi(fileUnita(arg)), prop);
  for (const a of avv) console.log(`! ${a}`);
  for (const e of err) console.log(`✗ ${e}`);
  console.log(`${err.length ? '✗' : '✓'} ${slug} ${arg}: ${riga}`);
  process.exit(err.length ? 1 : 0);
}

// Sostituisce il valore di una chiave di primo livello senza toccare il resto del file.
function sostituisci(testo, chiave, valore) {
  let i = 0, prof = 0;
  const salta = () => { i++; while (testo[i] !== '"') i += testo[i] === '\\' ? 2 : 1; i++; };
  while (i < testo.length) {
    const c = testo[i];
    if (c === '"') {
      const da = i; salta();
      if (prof === 1 && testo.slice(da, i) === JSON.stringify(chiave) && /^\s*:/.test(testo.slice(i))) {
        i = testo.indexOf(':', i) + 1; while (/\s/.test(testo[i])) i++;
        const inizio = i; let p = 0;
        do { const d = testo[i]; if (d === '"') { salta(); continue; } if (d === '{' || d === '[') p++; if (d === '}' || d === ']') p--; i++; } while (p > 0);
        return testo.slice(0, inizio) + JSON.stringify(valore, null, 2).replace(/\n/g, '\n  ') + testo.slice(i);
      }
      continue;
    }
    if (c === '{' || c === '[') prof++;
    if (c === '}' || c === ']') prof--;
    i++;
  }
  throw new Error(`chiave ${chiave} non trovata`);
}

if (modo === 'applica') {
  const prova = process.argv.includes('--prova'), cattive = [], essenziali = [], inPiu = [];
  let fatte = 0, riscritte = 0;
  for (const id of unitaDi(cartella)) {
    const f = fileProposta(id);
    if (!fs.existsSync(f)) { cattive.push(`${id}: manca la proposta`); continue; }
    const prima = fs.readFileSync(fileUnita(id), 'utf8'), u = JSON.parse(prima), prop = leggi(f);
    const { err, nuove } = controlla(u, prop);
    if (err.length) { cattive.push(`${id}: ${err.length} errori`); continue; }
    const dopo = sostituisci(prima, 'domande', nuove), v = JSON.parse(dopo);
    for (const k of Object.keys(u)) if (k !== 'domande' && JSON.stringify(u[k]) !== JSON.stringify(v[k])) throw new Error(`${id}: è cambiato "${k}"`);
    u.domande.forEach((q, i) => { const n = v.domande[i]; for (const k of ['id', 'tipo', 'lezione', 'livello', 'concetti', 'pagine', 'esame']) if (JSON.stringify(q[k]) !== JSON.stringify(n[k])) throw new Error(`${q.id}: è cambiato "${k}"`); });
    if (!prova) fs.writeFileSync(fileUnita(id), dopo);
    fatte++; riscritte += Object.keys(prop.riscritte ?? {}).length; essenziali.push(...prop.essenziali); inPiu.push(...(prop.daParte ?? []));
  }
  if (!cattive.length && !prova) {
    const out = { ...prog, facoltative: [...new Set([...prog.facoltative, ...inPiu])].sort(), essenziali: [...new Set(essenziali)].sort() };
    const righe = Object.entries(out).map(([k, v]) => `  ${JSON.stringify(k)}: [\n    ${v.map((x) => JSON.stringify(x)).join(',\n    ')}\n  ]`);
    fs.writeFileSync(path.join(dirDi(cartella), 'programma.json'), `{\n${righe.join(',\n')}\n}\n`);
  }
  console.log(`${slug}: ${fatte} unità ${prova ? 'pronte' : 'aggiornate'} su ${unitaDi(cartella).length}; ${riscritte} domande riscritte, ${new Set(essenziali).size} essenziali, ${inPiu.length} messe da parte in più`);
  for (const c of cattive) console.log(`✗ ${c}`);
  process.exit(cattive.length ? 1 : 0);
}
console.error('modo sconosciuto'); process.exit(2);
