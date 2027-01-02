import type { Concetto, Domanda, Lezione } from './types';

/** Una citazione e un'etichetta di una domanda possono rimandare a un capitolo successivo.
 * Per la definizione contano prima di tutto le pagine in cui viene spiegata. */
export function lezioniDellaVoce(c: Concetto, lezioni: Lezione[], riferimenti: Set<string>, domande: Domanda[]) {
  const pertinenti = lezioni.filter(l => c.unita.includes(l.unita));
  const conPagine = pertinenti.filter(l => l.pagine && c.pagine?.some(p =>
    p.unita === l.unita && (!p.fonteNome || p.fonteNome === l.fonteNome)
    && p.pagine[0] <= l.pagine![1] && p.pagine[1] >= l.pagine![0]));
  const candidate = conPagine.length ? conPagine : (pertinenti.length ? pertinenti : lezioni).filter(l =>
    c.lezioni.includes(l.id) || l.concetti.includes(c.id));
  const tratta = (l: Lezione) => l.concetti.includes(c.id) || c.lezioni.includes(l.id);
  const centrale = candidate.filter(l => tratta(l) && domande.some(q =>
    q.lezione === l.id && !q.facoltativa && (q.essenziale || q.esame?.length || q.concetti?.length === 1)));
  if (centrale.length) return centrale.map(l => l.id);
  const esplicite = candidate.filter(tratta);
  if (esplicite.length) return esplicite.map(l => l.id);
  if (conPagine.length) return conPagine.filter(l => riferimenti.has(l.id)).map(l => l.id);
  // Senza pagine né spiegazioni si attende l'unità completa. Per le voci prive
  // di unità conserviamo gli eventuali riferimenti disponibili.
  return c.unita.length ? [] : [...riferimenti];
}
