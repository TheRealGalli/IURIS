// Web Worker della ricerca generale: scarica gli indici delle materie (una volta sola) e cerca senza bloccare la pagina.
import { cerca, preparaMateria, type FileIndice, type MateriaIndicizzata } from './cerca-motore';

export type Richiesta =
  | { tipo: 'carica'; materie: { slug: string; url: string }[] }
  | { tipo: 'cerca'; id: number; q: string; materie: string[]; limiti?: Record<string, number> };

const materie = new Map<string, MateriaIndicizzata>();
const inCorso = new Set<string>();
const ctx = self as unknown as { postMessage(m: unknown): void; onmessage: ((e: MessageEvent<Richiesta>) => void) | null };

async function carica(slug: string, url: string) {
  if (materie.has(slug) || inCorso.has(slug)) return;
  inCorso.add(slug);
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`indice non trovato (${r.status})`);
    const file = (await r.json()) as FileIndice;
    materie.set(slug, preparaMateria(file));
    ctx.postMessage({ tipo: 'pronta', slug });
  } catch (e) {
    ctx.postMessage({ tipo: 'errore', slug, messaggio: String((e as Error)?.message ?? e) });
  } finally { inCorso.delete(slug); }
}

ctx.onmessage = (e) => {
  const m = e.data;
  if (m.tipo === 'carica') {
    // tutte insieme, chieste nell'ordine dato (prima la materia aperta): ognuna è cercabile appena arriva
    for (const x of m.materie) void carica(x.slug, x.url);
  } else if (m.tipo === 'cerca') {
    const inizio = performance.now();
    const pronte = m.materie.map((s) => materie.get(s)).filter((x): x is MateriaIndicizzata => !!x);
    const gruppi = cerca(pronte, m.q, 30, m.limiti);
    ctx.postMessage({ tipo: 'risultati', id: m.id, q: m.q, gruppi, pronte: pronte.map((x) => x.slug), ms: Math.round(performance.now() - inizio) });
  }
};
