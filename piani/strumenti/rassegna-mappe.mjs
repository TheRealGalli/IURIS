// Rassegna delle mappe (dicembre 2026): rende più precise le mappe per unità e i collegamenti tra le voci.
//   node piani/strumenti/rassegna-mappe.mjs mostra "<Cartella>" <unita>     → sintesi, voci, mappa e collegamenti attuali
//   node piani/strumenti/rassegna-mappe.mjs cerca "<Cartella>" <testo>      → voci di tutta la materia che contengono il testo
//   node piani/strumenti/rassegna-mappe.mjs verifica "<Cartella>" <unita>   → controlla piani/fase-mappe/<slug>/<unita>.json
//   node piani/strumenti/rassegna-mappe.mjs applica "<Cartella>"            → scrive mappa e relazioni nei file delle unità
// La proposta: { "mappa": NodoMappa, "relazioni": [Relazione], "note": "che cosa è cambiato e i dubbi" }
import fs from 'node:fs';
import path from 'node:path';
const radice = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const [modo, cartella, arg] = process.argv.slice(2);
const slug = cartella.trim().toLowerCase().replace(/\s+/g, '-');
const dirContenuti = path.join(radice, cartella, '05 - Contenuti');
const corso = JSON.parse(fs.readFileSync(path.join(radice, 'studio/public/content', slug, 'corso.json'), 'utf8'));
const voce = new Map(corso.concetti.map((c) => [c.id, c]));
const nome = (id) => voce.get(id)?.nome ?? `??${id}`;
const TIPI = ['parte-di', 'crea', 'supera', 'influenza', 'contrasta', 'evolve-in', 'testimonia', 'interpreta', 'causa', 'esempio-di', 'collegato'];
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const fileUnita = (u) => path.join(dirContenuti, `${u}.json`);
const leggiUnita = (u) => JSON.parse(fs.readFileSync(fileUnita(u), 'utf8'));
const fileProposta = (u) => path.join(radice, 'piani/fase-mappe', slug, `${u}.json`);
const visita = (n, f, liv = 1, padre = null) => { f(n, liv, padre); for (const x of n.figli ?? []) visita(x, f, liv + 1, n); };
const albero = (m) => { const r = []; visita(m, (n, l) => r.push(`${'  '.repeat(l - 1)}- ${n.testo}${n.concetto ? `  [${n.concetto} = ${nome(n.concetto)}]` : ''}${n.nota ? `  (nota: ${n.nota})` : ''}`)); return r.join('\n'); };

if (modo === 'cerca') {
  const t = norm(arg);
  for (const c of corso.concetti) if (norm(`${c.id} ${c.nome} ${(c.alias ?? []).join(' ')}`).includes(t)) console.log(`${c.id} = ${c.nome} (${c.tipo}; unità ${c.unita?.join(',') ?? '-'}) — ${c.breve ?? ''}`);
  process.exit(0);
}

if (modo === 'mostra') {
  const u = leggiUnita(arg);
  console.log(`# ${cartella.trim()} · ${arg} · ${u.titolo}\n`);
  for (const l of u.lezioni) console.log(`## Lezione ${l.id} · ${l.titolo}\nvoci: ${(l.concetti ?? []).join(', ')}\n\n${l.sintesi}\n`);
  console.log('## Voci definite nell\'unità (id = nome · tipo · in breve)');
  for (const c of u.concetti) console.log(`${c.id} = ${c.nome} · ${c.tipo} · ${c.breve ?? (c.definizione ?? '').slice(0, 160)}`);
  console.log('\n## Mappa attuale\n' + albero(u.mappa));
  const inMappa = new Set(); visita(u.mappa, (n) => n.concetto && inMappa.add(n.concetto));
  console.log('\n## Voci dell\'unità che la mappa non collega a nessun nodo\n' + u.concetti.filter((c) => !inMappa.has(c.id)).map((c) => `${c.id} = ${c.nome}`).join('\n'));
  console.log('\n## Collegamenti attuali (da → a · tipo · etichetta)');
  for (const r of u.relazioni) console.log(`${r.da} → ${r.a} · ${r.tipo} · ${r.etichetta ?? '(senza etichetta)'}    [${nome(r.da)} → ${nome(r.a)}]`);
  process.exit(0);
}

