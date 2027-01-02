// Ripetizione spaziata (FSRS) e calcolo della padronanza: tutto in locale, senza AI.
import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs';
import type { Indice, RequisitiDomanda } from './data';
import type { Domanda, Lezione } from './types';
import { aggiorna, DOMANDE_VERIFICA_INIZIALE, fuoriProgramma, giornoDi, haAttivita, type CartaSalvata, type Progresso } from './store';
import { giorniTra, isoDi, oggiISO } from './util';
import { GRADI, gradoDomanda, type Grado } from './grado';

export { Rating };
export type Voto = Grade; // 1 di nuovo · 2 difficile · 3 bene · 4 facile

// FSRS con obiettivo 90% di ricordo. Solo «Non la sapevo» riporta la domanda in giornata (10 minuti): una risposta
// data «A fatica», «La sapevo» o «Facile» entra subito nel ciclo a giorni. Con i passi brevi predefiniti (1 e 10 minuti)
// anche le domande sapute tornavano dopo pochi minuti e la coda del giorno cresceva invece di calare.
const scheduler = fsrs({ enable_fuzz: true, request_retention: 0.9, learning_steps: ['10m'], relearning_steps: ['10m'] });
// «A fatica» su una domanda mai vista: niente passo breve (sarebbero 15 minuti), parte dal ciclo a giorni.
const senzaPassi = fsrs({ enable_fuzz: true, request_retention: 0.9, enable_short_term: false });

const daSalvata = (c: CartaSalvata): Card => ({
  ...c, due: new Date(c.due), last_review: c.last_review ? new Date(c.last_review) : undefined,
});
const daSalvare = (c: Card): CartaSalvata => ({
  ...c, due: c.due.toISOString(), last_review: c.last_review?.toISOString(),
});

export function registraRisposta(slug: string, domanda: string, voto: Voto, now = new Date()) {
  aggiorna(slug, (p) => {
    const salvata = p.carte[domanda];
    const prima = salvata ? daSalvata(salvata) : createEmptyCard(now);
    // La prima introduzione rimane stabile anche dopo più ripetizioni nello stesso giorno.
    // Per le vecchie carte con una sola risposta conosciamo ancora quella data.
    const introdotta = salvata?.introdotta ?? (!salvata ? now.toISOString() : salvata.reps === 1 ? p.esiti[domanda]?.quando : undefined);
    const { card } = (!salvata && voto === 2 ? senzaPassi : scheduler).next(prima, now, voto);
    p.carte[domanda] = { ...daSalvare(card), ...(introdotta ? { introdotta } : {}) };
    const e = p.esiti[domanda] ?? { ultimo: voto, n: 0, giuste: 0, quando: '' };
    e.ultimo = voto; e.n += 1; if (voto >= 3) e.giuste += 1; e.quando = now.toISOString();
    p.esiti[domanda] = e;
    const g = giornoDi(p, isoDi(now));
    g.risposte += 1; if (voto >= 3) g.corrette += 1;
  });
}

const FATTORE: Record<number, number> = { 1: 0.3, 2: 0.65, 3: 0.95, 4: 1 };

/** 0–1: quanto la domanda è "sicura" adesso. null se mai vista. */
export function padronanzaDomanda(p: Progresso, id: string, now = new Date()): number | null {
  const c = p.carte[id];
  if (!c) return null;
  const r = scheduler.retrievability(daSalvata(c), now);
  const voto = p.esiti[id]?.ultimo ?? 3;
  // La stabilità pesa poco: una risposta giusta e recente conta già come «la sai»; col tempo cala il ricordo (r).
  const stab = Math.min(1, c.stability / 21);
  return Math.max(0, Math.min(1, r * (FATTORE[voto] ?? 0.9) * (0.8 + 0.2 * stab)));
}

