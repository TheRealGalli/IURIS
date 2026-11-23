// Ordine dei segni salvati nel testo, senza aprire browser o server.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

let checks = 0;
{
  // Ordine dei segni salvati (pannello Segni).
  const src = await readFile(new URL('../src/lib/ordine-segni.ts', import.meta.url), 'utf8');
  const out = ts.transpileModule(src, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext } }).outputText;
  const { ordinaSegniNelTesto, posizioneSegno } = await import(`data:text/javascript;base64,${Buffer.from(out).toString('base64')}`);
  const segno = (id, pagina, ancore, creata, rettangoli = []) => ({ id, pagina, testo: id, tipo: 'evidenziato', colore: 'giallo', creata, rettangoli, ancoreTesto: ancore });
  const a = (blocco, inizio) => ({ edizione: 1, blocco, inizio, fine: inizio + 5, citazione: 'x', prefisso: '', suffisso: '' });
  const segni = [segno('dopo', 1, [a('p001-b003', 0)], '2026-01-01'), segno('prima', 1, [a('p001-b001', 30)], '2026-01-03'),
    segno('primissima', 1, [a('p001-b001', 2)], '2026-01-04'), segno('pag2', 2, [a('p002-b001', 0)], '2025-01-01'),
    segno('pdf-basso', 3, undefined, '2025-01-01', [{ x: .1, y: .8, w: .2, h: .02 }]), segno('pdf-alto', 3, undefined, '2026-01-01', [{ x: .5, y: .2, w: .2, h: .02 }])];
  assert.deepEqual(ordinaSegniNelTesto(segni).map((s) => s.id), ['primissima', 'prima', 'dopo', 'pag2', 'pdf-alto', 'pdf-basso']);
  const manuale = [segno('m2', 1, [a('manuale-u14-p001-sintesi', 0)], '2025'), segno('m1', 1, [a('manuale-u14-p001-nota-fonte', 9)], '2026')];
  const indice = new Map([['manuale-u14-p001-nota-fonte', 0], ['manuale-u14-p001-sintesi', 1]]);
  assert.deepEqual(ordinaSegniNelTesto(manuale, (id) => indice.get(id)).map((s) => s.id), ['m1', 'm2'], 'blocchi senza numero: ordine del testo caricato');
  assert.deepEqual(posizioneSegno(segno('multi', 1, [a('p001-b004', 0), a('p001-b002', 7)], '2026')).slice(0, 3), [1, 2, 7], 'conta il punto in cui il segno comincia');
  checks++;

  // Romano: l'età regia (u16, pp. 236–250, in fondo al testo) si legge dopo l'unità 1, come nel Percorso.
  // Il pannello dei segni e la mappa personale la mettono tra u01 e u02, non dopo p. 235.
  const { rangoPagine, sezioniPerPagine } = await import('./lib/ordine-sezioni.mjs');
  const catalogo = JSON.parse(await readFile(new URL('../src/lib/letture-catalogo.json', import.meta.url), 'utf8'));
  const romano = catalogo.find((d) => d.id === 'romano-iuris-v1');
  const rango = rangoPagine(romano.sezioni);
  const romani = [segno('u02-l1', 10, [a('p010-b002', 0)], '2025'), segno('u13-l4', 223, [a('p223-b001', 0)], '2025'),
    segno('u16-l5', 250, [a('p250-b001', 0)], '2025'), segno('u01-l5', 9, [a('p009-b003', 0)], '2026'),
    segno('u16-l1', 236, [a('p236-b004', 4)], '2026'), segno('u14-l1', 224, [a('p224-b002', 0)], '2026'),
    segno('u11-l1', 176, [a('p176-b001', 0)], '2026'), segno('u01-l1', 1, [a('p001-b001', 0)], '2026'), segno('pdf-u16', 240, undefined, '2024', [{ x: .1, y: .1, w: .1, h: .1 }])];
  assert.deepEqual(ordinaSegniNelTesto(romani, undefined, rango).map((s) => s.id),
    ['u01-l1', 'u01-l5', 'u16-l1', 'pdf-u16', 'u16-l5', 'u02-l1', 'u14-l1', 'u11-l1', 'u13-l4'], 'Romano: segni nell\'ordine del Percorso (u01, u16, u02…)');
  assert.deepEqual(ordinaSegniNelTesto(romani).map((s) => s.id).slice(-3), ['u16-l1', 'pdf-u16', 'u16-l5'], 'senza rango resta l\'ordine dei numeri di pagina');
  // Mappa personale (useSezioniAnnotate, useMappaGeometrica): sezioni con segni nell'ordine del catalogo.
  const sezioniDi = (s) => romano.sezioni.filter((x) => x.da <= s.pagina && x.a >= s.pagina).map((x) => romano.sezioni.indexOf(x));
  const ordineMappa = [...new Set(romani.flatMap(sezioniDi))].sort((x, y) => x - y).map((i) => romano.sezioni[i].id);
  assert.deepEqual(ordineMappa.slice(0, 5), ['u01-l1', 'u01-l5', 'u16-l1', 'u16-l2', 'u16-l5'], 'mappa: età regia dopo l\'unità 1');
  assert.equal(ordineMappa[5], 'u02-l1', 'mappa: unità 2 dopo l\'età regia');
  // Ordine delle pagine (struttura del testo) invariato: l'età regia resta in fondo.
  assert.deepEqual(sezioniPerPagine(romano.sezioni).slice(-5).map((s) => s.id), ['u16-l1', 'u16-l2', 'u16-l3', 'u16-l4', 'u16-l5']);
  checks++;
}
console.log(`Ordine dei segni verificato: ${checks} scenari su testo, PDF, blocchi senza numero e ordine di lettura di Romano.`);
