// Citazioni di articoli delle raccolte di norme condivise (Norme/<id>/: codice penale, TFUE, Statuto dei lavoratori…).
// Modulo senza dipendenze: lo usano l'app (letture-client.ts, collegamenti nelle lezioni e negli Originali) e gli script
// Node (sync-content.mjs, check-norme.mjs), che lo importano direttamente (.ts con tipi da togliere).
// Codice civile e Costituzione restano fuori dal registro: li collega la logica di letture-client.ts di sempre.

/** Voce del registro degli atti (src/lib/atti.json, scritto da sync-content.mjs da Norme/<id>/norme.json). */
export interface AttoRegistro {
  id: string;
  nome: string;
  sigla: string;
  /** tutte le forme con cui l'atto si cita dopo il numero: «c.p.», «cod. pen.», «l. n. 241/1990», «TFUE»… */
  citazioni: string[];
  /** legge di un solo articolo divisa per commi (l. 76/2016): «art. 1, comma 20, l. n. 76/2016» → voce 20 */
  unita?: 'comma';
  /** data da cui l'atto si applica, se è futura (testi unici tributari) */
  inVigoreDal?: string;
}

/** Suffissi latini degli articoli inseriti, fino a quelli dei testi unici più rimaneggiati (TUF, TUB, d.P.R. 633/1972). */
export const SUFFISSI = ('bis ter quater quinquies sexies septies octies novies nonies decies undecies duodecies terdecies '
  + 'quaterdecies quinquiesdecies quindecies sexiesdecies septiesdecies octiesdecies noviesdecies duodevicies '
  + 'undevicies vicies semelvicies unvicies bisvicies duovicies tervicies quatervicies semel viciessemel viciesbis bisdecies').split(' ');
const SUFF = [...SUFFISSI].sort((a, b) => b.length - a.length).join('|');
/** Numero di un articolo: «575», «416-bis», «416 bis.1», «518-duodevicies», «60-bis.4-bis». */
export const NUMERO = `\\d{1,4}(?:[- ]?(?:${SUFF}))?(?:\\.\\d{1,2}(?:-(?:${SUFF}))?)?(?![\\da-z/])`;
/** «art. 575», «artt. 2 e 3», «artt. 13-15», «artt. 2, 3 e 4»: il numero (o l'elenco) dopo «art.»/«artt.». */
export const CITAZIONE = new RegExp(`\\b(artt?\\.?\\s*)(${NUMERO}(?:(?:\\s*[–-]\\s*|\\s*,\\s*|\\s+e\\s+)${NUMERO})*)`, 'gi');

/** «416 bis.1» → «416-bis.1»; «2 Bis» → «2-bis». */
export const chiaveNumero = (t: string) => t.toLowerCase().replace(/^(\d+)[- ]?([a-z]+)/, '$1-$2');

/** Numeri di un elenco «2, 3 e 5», «13-15» (intervalli brevi espansi), con la posizione di ognuno nell'elenco. */
export function numeriDellElenco(elenco: string): { n: string; da: number; a: number }[] {
  const out: { n: string; da: number; a: number }[] = [];
  const re = new RegExp(NUMERO, 'gi');
  let prec: { n: string; fine: number } | null = null;
  for (const t of elenco.matchAll(re)) {
    const n = chiaveNumero(t[0]), da = t.index!, a = da + t[0].length;
    // «13-15»: intervallo tra numeri semplici (non «416-bis», già dentro il numero)
    const tra = prec ? elenco.slice(prec.fine, da) : '';
    if (prec && /^\s*[–-]\s*$/.test(tra) && /^\d+$/.test(prec.n) && /^\d+$/.test(n)) {
      const x = Number(prec.n), y = Number(n);
      if (y > x && y - x <= 30) for (let k = x + 1; k < y; k++) out.push({ n: String(k), da: -1, a: -1 });
    }
    out.push({ n, da, a });
    prec = { n, fine: a };
  }
  return out;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
/** Una forma di citazione → espressione tollerante: spazi variabili, «d. lgs.» come «d.lgs.», apostrofi dritti o curvi. */
function forma(c: string): string {
  let out = '';
  const t = c.trim();
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (/\s/.test(ch)) { if (!out.endsWith('\\s*')) out += '\\s*'; continue; }
    if (ch === '’' || ch === "'") { out += "['’]"; continue; }
    out += esc(ch);
    // dopo un punto interno può esserci uno spazio o no («d.lgs.» / «d. lgs.»); mai dopo il punto finale
    if (ch === '.' && i < t.length - 1 && !/\s/.test(t[i + 1])) out += '\\s*';
  }
  return out;
}