/** Le domande ancora nel programma di studio: quelle tolte dallo studente non contano più da nessuna parte. */
type ConId = { id: string; facoltativa?: boolean };
/** Approfondimento mai provato: resta fuori da ripasso e conteggi. Con una scheda già avviata continua il suo ciclo. */
export const daParte = (p: Progresso, q: ConId): boolean => q.facoltativa === true && !p.carte[q.id];
export function nelProgramma<T extends ConId>(p: Progresso, domande: T[]): T[];
export function nelProgramma<T extends ConId>(p: Progresso, domande: T[] | undefined): T[] | undefined;
export function nelProgramma<T extends ConId>(p: Progresso, domande: T[] | undefined): T[] | undefined {
  if (!domande || (!p.fuoriProgramma && !domande.some((q) => q.facoltativa))) return domande;
  return domande.filter((q) => !fuoriProgramma(p, q.id) && !daParte(p, q));
}

/**
 * `valore`: media su tutte le domande (le non viste contano 0), cioè avanzamento complessivo.
 * `media`: media sulle sole domande viste, cioè quanto sai ciò che hai già provato: decide il livello (li sai, così così…).
 * Le domande tolte dal programma non entrano nei conteggi.
 */
export function padronanza(p: Progresso, tutte: Domanda[] | undefined, now = new Date()) {
  const domande = nelProgramma(p, tutte);
  if (!domande?.length) return { valore: null as number | null, media: null as number | null, viste: 0, totali: 0 };
  let s = 0, viste = 0;
  for (const q of domande) {
    const m = padronanzaDomanda(p, q.id, now);
    if (m != null) { s += m; viste++; }
  }
  return { valore: viste ? s / domande.length : 0, media: viste ? s / viste : null, viste, totali: domande.length };
}

export type Livello = 'ignoto' | 'debole' | 'medio' | 'forte';
export function livello(v: number | null, viste = 1): Livello {
  if (v == null || viste === 0) return 'ignoto';
  if (v < 0.4) return 'debole';
  if (v < 0.75) return 'medio';
  return 'forte';
}

export type StatoLezione = 'nuova' | 'studiata' | 'in-ripasso' | 'padroneggiata';
export function statoLezione(idx: Indice, p: Progresso, l: Lezione): StatoLezione {
  const studiata = !!p.lezioni[l.id]?.studiata;
  const m = padronanza(p, idx.domandePerLezione.get(l.id));
  if (m.valore != null && m.valore >= 0.75) return 'padroneggiata';
  if (m.viste >= Math.ceil(m.totali / 2) && m.totali > 0) return 'in-ripasso';
  if (studiata) return 'studiata';
  return 'nuova';
}

export const ETICHETTA_STATO: Record<StatoLezione, string> = {
  nuova: 'Da studiare', studiata: 'Studiata', 'in-ripasso': 'In ripasso', padroneggiata: 'Padroneggiata',
};

export function pagineStudiate(idx: Indice, p: Progresso): number {
  const set = new Set<string>();
  for (const l of idx.lezioni) {
    if (!p.lezioni[l.id]?.studiata || !l.pagine) continue;
    for (let x = l.pagine[0]; x <= l.pagine[1]; x++) set.add(`${l.fonte ?? ''}:${x}`);
  }
  return set.size;
}

/** Porta le verifiche ancora nuove davanti al resto, conservando l'ordine interno e le ripetizioni. */
export function ordinaRipasso(domande: Domanda[], verifiche: Domanda[]): Domanda[] {
  const prioritarie = new Set(verifiche.map((q) => q.id));
  if (!prioritarie.size) return domande;
  const ordinate = [...domande.filter((q) => prioritarie.has(q.id)), ...domande.filter((q) => !prioritarie.has(q.id))];
  return ordinate.every((q, i) => q === domande[i]) ? domande : ordinate;
}

/**
 * Distribuisce le nuove in mezzo ai ripassi, in proporzione: una coda lunga di ripassi (o di domande sbagliate
 * che tornano) non le rimanda più a fine sessione. L'ordine interno delle due liste non cambia.
 */
