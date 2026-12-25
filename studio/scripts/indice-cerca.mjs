// Indice della ricerca generale («Cerca»): un file per materia in public/content/cerca/<slug>.json, con i testi già
// ripuliti (niente Markdown, niente id dei collegamenti [[id|testo]]) e i riferimenti al punto esatto dell'app.
// Si genera dopo sync-content e sync-letture (predev, prebuild); come il resto di public/content non va in git.
// L'app lo scarica solo alla prima apertura della ricerca (src/lib/cerca.worker.ts).
//
// Formato (v1): { v, materia, generato, gruppi: { <tipo>: Record[] }, sezioni: [id, titolo][], documenti: [id, titolo][] }
//   tipo = lezioni | glossario | originali | domande | cronologia | norme
//   Record generico = [etichetta, titolo, testo, sotto, destinazione]
//   Record degli Originali = [documento (indice), sezione (indice), blocco, pagina, testo]   (destinazione costruita nell'app)
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const root = fileURLToPath(new URL('../', import.meta.url));
const pub = path.join(root, 'public');
const outDir = path.join(pub, 'content', 'cerca');
const leggi = async (f) => JSON.parse(await readFile(f, 'utf8'));

/** Markdown e marcatori → testo visibile su una riga. */
export function piano(md) {
  return String(md ?? '')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_, id, t) => (t?.trim() || id.replace(/-/g, ' ')))
    .replace(/\{\{([^}|]+)(?:\|[^}]*)?\}\}/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\((?:[^)]*)\)/g, '$1')
    .replace(/<sup>[^<]{0,6}<\/sup>/g, '')
    .replace(/<\/?[A-Za-z][A-Za-z0-9-]*(?:\s[^<>]*)?\/?>/g, ' ') // solo tag veri: «X < Z» e «I > S» delle formule restano
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/^\s*\|?[\s:|-]*-{3,}[\s:|-]*\|?\s*$/gm, ' ')
    .replace(/^\s{0,3}#{1,6}\s+(.*?)\s*$/gm, (_, t) => (/[.:;!?]$/.test(t) ? `${t}` : `${t} ·`))
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s*(?:[-*+•]|\d{1,3}[.)])\s+/gm, '')
    .replace(/\s*\|\s*/g, ' · ').replace(/^ · | · $/gm, '')
    .replace(/(\*\*|__|~~|`)/g, '')
    .replace(/(^|[\s(«"])[*_](?=\S)|(?<=\S)[*_](?=[\s).,;:!?»"]|$)/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/^[\s·]+|[\s·]+$/g, '')
    .replace(/(?:\s·)+\s·/g, ' ·');
}
const unisci = (...xs) => xs.flat().map((x) => piano(x)).filter(Boolean).join(' · ');
const pagine = (r) => (r ? (r[0] === r[1] ? `p. ${r[0]}` : `pp. ${r[0]}–${r[1]}`) : '');

function testoDomanda(q) {
  switch (q.tipo) {
    case 'verofalso': return q.affermazione;
    case 'completa': return q.testo.replace(/\{\{[^}]+\}\}/g, '…');
    case 'ordina': case 'abbina': return q.consegna;
    default: return q.domanda;
  }
}
function rispostaDomanda(q) {
  switch (q.tipo) {
    case 'flashcard': return [q.risposta];
    case 'multipla': return [q.opzioni?.[q.corretta], q.spiegazione];
    case 'verofalso': return [q.vero ? 'Vero.' : 'Falso.', q.spiegazione];
    case 'completa': return [q.testo, q.spiegazione];
    case 'aperta': return [q.traccia, ...(q.punti ?? []).map((p) => p.testo)];
    case 'ordina': return [(q.elementi ?? []).join(' → '), q.spiegazione];
    case 'abbina': return [(q.coppie ?? []).map(([a, b]) => `${a}: ${b}`).join(' · ')];
    default: return [];
  }
}
const ETICHETTA_DOMANDA = { flashcard: 'Flashcard', multipla: 'Multipla', verofalso: 'Vero o falso', completa: 'Completa', aperta: 'Domanda orale', ordina: 'Ordina', abbina: 'Abbina' };
const TIPO = { persona: 'Persona', magistratura: 'Magistratura', organo: 'Organo', gruppo: 'Gruppo', norma: 'Norma', fonte: 'Fonte', opera: 'Opera', istituto: 'Istituto', procedura: 'Procedura', periodo: 'Periodo', evento: 'Evento', concetto: 'Concetto', luogo: 'Luogo' };
const prof = (docente) => {
  const parole = docente.trim().split(/\s+/);
  const cognome = parole.slice(1).filter((x) => !/^[A-Z]\.(?:[A-Z]\.)*$/.test(x));
  return `prof. ${(cognome.length ? cognome : parole.slice(-1)).join(' ')}`;
};
const chiaveArticolo = (a) => `${a.disposizione ? 'd' : a.serie ? 'p' : ''}${a.n}`;
const etichettaArticolo = (a, sigla) => (a.disposizione ? `Disp. ${a.n}` : a.serie ? `Art. ${a.n} ${a.serie}` : `Art. ${a.n}${sigla ? ` ${sigla}` : ''}`);

async function indiceMateria(info, catalogoLetture, originali) {
  const corso = await leggi(path.join(pub, info.file));
  const slug = corso.materia.slug;
  const lezioneById = new Map(corso.unita.flatMap((u) => u.lezioni).map((l) => [l.id, l]));
  const unitaById = new Map(corso.unita.map((u) => [u.id, u]));
  const g = { lezioni: [], glossario: [], originali: [], domande: [], cronologia: [], norme: [] };

  for (const u of corso.unita) {
    g.lezioni.push(['Unità', `Unità ${u.ordine} · ${u.titolo}`, unisci(u.capitolo ?? '', u.abstract), pagine(u.pagine ?? u.manuale), `/percorso?u=${u.id}`]);
    for (const l of u.lezioni) g.lezioni.push(['Lezione', l.titolo,
      unisci(l.sintesi, l.puntiChiave ?? [], (l.memoria ?? []).map((m) => `${m.voce}: ${m.dettaglio}`)),
      [`Unità ${u.ordine}`, pagine(l.pagine ?? l.manuale)].filter(Boolean).join(' · '), `/lezione/${l.id}`]);
  }

  for (const c of corso.concetti) {
    g.glossario.push([TIPO[c.tipo] ?? 'Voce', c.nome, unisci(c.latino ?? '', (c.alias ?? []).join(', '), c.breve, c.definizione),
      c.latino && c.latino !== c.nome ? piano(c.latino) : '', `/concetto/${c.id}`]);
    for (const a of c.approfondimenti ?? []) g.glossario.push(['Approfondimento', a.titolo || c.nome, unisci(a.testo), c.nome, `/concetto/${c.id}`]);
    if (c.oltre?.testo) g.glossario.push(['Approfondimento', c.nome, unisci(c.oltre.testo, c.oltre.daSapere ?? []), 'Oltre gli appunti', `/concetto/${c.id}`]);
  }

  for (const e of corso.eventi) g.cronologia.push([e.data, e.titolo, unisci(e.descrizione), unitaById.get(e.unita) ? `Unità ${unitaById.get(e.unita).ordine}` : '', `/cronologia?e=${encodeURIComponent(e.id)}`]);

  const fonti = new Map((corso.esame?.fonti ?? []).map((f) => [f.id, f]));
  for (const t of corso.esame?.tracce ?? []) {
    const f = fonti.get(t.fonte);
    const lez = t.lezioni.map((id) => lezioneById.get(id)).filter(Boolean);
    const to = t.domande?.length ? `/allena?traccia=${encodeURIComponent(t.id)}` : lez[0] ? `/lezione/${lez[0].id}` : '/allena?modo=docenti';
    g.domande.push([`Traccia d'esame${f ? ` · ${prof(f.docente)}` : ''}`, piano(t.testo), lez.map((l) => l.titolo).join(' · '), 'Tracce dei docenti', to]);
  }
  for (const q of corso.domande) {
    const l = lezioneById.get(q.lezione);
    // stessa etichetta di ruolo della scheda (lib/grado.ts): «Domanda orale · Essenziale», «Multipla · Approfondimento»
    const ruolo = q.esame?.length ? "Chiesta all'esame" : q.facoltativa ? 'Approfondimento' : q.essenziale ? 'Essenziale' : '';
    g.domande.push([[ETICHETTA_DOMANDA[q.tipo] ?? 'Domanda', ruolo].filter(Boolean).join(' · '), piano(testoDomanda(q)), unisci(rispostaDomanda(q)), l ? l.titolo : '', `/allena?domanda=${encodeURIComponent(q.id)}`]);
  }

  if (corso.norme) {
    const n = corso.norme;
    const articolo = (a) => {
      if (a.disposizione) return;
      g.norme.push([n.nome ?? n.sigla, etichettaArticolo(a, n.sigla), unisci(a.commi), [a.tema, a.abrogato ? 'abrogato' : ''].filter(Boolean).join(' · '), `/norme/${chiaveArticolo(a)}`]);
    };
    if (n.gruppi) for (const gr of n.gruppi) for (const a of gr.articoli) articolo(a);
    if (n.libri) for (const lb of n.libri) {
      const f = path.join(pub, 'content', slug, lb.file);
      if (!existsSync(f)) throw new Error(`${slug}: manca ${lb.file} del ${n.atto}`);
      for (const gr of (await leggi(f)).gruppi) for (const a of gr.articoli) articolo(a);
    }
  }

  // Originali: nell'ordine del catalogo (che non coincide per forza con quello delle pagine), un record per blocco.
  const documenti = [], sezioni = [];
  for (const doc of catalogoLetture.filter((d) => d.materia === slug)) {
    const pubblicato = originali.find((o) => o.id === doc.id);
    const di = documenti.push([doc.id, pubblicato?.titolo ?? doc.titolo]) - 1;
    for (const s of doc.sezioni) {
      if (s.soloTitolo) continue;
      const si = sezioni.push([s.id, s.titolo]) - 1;
      const sez = await leggi(path.join(pub, s.file));
      for (const b of sez.blocchi) {
        const testo = piano(b.markdown);
        if (testo.replace(/[\s·]/g, '').length < 2) continue;
        g.originali.push([di, si, b.id, b.pagina, testo]);
      }
    }
  }
  return { v: 1, materia: slug, generato: corso.generatedAt, documenti, sezioni, gruppi: g,
    ...(corso.raccolte?.length ? { raccolte: corso.raccolte.map((r) => r.id) } : {}) };
}

