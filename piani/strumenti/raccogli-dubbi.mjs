// Raccoglie i dubbi delle rassegne (mappe, domande 2, risposte) e li divide per materia e unità.
//   node piani/strumenti/raccogli-dubbi.mjs → piani/fase-dubbi/elenco.json { "<slug>|<unita>": ["…"] }
import fs from 'node:fs';
const R = new URL('../../', import.meta.url).pathname;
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
  const b = riga.match(/^- \*\*(.+?) (u\d+)\*\* (.*)/); if (b) add(NOMI[b[1]], b[2], b[3], 'risposte');
}
fs.writeFileSync(R + 'piani/fase-dubbi/elenco.json', JSON.stringify(out, null, 1));
const n = Object.values(out).flat().length; console.log(Object.keys(out).length, 'gruppi,', n, 'dubbi');
for (const k of Object.keys(out).filter((k) => k.includes('generale') || k.includes('undefined'))) console.log(k, out[k].length);
