// Voce gratuita del browser: sintesi (legge le domande) e riconoscimento (trascrive la risposta).
import { norm } from './data';

export function puoParlare() { return typeof window !== 'undefined' && 'speechSynthesis' in window; }

/** Lingua di una domanda: le domande di Inglese giuridico in inglese («Answer in English: …») si leggono e si dettano in
 *  inglese; il resto in italiano. Senza la formula, prevale la lingua delle parole più comuni. */
const PAROLE_EN = /\b(?:the|of|and|is|are|was|to|which|what|how|why|does|this|that|with|by)\b/gi;
const PAROLE_IT = /\b(?:il|lo|la|gli|le|di|del|della|che|è|per|una?|non|con|nel|nella|sono|come|quale|perché)\b/gi;
export function linguaDi(testo: string): 'it-IT' | 'en-GB' {
  if (/^\s*Answer in English\b/i.test(testo)) return 'en-GB';
  const en = testo.match(PAROLE_EN)?.length ?? 0, it = testo.match(PAROLE_IT)?.length ?? 0;
  return en >= 3 && en > 2 * it ? 'en-GB' : 'it-IT';
}

export function leggiAdAltaVoce(testo: string, onEnd?: () => void) {
  if (!puoParlare()) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(testo);
  const lingua = linguaDi(testo);
  u.lang = lingua;
  u.rate = 1;
  const voci = speechSynthesis.getVoices(), lang = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-');
  const voce = voci.find((v) => lang(v) === lingua) ?? voci.find((v) => lang(v).startsWith(lingua.slice(0, 2)));
  if (voce) u.voice = voce;
  if (onEnd) u.onend = onEnd;
  speechSynthesis.speak(u);
}
export function zitto() { if (puoParlare()) speechSynthesis.cancel(); }

/* eslint-disable @typescript-eslint/no-explicit-any */
const Riconoscitore: any = typeof window !== 'undefined'
  ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
  : null;
export const puoAscoltare = () => !!Riconoscitore;

export interface Ascolto { stop: () => void }
export function ascolta(onTesto: (finale: string, provvisorio: string) => void, onFine: (errore?: string) => void, lingua: 'it-IT' | 'en-GB' = 'it-IT'): Ascolto | null {
  if (!Riconoscitore) return null;
  const r = new Riconoscitore();
  r.lang = lingua;
  r.continuous = true;
  r.interimResults = true;
  let finale = '';
  r.onresult = (e: any) => {
    let provv = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript;
      if (e.results[i].isFinal) finale += t + ' ';
      else provv += t;
    }
    onTesto(finale, provv);
  };
  r.onerror = (e: any) => onFine(e.error === 'not-allowed' ? 'Microfono non autorizzato' : e.error);
  r.onend = () => onFine();
  r.start();
  return { stop: () => r.stop() };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/** Quali punti della checklist sono stati toccati, cercando le parole chiave nel testo */
export function puntiDetti(testo: string, punti: { chiavi: string[] }[]): boolean[] {
  const t = ` ${norm(testo)} `;
  return punti.map((p) => p.chiavi.some((k) => k && t.includes(norm(k))));
}