/** Indice di una raccolta di norme condivisa (content/_norme/<id>/): solo le norme, unite nell'app a ogni materia che
 *  la dichiara (src/lib/cerca-motore.ts, unisciRaccolte). */
async function indiceRaccolta(id) {
  const dir = path.join(pub, 'content', '_norme', id);
  const n = await leggi(path.join(dir, 'norme.json'));
  const norme = [];
  const articolo = (a) => norme.push([n.nome, n.unita === 'comma' ? `Art. 1, comma ${a.n} ${n.sigla}` : `Art. ${a.n} ${n.sigla}`,
    unisci(a.tema ?? '', a.commi.length ? a.commi : [a.nota ?? '']), [a.tema, a.abrogato ? 'abrogato' : ''].filter(Boolean).join(' · '), `/norme/${id}/${a.n}`]);
  if (n.gruppi) for (const gr of n.gruppi) for (const a of gr.articoli) articolo(a);
  for (const lb of n.libri ?? []) for (const gr of (await leggi(path.join(dir, lb.file))).gruppi) for (const a of gr.articoli) articolo(a);
  return { norme };
}

export async function generaIndiceCerca({ silenzioso = false } = {}) {
  const manifest = await leggi(path.join(pub, 'content', 'manifest.json'));
  const catalogoLetture = await leggi(path.join(root, 'src', 'lib', 'letture-catalogo.json'));
  const originali = await leggi(path.join(root, 'src', 'lib', 'originali-catalogo.json'));
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  const righe = [];
  const raccolte = new Set();
  for (const m of manifest.materie.filter((x) => x.disponibile && x.file)) {
    const indice = await indiceMateria(m, catalogoLetture, Array.isArray(originali) ? originali : originali.documenti ?? []);
    const json = JSON.stringify(indice);
    await writeFile(path.join(outDir, `${m.slug}.json`), json);
    const n = Object.fromEntries(Object.entries(indice.gruppi).map(([k, v]) => [k, v.length]));
    righe.push({ slug: m.slug, kb: Math.round(json.length / 1024), gz: Math.round(gzipSync(json).length / 1024), ...n });
    for (const id of indice.raccolte ?? []) raccolte.add(id);
  }
  // le raccolte dichiarate da almeno una materia pubblicata: un file ciascuna, scaricato solo da chi cerca in quelle materie
  if (raccolte.size) await mkdir(path.join(outDir, '_norme'), { recursive: true });
  for (const id of raccolte) {
    const json = JSON.stringify(await indiceRaccolta(id));
    await writeFile(path.join(outDir, '_norme', `${id}.json`), json);
    righe.push({ slug: `_norme/${id}`, kb: Math.round(json.length / 1024), gz: Math.round(gzipSync(json).length / 1024), lezioni: 0, glossario: 0, originali: 0, domande: 0, cronologia: 0, norme: JSON.parse(json).norme.length });
  }
  if (!silenzioso) {
    console.log('Indice della ricerca (public/content/cerca):');
    for (const r of righe) console.log(`  ${r.slug}: ${r.kb} kB (${r.gz} kB compresso) · lezioni ${r.lezioni}, glossario ${r.glossario}, originali ${r.originali}, domande ${r.domande}, cronologia ${r.cronologia}, norme ${r.norme}`);
  }
  return righe;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) await generaIndiceCerca();
