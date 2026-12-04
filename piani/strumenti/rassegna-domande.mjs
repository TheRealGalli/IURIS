// Rassegna delle domande (dicembre 2026): mostra un'unità in forma compatta e verifica le scelte di chi la rivede.
//   node piani/strumenti/rassegna-domande.mjs mostra <slug> <unita>      → lezioni, voci, date e domande dell'unità
//   node piani/strumenti/rassegna-domande.mjs verifica <slug> <unita>    → controlla piani/fase-sfoltimento/<slug>/<unita>.json
// Le scelte: { "facoltative": [id domande], "vociSecondarie": [id voci], "dateSecondarie": [id eventi], "riscritte": [id], "note": "" }
import fs from 'node:fs';
import path from 'node:path';
const radice = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const [modo, slug, unita] = process.argv.slice(2);
const corso = JSON.parse(fs.readFileSync(path.join(radice, 'studio/public/content', slug, 'corso.json'), 'utf8'));
if (modo === 'unisci') {
  // node piani/strumenti/rassegna-domande.mjs unisci <slug> "<Cartella della materia>"  → scrive 05 - Contenuti/programma.json
  const dir = path.join(radice, 'piani/fase-sfoltimento', slug);
  const out = { facoltative: [], vociSecondarie: [], dateSecondarie: [] }, mancanti = [];
  for (const x of corso.unita) {
    const f = path.join(dir, `${x.id}.json`);
    if (!fs.existsSync(f)) { mancanti.push(x.id); continue; }
    const sc = JSON.parse(fs.readFileSync(f, 'utf8'));
    for (const k of Object.keys(out)) out[k].push(...(sc[k] ?? []));
  }
  if (mancanti.length) { console.error(`✗ ${slug}: mancano le scelte di ${mancanti.join(' ')}`); process.exit(1); }
  for (const k of Object.keys(out)) out[k] = [...new Set(out[k])].sort();
  const righe = Object.entries(out).map(([k, v]) => `  ${JSON.stringify(k)}: [\n    ${v.map((x) => JSON.stringify(x)).join(',\n    ')}\n  ]`);
  fs.writeFileSync(path.join(radice, unita, '05 - Contenuti/programma.json'), `{\n${righe.join(',\n')}\n}\n`);
  console.log(`${slug}: ${out.facoltative.length} domande, ${out.vociSecondarie.length} voci e ${out.dateSecondarie.length} date messe da parte (su ${corso.domande.length}, ${corso.concetti.length}, ${corso.eventi.length})`);
  process.exit(0);
}
const u = corso.unita.find((x) => x.id === unita);
if (!u) { console.error(`Unità ${unita} non trovata in ${slug}: ${corso.unita.map((x) => x.id).join(' ')}`); process.exit(2); }
const domande = corso.domande.filter((q) => q.unita === unita);
const perLezione = (id) => domande.filter((q) => q.lezione === id);
const voci = corso.concetti.filter((c) => c.unita?.[0] === unita);
const date = corso.eventi.filter((e) => e.unita === unita);
const testo = (q) => {
  switch (q.tipo) {
    case 'flashcard': return `${q.domanda} ⇒ ${q.risposta}`;
    case 'multipla': return `${q.domanda} ⇒ ${q.opzioni[q.corretta]} ✗ ${q.opzioni.filter((_, i) => i !== q.corretta).join(' ✗ ')}`;
    case 'verofalso': return `${q.affermazione} ⇒ ${q.vero ? 'VERO' : 'FALSO'}`;
    case 'completa': return q.testo;
    case 'aperta': return `${q.domanda} ⇒ punti: ${q.punti.map((p) => p.testo).join(' · ')}`;
    case 'ordina': return `${q.consegna} ⇒ ${q.elementi.join(' → ')}`;
    case 'abbina': return `${q.consegna} ⇒ ${q.coppie.map((c) => c.join(' = ')).join(' · ')}`;
  }
};
const SIGLA = { flashcard: 'FL', multipla: 'MU', verofalso: 'VF', completa: 'CO', aperta: 'AP', ordina: 'OR', abbina: 'AB' };
if (modo === 'mostra') {
  console.log(`# ${corso.materia.nome} · unità ${u.ordine} (${u.id}) · ${u.titolo}\n${u.abstract ?? ''}`);
  const tracce = corso.esame?.tracce ?? [];
  for (const l of u.lezioni) {
    const qs = perLezione(l.id);
    console.log(`\n## Lezione ${l.id} · ${l.titolo} · ${qs.length} domande`);
    if (l.puntiChiave?.length) console.log(`Punti chiave: ${l.puntiChiave.join(' | ')}`);
    console.log(`Voci della lezione: ${(l.concetti ?? []).join(', ')}`);
    const tr = tracce.filter((t) => t.lezioni.includes(l.id));
    if (tr.length) console.log(`Tracce d'esame dei docenti: ${tr.map((t) => `«${t.testo}»`).join(' ')}`);
    for (const q of qs) console.log(`- ${q.id} [${SIGLA[q.tipo]} ${q.livello}${q.esame ? ' ESAME' : ''}${q.serie ? ` serie:${q.serie}` : ''}] {${(q.concetti ?? []).join(',')}} ${testo(q).replace(/\s+/g, ' ')}`);
  }
  console.log(`\n## Voci di glossario dell'unità (${voci.length}): ognuna genera schede di ripasso`);
  for (const c of voci) console.log(`- ${c.id} [${c.tipo}] ${c.nome}: ${(c.breve || c.definizione || '').replace(/\s+/g, ' ').slice(0, 140)}`);
  console.log(`\n## Date dell'unità (${date.length}): ognuna genera una scheda di cronologia`);
  for (const e of date) console.log(`- ${e.id} ${e.data ?? e.anno}: ${e.titolo}`);
  process.exit(0);
}
if (modo === 'verifica') {
  const file = path.join(radice, 'piani/fase-sfoltimento', slug, `${unita}.json`);
  const s = JSON.parse(fs.readFileSync(file, 'utf8'));
  const errori = [], avvisi = [];
  const fac = new Set(s.facoltative ?? []), ids = new Set(domande.map((q) => q.id));
  for (const id of fac) if (!ids.has(id)) errori.push(`facoltative: «${id}» non è una domanda di ${unita}`);
  for (const id of s.vociSecondarie ?? []) if (!voci.some((c) => c.id === id)) errori.push(`vociSecondarie: «${id}» non è una voce di ${unita}`);
  for (const id of s.dateSecondarie ?? []) if (!date.some((e) => e.id === id)) errori.push(`dateSecondarie: «${id}» non è una data di ${unita}`);
  for (const id of s.riscritte ?? []) { if (!ids.has(id)) errori.push(`riscritte: «${id}» non esiste`); if (fac.has(id)) avvisi.push(`${id}: riscritta e poi messa da parte`); }
  const secondarie = new Set(s.vociSecondarie ?? []);
  for (const l of u.lezioni) {
    const qs = perLezione(l.id), tenute = qs.filter((q) => !fac.has(q.id));
    const obiettivo = Math.min(qs.length, 12), minimo = Math.min(qs.length, 9);
    if (tenute.length > 13) errori.push(`${l.id}: restano ${tenute.length} domande (massimo 13, obiettivo 10–12)`);
    if (tenute.length < minimo) errori.push(`${l.id}: restano ${tenute.length} domande (minimo ${minimo})`);
    for (const q of qs) if (q.esame && fac.has(q.id)) errori.push(`${q.id}: è una domanda d'esame di un docente, non si mette da parte`);
    const tipi = new Set(tenute.map((q) => q.tipo));
    if (qs.some((q) => q.tipo === 'aperta') && !tipi.has('aperta')) errori.push(`${l.id}: deve restare almeno una domanda aperta`);
    if (tipi.size < 3) errori.push(`${l.id}: restano solo ${tipi.size} tipi di domanda (almeno 3)`);
    const coperte = new Set(tenute.flatMap((q) => q.concetti ?? []));
    for (const c of l.concetti ?? []) if (!coperte.has(c) && !secondarie.has(c) && qs.some((q) => q.concetti?.includes(c)))
      errori.push(`${l.id}: la voce «${c}» non ha più domande (tienine una, oppure mettila tra le vociSecondarie se è della tua unità)`);
    void obiettivo;
  }
  const quota = voci.length ? (s.vociSecondarie ?? []).length / voci.length : 0;
  if (quota > 0.5) errori.push(`vociSecondarie: ${Math.round(quota * 100)}% delle voci dell'unità (massimo 50%)`);
  const tot = domande.length, restano = tot - [...fac].filter((id) => ids.has(id)).length;
  console.log(`${slug} ${unita}: domande ${tot} → ${restano} (${u.lezioni.length} lezioni, ${(restano / u.lezioni.length).toFixed(1)} per lezione); voci ${voci.length} → ${voci.length - (s.vociSecondarie ?? []).length}; date ${date.length} → ${date.length - (s.dateSecondarie ?? []).length}; riscritte ${(s.riscritte ?? []).length}`);
  for (const a of avvisi) console.log(`  avviso: ${a}`);
  if (errori.length) { console.error(`✗ ${errori.length} errori\n  ${errori.join('\n  ')}`); process.exit(1); }
  console.log('✓ scelte valide');
}
