// Controllo di mappe e collegamenti di una materia, direttamente sui file delle unità (non serve il sync).
//   node controlla-mappe-materia.mjs "<Cartella materia>" [--dettagli]
// Regole: quelle di piani/strumenti/rassegna-mappe.mjs (verifica) + confronto degli id con le altre materie.
import fs from 'node:fs';
import path from 'node:path';
const radice = process.env.IURIS ?? '/Users/carlogalli/Desktop/IURIS';
const [cartella, ...opz] = process.argv.slice(2);
const dettagli = opz.includes('--dettagli');
const TIPI = ['parte-di', 'crea', 'supera', 'influenza', 'contrasta', 'evolve-in', 'testimonia', 'interpreta', 'causa', 'esempio-di', 'collegato'];
const leggi = (dir) => fs.readdirSync(dir).filter((f) => /^u\d+\.json$/.test(f)).sort().map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
const dirDi = (c) => path.join(radice, c, '05 - Contenuti');
const unita = leggi(dirDi(cartella));
const voci = new Map();
for (const u of unita) for (const c of u.concetti) if (!voci.has(c.id)) voci.set(c.id, { ...c, unita: u.id });
for (const f of ['concetti-extra.json']) { const p = path.join(dirDi(cartella), f); if (fs.existsSync(p)) for (const c of JSON.parse(fs.readFileSync(p, 'utf8'))) if (!voci.has(c.id)) voci.set(c.id, c); }
for (const f of fs.readdirSync(dirDi(cartella)).filter((f) => /^oltre.*\.json$/.test(f))) for (const c of JSON.parse(fs.readFileSync(path.join(dirDi(cartella), f), 'utf8')).nuovi ?? []) if (!voci.has(c.id)) voci.set(c.id, c);
const err = [], avv = [];
const links = (s) => [...(s || '').matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)].map((m) => m[1].trim());
let nodi = 0, nodiVoce = 0, parole = 0, nLink = 0;
const coppie = new Map(), rel = [], inMappaTot = new Set(), citati = new Set();
for (const u of unita) {
  const inMappa = new Map(); let prof = 0;
  const visita = (n, liv, padre) => {
    nodi++; prof = Math.max(prof, liv);
    if (n.testo?.length > 48) err.push(`${u.id}: etichetta lunga (${n.testo.length}) «${n.testo}»`);
    if (n.nota?.length > 95) err.push(`${u.id}: nota lunga (${n.nota.length}) sul nodo «${n.testo}»`);
    if (n.figli?.length > 8) err.push(`${u.id}: «${n.testo}» ha ${n.figli.length} figli (max 8)`);
    if (n.figli?.length === 1 && liv > 1) avv.push(`${u.id}: «${n.testo}» ha un solo figlio`);
    if (liv > 5) err.push(`${u.id}: «${n.testo}» al livello ${liv} (max 5)`);
    if (n.concetto) {
      nodiVoce++; citati.add(n.concetto);
      if (!voci.has(n.concetto)) err.push(`${u.id}: nodo «${n.testo}» apre la voce ${n.concetto}, non definita nella materia`);
      if (liv > 1) inMappa.set(n.concetto, [...(inMappa.get(n.concetto) ?? []), n.testo]);
      if (liv > 1 && /( · | \/ | ↔ | → | vs )/.test(n.testo)) err.push(`${u.id}: «${n.testo}» [${n.concetto}] elenca più cose ma apre una voce sola`);
      if (padre?.concetto === n.concetto) err.push(`${u.id}: «${n.testo}» ripete la voce del padre`);
    }
    for (const f of n.figli ?? []) visita(f, liv + 1, n);
  };
  visita(u.mappa, 1, null);
  if (prof < 3) err.push(`${u.id}: mappa poco profonda (${prof})`);
  for (const [id, t] of inMappa) { inMappaTot.add(id); if (t.length > 1) err.push(`${u.id}: la voce ${id} è su ${t.length} nodi (${t.map((x) => `«${x}»`).join(', ')})`); }
  if (u.mappa.concetto) inMappaTot.add(u.mappa.concetto);
  const fuori = u.concetti.filter((c) => !inMappa.has(c.id) && u.mappa.concetto !== c.id);
  if (fuori.length) avv.push(`${u.id}: ${fuori.length} voci dell'unità fuori dalla mappa: ${fuori.slice(0, 8).map((c) => c.id).join(', ')}`);
  for (const l of u.lezioni) { parole += (l.sintesi || '').split(/\s+/).length; const ls = links(l.sintesi); nLink += ls.length; for (const id of [...ls, ...l.concetti]) { citati.add(id); if (!voci.has(id)) err.push(`${l.id}: cita ${id}, non definita nella materia (il link resta testo semplice)`); } }
  let gen = 0;
  for (const r of u.relazioni) {
    const w = `${u.id}: ${r.da} → ${r.a}`; rel.push(r); citati.add(r.da); citati.add(r.a);
    for (const x of [r.da, r.a]) if (!voci.has(x)) err.push(`${w}: ${x} non è definita nella materia (il sync scarta il collegamento)`);
    if (!TIPI.includes(r.tipo)) err.push(`${w}: tipo ${r.tipo}`);
    if (!r.etichetta) err.push(`${w}: manca l'etichetta`); else if (r.etichetta.length > 34) err.push(`${w}: etichetta lunga «${r.etichetta}»`);
    const k = [r.da, r.a].sort().join('|');
    if (coppie.has(k)) (coppie.get(k) === u.id ? err : avv).push(`${w}: coppia già collegata in ${coppie.get(k)}`); else coppie.set(k, u.id);
    if (r.tipo === 'collegato') gen++;
  }
  if (u.relazioni.length && gen / u.relazioni.length > 0.25) avv.push(`${u.id}: ${gen} collegamenti su ${u.relazioni.length} di tipo generico «collegato»`);
  if (u.relazioni.length < u.concetti.length * 1.5) avv.push(`${u.id}: ${u.relazioni.length} collegamenti per ${u.concetti.length} voci definite (obiettivo ≥ 2 per voce)`);
}
const grado = new Map(); for (const r of rel) for (const x of [r.da, r.a]) grado.set(x, (grado.get(x) ?? 0) + 1);
const isolate = [...voci.keys()].filter((id) => !grado.has(id));
if (isolate.length) avv.push(`${isolate.length} voci senza collegamenti: ${isolate.slice(0, 12).join(', ')}`);
const mai = [...voci.keys()].filter((id) => !citati.has(id));
if (mai.length) avv.push(`${mai.length} voci mai citate in lezioni, mappe o collegamenti: ${mai.slice(0, 12).join(', ')}`);
// confronto con le altre materie
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const condivise = [], diverse = [], doppioni = [];
const perNome = new Map();
for (const d of fs.readdirSync(radice, { withFileTypes: true })) {
  if (!d.isDirectory() || d.name === cartella || !fs.existsSync(dirDi(d.name))) continue;
  for (const u of leggi(dirDi(d.name))) for (const c of u.concetti) {
    const mia = voci.get(c.id);
    if (mia) { (norm(mia.nome) === norm(c.nome) ? condivise : diverse).push(`${c.id} (${d.name.trim()}: «${c.nome}» / qui: «${mia.nome}»)`); }
    perNome.set(norm(c.nome), `${c.id} in ${d.name.trim()}`);
  }
}
for (const c of voci.values()) { const altro = perNome.get(norm(c.nome)); if (altro && !altro.startsWith(`${c.id} in `)) doppioni.push(`${c.id} «${c.nome}» esiste già come ${altro}`); }
const u1 = (a) => [...new Set(a)];
console.log(`# ${cartella.trim()}: ${unita.length} unità, ${voci.size} voci, ${rel.length} collegamenti (${(rel.length / voci.size).toFixed(2)} per voce), ${nodi} nodi di mappa (${Math.round(100 * nodiVoce / nodi)}% con voce), voci in mappa ${Math.round(100 * [...voci.keys()].filter((i) => inMappaTot.has(i)).length / voci.size)}%, «collegato» ${Math.round(100 * rel.filter((r) => r.tipo === 'collegato').length / Math.max(1, rel.length))}%, link ${(100 * nLink / parole).toFixed(2)} ogni 100 parole`);
console.log(`id condivisi con altre materie: ${u1(condivise).length} con lo stesso nome, ${u1(diverse).length} con nome diverso (da guardare), ${u1(doppioni).length} voci con lo stesso nome ma id diverso (da allineare)`);
if (dettagli) { for (const x of u1(diverse)) console.log(`  ≠ ${x}`); for (const x of u1(doppioni)) console.log(`  ⇄ ${x}`); }
for (const a of dettagli ? avv : avv.slice(0, 5)) console.log(`! ${a}`);
for (const e of dettagli ? err : err.slice(0, 15)) console.log(`✗ ${e}`);
console.log(`${err.length ? '✗' : '✓'} ${err.length} errori, ${avv.length} avvisi`);
process.exit(err.length ? 1 : 0);
