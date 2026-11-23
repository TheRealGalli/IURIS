// Dopo un risultato di «Cerca»: la parola cercata si illumina nella pagina d'arrivo e la si porta in vista.
// Usa la CSS Custom Highlight API (nessun nodo aggiunto al DOM: React, segni e selezioni degli Originali non se ne
// accorgono). Dove non c'è, si porta in vista lo stesso il punto, senza colore. Il colore sparisce al prossimo cambio pagina.
import { diParola, piega } from './cerca-motore';

export interface Destinazione {
  /** selettori in ordine di preferenza: vale il primo che contiene la parola */
  radici: string[];
  /** portare in vista la prima occorrenza (no dove la pagina scorre da sé: cronologia, norme) */
  scorri: boolean;
}

const NOME = 'iuris-cerca';
type Registro = { set(n: string, h: unknown): void; delete(n: string): void };
const registro = (): Registro | null => (typeof CSS !== 'undefined' && (CSS as unknown as { highlights?: Registro }).highlights) || null;
const Evidenza = (globalThis as unknown as { Highlight?: new (...r: Range[]) => unknown }).Highlight;

let attivo = 0;
export function togliEvidenza() { registro()?.delete(NOME); }

function intervalli(radice: Element, aghi: string[]): Range[] {
  const out: Range[] = [];
  const walk = document.createTreeWalker(radice, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement?.closest('script,style,[aria-hidden="true"]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  for (let n = walk.nextNode() as Text | null; n; n = walk.nextNode() as Text | null) {
    const t = piega(n.data);
    for (const ago of aghi) {
      for (let i = t.indexOf(ago); i >= 0; i = t.indexOf(ago, i + 1)) {
        if (i > 0 && diParola(t.charCodeAt(i - 1))) continue;
        const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + ago.length); out.push(r);
        if (out.length > 400) return out;
      }
    }
  }
  return out.sort((a, b) => a.compareBoundaryPoints(Range.START_TO_START, b));
}

/** Aspetta che la pagina d'arrivo sia pronta (anche dopo il cambio di materia), poi evidenzia e porta in vista. */
export function evidenziaDopo(aghi: string[], dest: Destinazione) {
  const mio = ++attivo;
  togliEvidenza();
  if (!aghi.length) return;
  const inizio = performance.now();
  let radiceVista = 0;
  const prova = () => {
    if (mio !== attivo) return;
    const t = performance.now() - inizio;
    const caricando = !!document.querySelector('main .empty.faint');
    if (!caricando) for (const sel of dest.radici) {
      const radice = document.querySelector(sel);
      if (!radice) continue;
      radiceVista ||= t;
      const r = intervalli(radice, aghi);
      if (!r.length) continue;
      const reg = registro();
      if (reg && Evidenza) reg.set(NOME, new Evidenza(...r));
      if (dest.scorri) {
        // il primo punto fuori dai titoli: il titolo è già in cima alla pagina
        const primo = r.find((x) => !x.startContainer.parentElement?.closest('h1,h2')) ?? r[0];
        const el = primo.startContainer.parentElement;
        if (el) {
          const box = primo.getBoundingClientRect();
          if (box.top < 80 || box.bottom > innerHeight - 80) el.scrollIntoView({ block: 'center', behavior: 'auto' });
        }
      }
      const via = () => { if (mio === attivo) togliEvidenza(); window.removeEventListener('hashchange', via); };
      window.addEventListener('hashchange', via);
      return;
    }
    // la pagina è pronta ma la parola non c'è (testo nascosto o diverso): ci si ferma presto
    if (t < 6000 && (!radiceVista || t - radiceVista < 1200)) setTimeout(prova, 100);
  };
  setTimeout(prova, 60);
}
