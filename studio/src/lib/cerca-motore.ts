// Motore della ricerca generale («Cerca»): gira in un Web Worker (cerca.worker.ts) e, se il browser non lo consente,
// nella pagina. Nessuna dipendenza dal resto dell'app: legge gli indici scritti da scripts/indice-cerca.mjs.
//
// Regole: maiuscole e accenti non contano («proprieta» trova «proprietà»); ogni parola deve comparire all'inizio di
// una parola del testo (parola intera prima, poi prefisso); più parole = tutte presenti; «tra virgolette» = frase esatta.

export const TIPI_CERCA = ['lezioni', 'glossario', 'originali', 'domande', 'cronologia', 'norme'] as const;
export type TipoCerca = typeof TIPI_CERCA[number];

/** Record generico: [etichetta, titolo, testo, sotto, destinazione]; Originali: [documento, sezione, blocco, pagina, testo]. */
type RecordGenerico = [string, string, string, string, string];
type RecordOriginale = [number, number, string, number, string];
export interface FileIndice {
  v: number; materia: string; generato: string;
  documenti: [string, string][]; sezioni: [string, string][];
  gruppi: Record<TipoCerca, (RecordGenerico | RecordOriginale)[]>;
  /** raccolte di norme condivise della materia (codice penale, TFUE…): indici a parte in cerca/_norme/<id>.json,
   *  uniti alla materia dopo lo scaricamento (unisciRaccolte), una volta sola anche se più materie le hanno */
  raccolte?: string[];
}

const indiciRaccolte = new Map<string, Promise<FileIndice['gruppi']['norme']>>();
/** Aggiunge alle norme della materia gli articoli delle sue raccolte (url = indirizzo dell'indice della materia). */
export async function unisciRaccolte(file: FileIndice, url: string): Promise<FileIndice> {
  if (!file.raccolte?.length) return file;
  const parti = await Promise.all(file.raccolte.map((id) => {
    const u = url.replace(/[^/]+\.json(?:\?.*)?$/, `_norme/${id}.json`);
    if (!indiciRaccolte.has(u)) indiciRaccolte.set(u, fetch(u).then((r) => { if (!r.ok) throw new Error(`indice ${id} (${r.status})`); return r.json(); })
      .then((d: { norme: FileIndice['gruppi']['norme'] }) => d.norme).catch((e) => { indiciRaccolte.delete(u); throw e; }));
    return indiciRaccolte.get(u)!;
  }));
  return { ...file, gruppi: { ...file.gruppi, norme: [...(file.gruppi.norme ?? []), ...parti.flat()] } };
}

/** Pezzi di testo: [testo, evidenziato]. */
export type Pezzi = [string, boolean][];
export interface VoceRisultato {
  etichetta: string; titolo: Pezzi; frammento: Pezzi; sotto: string; to: string;
  /** Originali: blocco da evidenziare; Cronologia/Norme: elemento della pagina */
  blocco?: string;
}
export interface GruppoRisultati { materia: string; tipo: TipoCerca; totale: number; voci: VoceRisultato[] }
export interface Interrogazione { aghi: string[]; frasi: string[]; parole: string[]; valida: boolean }

/* ───────── normalizzazione carattere per carattere (stessa lunghezza: gli indici restano allineati) ───────── */
const piegati = new Map<number, string>();
function piegaCodice(c: number, ch: string): string {
  if (c < 128) return c >= 65 && c <= 90 ? String.fromCharCode(c + 32) : ch;
  let r = piegati.get(c);
  if (r === undefined) {
    if (ch === '’' || ch === '‘' || ch === 'ʼ') r = "'";
    else if (ch === '«' || ch === '»' || ch === '“' || ch === '”') r = '"';
    else if (c >= 0xd800 && c <= 0xdfff) r = ' ';
    else {
      const s = ch.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
      r = s.length ? s[0] : ' ';
    }
    piegati.set(c, r);
  }
  return r;
}
const NON_ASCII = /[^\x00-\x7f]/g;
/** Minuscole senza accenti, con la stessa lunghezza del testo di partenza. */
export function piega(s: string): string {
  return s.replace(NON_ASCII, (ch) => piegaCodice(ch.charCodeAt(0), ch)).toLowerCase();
}
const parolaCache = new Map<number, boolean>();
/** Lettera o cifra (dopo la normalizzazione). */
export function diParola(c: number): boolean {
  if (c < 128) return (c >= 97 && c <= 122) || (c >= 48 && c <= 57) || (c >= 65 && c <= 90);
  let r = parolaCache.get(c);
  if (r === undefined) { r = /[\p{L}\p{N}]/u.test(String.fromCharCode(c)); parolaCache.set(c, r); }
  return r;
}

