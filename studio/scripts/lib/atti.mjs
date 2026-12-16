// Raccolte di norme condivise tra le materie: Norme/<id>/norme.json (+ norme/<libro>.json per i codici lunghi),
// scaricate da Normattiva o dal Cellar con scripts/norme-normattiva.py e scripts/norme-ue.py (pagine in Norme/<id>/fonte/,
// fuori da git). Il sync le pubblica in public/content/_norme/<id>/ e scrive il registro src/lib/atti.json.
// Codice civile e Costituzione non sono qui: restano nelle loro materie (norme.json di Diritto privato e costituzionale).
import fs from 'node:fs';
import path from 'node:path';
import { DIR_NORME } from './catalogo-materie.mjs';

export { DIR_NORME };

const leggi = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

/** Le raccolte presenti in Norme/, in ordine di id: [{ id, dir, norme }]. */
export function leggiRaccolte(dir = DIR_NORME) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.') && !d.name.startsWith('_') && fs.existsSync(path.join(dir, d.name, 'norme.json')))
    .map((d) => ({ id: d.name, dir: path.join(dir, d.name), norme: leggi(path.join(dir, d.name, 'norme.json')) }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

/** Gruppi di una raccolta, anche dei codici divisi in libri: [{ libro, gruppi }] (libro = indice o -1). */
export function gruppiDi(r) {
  if (r.norme.libri) return r.norme.libri.map((l, i) => ({ libro: i, gruppi: leggi(path.join(r.dir, l.file)).gruppi }));
  return [{ libro: -1, gruppi: r.norme.gruppi ?? [] }];
}

/** Registro per l'app (src/lib/atti.json): solo ciò che serve a riconoscere le citazioni e a nominare l'atto. */
export function registroDi(raccolte) {
  return raccolte.map(({ id, norme: n }) => ({
    id, nome: n.nome, sigla: n.sigla, citazioni: n.citazioni ?? [n.sigla],
    ...(n.unita ? { unita: n.unita } : {}), ...(n.inVigoreDal ? { inVigoreDal: n.inVigoreDal } : {}),
  }));
}

/**
 * Versione pubblicata di una raccolta: norme.json come in Norme/ (senza i campi interni) e, per i codici divisi in libri,
 * l'indice [numero, rubrica, libro, titolo nel libro, abrogato, 0] come quello del Codice civile; più i file dei libri.
 */
export function pubblicabile(r) {
  const { citazioni, ...n } = r.norme;
  const file = [];
  if (n.libri) {
    const indice = [];
    n.libri = n.libri.map((l, i) => {
      const dati = leggi(path.join(r.dir, l.file));
      const titoli = [];
      for (const g of dati.gruppi) {
        const t = g.titolo.split(' › ')[0];
        if (!titoli.includes(t)) titoli.push(t);
        for (const a of g.articoli) indice.push([a.n, a.tema ?? '', i, titoli.indexOf(t), a.abrogato ? 1 : 0, 0]);
      }
      file.push([l.file, dati]);
      return { ...l, titoli };
    });
    n.indice = indice;
  }
  return { norme: n, file };
}
