// src/lib/ordine-sezioni.ts per i controlli in Node (stesso codice dell'app, transpilato al volo).
// Ordine di lettura (catalogo pubblicato, = Percorso) e ordine delle pagine della fonte: vedi il modulo.
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const src = await readFile(new URL('../../src/lib/ordine-sezioni.ts', import.meta.url), 'utf8');
const out = ts.transpileModule(src, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext } }).outputText;
const modulo = await import(`data:text/javascript;base64,${Buffer.from(out).toString('base64')}`);
export const { sezioniPerPagine, rangoPagine, sezioniFuoriPagina } = modulo;
