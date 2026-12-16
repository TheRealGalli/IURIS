import { marked } from 'marked';
import type { Concetto } from './types';

marked.setOptions({ gfm: true, breaks: false });

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

/**
 * Markdown → HTML, con i link ai concetti [[id]] / [[id|testo]] trasformati in
 * <a class="cx" data-c="id">. I concetti sconosciuti restano testo semplice.
 */
export function renderMd(md: string, concetti?: Map<string, Concetto>, opz: { grezzo?: boolean } = {}): string {
  const withLinks = (opz.grezzo ? md || '' : capoversi(md || '')).replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_, id: string, testo?: string) => {
    const c = concetti?.get(id.trim());
    const label = testo?.trim() || c?.nome || id.replace(/-/g, ' ');
    if (!c) return label;
    return `<a class="cx" href="#/concetto/${encodeURIComponent(c.id)}" data-c="${esc(c.id)}">${esc(label)}</a>`;
  });
  return marked.parse(withLinks) as string;
}

const BLOCCO = /^(?:\s|\||#{1,6}\s|[-*+]\s|\d{1,3}[.)]\s|>|```|<)/;
/**
 * Sintesi, definizioni e risposte vanno a capo con un solo «\n» tra due capoversi: in Markdown (breaks: false) le due
 * righe si fonderebbero in un unico capoverso, e una riga di testo dopo una tabella finirebbe dentro la tabella.
 * Qui un a capo singolo prima di una riga di testo diventa un capoverso nuovo (elenchi, tabelle, titoli, righe rientrate
 * e blocchi di codice restano come sono; «• » a inizio riga diventa una voce d'elenco). Non vale per i blocchi degli
 * Originali (`grezzo`), già divisi in capoversi.
 */
/**
 * Formule brevi nel testo corrente («P = 10 − q», «X > Z», «C + I + G»): spazi non separabili attorno agli operatori,
 * così la riga non va a capo sul segno. Solo catene fino a 32 caratteri e mai in tabelle o titoli (celle strette);
 * le formule più lunghe restano libere di andare a capo.
 */
const FORMULA = /(?:[^\s|[\]]{1,12} [=−+·÷×≤≥<>] )+[^\s|[\]]{1,12}/g;
export function formule(riga: string): string {
  if (/^\s*(?:\||#)/.test(riga) || !/ [=−+·÷×≤≥<>] /.test(riga)) return riga;
  return riga.replace(FORMULA, (f) => (f.length <= 32 ? f.replace(/ /g, '\u00a0') : f));
}

export function capoversi(md: string): string {
  if (!md.includes('\n')) return formule(md);
  const righe = md.split('\n'), out: string[] = [];
  let codice = false;
  for (let i = 0; i < righe.length; i++) {
    // «• voce» scritto a mano: un vero elenco puntato, non una riga per capoverso
    const r = codice ? righe[i] : righe[i].replace(/^•\s+/, '- '), prima = out.length ? out[out.length - 1] : '';
    if (r.startsWith('```')) codice = !codice;
    if (!codice && i > 0 && r.trim() && prima.trim() && !BLOCCO.test(r) && !prima.startsWith('```')) out.push('');
    out.push(codice ? r : formule(r));
  }
  return out.join('\n');
}

/** Testo semplice (senza markdown né link) per anteprime e ricerca */
export function testoPiano(md: string): string {
  return (md || '')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_, id: string, t?: string) => t || id.replace(/-/g, ' '))
    .replace(/[#*_>`|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
