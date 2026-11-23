/**
 * Due ordini delle sezioni di un testo negli Originali.
 * - Ordine di lettura: quello del catalogo pubblicato (`letture-catalogo.json`), che segue le lezioni del Percorso.
 * - Ordine delle pagine: quello della fonte. Pagine aggiunte in un secondo tempo stanno in fondo al testo
 *   (Romano: età regia alle pp. 236–250) ma si leggono al loro posto nel Percorso, senza cambiare numero:
 *   pagine e id dei blocchi (`pNNN-bNNN`) sono le ancore dei segni salvati e del campo `pagine` dei contenuti.
 * Modulo senza dipendenze: lo usano anche i controlli in Node.
 */
export interface SezioneOrdinabile { id: string; da: number; a: number; primo?: string }

/** Sezioni nell'ordine delle pagine della fonte: pagina d'inizio, poi primo blocco (pagina condivisa). */
export function sezioniPerPagine<T extends SezioneOrdinabile>(sezioni: readonly T[]): T[] {
  return [...sezioni].sort((x, y) => x.da - y.da || (x.primo ?? '').localeCompare(y.primo ?? ''));
}

/**
 * Posizione di lettura di ogni pagina: le pagine contate nell'ordine delle sezioni (ordine di lettura).
 * Una pagina che non sta in nessuna sezione va in coda, nel suo ordine.
 */
export function rangoPagine(sezioni: readonly SezioneOrdinabile[]): (pagina: number) => number {
  const rango = new Map<number, number>();
  for (const s of sezioni) for (let p = s.da; p <= s.a; p++) if (!rango.has(p)) rango.set(p, rango.size + 1);
  return (pagina) => rango.get(pagina) ?? 1e6 + pagina;
}

/**
 * Sezioni lette fuori dall'ordine delle pagine: quelle che restano fuori dalla sequenza più lunga di sezioni
 * con pagine crescenti (Romano: età regia e le integrazioni delle pp. 224–235). Il lettore lo dice accanto alle pagine.
 */
export function sezioniFuoriPagina(sezioni: readonly SezioneOrdinabile[]): Set<string> {
  const n = sezioni.length, lung = new Array<number>(n).fill(1), prima = new Array<number>(n).fill(-1);
  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) {
    if (sezioni[j].da <= sezioni[i].da && lung[j] + 1 > lung[i]) { lung[i] = lung[j] + 1; prima[i] = j; }
  }
  let k = n ? lung.indexOf(Math.max(...lung)) : -1;
  const dentro = new Set<number>();
  while (k >= 0) { dentro.add(k); k = prima[k]; }
  return new Set(sezioni.flatMap((s, i) => dentro.has(i) ? [] : [s.id]));
}
