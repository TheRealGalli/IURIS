import type { Corso, Domanda, Evento } from './types';
import { titoloSenzaAnno, separaData } from './ordina';
import gruppiFissi from './cronologia-gruppi.json';

/** Gruppi «Ordina» già pubblicati, per materia e unità: i loro id non devono cambiare quando si aggiungono eventi
 *  (i progressi delle schede dipendono dall'id). Li aggiorna `scripts/gruppi-cronologia.mjs` dopo ogni sync. */
const FISSI = gruppiFissi as Record<string, Record<string, string[][]>>;

/** «Quando…?» con il titolo tra virgolette: i titoli sono nomi di eventi, opere o leggi, non frasi. */
export function domandaData(e: Evento): string {
  // senza l'anno, che sarebbe già la risposta («Sentenza n. 131/2022» → «Sentenza n. 131»)
  const t = (titoloSenzaAnno(e.titolo, e.anno) ?? separaData(e.titolo).nome).trim().replace(/[?.]+$/, (m) => (m.includes('?') ? '?' : ''));
  const titolo = t.includes('«') ? t : `«${t}»`;
  return e.tipo === 'periodo' || e.annoFine != null
    ? `In quale periodo si colloca ${titolo}?`
    : `Quando si colloca ${titolo}?`;
}

/** Una carta per ogni data/periodo del corso, senza combinazioni casuali con ID effimeri. */
export function creaDomandeCronologia(corso: Corso): Domanda[] {
  const date: Domanda[] = corso.eventi.map((e) => ({
    id: `cronologia-data-${e.id}`, ...(e.secondaria ? { facoltativa: true } : {}), tipo: 'flashcard', cronologia: e.id,
    lezione: '', unita: e.unita, livello: 'base', concetti: e.concetti,
    pagine: e.pagine, fonteNome: e.fonteNome,
    domanda: domandaData(e),
    risposta: `**${e.data}**${e.approssimato ? '\n\nDatazione approssimativa.' : ''}\n\n${e.descrizione}`,
  }));
  const ordini: Domanda[] = [];
  for (const unita of corso.unita) {
    const ammessi = corso.eventi.filter((e) => e.unita === unita.id && e.tipo !== 'periodo' && !e.approssimato && e.annoFine == null && Number.isFinite(e.anno))
      // sulle schede da ordinare solo il nome: un titolo che contiene il suo anno anche dopo il taglio resta fuori
      .filter((e) => titoloSenzaAnno(e.titolo, e.anno) != null)
      .sort((a, b) => a.anno - b.anno || a.id.localeCompare(b.id));
    const nome = (e: Evento) => titoloSenzaAnno(e.titolo, e.anno)!.toLocaleLowerCase('it');
    // prima i gruppi già pubblicati (stesso id di prima), se i loro eventi ci sono ancora e restano ordinabili
    const perId = new Map(ammessi.map((e) => [e.id, e]));
    const gruppi: { chiave: string; eventi: Evento[] }[] = [];
    const presi = new Set<string>();
    for (const ids of FISSI[corso.materia.slug]?.[unita.id] ?? []) {
      // un evento che non è più ordinabile (ora è un periodo, ha la data di un altro…) esce dal gruppo: l'id resta
      const anniG = new Set<number>(), nomiG = new Set<string>();
      const g = ids.map((id) => perId.get(id)).filter((e): e is Evento => !!e && !presi.has(e.id))
        .filter((e) => { if (anniG.has(e.anno) || nomiG.has(nome(e))) return false; anniG.add(e.anno); nomiG.add(nome(e)); return true; });
      if (g.length < 3) continue;
      gruppi.push({ chiave: ids.join('--'), eventi: g.sort((x, y) => x.anno - y.anno || x.id.localeCompare(y.id)) });
      g.forEach((e) => presi.add(e.id));
    }
    // Ripeti anche per gli eventi con lo stesso anno o titolo di uno già scelto.
    // Così il primo sync registra tutti i gruppi che produrrebbe il successivo.
    while (true) {
      const anni = new Set<number>(), titoli = new Set<string>();
      const liberi = ammessi.filter((e) => {
        if (presi.has(e.id) || anni.has(e.anno) || titoli.has(nome(e))) return false;
        anni.add(e.anno); titoli.add(nome(e)); return true;
      });
      if (liberi.length < 3) break;
      for (let i = 0; i + 2 < liberi.length; i += 5) {
        const g = liberi.slice(i, i + 5);
        gruppi.push({ chiave: g.map((e) => e.id).join('--'), eventi: g });
        g.forEach((e) => presi.add(e.id));
      }
    }
    for (const { chiave, eventi: gruppo } of gruppi) {
      const ids = gruppo.map((e) => e.id);
      const id = `cronologia-ordine-${unita.id}-${chiave}`;
      // una sequenza fatta soprattutto di date di contorno è di contorno anch'essa
      const diContorno = gruppo.filter((e) => e.secondaria).length * 2 > gruppo.length;
      ordini.push({ id, ...(diContorno ? { facoltativa: true } : {}), cronologia: id, eventiCronologia: ids, tipo: 'ordina', livello: 'medio',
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