/** «"frase esatta" altre parole» → frasi e parole normalizzate (le parole di una lettera si ignorano, i numeri no). */
export function interpreta(q: string): Interrogazione {
  const frasi: string[] = [], parole: string[] = [];
  for (const m of q.matchAll(/"([^"]*)"?|«([^»]*)»?|“([^”]*)”?|(\S+)/g)) {
    const frase = m[1] ?? m[2] ?? m[3];
    if (frase !== undefined) {
      const f = piega(frase).replace(/\s+/g, ' ').trim();
      if (f.replace(/[^\p{L}\p{N}]/gu, '').length >= 2) frasi.push(f);
      continue;
    }
    for (const p of piega(m[4]).split(/[^\p{L}\p{N}]+/u)) if (p.length >= 2 || /^\d$/.test(p)) parole.push(p);
  }
  const uniche = [...new Set(parole)].filter((p) => !frasi.some((f) => f === p));
  const lettere = [...frasi, ...uniche].join('').replace(/[^\p{L}\p{N}]/gu, '').length;
  const aghi = [...new Set([...frasi, ...uniche])].slice(0, 12);
  return { aghi, frasi: frasi.filter((f) => aghi.includes(f)), parole: uniche.filter((p) => aghi.includes(p)), valida: aghi.length > 0 && lettere >= 2 };
}

/* ───────── indice in memoria ───────── */
interface Gruppo {
  tipo: TipoCerca;
  /** testo originale concatenato: titolo \n testo \u0001 … */
  orig: string;
  pagliaio: string;
  inizi: Int32Array; fineTitolo: Int32Array; fini: Int32Array;
  titoliPiegati: string[];
  record: (RecordGenerico | RecordOriginale)[];
}
export interface MateriaIndicizzata { slug: string; file: FileIndice; gruppi: Map<TipoCerca, Gruppo> }

export function preparaMateria(file: FileIndice): MateriaIndicizzata {
  const gruppi = new Map<TipoCerca, Gruppo>();
  for (const tipo of TIPI_CERCA) {
    const record = file.gruppi[tipo] ?? [];
    const pezzi: string[] = [];
    const inizi = new Int32Array(record.length), fineTitolo = new Int32Array(record.length), fini = new Int32Array(record.length);
    const titoliPiegati: string[] = [];
    let pos = 0;
    record.forEach((r, i) => {
      const titolo = tipo === 'originali' ? '' : (r as RecordGenerico)[1];
      const testo = tipo === 'originali' ? (r as RecordOriginale)[4] : (r as RecordGenerico)[2];
      inizi[i] = pos; fineTitolo[i] = pos + titolo.length; fini[i] = pos + titolo.length + 1 + testo.length;
      pezzi.push(titolo, '\n', testo, '\u0001');
      pos = fini[i] + 1;
      titoliPiegati.push(piega(titolo));
    });
    const orig = pezzi.join('');
    gruppi.set(tipo, { tipo, orig, pagliaio: piega(orig), inizi, fineTitolo, fini, titoliPiegati, record });
  }
  return { slug: file.materia, file, gruppi };
}

/** `intere` e `titolo`: un bit per ago (parola intera, nel titolo). */
interface Stato { trovati: number; intere: number; titolo: number; volte: number }
const bit = (x: number) => { let n = 0; for (; x; x &= x - 1) n++; return n; };

/** Occorrenze di `ago` all'inizio di una parola; `cb(pos, intera)`. */
function occorrenze(pagliaio: string, ago: string, da: number, a: number, cb: (pos: number, intera: boolean) => void) {
  const n = ago.length;
  for (let i = pagliaio.indexOf(ago, da); i >= 0 && i + n <= a; i = pagliaio.indexOf(ago, i + 1)) {
    if (i > 0 && diParola(pagliaio.charCodeAt(i - 1))) continue;
    cb(i, !diParola(pagliaio.charCodeAt(i + n)));
  }
}

const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Le parole vicine e nell'ordine scritto («art 3» trova prima «art. 3»). */
function regexVicine(q: Interrogazione): RegExp | null {
  return q.parole.length > 1 && !q.frasi.length
    ? new RegExp(`(?<![\\p{L}\\p{N}])${q.parole.map(esc).join('[^\\p{L}\\p{N}]{1,3}')}`, 'gu') : null;
}
/** Aghi dal più selettivo: frasi, poi parole più lunghe. */
const ordinati = (q: Interrogazione) => [...q.frasi, ...[...q.parole].sort((a, b) => b.length - a.length)];

function cercaGruppo(g: Gruppo, q: Interrogazione): { i: number; punti: number }[] {
  const stati = new Map<number, Stato>();
  // prima le frasi e le parole più lunghe (più selettive): le successive aggiornano solo i record già trovati
  const aghi = ordinati(q);
  aghi.forEach((ago, k) => {
    let r = 0;
    const visti = new Set<number>();
    occorrenze(g.pagliaio, ago, 0, g.pagliaio.length, (pos, intera) => {
      while (r + 1 < g.inizi.length && g.inizi[r + 1] <= pos) r++;
      if (pos + ago.length > g.fini[r]) return;   // a cavallo tra due record (non succede: separatori)
      let s = stati.get(r);
      if (k === 0) { if (!s) { s = { trovati: 0, intere: 0, titolo: 0, volte: 0 }; stati.set(r, s); } }
      else if (!s || s.trovati < k) return;
      if (!visti.has(r)) { visti.add(r); s.trovati++; }
      s.volte++;
      if (intera) s.intere |= 1 << k;
      if (pos < g.fineTitolo[r]) s.titolo |= 1 << k;
    });
  });
  const tutti = q.aghi.length;
  const frase = q.aghi.join(' ');
  const vicine = regexVicine(q);
  const out: { i: number; punti: number }[] = [];
  for (const [i, s] of stati) {
    if (s.trovati < tutti) continue;
    const titolo = g.titoliPiegati[i];
    const intere = bit(s.intere);
    let punti = intere * 3 + (tutti - intere) + bit(s.titolo) * 4 + Math.min(s.volte, 8) * 0.25;
    if (titolo && titolo.replace(/[^\p{L}\p{N} ]/gu, '').trim() === frase) punti += 12;
    else if (titolo && titolo.startsWith(frase)) punti += 3;
    if (vicine) { vicine.lastIndex = 0; if (vicine.test(g.pagliaio.slice(g.inizi[i], g.fini[i]))) punti += 6; }
    out.push({ i, punti });
  }
  out.sort((a, b) => b.punti - a.punti || a.i - b.i);
  return out;
}

