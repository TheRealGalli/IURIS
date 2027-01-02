import { lezioniDellaVoce } from './progressione';
import { createContext, useContext } from 'react';
import type { Concetto, Corso, Domanda, Evento, FonteEsame, Lezione, Manifest, Relazione, TracciaEsame, Unita } from './types';
import { creaDomandeGlossario, creaSchedeInverse } from './inverse';
import { creaDomandeCronologia } from './domande-eventi';
import { dopoOgniMigrazione, registraMigrazione } from './store';
import { migraSegniOriginali } from './migrazione-segni';

// Dopo ogni migrazione dei progressi (ripristino di un backup, fine della demo) si riportano anche i segni degli
// Originali sostituiti sul testo nuovo (lib/migrazione-segni.ts).
dopoOgniMigrazione(() => { void migraSegniOriginali(); });

export async function fetchManifest(): Promise<Manifest> {
  const r = await fetch('content/manifest.json', { cache: 'no-store' });
  if (!r.ok) throw new Error('manifest non trovato');
  const manifest: Manifest = await r.json();
  // Prima di mostrare le materie: preferenza e materie confluite (le tabelle degli id arrivano con corso.json).
  for (const m of manifest.materie) if (m.migrazione) try { registraMigrazione(m.slug, m.migrazione); } catch { /* si riprova con corso.json */ }
  return manifest;
}

export interface Indice {
  corso: Corso;
  unitaById: Map<string, Unita>;
  lezioni: Lezione[];
  lezioneById: Map<string, Lezione>;
  concettoById: Map<string, Concetto>;
  domandaById: Map<string, Domanda>;
  schedeInverse: Domanda[];
  domandeGlossario: Domanda[];
  domandeCronologia: Domanda[];
  requisitiDomanda: Map<string, RequisitiDomanda>;
  domandePerLezione: Map<string, Domanda[]>;
  domandePerConcetto: Map<string, Domanda[]>;
  relazioniPerConcetto: Map<string, Relazione[]>;
  eventiPerConcetto: Map<string, Evento[]>;
  /** tracce d'esame dei docenti: per lezione, per voce, per unità (nell'ordine del file) */
  fontiEsame: Map<string, FonteEsame>;
  traccePerLezione: Map<string, TracciaEsame[]>;
  traccePerConcetto: Map<string, TracciaEsame[]>;
  traccePerUnita: Map<string, TracciaEsame[]>;
  /** voci elencate nei `concetti` di una traccia d'esame e voci delle domande essenziali (o d'esame): portano avanti nel
   *  ripasso le schede di glossario e cronologia che le toccano (lib/grado.ts) */
  vociTracce: Set<string>;
  vociEssenziali: Set<string>;
  /** pagine totali coperte dalle lezioni (unione) */
  pagineTotali: number;
}

export interface RequisitiDomanda { lezioni: string[]; unita: string[]; tutti?: RequisitiDomanda[] }

function push<K, V>(m: Map<K, V[]>, k: K, v: V) {
  const arr = m.get(k);
  if (arr) arr.push(v); else m.set(k, [v]);
}