function controlla(u, prop) {
  const err = [], avv = [];
  const prima = { nodi: 0, voci: new Set() }, dopo = { nodi: 0, voci: new Map(), prof: 0 };
  visita(u.mappa, (n) => { prima.nodi++; if (n.concetto) prima.voci.add(n.concetto); });
  if (!prop.mappa?.testo) err.push('manca "mappa"');
  else visita(prop.mappa, (n, liv, padre) => {
    dopo.nodi++; dopo.prof = Math.max(dopo.prof, liv);
    for (const k of Object.keys(n)) if (!['testo', 'nota', 'concetto', 'figli'].includes(k)) err.push(`nodo «${n.testo}»: campo "${k}" non ammesso`);
    if (!n.testo || typeof n.testo !== 'string') { err.push('nodo senza testo'); return; }
    if (n.testo.length > 48) err.push(`etichetta lunga (${n.testo.length}): «${n.testo}»`);
    if (n.nota && n.nota.length > 95) err.push(`nota lunga (${n.nota.length}): «${n.testo}»`);
    if (n.figli && !Array.isArray(n.figli)) err.push(`«${n.testo}»: figli deve essere un elenco`);
    if (n.figli?.length === 0) err.push(`«${n.testo}»: figli vuoto (togli il campo)`);
    if (n.figli?.length > 8) err.push(`«${n.testo}»: ${n.figli.length} figli (massimo 8: raggruppa)`);
    if (n.figli?.length === 1 && liv > 1) avv.push(`«${n.testo}» ha un solo figlio`);
    if (n.concetto) {
      if (!voce.has(n.concetto)) err.push(`«${n.testo}»: la voce ${n.concetto} non esiste`);
      if (liv > 1) dopo.voci.set(n.concetto, [...(dopo.voci.get(n.concetto) ?? []), n.testo]);
      // un nodo con una voce parla di una cosa sola
      if (liv > 1 && /( · | \/ | ↔ | → | vs )/.test(n.testo)) err.push(`«${n.testo}» [${n.concetto}]: elenca più cose ma apre una voce sola; dividi in nodi distinti o togli la voce dal nodo-gruppo`);
      if (padre?.concetto === n.concetto) err.push(`«${n.testo}» ripete la voce del padre (${n.concetto})`);
    }
    if (liv > 5) err.push(`«${n.testo}»: livello ${liv} (massimo 5)`);
  });
  if (dopo.prof < 3) err.push(`mappa poco profonda (${dopo.prof} livelli)`);
  if (dopo.nodi < prima.nodi) err.push(`la mappa ha meno nodi di prima (${dopo.nodi} < ${prima.nodi}): non va sfoltita`);
  for (const [id, testi] of dopo.voci) if (testi.length > 1) err.push(`la voce ${id} è su ${testi.length} nodi: ${testi.map((t) => `«${t}»`).join(', ')} (una voce, un nodo)`);
  const perse = [...prima.voci].filter((id) => !dopo.voci.has(id) && prop.mappa?.concetto !== id);
  const tolte = new Set(prop.vociTolte ?? []);
  for (const id of perse) if (!tolte.has(id)) err.push(`la voce ${id} (${nome(id)}) era nella mappa e ora manca: rimettila o dichiarala in "vociTolte" spiegando in "note"`);
  // collegamenti
  const coppie = new Map(), primaRel = new Set(u.relazioni.map((r) => [r.da, r.a].sort().join('|')));
  if (!Array.isArray(prop.relazioni)) err.push('manca "relazioni"');
  else for (const r of prop.relazioni) {
    const w = `collegamento ${r.da} → ${r.a}`;
    for (const k of Object.keys(r)) if (!['da', 'a', 'tipo', 'etichetta'].includes(k)) err.push(`${w}: campo "${k}" non ammesso`);
    if (!voce.has(r.da)) err.push(`${w}: la voce ${r.da} non esiste`);
    if (!voce.has(r.a)) err.push(`${w}: la voce ${r.a} non esiste`);
    if (r.da === r.a) err.push(`${w}: collega una voce a se stessa`);
    if (!TIPI.includes(r.tipo)) err.push(`${w}: tipo "${r.tipo}" non valido`);
    if (!r.etichetta || typeof r.etichetta !== 'string') err.push(`${w}: manca l'etichetta (verbo breve)`);
    else if (r.etichetta.length > 34) err.push(`${w}: etichetta lunga «${r.etichetta}»`);
    const k = [r.da, r.a].sort().join('|');
    if (coppie.has(k)) err.push(`${w}: la coppia è già collegata (${coppie.get(k)})`);
    coppie.set(k, `${r.da} → ${r.a}`);
  }
  const relTolte = new Set((prop.relazioniTolte ?? []).map((x) => x.split('|').sort().join('|')));
  for (const k of primaRel) if (!coppie.has(k) && !relTolte.has(k)) err.push(`il collegamento ${k} c'era e ora manca: rimettilo o dichiaralo in "relazioniTolte" ("da|a") spiegando in "note"`);
  if (relTolte.size > Math.max(3, primaRel.size * 0.2)) err.push(`troppi collegamenti tolti (${relTolte.size} su ${primaRel.size})`);
  const generici = (prop.relazioni ?? []).filter((r) => r.tipo === 'collegato').length;
  if (prop.relazioni?.length && generici / prop.relazioni.length > 0.25) avv.push(`${generici} collegamenti su ${prop.relazioni.length} restano di tipo generico "collegato"`);
  if (typeof prop.note !== 'string') err.push('manca "note"');
  const inU = u.concetti.filter((c) => !dopo.voci.has(c.id)).length;
  return { err, avv, riga: `nodi ${prima.nodi}→${dopo.nodi}, voci in mappa ${prima.voci.size}→${dopo.voci.size} (fuori ${inU} su ${u.concetti.length}), collegamenti ${u.relazioni.length}→${prop.relazioni?.length ?? 0}` };
}