/** Evidenzia gli aghi in `orig.slice(da, a)` (posizioni nel pagliaio, che ha la stessa lunghezza). */
function pezzi(g: Gruppo, aghi: string[], da: number, a: number): Pezzi {
  const segni: [number, number][] = [];
  for (const ago of aghi) occorrenze(g.pagliaio, ago, da, a, (pos) => segni.push([pos, pos + ago.length]));
  segni.sort((x, y) => x[0] - y[0] || y[1] - x[1]);
  const out: Pezzi = [];
  let c = da;
  for (const [s, e] of segni) {
    if (e <= c) continue;
    const s1 = Math.max(s, c);
    if (s1 > c) out.push([g.orig.slice(c, s1), false]);
    out.push([g.orig.slice(s1, e), true]); c = e;
  }
  if (c < a) out.push([g.orig.slice(c, a), false]);
  return out;
}

const LARGO = 210, PRIMA = 70;
function frammento(g: Gruppo, i: number, q: Interrogazione): Pezzi {
  const ts = g.fineTitolo[i] + 1, te = g.fini[i];
  let anc = -1;
  const vicine = regexVicine(q);
  if (vicine) { vicine.lastIndex = 0; const m = vicine.exec(g.pagliaio.slice(ts, te)); if (m) anc = ts + m.index; }
  for (const ago of ordinati(q)) {
    if (anc >= 0) break;
    let intera = -1, prima = -1;
    occorrenze(g.pagliaio, ago, ts, te, (pos, int) => { if (prima < 0) prima = pos; if (int && intera < 0) intera = pos; });
    anc = intera >= 0 ? intera : prima;
  }
  let da = ts, a = Math.min(te, ts + LARGO);
  if (anc > ts + PRIMA) {
    da = anc - PRIMA;
    const sp = g.orig.indexOf(' ', da);
    if (sp >= 0 && sp < anc) da = sp + 1;
    a = Math.min(te, da + LARGO);
  }
  if (a < te) { const sp = g.orig.lastIndexOf(' ', a); if (sp > Math.max(da, anc + 1)) a = sp; }
  const out = pezzi(g, q.aghi, da, a);
  if (da > ts) out.unshift(['… ', false]);
  if (a < te) out.push([' …', false]);
  return out;
}

const enc = encodeURIComponent;
function voce(m: MateriaIndicizzata, g: Gruppo, i: number, q: Interrogazione): VoceRisultato {
  if (g.tipo === 'originali') {
    const [di, si, blocco, pagina] = g.record[i] as RecordOriginale;
    const [doc, titoloDoc] = m.file.documenti[di];
    const [sez, titoloSez] = m.file.sezioni[si];
    return { etichetta: `p. ${pagina}`, titolo: [[titoloSez, false]], frammento: frammento(g, i, q), sotto: titoloDoc,
      to: `/originali?doc=${enc(doc)}&modo=testo&sezione=${enc(sez)}&blocco=${enc(blocco)}`, blocco };
  }
  const [etichetta, , , sotto, to] = g.record[i] as RecordGenerico;
  return { etichetta, titolo: pezzi(g, q.aghi, g.inizi[i], g.fineTitolo[i]), frammento: frammento(g, i, q), sotto, to };
}

/** Ricerca in più materie: un gruppo per materia e tipo, con il totale e le prime `limite` voci (o quelle chieste). */
export function cerca(materie: MateriaIndicizzata[], testo: string, limite = 30, limiti: Record<string, number> = {}): GruppoRisultati[] {
  const q = interpreta(testo);
  if (!q.valida) return [];
  const out: GruppoRisultati[] = [];
  for (const m of materie) for (const tipo of TIPI_CERCA) {
    const g = m.gruppi.get(tipo);
    if (!g || !g.record.length) continue;
    const trovati = cercaGruppo(g, q);
    if (!trovati.length) continue;
    const n = limiti[`${m.slug}:${tipo}`] ?? limite;
    out.push({ materia: m.slug, tipo, totale: trovati.length, voci: trovati.slice(0, n).map((t) => voce(m, g, t.i, q)) });
  }
  return out;
}
