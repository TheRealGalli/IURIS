// Grado di una scheda: che cosa è e quanto conta per l'esame. Decide solo l'ordine con cui le nuove entrano nel
// ripasso e l'etichetta sulla scheda: non tocca mai le scadenze FSRS né i progressi salvati.
import type { Indice } from './data';
import { TIPI_DOMANDA, type Domanda, type TipoConcetto } from './types';

/** 0 «Chiesta all'esame» · 1 «Essenziale» · 2 «Programma» · 3 «Approfondimento». */
export type Grado = 0 | 1 | 2 | 3;
export const GRADI: readonly Grado[] = [0, 1, 2, 3];

/** Nel glossario persone, opere e luoghi vengono per ultimi, salvo che il docente li chieda (voce di una traccia). */
const VOCI_DI_CONTORNO = new Set<TipoConcetto>(['persona', 'opera', 'luogo']);

export const schedaGenerata = (q: Domanda) => !!(q.glossario || q.inversa || q.cronologia);

/**
 * Domande di lezione: `esame` → 0, `essenziale` → 1, `facoltativa` → 3, altrimenti 2.
 * Schede di glossario e cronologia (rango derivato dai contenuti): 1 se toccano una voce di una traccia d'esame o di una
 * domanda essenziale, 3 se sono di contorno (voce o data secondaria; persona, opera o luogo nel glossario), altrimenti 2.
 * Le sequenze «Ordina» della cronologia restano nel programma (2), salvo quelle di contorno.
 */
export function gradoDomanda(idx: Pick<Indice, 'vociTracce' | 'vociEssenziali' | 'concettoById'>, q: Domanda): Grado {
  if (!schedaGenerata(q)) {
    if (q.esame?.length) return 0;
    if (q.facoltativa) return 3;
    return q.essenziale ? 1 : 2;
  }
  if (q.facoltativa) return 3;
  if (q.eventiCronologia) return 2;
  if ((q.concetti ?? []).some((c) => idx.vociTracce.has(c) || idx.vociEssenziali.has(c))) return 1;
  const voce = q.glossario ? idx.concettoById.get(q.glossario) : undefined;
  return voce && VOCI_DI_CONTORNO.has(voce.tipo) ? 3 : 2;
}

/** Domanda di lezione da sapere per passare: chiesta all'esame dai docenti o scelta fra le essenziali. */
export const domandaEssenziale = (q: Domanda) => !schedaGenerata(q) && !q.facoltativa && !!(q.esame?.length || q.essenziale);

export type Ruolo = 'esame' | 'essenziale' | 'programma' | 'approfondimento' | 'glossario' | 'cronologia';

/** Ruolo mostrato sulla scheda: per le schede generate conta la famiglia, per le altre il grado. */
export function ruoloDomanda(q: Domanda): Ruolo {
  if (q.glossario || q.inversa) return 'glossario';
  if (q.cronologia) return 'cronologia';
  if (q.esame?.length) return 'esame';
  if (q.facoltativa) return 'approfondimento';
  return q.essenziale ? 'essenziale' : 'programma';
}

export const RUOLI: Record<Ruolo, { etichetta: string; titolo: string }> = {
  esame: { etichetta: 'Chiesta all\'esame', titolo: 'Traccia data da un docente all\'esame: entra per prima nel ripasso' },
  essenziale: { etichetta: 'Essenziale', titolo: 'Concetto centrale per l\'esame: entra per primo nel ripasso' },
  programma: { etichetta: 'Programma', titolo: 'Nel programma di ripasso: serve per un\'esposizione completa' },
  approfondimento: { etichetta: 'Approfondimento', titolo: 'Dettaglio messo da parte: non entra da solo nel ripasso, lo ritrovi solo se lo provi dal quiz libero' },
  glossario: { etichetta: 'Glossario', titolo: 'Scheda del glossario: si attiva quando studi la lezione che spiega la voce' },
  cronologia: { etichetta: 'Cronologia', titolo: 'Scheda della cronologia: si attiva con le lezioni che trattano l\'evento' },
};

/** Tipo della scheda in breve: le schede generate dicono che cosa chiedono, le altre il tipo di domanda. */
export function tipoScheda(q: Domanda): string {
  if (q.inversa) return 'Scheda inversa';
  if (q.glossario) return 'Definizione';
  if (q.cronologia) return q.eventiCronologia ? 'Ordina' : 'Data';
  return TIPI_DOMANDA[q.tipo];
}