/** Tra il numero e la sigla: «, comma 1, lett. a),», «, primo comma,», «del», «della»… */
const PRIMA = String.raw`^\s*(?:,?\s*(?:comma|commi|co\.|c\.)\s*(\d{1,3}(?:-[a-z]+)?)(?:\s*(?:,|e)\s*\d{1,3}(?:-[a-z]+)?)*\s*)?`
  + String.raw`(?:,?\s*(?:primo|secondo|terzo|quarto|quinto|sesto|settimo|ottavo|nono|decimo|ultimo|penultimo)\s+comma\s*)?`
  + String.raw`(?:,?\s*(?:lett(?:era|ere|\.)?|n\.|num\.|numero|numeri)\s*[a-z0-9]{1,3}(?:-[a-z]+)?\)?(?:\s*(?:,|e)\s*[a-z0-9]{1,3}(?:-[a-z]+)?\)?)*\s*)?`
  // «della Costituzione», «dei Trattati», «dell'Accordo del 1984» (dopo l'apostrofo non c'è spazio)
  + String.raw`,?\s*(?:(?:del(?:la|lo|le)?|dei|degli)\s+|dell['’]\s*)?`;

export interface Riconosciuto { atto: AttoRegistro; comma?: string; fine: number }
/** Riconoscitore delle sigle del registro: dato il testo che segue i numeri (« c.p.», «, comma 2, TFUE»), l'atto citato. */
export function riconoscitore(atti: AttoRegistro[]): (dopo: string) => Riconosciuto | null {
  const perForma: { re: string; atto: AttoRegistro; lunga: boolean }[] = [];
  for (const a of atti) for (const c of new Set(a.citazioni)) {
    // le forme lunghe («codice penale», «Trattato sul funzionamento…») anche con l'iniziale diversa; le sigle no
    perForma.push({ re: forma(c), atto: a, lunga: c.length > 8 && /\s/.test(c) });
  }
  // a parità di inizio vince la forma più lunga: «disp. att. c.p.c.» prima di «c.p.c.»
  perForma.sort((x, y) => y.re.length - x.re.length);
  const gruppo = (xs: typeof perForma) => xs.map((x) => `(${x.re})`).join('|');
  const corte = perForma.filter((x) => !x.lunga), lunghe = perForma.filter((x) => x.lunga);
  const reCorte = corte.length ? new RegExp(`${PRIMA}(?:${gruppo(corte)})(?![\\p{L}\\d])`, 'u') : null;
  const reLunghe = lunghe.length ? new RegExp(`${PRIMA}(?:${gruppo(lunghe)})(?![\\p{L}\\d])`, 'iu') : null;
  const prova = (re: RegExp | null, elenco: typeof perForma, dopo: string): Riconosciuto | null => {
    const m = re?.exec(dopo);
    if (!m) return null;
    // gruppo 1 = comma; poi un gruppo per forma
    const i = m.slice(2).findIndex((x) => x !== undefined);
    return i < 0 ? null : { atto: elenco[i].atto, comma: m[1], fine: m[0].length };
  };
  return (dopo: string) => {
    const a = prova(reCorte, corte, dopo), b = prova(reLunghe, lunghe, dopo);
    if (a && b) return a.fine >= b.fine ? a : b;
    return a ?? b;
  };
}

// L’articolo sull’annullamento d’ufficio è indicizzato come «novies» nella raccolta.
export function numeroNellaRaccolta(atto: string, n: string): string {
  return atto === 'l-241-1990' && n === '21-nonies' ? '21-novies' : n;
}

/**
 * Tutte le citazioni di articoli delle raccolte in un testo: [{ atto, n, da, a }], con la posizione del numero
 * (per farne un collegamento). «art. 1, comma 20, l. n. 76/2016» dà la voce 20 della legge divisa per commi.
 */
export function citazioniNelTesto(testo: string, riconosci: (dopo: string) => Riconosciuto | null): { atto: AttoRegistro; n: string; da: number; a: number }[] {
  const out: { atto: AttoRegistro; n: string; da: number; a: number }[] = [];
  if (!testo || !/art/i.test(testo)) return out;
  for (const m of testo.matchAll(CITAZIONE)) {
    const fine = m.index! + m[0].length;
    const r = riconosci(testo.slice(fine, fine + 90));
    if (!r) continue;
    const base = m.index! + m[1].length;
    if (r.atto.unita === 'comma') {
      if (!r.comma) continue;
      const pos = testo.indexOf(r.comma, fine);
      out.push({ atto: r.atto, n: r.comma, da: pos, a: pos + r.comma.length });
      continue;
    }
    numeriDellElenco(m[2]).forEach((x, i) => out.push({ atto: r.atto, n: numeroNellaRaccolta(r.atto.id, x.n),
      // il primo numero porta con sé «art.»: il collegamento è «art. 575», gli altri solo il numero
      da: x.da < 0 ? -1 : i === 0 ? m.index! : base + x.da, a: x.da < 0 ? -1 : base + x.a }));
  }
  return out;
}