if (modo === 'verifica') {
  const f = fileProposta(arg);
  if (!fs.existsSync(f)) { console.error(`✗ manca ${path.relative(radice, f)}`); process.exit(1); }
  let prop; try { prop = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.error(`✗ JSON non valido: ${e.message}`); process.exit(1); }
  const { err, avv, riga } = controlla(leggiUnita(arg), prop);
  for (const a of avv) console.log(`! ${a}`);
  for (const e of err) console.log(`✗ ${e}`);
  console.log(`${err.length ? '✗' : '✓'} ${slug} ${arg}: ${riga}`);
  if (process.argv.includes('--albero')) console.log(albero(prop.mappa));
  process.exit(err.length ? 1 : 0);
}

// Sostituisce il valore di una chiave di primo livello senza toccare il resto del file (formattazione compresa).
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
  let fatte = 0, cattive = [];
  for (const x of corso.unita) {
    const f = fileProposta(x.id);
    if (!fs.existsSync(f)) { cattive.push(`${x.id}: manca la proposta`); continue; }
    const prop = JSON.parse(fs.readFileSync(f, 'utf8')), prima = fs.readFileSync(fileUnita(x.id), 'utf8'), u = JSON.parse(prima);
    const { err } = controlla(u, prop);
    if (err.length) { cattive.push(`${x.id}: ${err.length} errori`); continue; }
    const pulisci = (n) => ({ testo: n.testo, ...(n.nota ? { nota: n.nota } : {}), ...(n.concetto ? { concetto: n.concetto } : {}), ...(n.figli ? { figli: n.figli.map(pulisci) } : {}) });
    // la radice resta il titolo dell'unità com'era
    const dopo = sostituisci(sostituisci(prima, 'mappa', { ...pulisci(prop.mappa), testo: u.mappa.testo }), 'relazioni', prop.relazioni.map((r) => ({ da: r.da, a: r.a, tipo: r.tipo, etichetta: r.etichetta })));
    const v = JSON.parse(dopo);
    for (const k of Object.keys(u)) if (!['mappa', 'relazioni'].includes(k) && JSON.stringify(u[k]) !== JSON.stringify(v[k])) throw new Error(`${x.id}: è cambiato "${k}"`);
    if (!process.argv.includes('--prova')) fs.writeFileSync(fileUnita(x.id), dopo);
    fatte++;
  }
  console.log(`${slug}: ${fatte} unità ${process.argv.includes('--prova') ? 'pronte' : 'aggiornate'} su ${corso.unita.length}`);
  for (const c of cattive) console.log(`✗ ${c}`);
  process.exit(cattive.length ? 1 : 0);
}
console.error('modo sconosciuto'); process.exit(2);
