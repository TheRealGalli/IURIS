// Blocca i gruppi delle schede «Ordina» della cronologia: l'id di una scheda contiene gli id dei suoi eventi, e i
// progressi di chi studia dipendono da quell'id. Dopo ogni sync questo script aggiunge a
// src/lib/cronologia-gruppi.json i gruppi che l'app genera adesso: da quel momento un evento nuovo non li sposta più
// (src/lib/domande-eventi.ts li ricrea per primi, con lo stesso id). I gruppi non si tolgono mai dal file.
// Con --controlla non scrive: fallisce se un gruppo pubblicato non verrebbe più generato o se il file è indietro.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = join(root, 'src/lib/cronologia-gruppi.json');
const controlla = process.argv.includes('--controlla');
const out = join(mkdtempSync(join(tmpdir(), 'iuris-gruppi-')), 'domande-eventi.mjs');
await build({ entryPoints: [join(root, 'src/lib/domande-eventi.ts')], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
const { creaDomandeCronologia } = await import(pathToFileURL(out).href);

const fissi = JSON.parse(readFileSync(file, 'utf8'));
const contenuti = join(root, 'public/content');
let nuovi = 0, persi = 0;
for (const slug of readdirSync(contenuti).sort()) {
  const corsoFile = join(contenuti, slug, 'corso.json');
  if (!existsSync(corsoFile)) continue;
  const corso = JSON.parse(readFileSync(corsoFile, 'utf8'));
  const generati = creaDomandeCronologia(corso).filter((d) => d.tipo === 'ordina');
  const idGenerati = new Set(generati.map((d) => d.id));
  const materia = (fissi[slug] ??= {});
  for (const [unita, gruppi] of Object.entries(materia)) for (const ids of gruppi) {
    if (!idGenerati.has(`cronologia-ordine-${unita}-${ids.join('--')}`)) { persi++; console.log(`  ${slug} ${unita}: gruppo non più generato (${ids.join(', ')})`); }
  }
  for (const d of generati) {
    const lista = (materia[d.unita] ??= []);
    const ids = d.id.slice(`cronologia-ordine-${d.unita}-`.length).split('--');
    if (!lista.some((g) => g.join('--') === ids.join('--'))) { lista.push(ids); nuovi++; }
  }
}
if (controlla) {
  if (nuovi || persi) { console.error(`✗ gruppi della cronologia: ${nuovi} da registrare, ${persi} persi (lancia node scripts/gruppi-cronologia.mjs)`); process.exit(1); }
  console.log('✓ gruppi «Ordina» della cronologia: tutti quelli pubblicati hanno ancora lo stesso id');
} else {
  writeFileSync(file, JSON.stringify(fissi, null, 1) + '\n');
  console.log(`gruppi «Ordina» della cronologia: ${nuovi} nuovi registrati, ${persi} non più generabili`);
}
