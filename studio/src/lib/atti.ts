// Raccolte di norme condivise (codice penale, c.p.c., TFUE, Statuto dei lavoratori…): registro degli atti (piccolo, nel
// bundle) e caricamento dei testi, che stanno in content/_norme/<id>/ e si scaricano solo quando servono (scheda di un
// articolo, sezione Norme). Codice civile e Costituzione restano nelle loro materie (corso.norme).
import registro from './atti.json';
import { riconoscitore, type AttoRegistro, type Riconosciuto } from './citazioni';
import type { Articolo, GruppoNorme, Norme } from './types';

export const ATTI = registro as AttoRegistro[];
export const attoById = new Map(ATTI.map((a) => [a.id, a]));

// letture-client.ts (che i controlli compilano da solo, senza altri moduli) legge il riconoscitore da globalThis:
// si costruisce alla prima citazione da collegare, non all'avvio.
let ric: ((dopo: string) => Riconosciuto | null) | null = null;
(globalThis as { __iurisRiconosci?: (dopo: string) => Riconosciuto | null }).__iurisRiconosci = (dopo) => (ric ??= riconoscitore(ATTI))(dopo);

const base = () => `${import.meta.env.BASE_URL}content/`;
const json = <T,>(url: string): Promise<T> => fetch(url).then((r) => { if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json() as Promise<T>; });
function memo<T>(cache: Map<string, Promise<T>>, k: string, f: () => Promise<T>): Promise<T> {
  if (!cache.has(k)) cache.set(k, f().catch((e) => { cache.delete(k); throw e; }));
  return cache.get(k)!;
}

const raccolte = new Map<string, Promise<Norme>>();
/** Testo (o indice, per i codici divisi in libri) di una raccolta. */
export const caricaRaccolta = (id: string) => memo(raccolte, id, () => json<Norme>(`${base()}_norme/${id}/norme.json`));

const libri = new Map<string, Promise<GruppoNorme[]>>();
/** Un libro di un codice lungo della raccolta (norme/libro-i.json). */
export const caricaLibroRaccolta = (id: string, file: string) =>
  memo(libri, `${id}/${file}`, () => json<{ gruppi: GruppoNorme[] }>(`${base()}_norme/${id}/${file}`).then((d) => d.gruppi));

export type ArticoloProgramma = Articolo & { gruppo: string; libro: number };
const programmi = new Map<string, Promise<ArticoloProgramma[]>>();
/** Gli articoli della raccolta citati nelle lezioni e nelle domande della materia, per esteso (scritti dal sync). */
export const caricaProgramma = (materia: string, id: string) =>
  memo(programmi, `${materia}/${id}`, () => json<{ programma: ArticoloProgramma[] }>(`${base()}${materia}/raccolte/${id}.json`).then((d) => d.programma));

/** Un articolo della raccolta, dal testo intero o dal libro che lo contiene. */
export async function articoloDellaRaccolta(id: string, n: string): Promise<{ norme: Norme; articolo?: Articolo }> {
  const norme = await caricaRaccolta(id);
  const tra = (gruppi: GruppoNorme[]) => gruppi.flatMap((g) => g.articoli).find((a) => a.n === n);
  if (norme.gruppi) return { norme, articolo: tra(norme.gruppi) };
  const riga = norme.indice?.find((r) => r[0] === n);
  const libro = riga && norme.libri?.[riga[2]];
  return { norme, articolo: libro ? tra(await caricaLibroRaccolta(id, libro.file)) : undefined };
}

/** «1° gennaio 2027» da «2027-01-01». */
export function dataLeggibile(iso: string): string {
  const [a, m, g] = iso.split('-').map(Number);
  const mesi = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  return `${g === 1 ? '1°' : g} ${mesi[m - 1]} ${a}`;
}
/** L'atto non si applica ancora oggi (testi unici tributari dal 2027). */
export const nonAncoraInVigore = (dal?: string) => !!dal && dal > new Date().toISOString().slice(0, 10);
/** Etichetta di una voce: «Art. 575», «Comma 20» (legge divisa per commi). */
export const etichettaVoce = (n: string, unita?: 'comma') => (unita === 'comma' ? `Comma ${n}` : `Art. ${n}`);
