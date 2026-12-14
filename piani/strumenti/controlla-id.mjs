// Controlla che un'unità modificata conservi tutti gli id rispetto all'ultimo commit (progressi di chi studia).
//   node piani/strumenti/controlla-id.mjs "<Cartella>" <unita>   (senza argomenti: tutte le unità cambiate)
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { validateUnit } from '../../studio/scripts/validate-content.mjs';
const R = new URL('../../', import.meta.url).pathname;
const [cartella, unita] = process.argv.slice(2);
const files = cartella ? [`${cartella}/05 - Contenuti/${unita}.json`]
  : execFileSync('git', ['diff', '--name-only'], { cwd: R, encoding: 'utf8' }).split('\n').filter((f) => /05 - Contenuti\/u\d+\.json$/.test(f));
let errori = 0;
const nodi = (n) => (n ? 1 + (n.figli ?? []).reduce((a, f) => a + nodi(f), 0) : 0);
for (const f of files) {
  const err = [];
  const prima = JSON.parse(execFileSync('git', ['show', `HEAD:${f}`], { cwd: R, encoding: 'utf8' }));
  let dopo; try { dopo = JSON.parse(fs.readFileSync(R + f, 'utf8')); } catch (e) { console.log(`✗ ${f}: JSON non valido: ${e.message}`); errori++; continue; }
  for (const k of ['id', 'ordine']) if (prima[k] !== dopo[k]) err.push(`è cambiato "${k}"`);
  for (const [chiave, campi] of [['lezioni', ['id']], ['domande', ['id', 'tipo', 'lezione']], ['concetti', ['id']], ['eventi', ['id']]]) {
    const m = new Map((dopo[chiave] ?? []).map((x) => [x.id, x]));
    for (const x of prima[chiave] ?? []) {
      const y = m.get(x.id);
      if (!y) { err.push(`${chiave}: manca ${x.id}`); continue; }
      for (const c of campi) if (JSON.stringify(x[c]) !== JSON.stringify(y[c])) err.push(`${x.id}: è cambiato "${c}"`);
      if (chiave === 'domande' && JSON.stringify(x.esame) !== JSON.stringify(y.esame)) err.push(`${x.id}: è cambiato "esame"`);
    }
  }
  if (nodi(dopo.mappa) < nodi(prima.mappa)) err.push(`la mappa ha meno nodi (${nodi(prima.mappa)} → ${nodi(dopo.mappa)})`);
  const pe = new Set(validateUnit(prima, f.split('/').pop()).errors);
  for (const e of validateUnit(dopo, f.split('/').pop()).errors) if (!pe.has(e)) err.push(`validatore: ${e}`);
  for (const e of err) console.log(`✗ ${f}: ${e}`);
  if (!err.length) console.log(`✓ ${f}`);
  errori += err.length;
}
process.exit(errori ? 1 : 0);
