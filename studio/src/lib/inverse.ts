import type { Concetto, Corso, Domanda } from './types';

const chiaveNome = (s: string) => s.normalize('NFC').trim().replace(/\s+/g, ' ').replace(/[’‘]/g, "'").toLocaleLowerCase('it');
export function nomiAlternativi(c: Concetto) {
  const visti = new Set([chiaveNome(c.nome)]);
  const distinti = (nome?: string) => {
    const k = nome && chiaveNome(nome);
    if (!k || visti.has(k)) return false;
    visti.add(k);
    return true;
  };
  const latino = distinti(c.latino) ? c.latino : undefined;
  const alias = c.alias.filter(distinti);
  return { latino, alias, tutti: latino ? [latino, ...alias] : alias };
}

/** Solo definizioni curate, non l'inversione automatica di testi che svelano il termine. */
export function creaSchedeInverse(corso: Corso): Domanda[] {
  return corso.concetti.filter((c) => c.schedaInversa).map((c) => {
    const altriNomi = nomiAlternativi(c).tutti;
    return {
      id: `glossario-inversa-${c.id}`, ...(c.secondaria ? { facoltativa: true } : {}),
      tipo: 'flashcard', inversa: c.id, glossario: c.id, livello: 'base',
      // Il titolo della lezione potrebbe suggerire la risposta: si mostra solo la definizione.
      lezione: '', unita: c.unita[0] ?? '', concetti: [c.id],
      domanda: c.schedaInversa!,
      risposta: `**${c.nome}**${altriNomi.length ? `\n\nAnche: ${altriNomi.join('; ')}.` : ''}`,
    };
  });
}

/** Domanda adatta al tipo di voce: di una persona si chiede chi era, di un'opera che cos'è. */
export function domandaGlossario(c: Concetto): string {
  if (c.domandaGlossario) return c.domandaGlossario;
  switch (c.tipo) {
    case 'persona': return `Chi era ${c.nome}?`;
    case 'opera': return `Che cos'è «${c.nome}»?`;
    case 'concetto': case 'istituto': case 'procedura': return `Che cosa significa «${c.nome}»?`;
    default: return `Che cosa indica «${c.nome}»?`;
  }
}

/** Le altre voci si ripassano dal termine alla definizione, senza inventare inverse. */
export function creaDomandeGlossario(corso: Corso, inverse = creaSchedeInverse(corso)): Domanda[] {
  const curate = new Map(inverse.map((q) => [q.inversa!, q]));
  return corso.concetti.map((c): Domanda => curate.get(c.id) ?? {
    id: `glossario-diretta-${c.id}`, ...(c.secondaria ? { facoltativa: true } : {}), tipo: 'flashcard', glossario: c.id, livello: 'base',
    lezione: '', unita: c.unita[0] ?? '', concetti: [c.id],
    domanda: domandaGlossario(c),
    risposta: c.definizione || c.breve || c.nome,
  });
}