export function indicizza(corso: Corso): Indice {
  const lezioni = corso.unita.flatMap((u) => u.lezioni);
  const schedeInverse = creaSchedeInverse(corso);
  const domandeGlossario = creaDomandeGlossario(corso, schedeInverse);
  const domandeCronologia = creaDomandeCronologia(corso);
  const domande = [...corso.domande, ...domandeGlossario, ...domandeCronologia];
  const domandePerLezione = new Map<string, Domanda[]>();
  const domandePerConcetto = new Map<string, Domanda[]>();
  for (const q of domande) {
    if (!q.glossario && !q.cronologia && !q.inversa) push(domandePerLezione, q.lezione, q);
    for (const c of q.concetti ?? []) push(domandePerConcetto, c, q);
  }
  const relazioniPerConcetto = new Map<string, Relazione[]>();
  for (const r of corso.relazioni) { push(relazioniPerConcetto, r.da, r); push(relazioniPerConcetto, r.a, r); }
  const eventiPerConcetto = new Map<string, Evento[]>();
  for (const e of corso.eventi) for (const c of e.concetti ?? []) push(eventiPerConcetto, c, e);
  const lessonIds = new Set(lezioni.map((l) => l.id));
  const riferimentiConcetti = new Map(corso.concetti.map((c) => [c.id, new Set(c.lezioni.filter((id) => lessonIds.has(id)))]));
  for (const l of lezioni) for (const id of l.concetti) riferimentiConcetti.get(id)?.add(l.id);
  for (const q of corso.domande) if (lessonIds.has(q.lezione)) for (const id of q.concetti ?? []) riferimentiConcetti.get(id)?.add(q.lezione);
  const requisitiDomanda = new Map<string, RequisitiDomanda>();
  for (const q of corso.domande) requisitiDomanda.set(q.id, { lezioni: lessonIds.has(q.lezione) ? [q.lezione] : [], unita: [q.unita] });
  for (const q of domandeGlossario) {
    const c = corso.concetti.find((c) => c.id === q.glossario)!;
    requisitiDomanda.set(q.id, { lezioni: lezioniDellaVoce(c, lezioni, riferimentiConcetti.get(c.id)!, domandePerConcetto.get(c.id) ?? []), unita: c.unita });
  }
  const requisitoEvento = (e: Evento): RequisitiDomanda => {
    const pertinenti = lezioni.filter((l) => l.unita === e.unita && (!e.fonteNome || l.fonteNome === e.fonteNome));
    const riferimenti = e.pagine ? pertinenti.filter((l) => l.pagine && l.pagine[0] <= e.pagine![1] && l.pagine[1] >= e.pagine![0])
      : pertinenti.filter((l) => (e.concetti ?? []).some((id) => riferimentiConcetti.get(id)?.has(l.id)));
    return { lezioni: riferimenti.map((l) => l.id), unita: [e.unita] };
  };
  const eventiById = new Map(corso.eventi.map((e) => [e.id, e]));
  for (const q of domandeCronologia) requisitiDomanda.set(q.id, q.eventiCronologia
    ? { lezioni: [], unita: [q.unita], tutti: q.eventiCronologia.map((id) => requisitoEvento(eventiById.get(id)!)) }
    : requisitoEvento(eventiById.get(q.cronologia!)!));
  const traccePerLezione = new Map<string, TracciaEsame[]>();
  const traccePerConcetto = new Map<string, TracciaEsame[]>();
  const traccePerUnita = new Map<string, TracciaEsame[]>();
  const unitaDiLezione = new Map(lezioni.map((l) => [l.id, l.unita]));
  for (const t of corso.esame?.tracce ?? []) {
    for (const l of t.lezioni) push(traccePerLezione, l, t);
    for (const c of t.concetti) push(traccePerConcetto, c, t);
    for (const u of new Set(t.lezioni.map((l) => unitaDiLezione.get(l)).filter((u): u is string => !!u))) push(traccePerUnita, u, t);
  }
  const vociTracce = new Set((corso.esame?.tracce ?? []).flatMap((t) => t.concetti));
  const vociEssenziali = new Set(corso.domande.filter((q) => !q.facoltativa && (q.essenziale || q.esame?.length)).flatMap((q) => q.concetti ?? []));
  const pagine = new Set<string>();
  for (const l of lezioni) if (l.pagine) for (let p = l.pagine[0]; p <= l.pagine[1]; p++) pagine.add(`${l.fonte ?? ''}:${p}`);
  return {
    corso,
    unitaById: new Map(corso.unita.map((u) => [u.id, u])),
    lezioni,
    lezioneById: new Map(lezioni.map((l) => [l.id, l])),
    concettoById: new Map(corso.concetti.map((c) => [c.id, c])),
    domandaById: new Map(domande.map((q) => [q.id, q])),
    schedeInverse, domandeGlossario, domandeCronologia, requisitiDomanda,
    domandePerLezione, domandePerConcetto, relazioniPerConcetto, eventiPerConcetto,
    fontiEsame: new Map((corso.esame?.fonti ?? []).map((f) => [f.id, f])),
    traccePerLezione, traccePerConcetto, traccePerUnita, vociTracce, vociEssenziali,
    pagineTotali: pagine.size,
  };
}

const cache = new Map<string, Promise<Indice>>();
export function caricaCorso(file: string): Promise<Indice> {
  if (!cache.has(file)) {
    cache.set(file, fetch(file, { cache: 'no-store' })
      .then((r) => { if (!r.ok) throw new Error(`corso non trovato: ${file}`); return r.json(); })
      .then((c: Corso) => {
        // Progressi salvati con id vecchi: si rinominano prima che la materia si apra (prima di ogni nuova risposta).
        if (c.migrazione) try { registraMigrazione(c.materia.slug, c.migrazione); } catch (e) { console.warn('Migrazione dei progressi non riuscita', e); }
        // Segni degli Originali sostituiti da un testo nuovo: in sottofondo, dopo la migrazione dei progressi.
        void migraSegniOriginali(c.materia.slug);
        return indicizza(c);
      }));
  }
  return cache.get(file)!;
}

export const CorsoContext = createContext<Indice | null>(null);
export function useCorso(): Indice {
  const c = useContext(CorsoContext);
  if (!c) throw new Error('useCorso fuori dal CorsoContext');
  return c;
}

export const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[«»"'’]/g, '').trim();

export function testoDomanda(q: Domanda): string {
  switch (q.tipo) {
    case 'verofalso': return q.affermazione;
    case 'completa': return q.testo.replace(/\{\{([^}]+)\}\}/g, '____');
    case 'ordina': case 'abbina': return q.consegna;
    default: return q.domanda;
  }
}