export function alternaRipasso(scadute: Domanda[], nuove: Domanda[]): Domanda[] {
  const n = scadute.length + nuove.length, m = nuove.length;
  if (!m || !scadute.length) return [...scadute, ...nuove];
  const out: Domanda[] = [];
  let s = 0, k = 0;
  for (let i = 0; i < n; i++) {
    const nuova = Math.floor((i + 1) * m / n + 0.5) > Math.floor(i * m / n + 0.5);
    out.push(nuova ? nuove[k++] : scadute[s++]);
  }
  return out;
}

/**
 * Mescola le domande evitando, dove si può, che due domande sulla stessa voce stiano una dopo l'altra:
 * la prima non deve suggerire la risposta alla seconda.
 */
export function distanzia(domande: Domanda[], rnd: () => number = Math.random): Domanda[] {
  const resto = [...domande];
  for (let i = resto.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [resto[i], resto[j]] = [resto[j], resto[i]]; }
  const vicine = (a: Domanda, b: Domanda) => !!a.concetti?.some((c) => b.concetti?.includes(c));
  const out: Domanda[] = [];
  while (resto.length) {
    const prima = out[out.length - 1];
    const k = prima ? resto.slice(0, 8).findIndex((q) => !vicine(prima, q)) : 0;
    out.push(...resto.splice(Math.max(0, k), 1));
  }
  return out;
}

export type FamigliaRipasso = 'lezioni' | 'glossario' | 'cronologia';
export const famigliaDomanda = (q: Domanda): FamigliaRipasso => q.glossario || q.inversa ? 'glossario' : q.cronologia ? 'cronologia' : 'lezioni';
const conteggiVuoti = (): Record<FamigliaRipasso, number> => ({ lezioni: 0, glossario: 0, cronologia: 0 });

/** I prerequisiti precalcolati non includono mai altre lezioni solo perché vicine nell'indice. */
export function domandeSbloccate(idx: Indice, p: Progresso): Domanda[] {
  const studiate = new Set(idx.lezioni.filter((l) => p.lezioni[l.id]?.studiata).map((l) => l.id));
  const corsoCompleto = idx.lezioni.length > 0 && studiate.size === idx.lezioni.length;
  const unitaComplete = new Set(idx.corso.unita.filter((u) => u.lezioni.length > 0 && u.lezioni.every((l) => studiate.has(l.id))).map((u) => u.id));
  const soddisfatto = (r: RequisitiDomanda): boolean => r.tutti ? r.tutti.every(soddisfatto)
    : r.lezioni.length ? r.lezioni.some((id) => studiate.has(id)) : corsoCompleto || r.unita.some((id) => unitaComplete.has(id));
  return [...idx.domandaById.values()].filter((q) => {
    if (fuoriProgramma(p, q.id)) return false; // tolta dallo studente: niente ripasso, anche se ha già una carta
    if (p.carte[q.id]) return true; // Le carte provate volontariamente continuano il proprio ciclo FSRS.
    if (q.facoltativa) return false; // approfondimento messo da parte: non entra da solo nel ripasso
    const r = idx.requisitiDomanda.get(q.id);
    if (!r) return corsoCompleto;
    return soddisfatto(r);
  });
}

/**
 * Mix 3:1:1 stabile, grado per grado: prima tutte le nuove d'esame ed essenziali (delle tre famiglie), poi quelle del
 * programma, per ultime le schede di contorno. La rotazione continua fra un grado e l'altro e fra i giorni, senza debiti
 * accumulati dai vecchi registri. Senza essenziali né tracce tutto è nello stesso grado: è il mix di sempre.
 */
function mescolaFamiglie(nuove: Domanda[], idx: Indice, p: Progresso, limite: number, grado: (q: Domanda) => Grado): Domanda[] {
  const giro: FamigliaRipasso[] = ['lezioni', 'glossario', 'lezioni', 'cronologia', 'lezioni'];
  let turno = Object.keys(p.carte).filter((id) => idx.domandaById.has(id)).length % giro.length;
  const out: Domanda[] = [];
  for (const g of GRADI) {
    const posizioni = conteggiVuoti();
    const pool = { lezioni: [] as Domanda[], glossario: [] as Domanda[], cronologia: [] as Domanda[] };
    for (const q of nuove) if (grado(q) === g) pool[famigliaDomanda(q)].push(q);
    while (out.length < limite) {
      let aggiunta = false;
      for (let tentativo = 0; tentativo < giro.length; tentativo++) {
        const f = giro[turno]; turno = (turno + 1) % giro.length;
        if (posizioni[f] >= pool[f].length) continue;
        out.push(pool[f][posizioni[f]++]); aggiunta = true; break;
      }
      if (!aggiunta) break;
    }
  }
  return out;
}

