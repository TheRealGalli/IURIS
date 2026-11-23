import type { Corso, Domanda, Evento } from './types';
import { titoloSenzaAnno } from './ordina';

/** «Quando…?» con il titolo tra virgolette: i titoli sono nomi di eventi, opere o leggi, non frasi. */
export function domandaData(e: Evento): string {
  const t = e.titolo.trim().replace(/[?.]+$/, (m) => (m.includes('?') ? '?' : ''));
  const titolo = t.includes('«') ? t : `«${t}»`;
  return e.tipo === 'periodo' || e.annoFine != null
    ? `In quale periodo si colloca ${titolo}?`
    : `Quando si colloca ${titolo}?`;
}

/** Una carta per ogni data/periodo del corso, senza combinazioni casuali con ID effimeri. */
export function creaDomandeCronologia(corso: Corso): Domanda[] {
  const date: Domanda[] = corso.eventi.map((e) => ({
    id: `cronologia-data-${e.id}`, tipo: 'flashcard', cronologia: e.id,
    lezione: '', unita: e.unita, livello: 'base', concetti: e.concetti,
    pagine: e.pagine, fonteNome: e.fonteNome,
    domanda: domandaData(e),
    risposta: `**${e.data}**${e.approssimato ? '\n\nDatazione approssimativa.' : ''}\n\n${e.descrizione}`,
  }));
  const ordini: Domanda[] = [];
  for (const unita of corso.unita) {
    const anni = new Set<number>(), titoli = new Set<string>();
    const eventi = corso.eventi.filter((e) => e.unita === unita.id && e.tipo !== 'periodo' && !e.approssimato && e.annoFine == null && Number.isFinite(e.anno))
      // sulle schede da ordinare solo il nome: un titolo che contiene il suo anno anche dopo il taglio resta fuori
      .filter((e) => titoloSenzaAnno(e.titolo, e.anno) != null)
      .sort((a, b) => a.anno - b.anno || a.id.localeCompare(b.id)).filter((e) => {
        const titolo = titoloSenzaAnno(e.titolo, e.anno)!.toLocaleLowerCase('it');
        if (anni.has(e.anno) || titoli.has(titolo)) return false;
        anni.add(e.anno); titoli.add(titolo); return true;
      });
    for (let i = 0; i < eventi.length; i += 5) {
      const gruppo: Evento[] = eventi.slice(i, i + 5);
      if (gruppo.length < 3) continue;
      const ids = gruppo.map((e) => e.id);
      const id = `cronologia-ordine-${unita.id}-${ids.join('--')}`;
      ordini.push({ id, cronologia: id, eventiCronologia: ids, tipo: 'ordina', livello: 'medio',
        lezione: '', unita: unita.id, concetti: [...new Set(gruppo.flatMap((e) => e.concetti ?? []))],
        consegna: 'Metti gli eventi in ordine cronologico, dal più antico al più recente.',
        // «Nome (data)»: la data si separa nella scheda e compare solo dopo la verifica (vociOrdina)
        elementi: gruppo.map((e) => `${titoloSenzaAnno(e.titolo, e.anno)} (${e.data})`),
        spiegazione: gruppo.map((e) => `**${e.data}** — ${e.titolo}`).join('  \n'),
      });
    }
  }
  return [...date, ...ordini];
}
