import { norm } from './data';
import type { Corso } from './types';

const pulisci = (s: string) => norm(s).replace(/[.,;:()\-–—\s]/g, '').replace(/^(il|lo|la|i|gli|le|l)(?=[a-z])/, '');
const NUMERI = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici',
  'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove', 'venti'];

/**
 * Come è stata riconosciuta la risposta a una lacuna:
 * `esatta` = la soluzione (o un'alternativa scritta nei contenuti), a meno di maiuscole, accenti, articoli e punteggiatura;
 * `equivalente` = stesso termine in un'altra forma (singolare/plurale, genere, parole in altro ordine);
 * `refuso` = un errore di battitura che non produce un'altra parola del corso.
 */
export type EsitoLacuna = 'esatta' | 'equivalente' | 'refuso';
/** Le parole vere del corso: una risposta che è un'altra parola non può passare per refuso. */
export interface ContestoCompleta { parole: Set<string> }

const VUOTE = new Set(['il', 'lo', 'la', 'i', 'gli', 'le', 'l', 'un', 'uno', 'una', 'di', 'del', 'dello', 'della', 'dei', 'degli', 'delle', 'dell',
  'a', 'al', 'allo', 'alla', 'ai', 'agli', 'alle', 'all', 'da', 'dal', 'dallo', 'dalla', 'dai', 'dagli', 'dalle', 'dall',
  'in', 'nel', 'nello', 'nella', 'nei', 'negli', 'nelle', 'nell', 'con', 'su', 'sul', 'sullo', 'sulla', 'sui', 'sugli', 'sulle', 'sull',
  'per', 'tra', 'fra', 'e', 'ed', 'o', 'od']);
const parole = (s: string) => norm(s).split(/[^a-z0-9]+/).filter(Boolean);
/** Radice grossolana: toglie le vocali finali, così singolare/plurale e maschile/femminile coincidono. */
const radice = (w: string) => { const r = w.replace(/[aeiou]+$/, ''); return w.length >= 4 && r.length >= 3 ? r : w; };
const chiave = (s: string) => parole(s).filter((w) => !VUOTE.has(w)).map(radice).sort().join(' ');

/** Distanza di modifica con trasposizioni (lettere scambiate = un solo errore). */
function distanza(a: string, b: string): number {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const costo = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + costo);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}

function esatta(alternative: string[], scritta: string): boolean {
  let x = pulisci(scritta);
  if (!x) return false;
  const n = NUMERI.indexOf(x);
  if (n >= 0) x = String(n);
  const avantiCristo = alternative.some((a) => /\d\s*a\.?\s*c\.?$/i.test(a.trim()));
  return alternative.some((a) => {
    let y = pulisci(a);
    // soluzione scritta in lettere («cinque»): vale anche la cifra, come per la risposta
    if (NUMERI.includes(y)) y = String(NUMERI.indexOf(y));
    return y === x || (/^\d+$/.test(y) && ((!avantiCristo && x === `${y}dc`) || NUMERI[Number(y)] === x));
  });
}

/** Un refuso si accetta solo su parole lunghe, con lo stesso inizio (non «legittimo» per «illegittimo») e senza cifre. */
function refuso(soluzione: string, scritta: string, ctx?: ContestoCompleta): boolean {
  const y = pulisci(soluzione), x = pulisci(scritta);
  if (/\d/.test(x + y) || y.length < 5 || x.slice(0, 2) !== y.slice(0, 2)) return false;
  if (distanza(x, y) > (y.length >= 9 ? 2 : 1)) return false;
  // «autore» per «attore» non è un refuso: è un'altra parola. Vale per ogni parola scritta che il corso conosce.
  const attese = new Set(parole(soluzione));
  return !parole(scritta).some((w) => !attese.has(w) && !VUOTE.has(w) && ctx?.parole.has(w));
}

/**
 * Riconosce la risposta a una lacuna: la forma esatta, una forma equivalente o un refuso. `null` se è sbagliata.
 * Una risposta numerica vale anche scritta in lettere (fino a venti) o con «d.C.» se la soluzione è un anno senza era.
 */
export function valutaLacuna(alternative: string[], scritta: string, ctx?: ContestoCompleta): EsitoLacuna | null {
  if (!pulisci(scritta)) return null;
  if (esatta(alternative, scritta)) return 'esatta';
  // I sinonimi veri stanno nei contenuti ({{a|b}}): gli alias del glossario non si usano, perché spesso sono termini
  // vicini e non equivalenti («frastico» e «neustico» nella stessa voce).
  const testuali = alternative.filter((a) => !/\d/.test(a));
  if (/\d/.test(scritta) || !testuali.length) return null;
  const k = chiave(scritta);
  if (k && testuali.some((a) => chiave(a) === k)) return 'equivalente';
  return testuali.some((a) => refuso(a, scritta, ctx)) ? 'refuso' : null;
}

export const rispostaCompletaGiusta = (alternative: string[], scritta: string, ctx?: ContestoCompleta): boolean =>
  valutaLacuna(alternative, scritta, ctx) != null;

const contesti = new WeakMap<Corso, ContestoCompleta>();
/** Parole del corso, calcolate una volta per materia. */
export function contestoCompleta(corso: Corso): ContestoCompleta {
  const pronto = contesti.get(corso);
  if (pronto) return pronto;
  const parole_ = new Set<string>();
  for (const c of corso.concetti) {
    for (const w of parole(`${c.nome} ${(c.alias ?? []).join(' ')} ${c.breve ?? ''} ${c.definizione ?? ''}`)) parole_.add(w);
  }
  for (const q of corso.domande) {
    const testo = Object.values(q).flat(3).filter((v): v is string => typeof v === 'string').join(' ');
    for (const w of parole(testo)) parole_.add(w);
  }
  const ctx = { parole: parole_ };
  contesti.set(corso, ctx);
  return ctx;
}