/**
 * Le nuove nell'ordine in cui lo studente vede il corso: per grado (lib/grado.ts), poi per posizione della lezione nel
 * Percorso (`ordine` dell'unità, non l'id del file: in Romano l'unità 2 «età regia» è u16). Glossario e cronologia
 * seguono l'unità a cui appartengono. Ordinamento stabile: a parità resta l'ordine dei contenuti.
 */
export function ordinaNuove(idx: Indice, nuove: Domanda[], grado: (q: Domanda) => Grado = (q) => gradoDomanda(idx, q)): Domanda[] {
  const posLezione = new Map(idx.lezioni.map((l, i) => [l.id, i]));
  const posUnita = new Map<string, number>();
  idx.lezioni.forEach((l, i) => { if (!posUnita.has(l.unita)) posUnita.set(l.unita, i); });
  const pos = (q: Domanda) => posLezione.get(q.lezione) ?? posUnita.get(q.unita) ?? Number.MAX_SAFE_INTEGER;
  return nuove.map((q, i) => ({ q, g: grado(q), p: pos(q), i }))
    .sort((a, b) => a.g - b.g || a.p - b.p || a.i - b.i).map((x) => x.q);
}

/** Tutte le famiglie condividono il budget; le verifiche fisse delle lezioni appena studiate restano l'unica eccezione. */
export function ripassoDiOggi(idx: Indice, p: Progresso, now = new Date()) {
  const scadute: Domanda[] = [];
  const sbloccate = domandeSbloccate(idx, p);
  const gradi = new Map<string, Grado>();
  const grado = (q: Domanda): Grado => { let g = gradi.get(q.id); if (g === undefined) gradi.set(q.id, g = gradoDomanda(idx, q)); return g; };
  const nuove = ordinaNuove(idx, sbloccate.filter((q) => !p.carte[q.id]), grado);
  const sbloccatePerFamiglia = conteggiVuoti();
  for (const q of sbloccate) {
    sbloccatePerFamiglia[famigliaDomanda(q)]++;
    if (p.carte[q.id] && new Date(p.carte[q.id].due) <= now) scadute.push(q);
  }
  const oggi = isoDi(now);
  const giorno = (data?: string) => {
    if (!data) return null;
    const d = new Date(data);
    return Number.isFinite(d.getTime()) ? isoDi(d) : null;
  };
  const nuoveFatteOggi = Object.entries(p.carte)
    .filter(([id, c]) => giorno(c.introdotta ?? (c.reps === 1 ? p.esiti[id]?.quando : undefined)) === oggi).length;
  const verificaOggi = new Set<string>();
  for (const l of idx.lezioni) {
    const qs = (idx.domandePerLezione.get(l.id) ?? []).filter((q) => !q.inversa);
    const lezione = p.lezioni[l.id];
    if (lezione?.studiata) {
      const verifica = lezione.verificaIniziale;
      // Compatibilità con le lezioni segnate oggi prima dell'introduzione della riserva.
      const ids = verifica ? verifica.giorno === oggi ? verifica.domande : []
        : giorno(lezione.studiata) === oggi ? ordinaNuove(idx, qs, grado).slice(0, DOMANDE_VERIFICA_INIZIALE).map((q) => q.id) : [];
      for (const id of ids) verificaOggi.add(id);
    }
  }
  // prima le domande che sai peggio: ultimo voto più basso, poi quelle che stai dimenticando di più
  // A parità di voto e di ricordo (per decimi) prima le essenziali; poi l'ordine cambia a ogni sessione: non si impara
  // la sequenza delle carte. Il grado non decide mai quali carte sono scadute.
  // A parità di urgenza e grado, riprendi i concetti centrali che ritornano
  // nelle lezioni di oggi. Le scadenze e il numero di carte restano invariati.
  const richiami = new Set<string>();
  for (const l of idx.lezioni) {
    if (giorno(p.lezioni[l.id]?.studiata) !== oggi) continue;
    for (const q of idx.domandePerLezione.get(l.id) ?? []) {
      if (!q.facoltativa && !fuoriProgramma(p, q.id) && (q.essenziale || q.esame?.length))
        for (const c of q.concetti ?? []) richiami.add(c);
    }
  }
  const pesi = new Map(scadute.map((q) => [q.id, { voto: p.esiti[q.id]?.ultimo ?? 3,
    r: Math.round((scheduler.retrievability(daSalvata(p.carte[q.id]), now) as number) * 10), g: grado(q),
    collegata: q.concetti?.some(c => richiami.has(c)) ? 1 : 0, caso: Math.random() }]));
  scadute.sort((a, b) => { const x = pesi.get(a.id)!, y = pesi.get(b.id)!; return x.voto - y.voto || x.r - y.r || x.g - y.g || y.collegata - x.collegata || x.caso - y.caso; });
  const limite = Math.max(0, p.nuovePerGiorno - nuoveFatteOggi);
  const ordinarie = mescolaFamiglie(nuove, idx, p, limite, grado);
  const incluse = new Set(ordinarie.map((q) => q.id));
  const extra = nuove.filter((q) => verificaOggi.has(q.id) && !incluse.has(q.id));
  const selezionate = [...ordinarie, ...extra];
  // Sono prioritarie solo le verifiche non ancora introdotte: una risposta le riporta al normale ciclo FSRS.
  const verifiche = selezionate.filter((q) => verificaOggi.has(q.id));
  const nuovePerFamiglia = conteggiVuoti();
  for (const q of selezionate) nuovePerFamiglia[famigliaDomanda(q)]++;
  return { scadute, nuove: selezionate, verifiche, nuoveTotali: nuove.length,
    nuoveFatteOggi, extraNuove: extra.length, inAttesa: nuove.length - selezionate.length,
    nuovePerFamiglia, sbloccatePerFamiglia };
}

