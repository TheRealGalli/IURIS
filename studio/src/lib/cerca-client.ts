// Ricerca generale nella pagina: un solo Web Worker per tutta la sessione, con gli indici delle materie già caricati.
// Gli indici si scaricano alla prima apertura di «Cerca», non all'avvio dell'app.
import { useEffect, useState, useSyncExternalStore } from 'react';
import type { GruppoRisultati } from './cerca-motore';
import type { Richiesta } from './cerca.worker';

export interface EsitoRicerca { q: string; gruppi: GruppoRisultati[]; pronte: string[]; ms: number }
type Stato = Record<string, 'carico' | 'pronta' | 'errore'>;

let worker: Worker | null = null;
let ripiego: Promise<typeof import('./cerca-motore')> | null = null;
const ripiegoMaterie = new Map<string, import('./cerca-motore').MateriaIndicizzata>();
let stato: Stato = {};
const iscritti = new Set<() => void>();
const attese = new Map<number, (e: EsitoRicerca) => void>();
let prossimo = 1;

const imposta = (slug: string, s: Stato[string]) => { stato = { ...stato, [slug]: s }; iscritti.forEach((f) => f()); };
const urlIndice = (slug: string) => new URL(`${import.meta.env.BASE_URL}content/cerca/${slug}.json`, location.href).href;

function avviaWorker(): Worker | null {
  if (worker || ripiego) return worker;
  try {
    worker = new Worker(new URL('./cerca.worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (e: MessageEvent) => {
      const m = e.data;
      if (m.tipo === 'pronta') imposta(m.slug, 'pronta');
      else if (m.tipo === 'errore') { console.warn(`Ricerca: ${m.slug}: ${m.messaggio}`); imposta(m.slug, 'errore'); }
      else if (m.tipo === 'risultati') { attese.get(m.id)?.(m); attese.delete(m.id); }
    };
    worker.onerror = () => {
      // il Worker non parte (browser molto vecchio, politica di sicurezza): stesso motore nella pagina
      worker?.terminate(); worker = null; ripiego = import('./cerca-motore'); stato = {};
      for (const [id, ok] of attese) { ok({ q: '', gruppi: [], pronte: [], ms: 0 }); attese.delete(id); }
      iscritti.forEach((f) => f());
    };
  } catch {
    worker = null; ripiego = import('./cerca-motore');
  }
  return worker;
}

/** Chiede gli indici delle materie che mancano (nell'ordine dato). */
export function preparaRicerca(slugs: string[]) {
  const mancanti = slugs.filter((s) => !stato[s] || stato[s] === 'errore');
  if (!mancanti.length) return;
  for (const s of mancanti) imposta(s, 'carico');
  const w = avviaWorker();
  if (w) { w.postMessage({ tipo: 'carica', materie: mancanti.map((slug) => ({ slug, url: urlIndice(slug) })) } satisfies Richiesta); return; }
  // senza Worker: stesso motore nella pagina, una materia dopo l'altra
  void (async () => {
    for (const slug of mancanti) {
      try {
        const motore = await ripiego!;
        const r = await fetch(urlIndice(slug));
        if (!r.ok) throw new Error(String(r.status));
        ripiegoMaterie.set(slug, motore.preparaMateria(await motore.unisciRaccolte(await r.json(), urlIndice(slug))));
        imposta(slug, 'pronta');
      } catch { imposta(slug, 'errore'); }
    }
  })();
}

export async function cercaNelCorso(q: string, materie: string[], limiti?: Record<string, number>): Promise<EsitoRicerca> {
  const w = avviaWorker();
  if (w) {
    const id = prossimo++;
    return new Promise((ok) => { attese.set(id, ok); w.postMessage({ tipo: 'cerca', id, q, materie, limiti } satisfies Richiesta); });
  }
  const motore = await ripiego!;
  const inizio = performance.now();
  const pronte = materie.map((s) => ripiegoMaterie.get(s)).filter((x): x is NonNullable<typeof x> => !!x);
  return { q, gruppi: motore.cerca(pronte, q, 30, limiti), pronte: pronte.map((x) => x.slug), ms: Math.round(performance.now() - inizio) };
}

export function useStatoRicerca(): Stato {
  return useSyncExternalStore((f) => { iscritti.add(f); return () => iscritti.delete(f); }, () => stato);
}

/** Valore che segue `v` con un ritardo breve (battitura). */
export function useRitardato<T>(v: T, ms: number): T {
  const [x, setX] = useState(v);
  useEffect(() => { const t = setTimeout(() => setX(v), ms); return () => clearTimeout(t); }, [v, ms]);
  return x;
}
