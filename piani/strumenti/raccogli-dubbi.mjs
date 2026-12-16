// Raccoglie i dubbi delle rassegne (mappe, domande 2, risposte) e li divide per materia e unità.
//   node piani/strumenti/raccogli-dubbi.mjs → piani/fase-dubbi/elenco.json { "<slug>|<unita>": ["…"] }
//   node piani/strumenti/raccogli-dubbi.mjs --fase-anni → piani/fase-anni/dubbi/elenco.json: i registri
//     piani/fase-anni/dubbi/<slug>.md delle materie nuove (righe «- [uNN-lK|gN|generale] tipo: testo»), per materia e unità.
import fs from 'node:fs';
const R = new URL('../../', import.meta.url).pathname;
if (process.argv.includes('--fase-anni')) {
  const dir = R + 'piani/fase-anni/dubbi/', out = {};
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')) : []) {
    const slug = f.slice(0, -3); let sezione = 'generale';
    for (const riga of fs.readFileSync(dir + f, 'utf8').split('\n')) {
      const h = riga.match(/^##\s+(.*)/); if (h) { sezione = h[1].trim(); continue; }
      const b = riga.match(/^- \[([^\]]+)\]\s*(.*)/);
      if (b) (out[`${slug}|${b[1].split('-l')[0]}`] ??= []).push(`[${sezione}] ${b[1]} ${b[2]}`);
      else if (riga.startsWith('- ')) (out[`${slug}|generale`] ??= []).push(`[${sezione}] ${riga.slice(2)}`);
    }
  }
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + 'elenco.json', JSON.stringify(out, null, 1));
  const perMateria = {}; for (const [k, v] of Object.entries(out)) perMateria[k.split('|')[0]] = (perMateria[k.split('|')[0]] ?? 0) + v.length;
  console.log(Object.values(out).flat().length, 'dubbi', JSON.stringify(perMateria));
  process.exit(0);
}
const NOMI = { 'Diritto Costituzionale': 'diritto-costituzionale', 'Diritto Privato': 'diritto-privato', 'Diritto Romano': 'diritto-romano', 'Filosofia del Diritto': 'filosofia-del-diritto', 'Filosofia del Diritto MZ': 'filosofia-del-diritto-mz', 'Filosofia del Diritto SSG': 'filosofia-del-diritto-ssg', 'Storia del Diritto Italiano': 'storia-del-diritto-italiano' };
const out = {}, add = (s, u, t, fonte) => { (out[`${s}|${u}`] ??= []).push(`[${fonte}] ${t}`); };
for (const [file, fonte] of [['piani/fase-mappe/dubbi.md', 'mappe'], ['piani/fase-domande-2/dubbi.md', 'domande']]) {
  let slug = null;
  for (const riga of fs.readFileSync(R + file, 'utf8').split('\n')) {
    const h = riga.match(/^## ([a-z-]+)/); if (h) { slug = h[1]; continue; }
    const b = riga.match(/^- \*\*(u\d+)\*\*(?: \([^)]*\))?:?\s*(.*)/); if (b && slug) add(slug, b[1], b[2], fonte);
    else if (riga.startsWith('- ') && slug) add(slug, 'generale', riga.slice(2), fonte);
  }
}
for (const riga of fs.readFileSync(R + 'piani/fase-risposte/dubbi.md', 'utf8').split('\n')) {
  const b = riga.match(/^- \*\*(.+?) (u\d+)\*\* (.*)/); if (b) add(NOMI[b[1]] ?? b[1].trim().toLowerCase().replace(/\s+/g, '-'), b[2], b[3], 'risposte');
}
fs.writeFileSync(R + 'piani/fase-dubbi/elenco.json', JSON.stringify(out, null, 1));
const n = Object.values(out).flat().length; console.log(Object.keys(out).length, 'gruppi,', n, 'dubbi');
for (const k of Object.keys(out).filter((k) => k.includes('generale') || k.includes('undefined'))) console.log(k, out[k].length);