export function prossimaScadenza(p: Progresso): Date | null {
  let min: number | null = null;
  for (const [id, c] of Object.entries(p.carte)) {
    if (fuoriProgramma(p, id)) continue;
    const t = +new Date(c.due);
    if (min == null || t < min) min = t;
  }
  return min == null ? null : new Date(min);
}

/** Piano verso l'esame: quante lezioni al giorno per finire entro la data, tenendo l'ultimo 20% per il ripasso. */
export function pianoEsame(idx: Indice, p: Progresso) {
  const daStudiare = idx.lezioni.filter((l) => !p.lezioni[l.id]?.studiata);
  if (!p.esame) return { giorni: null as number | null, perGiorno: null as number | null, daStudiare, oggi: daStudiare.slice(0, 2) };
  const giorni = giorniTra(oggiISO(), p.esame);
  const giorniStudio = Math.max(1, Math.floor(giorni * 0.8));
  const perGiorno = daStudiare.length ? Math.ceil(daStudiare.length / giorniStudio) : 0;
  const giaOggi = idx.lezioni.filter((l) => p.lezioni[l.id]?.studiata?.startsWith(oggiISO())).length;
  return { giorni, perGiorno, daStudiare, oggi: daStudiare.slice(0, Math.max(0, perGiorno - giaOggi)) };
}

export function serieGiorni(p: Progresso): number {
  let n = 0;
  const d = new Date();
  const attivo = (iso: string) => haAttivita(p.giorni[iso]);
  const iso = (x: Date) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  if (!attivo(iso(d))) d.setDate(d.getDate() - 1); // oggi non ancora iniziato: la serie resta viva
  while (attivo(iso(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
