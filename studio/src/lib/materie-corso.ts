/** Le materie disponibili nel corso scelto: servono per i rimandi tra una materia e l'altra (un articolo della
 *  Costituzione citato negli Originali di Diritto privato o in una lezione di Diritto romano). Stanno su globalThis
 *  perché le legge letture-client.ts, che i controlli compilano da solo, senza altri moduli. */

/** Materia che ospita un atto: `inCorso` = fa parte del corso scelto e si può aprire; altrimenti si mostra solo la scheda. */
export interface AttoCorso { slug: string; inCorso: boolean }
export interface AttiCorso { costituzione?: AttoCorso; codice?: AttoCorso }

/** slug → atto di cui la materia porta il testo (campo `atto` del manifest, ricavato da norme.json). */
export type AttiMaterie = Record<string, 'cost' | 'cc' | undefined>;

/**
 * Dove si legge la Costituzione e dove il Codice civile per il corso scelto: la materia che porta l'atto (`atto` nel
 * manifest), non un prefisso dello slug (`diritto-costituzionale-comparato` non ha la Costituzione).
 * Diritto costituzionale è una sola materia (`diritto-costituzionale`) per le tre classi, come Diritto privato;
 * se il corso non la elenca si ripiega su quella presente nel manifest, ma solo per leggere l'articolo nella scheda.
 */
export function attiDelCorso(delCorso: string[], tutte: string[] = delCorso, atti: AttiMaterie = {}): AttiCorso {
  // manifest precedente al campo `atto` (ancora in cache): solo le due materie storiche, per slug esatto
  const vecchio = !tutte.some((s) => atti[s]);
  const COSTITUZIONALE = (s: string) => atti[s] === 'cost' || (vecchio && s === 'diritto-costituzionale');
  const PRIVATO = (s: string) => atti[s] === 'cc' || (vecchio && s === 'diritto-privato');
  const scegli = (pred: (s: string) => boolean, preferita?: string): AttoCorso | undefined => {
    const nel = delCorso.find(pred);
    if (nel) return { slug: nel, inCorso: true };
    const fuori = tutte.filter(pred);
    const slug = fuori.find((s) => s === preferita) ?? fuori[0];
    return slug ? { slug, inCorso: false } : undefined;
  };
  return { costituzione: scegli(COSTITUZIONALE, 'diritto-costituzionale'), codice: scegli(PRIVATO, 'diritto-privato') };
}

type Globale = { __iurisMaterieCorso?: Set<string>; __iurisAtti?: AttiCorso };
/** `elenco` = materie disponibili del corso scelto; `tutte` = materie disponibili del manifest; `atti` = atto di ogni materia. */
export function impostaMaterieCorso(elenco: string[], tutte: string[] = elenco, atti: AttiMaterie = {}): void {
  const g = globalThis as Globale;
  g.__iurisMaterieCorso = new Set(elenco);
  g.__iurisAtti = attiDelCorso(elenco, tutte, atti);
}
export const attiCorrenti = (): AttiCorso => (globalThis as Globale).__iurisAtti ?? {};
