// Domande «Ordina»: sulle schede da mettere in ordine si vede solo il nome. Una data tra parentesi in fondo
// alla voce («XII Tavole (451–450 a.C.)») darebbe già la risposta: la si separa e la si mostra dopo la verifica.

const MESI = 'gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre';
const DECENNI = 'Dieci|Venti|Trenta|Quaranta|Cinquanta|Sessanta|Settanta|Ottanta|Novanta';
const SECOLI_NOMI = 'Duecento|Trecento|Quattrocento|Cinquecento|Seicento|Settecento|Ottocento|Novecento|Duemila';

/** Riconosce un anno o un secolo in un testo: serve anche al controllo delle voci mostrate. */
const ANNO_ERA = /\b\d{1,4}\s*(?:[–-]\s*\d{1,4}\s*)?[ad]\.\s?C\./;
const ANNO_MODERNO = /(?<![\d.])(?:1\d|20)\d{2}(?![\d.]|\s*euro)/;
const SECOLO = /\b[IVXL]+\s*(?:[–-]\s*[IVXL]+\s*)?(?:sec\.|secol[oi]|[ad]\.\s?C\.)|\bsecol[oi]\s+[IVXL]+\b|\bmillenni[oi]\b/;
const ALTRE = new RegExp(`\\banni\\s+(?:${DECENNI}|'\\d0|\\d0)\\b|\\b(?:${SECOLI_NOMI})\\b|\\banni\\s+(?:dopo|prima)\\b`, 'i');
/** Parentesi che non sono date anche se contengono numeri: articoli, libri, numeri di legge, edizioni. */
const NON_DATA = /\bartt?\.|\blibr[oi]\b|\bnn?\.\s*\d|\bc\.c\.|\bcomma\b|\bed\.|\bcap\./i;

/** Un anno («367 a.C.», «1942»), un secolo («II sec. a.C.») o una data completa («22 dicembre 1947»). */
export function contieneData(testo: string): boolean {
  return ANNO_ERA.test(testo) || SECOLO.test(testo) || ALTRE.test(testo) || annoModerno(testo);
}

/** Anni dal 1000 al 2099 non preceduti da «n.», «art.»: «Legge n. 1261» è un numero, «112/2004» contiene un anno. */
function annoModerno(testo: string): boolean {
  const re = new RegExp(ANNO_MODERNO.source, 'g');
  for (const m of testo.matchAll(re)) {
    const prima = testo.slice(Math.max(0, m.index! - 6), m.index);
    if (/(?:\bnn?\.|\bartt?\.)\s*$/.test(prima) && !/\//.test(prima)) continue;
    return true;
  }
  return false;
}

/** La parentesi è una data se ne contiene una e non è un rimando ad articoli, libri o numeri. */
export function eData(parentesi: string): boolean {
  return !NON_DATA.test(parentesi) && (contieneData(parentesi) || GIORNO.test(parentesi) || ETA.test(parentesi));
}
/** Un giorno senza anno («30 settembre») nel testo è un termine di procedura; tra parentesi data la voce. */
const GIORNO = new RegExp(`\\b\\d{1,2}\\s+(?:${MESI})\\b`, 'i');
/** Solo tra parentesi: «(età augustea)», «(sotto Tiberio)» datano la voce; «Età repubblicana» da sola è un nome. */
const ETA = /^(?:(?:tarda|prima|media|alta|piena|fine|inizio)\s+)?(?:età|epoca|sotto|regno di|tra|dall['’]|dal|primi anni)\b/i;

export interface VoceOrdina { nome: string; data: string | null; intera: string }

/** Separa da una voce la data finale tra parentesi, se c'è. */
export function separaData(voce: string): VoceOrdina {
  const m = /^(.*?\S)\s*\(((?:[^()]|\([^()]*\))+)\)\s*$/.exec(voce.trim());
  if (!m || !eData(m[2])) return { nome: voce.trim(), data: null, intera: voce.trim() };
  return { nome: m[1].replace(/[\s,:;–-]+$/, ''), data: m[2].trim(), intera: voce.trim() };
}

/** Le voci di una domanda «Ordina» come si mostrano: se due nomi coincidono senza data, restano interi. */
export function vociOrdina(elementi: string[]): VoceOrdina[] {
  const voci = elementi.map(separaData);
  const chiave = (s: string) => s.toLocaleLowerCase('it').replace(/\s+/g, ' ');
  const conti = new Map<string, number>();
  for (const v of voci) conti.set(chiave(v.nome), (conti.get(chiave(v.nome)) ?? 0) + 1);
  return voci.map((v) => (v.data && conti.get(chiave(v.nome))! > 1 ? { nome: v.intera, data: null, intera: v.intera } : v));
}

/**
 * Titolo di un evento senza l'anno che conterrebbe («Legge n. 47/1948 sulla stampa» → «Legge n. 47 sulla stampa»,
 * «Sentenza n. 2 del 2004» → «Sentenza n. 2», «Direttiva 1999/44/CE sulla vendita» → «Direttiva sulla vendita»).
 * Se l'anno resta comunque, null: l'evento non entra in una domanda «Ordina».
 */
export function titoloSenzaAnno(titolo: string, anno: number): string | null {
  const a = String(Math.abs(anno)), aa = a.slice(-2);
  let t = separaData(titolo).nome;
  t = t.replace(new RegExp(`\\s*(?:\\(UE\\)\\s*)?(?:${a}|${aa})\\/\\d+(?:\\/[A-Z]+)?`, 'g'), '');
  t = t.replace(new RegExp(`(\\d)\\/(?:${a}|${aa})\\b`, 'g'), '$1');
  t = t.replace(new RegExp(`\\s+del(?:l[’'])?\\s+(?:\\d{1,2}\\s+(?:${MESI})\\s+)?${a}\\b`, 'g'), '');
  t = t.replace(/\s{2,}/g, ' ').replace(/\s+([,:;])/g, '$1').trim();
  return t && !contieneData(t) ? t : null;
}
