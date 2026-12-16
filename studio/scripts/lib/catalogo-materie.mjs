// Tabella unica delle materie (src/data/catalogo-materie.json) letta dagli script Node: sync, controlli, validazione.
// L'app la legge da src/data/corsi.ts. Formato e istruzioni: AGENTS.md, «Aggiungere una materia».
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const studioRoot = path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
export const FILE_CATALOGO = path.join(studioRoot, 'src', 'data', 'catalogo-materie.json');
/** Raccolte di norme condivise tra le materie (codice penale, TFUE…): una cartella per atto, vedi scripts/lib/atti.mjs. */
export const DIR_NORME = path.join(path.dirname(studioRoot), 'Norme');

/** Id delle classi: gli stessi `id: '…'` letterali di src/data/corsi.ts (finiscono nei backup, non cambiano). */
export const CLASSI = ['uniba-lmg-1-al', 'uniba-lmg-1-mz', 'uniba-ssg-1'];
/** Anni di corso per classe (LMG ciclo unico 5, SSG triennale 3): come `durata` in corsi.ts. */
export const DURATA = { 'uniba-lmg-1-al': 5, 'uniba-lmg-1-mz': 5, 'uniba-ssg-1': 3 };
export const STATI = ['pronta', 'in-arrivo'];
export const SEMESTRI = ['I', 'II', 'Annuale'];

/** Slug di una cartella: stessa regola del sync («Diritto Romano » → «diritto-romano»). */
export const slugDi = (s) =>
  s.trim().toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export function leggiCatalogo(file = FILE_CATALOGO) {
  const dati = JSON.parse(fs.readFileSync(file, 'utf8'));
  return dati.materie ?? [];
}

/** slug → riga della tabella. */
export const perSlug = (materie = leggiCatalogo()) => new Map(materie.map((m) => [m.slug, m]));

/** Errori di forma della tabella (stringhe); vuoto = tabella valida. Colori unici per classe, non su tutta la tabella. */
export function controllaCatalogo(materie = leggiCatalogo()) {
  const err = [];
  const visti = new Set(), cartelle = new Set();
  for (const [i, m] of materie.entries()) {
    const w = `catalogo-materie.json, riga ${i + 1} (${m.slug ?? '?'})`;
    for (const k of ['slug', 'cartella', 'nome', 'breve', 'area', 'colore', 'stato']) if (typeof m[k] !== 'string' || !m[k].trim()) err.push(`${w}: manca "${k}"`);
    if (typeof m.slug === 'string' && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m.slug)) err.push(`${w}: slug non valido`);
    if (typeof m.cartella === 'string' && slugDi(m.cartella) !== m.slug) err.push(`${w}: lo slug deve derivare dalla cartella «${m.cartella}» (${slugDi(m.cartella)})`);
    if (visti.has(m.slug)) err.push(`${w}: slug ripetuto`); visti.add(m.slug);
    if (cartelle.has(m.cartella)) err.push(`${w}: cartella ripetuta`); cartelle.add(m.cartella);
    if (typeof m.colore === 'string' && !/^#[0-9a-f]{6}$/i.test(m.colore)) err.push(`${w}: colore non esadecimale (#rrggbb)`);
    if (!STATI.includes(m.stato)) err.push(`${w}: stato deve essere ${STATI.join(' o ')}`);
    if (m.originali !== undefined && typeof m.originali !== 'boolean') err.push(`${w}: "originali" è true o false`);
    if (m.icona !== undefined && !/^[a-z0-9-]+$/.test(m.icona)) err.push(`${w}: icona non valida`);
    // raccolte di norme della sezione Norme (Norme/<id>/norme.json, vedi scripts/lib/atti.mjs)
    if (m.norme !== undefined) {
      if (!Array.isArray(m.norme) || !m.norme.length) err.push(`${w}: "norme" è un elenco di id di raccolte (Norme/<id>/)`);
      else for (const id of m.norme) {
        if (typeof id !== 'string' || !fs.existsSync(path.join(DIR_NORME, String(id), 'norme.json'))) err.push(`${w}: raccolta di norme «${id}» inesistente (Norme/${id}/norme.json)`);
      }
      if (Array.isArray(m.norme) && new Set(m.norme).size !== m.norme.length) err.push(`${w}: raccolta di norme ripetuta`);
    }
    const classi = Object.entries(m.classi ?? {});
    if (!classi.length) err.push(`${w}: nessuna classe in "classi"`);
    for (const [id, c] of classi) {
      if (!CLASSI.includes(id)) { err.push(`${w}: classe sconosciuta ${id}`); continue; }
      if (c.opzionale === true) { if (c.anno !== undefined) err.push(`${w}: ${id} è opzionale, senza "anno"`); }
      else if (!Number.isInteger(c.anno) || c.anno < 1 || c.anno > DURATA[id]) err.push(`${w}: ${id}: "anno" tra 1 e ${DURATA[id]} (oppure "opzionale": true)`);
      if (c.semestre !== undefined && !SEMESTRI.includes(c.semestre)) err.push(`${w}: ${id}: semestre ${SEMESTRI.join(', ')}`);
      if (c.cfu !== undefined && !(Number.isInteger(c.cfu) && c.cfu > 0 && c.cfu <= 30)) err.push(`${w}: ${id}: cfu intero`);
      if (c.docente !== undefined && (typeof c.docente !== 'string' || !c.docente.trim())) err.push(`${w}: ${id}: docente vuoto`);
    }
  }
  for (const id of CLASSI) {
    const colori = materie.filter((m) => m.classi?.[id]).map((m) => String(m.colore).toLowerCase());
    const doppi = colori.filter((c, i) => colori.indexOf(c) !== i);
    if (doppi.length) err.push(`catalogo-materie.json: colori ripetuti nella classe ${id}: ${[...new Set(doppi)].join(', ')}`);
  }
  return err;
}
