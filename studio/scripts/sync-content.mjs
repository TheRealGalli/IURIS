/**
 * sync-content.mjs
 * Legge le cartelle-materia di IURIS (sorelle di studio/) e costruisce, per ogni materia
 * con una cartella "05 - Contenuti", un unico public/content/<slug>/corso.json:
 * unità e lezioni, glossario unificato, relazioni, cronologia, mappa e domande.
 * Il formato delle unità è descritto in CONTENUTI.md.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { forceCenter, forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY } from 'd3-force';
import { domandeDellaTraccia, idCorsi, idsNoti, idsNuoviOltre, validateEsame, validateGlossario, validateOltre, validateSchedeInverse, validateUnit } from './validate-content.mjs';
import { spaceGraphNodes } from './graph-layout.mjs';
import { controllaCatalogo, leggiCatalogo, slugDi } from './lib/catalogo-materie.mjs';
import { gruppiDi, leggiRaccolte, pubblicabile, registroDi } from './lib/atti.mjs';
import { citazioniNelTesto, riconoscitore } from '../src/lib/citazioni.ts';

const studioRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const iurisRoot = path.dirname(studioRoot);
const outRoot = path.join(studioRoot, 'public', 'content');
const CONTENUTI = '05 - Contenuti';

// `piani/`: istruzioni per chi prepara le materie, non è una materia.
const SKIP = new Set(['studio', 'node_modules', '.git', 'piani']);
const slug = slugDi;
const links = (s) => [...(s || '').matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)].map((m) => m[1].trim());
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
/** pagine distinte coperte dalle lezioni; con più fonti (PDF diversi) la stessa pagina conta una volta per fonte */
const pagesUnion = (lezioni) => {
  const set = new Set();
  for (const l of lezioni) {
    if (!l.pagine) continue;
    for (let p = l.pagine[0]; p <= l.pagine[1]; p++) set.add(`${l.fonte ?? ''}:${p}`);
  }
  return set.size;
};

/** Applica alias.json ({ "id-doppione": "id-canonico" }) a tutti i riferimenti di un'unità */
function rinomina(u, alias) {
  if (!Object.keys(alias).length) return u;
  const id = (x) => alias[x] ?? x;
  const md = (s) => s?.replace(/\[\[([^\]|]+)(\|[^\]]*)?\]\]/g, (m, a, t) => `[[${id(a.trim())}${t ?? ''}]]`);
  const walk = (n) => { if (n.concetto) n.concetto = id(n.concetto); (n.figli || []).forEach(walk); };
  for (const c of u.concetti) { c.id = id(c.id); c.definizione = md(c.definizione); }
  // dopo la rinomina un'unità può avere lo stesso concetto due volte: si tiene il primo
  const visti = new Set();
  u.concetti = u.concetti.filter((c) => (visti.has(c.id) ? false : visti.add(c.id)));
  for (const l of u.lezioni) { l.concetti = [...new Set(l.concetti.map(id))]; l.sintesi = md(l.sintesi); }
  for (const r of u.relazioni) { r.da = id(r.da); r.a = id(r.a); }
  u.relazioni = u.relazioni.filter((r) => r.da !== r.a);
  for (const e of u.eventi) e.concetti = e.concetti?.map(id);
  for (const q of u.domande) { q.concetti = q.concetti?.map(id); if (q.traccia) q.traccia = md(q.traccia); }
  walk(u.mappa);
  return u;
}

/** Posizioni della mappa di tutti i concetti, calcolate qui una volta sola: il browser
 *  riutilizza le coordinate anche quando si filtra per unità o tipo. */
function layoutGrafo(concetti, relazioni, unita) {
  const grado = new Map();
  for (const r of relazioni) { grado.set(r.da, (grado.get(r.da) ?? 0) + 1); grado.set(r.a, (grado.get(r.a) ?? 0) + 1); }
  const ordU = new Map(unita.map((u, i) => [u.id, i]));
  const nodi = concetti.map((c, i) => {
    const a = ((ordU.get(c.unita[0]) ?? 0) / Math.max(1, unita.length)) * Math.PI * 2;
    return { id: c.id, nome: c.nome, grado: grado.get(c.id) ?? 0, x: Math.cos(a) * 1000 + (i % 7) * 12, y: Math.sin(a) * 600 + (i % 5) * 12 };
  });
  const byId = new Map(nodi.map((n) => [n.id, n]));
  // Più relazioni fra gli stessi concetti restano visibili, ma condividono una sola
  // molla nel precalcolo: ripeterla altererebbe la distanza in base al numero di frasi.
  const pairs = new Set();
  const links = relazioni.filter((r) => byId.has(r.da) && byId.has(r.a)).flatMap((r) => {
    const key = [r.da, r.a].sort().join('|');
    if (pairs.has(key)) return [];
    pairs.add(key);
    return [{ source: byId.get(r.da), target: byId.get(r.a) }];
  });
  const sim = forceSimulation(nodi)
    .force('link', forceLink(links).distance(220).strength(0.8))
    .force('charge', forceManyBody().strength(-300).distanceMax(1300))
    .force('collide', forceCollide().radius((d) => 35 + Math.sqrt(d.grado) * 2).iterations(2))
    .force('x', forceX(0).strength(0.006)).force('y', forceY(0).strength(0.05))
    .force('center', forceCenter(0, 0))
    .stop();
  for (let i = 0; i < 400; i++) sim.tick();
  return spaceGraphNodes(nodi);
}

function buildCorso(materiaDir, materiaSlug, nomeCartella) {
  const dir = path.join(materiaDir, CONTENUTI);
  const meta = fs.existsSync(path.join(dir, 'materia.json')) ? readJson(path.join(dir, 'materia.json')) : {};
  const alias = fs.existsSync(path.join(dir, 'alias.json')) ? readJson(path.join(dir, 'alias.json')) : {};
  // concetti-extra.json: voci di glossario che nessuna unità definisce ma che vengono citate
  const extra = fs.existsSync(path.join(dir, 'concetti-extra.json')) ? readJson(path.join(dir, 'concetti-extra.json')) : [];
  // materie con più testi: materia.json elenca le "fonti" e ogni unità dice da quale viene ("fonte")
  const fonti = new Map((meta.fonti ?? []).map((f) => [f.id, f]));
  const files = fs.readdirSync(dir).filter((f) => /^u\d+\.json$/.test(f)).sort();
  const noti = idsNoti(dir);
  const avvisi = [];
  const unita = [];
  const concetti = new Map();
  const relazioni = new Map();
  const eventi = new Map();
  // eventi fuori dalla linea del tempo: `minore: true` (data di contorno) e `doppioneDi` (stesso fatto di un altro evento)
  const fuoriCronologia = new Set(), doppioni = [];
  const domande = [];
  const referenced = new Map(); // id → luoghi

  for (const f of files) {
    let u;
    try { u = readJson(path.join(dir, f)); }
    catch (e) { avvisi.push(`${f}: JSON non valido (${e.message})`); continue; }
    const { errors } = validateUnit(u, f, noti);
    if (errors.length) {
      avvisi.push(`${f}: ${errors.length} errori di formato, unità saltata (node scripts/validate-content.mjs per i dettagli)`);
      continue;
    }
    rinomina(u, alias);
    if (u.fonte && !fonti.has(u.fonte)) avvisi.push(`${f}: fonte "${u.fonte}" non elencata in materia.json`);
    const fonteNome = u.fonte ? fonti.get(u.fonte)?.nome ?? u.fonte : undefined;

    unita.push({
      id: u.id, ordine: u.ordine, titolo: u.titolo, capitolo: u.capitolo ?? null, pagine: u.pagine,
      manuale: u.manuale, ricostruita: u.ricostruita || undefined, fonte: u.fonte, fonteNome,
      abstract: u.abstract, note: u.note ?? null, mappa: u.mappa,
      lezioni: u.lezioni.map((l) => ({ ...l, unita: u.id, fonte: u.fonte, fonteNome })),
    });

    for (const c of u.concetti) {
      const prev = concetti.get(c.id);
      if (!prev) {
        concetti.set(c.id, {
          ...c, alias: c.alias ?? [], unita: [u.id], lezioni: [],
          pagine: c.pagine ? [{ unita: u.id, pagine: c.pagine, fonteNome }] : [], approfondimenti: [],
        });
      } else {
        prev.alias = [...new Set([...prev.alias, ...(c.alias ?? [])])];
        if (!prev.latino && c.latino) prev.latino = c.latino;
        if (!prev.unita.includes(u.id)) prev.unita.push(u.id);
        if (c.pagine) prev.pagine.push({ unita: u.id, pagine: c.pagine, fonteNome });
        prev.approfondimenti.push({ unita: u.id, titolo: u.titolo, testo: c.definizione });
      }
    }

    const ref = (id, where) => {
      if (!referenced.has(id)) referenced.set(id, new Set());
      referenced.get(id).add(where);
    };
    for (const l of u.lezioni) {
      for (const id of new Set([...l.concetti, ...links(l.sintesi)])) ref(id, l.id);
    }
    for (const r of u.relazioni) {
      const k = `${r.da}|${r.a}|${r.tipo}`;
      if (!relazioni.has(k)) relazioni.set(k, { ...r, unita: u.id });
    }
    for (const ev of u.eventi) {
      if (ev.minore) fuoriCronologia.add(ev.id);
      if (ev.doppioneDi) { fuoriCronologia.add(ev.id); doppioni.push(ev); }
      const prev = eventi.get(ev.id);
      if (!prev) eventi.set(ev.id, { ...ev, unita: u.id, fonteNome });
      else prev.concetti = [...new Set([...(prev.concetti ?? []), ...(ev.concetti ?? [])])];
    }
    for (const q of u.domande) domande.push({ ...q, unita: u.id, fonteNome });
  }

  for (const c of extra) {
    if (concetti.has(c.id)) continue;
    concetti.set(c.id, { ...c, alias: c.alias ?? [], unita: [], lezioni: [], pagine: c.pagine ? [{ unita: null, pagine: c.pagine }] : [], approfondimenti: [] });
  }
  // ampliamenti «oltre gli appunti» (oltre*.json): conoscenze di base sulle voci, collegamenti corretti o aggiunti
  const id = (x) => alias[x] ?? x;
  const chiave = (r) => `${r.da}|${r.a}|${r.tipo}`;
  const tra = (x, y) => [...relazioni.values()].filter((r) => (r.da === x && r.a === y) || (r.da === y && r.a === x));
  const ampliamenti = [];
  const base = new Set([...idsNoti(dir, false), ...concetti.keys()]);
  for (const f of fs.readdirSync(dir).filter((f) => /^oltre.*\.json$/.test(f)).sort()) {
    let o;
    try { o = readJson(path.join(dir, f)); } catch (e) { throw new Error(`${f}: JSON non valido (${e.message})`); }
    const { errors } = validateOltre(o, new Set([...base, ...idsNuoviOltre(dir, f)]));
    if (errors.length) throw new Error(`${f}: ampliamento non valido\n${errors.join('\n')}`);
    ampliamenti.push(o);
  }
  // Registra prima tutte le nuove voci: i riferimenti non dipendono dall'ordine dei file.
  for (const o of ampliamenti) {
    for (const c of o.nuovi ?? []) {
      if (concetti.has(c.id)) continue;
      concetti.set(c.id, { ...c, alias: c.alias ?? [], unita: [], lezioni: [], pagine: [], approfondimenti: [], oltreAppunti: true });
    }
  }
  for (const o of ampliamenti) {
    for (const v of o.voci) {
      const c = concetti.get(id(v.id));
      if (!c) continue;
      if (v.rettifica) {
        c.breve = v.rettifica.breve;
        c.definizione = v.rettifica.definizione;
        c.rettificato = true;
      }
      if (v.oltre) c.oltre = { testo: v.oltre, daSapere: v.daSapere ?? [], ...(v.fonti?.length ? { fonti: v.fonti } : {}) };
      for (const t of v.togli ?? []) for (const r of tra(id(t.da), id(t.a))) relazioni.delete(chiave(r));
      for (const n of v.collegamenti ?? []) {
        const nuovo = { da: id(n.da), a: id(n.a), tipo: n.tipo, etichetta: n.etichetta };
        const vecchi = tra(nuovo.da, nuovo.a);
        for (const r of vecchi) relazioni.delete(chiave(r)); // stesso collegamento riscritto meglio
        relazioni.set(chiave(nuovo), { ...nuovo, unita: vecchi[0]?.unita ?? null, oltre: true });
      }
    }
  }
  for (const c of concetti.values()) if (c.oltre) for (const l of links(c.oltre.testo)) if (!concetti.has(l)) avvisi.push(`oltre: «${c.id}» rimanda a "${l}", che non esiste`);

  const inverseFile = path.join(dir, 'schede-inverse.json');
  if (fs.existsSync(inverseFile)) {
    const inverse = readJson(inverseFile);
    const { errors } = validateSchedeInverse(inverse, concetti);
    if (errors.length) throw new Error(`schede-inverse.json: schede non valide\n${errors.join('\n')}`);
    for (const s of inverse) concetti.get(s.concetto).schedaInversa = s.definizione.trim();
  }

  // glossario.json: domanda di glossario adatta alla voce (persone, opere…) e risposta completa
  const glossarioFile = path.join(dir, 'glossario.json');
  if (fs.existsSync(glossarioFile)) {
    const voci = readJson(glossarioFile);
    const { errors } = validateGlossario(voci, concetti);
    if (errors.length) throw new Error(`glossario.json: voci non valide\n${errors.join('\n')}`);
    for (const v of voci) {
      const c = concetti.get(v.concetto);
      if (v.definizione) c.definizione = v.definizione.trim();
      else if (v.premessa) c.definizione = `${v.premessa.trim()} ${c.definizione}`;
      if (v.domanda) c.domandaGlossario = v.domanda.trim();
    }
  }

  // lezioni in cui compare ciascun concetto
  for (const [id, where] of referenced) {
    const c = concetti.get(id);
    if (c) c.lezioni = [...where];
  }
  // riferimenti a concetti mai definiti
  const tutti = new Set();
  const addRef = (id) => id && tutti.add(id);
  for (const u of unita) {
    for (const l of u.lezioni) { l.concetti.forEach(addRef); links(l.sintesi).forEach(addRef); }
    const walk = (n) => { addRef(n.concetto); (n.figli || []).forEach(walk); };
    walk(u.mappa);
  }
  for (const r of relazioni.values()) { addRef(r.da); addRef(r.a); }
  // i doppioni portano le loro voci all'evento che resta; poi doppioni e date minori escono dalla cronologia
  for (const d of doppioni) {
    const resta = eventi.get(d.doppioneDi);
    if (!resta || fuoriCronologia.has(d.doppioneDi)) { console.warn(`[sync] ${nomeCartella}: ${d.id} è doppione di ${d.doppioneDi}, che non è in cronologia`); fuoriCronologia.delete(d.id); continue; }
    resta.concetti = [...new Set([...(resta.concetti ?? []), ...(d.concetti ?? [])])];
  }
  for (const id of fuoriCronologia) eventi.delete(id);
  for (const e of eventi.values()) (e.concetti || []).forEach(addRef);
  for (const q of domande) (q.concetti || []).forEach(addRef);
  const mancanti = [...tutti].filter((id) => !concetti.has(id)).sort();
  if (mancanti.length) avvisi.push(`${mancanti.length} concetti citati ma non definiti: ${mancanti.join(', ')}`);

  unita.sort((a, b) => a.ordine - b.ordine);
  const lezioni = unita.flatMap((u) => u.lezioni);
  const corso = {
    generatedAt: new Date().toISOString(),
    materia: { slug: materiaSlug, nome: meta.nome ?? nomeCartella, ...meta },
    unita,
    concetti: [...concetti.values()].sort((a, b) => a.nome.localeCompare(b.nome, 'it')),
    relazioni: [...relazioni.values()].filter((r) => concetti.has(r.da) && concetti.has(r.a)),
    eventi: [...eventi.values()].sort((a, b) => a.anno - b.anno || (a.annoFine ?? a.anno) - (b.annoFine ?? b.anno)),
    domande,
    mancanti,
  };
  corso.grafo = layoutGrafo(corso.concetti, corso.relazioni, unita);

  // Sezioni facoltative: norme.json (testo di un atto, articolo per articolo) e quadro.json (schemi d'insieme
  // per la vista Quadro della Mappa). Vedi CONTENUTI.md.
  const facoltativo = (nome) => (fs.existsSync(path.join(dir, nome)) ? readJson(path.join(dir, nome)) : null);
  const voce = (id, dove) => {
    if (!id) return undefined;
    const k = alias[id] ?? id;
    if (concetti.has(k)) return k;
    avvisi.push(`${dove}: concetto "${id}" inesistente, collegamento tolto`);
    return undefined;
  };
  const norme = facoltativo('norme.json');
  if (norme) {
    // Articoli citati nelle lezioni e nelle domande («art. 77», «artt. 13, 14 e 15», «artt. 92–94»),
    // esclusi quelli di altri atti («art. 37 della legge 87/1953», «art. 6 TUE»).
    // L'atto «di casa» dipende dalla materia: per la Costituzione si scartano i rinvii al Codice («art. 2043 c.c.»),
    // per il Codice civile quelli alla Costituzione («art. 3 Cost.»).
    const civile = norme.sigla === 'c.c.';
    const ALTRO_ATTO = civile
      ? /\b(?:Cost\b|Costituzione|legge\s+(?:n\.\s*)?\d|l\.\s*(?:cost\.\s*)?\d|d\.\s?lgs|d\.l\.|d\.P\.R|TUE|TFUE|TUEL|CEDU|Convenzione|Trattat|Carta dei diritti|regolament|Statuto|preleggi|disp\.\s*prel|c\.p\.|cod\.\s*(?:pen|proc|nav|cons)|legge\s+cost)/i
      : /^\s*-?(?:bis|ter|quater)|\b(?:legge\s+(?:n\.\s*)?\d|l\.\s*(?:cost\.\s*)?\d|d\.\s?lgs|d\.l\.|d\.P\.R|TUE|TFUE|TUEL|CEDU|Convenzione|Trattat|Carta dei diritti|regolament|Statuto|preleggi|codice|c\.c\.|c\.p\.|legge\s+cost)/i;
    // numero con l'eventuale suffisso: «315-bis» è un articolo diverso da «315»
    const SUFF = '(?:-(?:bis|ter|quater|quinquies|sexies|septies|octies|novies|decies))?';
    const NUM = `\\d{1,4}${SUFF}`;
    const RE = new RegExp(`\\bart{1,2}\\.\\s*(${NUM}(?:\\s*[–-]\\s*${NUM})?(?:(?:\\s*,\\s*|\\s+e\\s+)${NUM}(?:\\s*[–-]\\s*${NUM})?)*)([^;\\n]{0,48})`, 'gi');
    const citati = (testo) => {
      const out = new Set();
      for (const m of (testo || '').matchAll(RE)) {
        if (ALTRO_ATTO.test(m[2])) continue;
        // nel Codice civile si collega solo ciò che è citato con la sigla («art. 1321 c.c.»): le lezioni citano anche
        // la Costituzione e altre leggi, e un numero da solo sarebbe ambiguo
        if (civile && !/^.{0,30}?(?:c\.\s?c\.|cod\.\s*civ|codice civile)/i.test(m[2])) continue;
        for (const pezzo of m[1].split(/\s*,\s*|\s+e\s+/)) {
          const [primo, secondo] = pezzo.split(/\s*[–-]\s*(?=\d)/).map((x) => x.toLowerCase());
          if (/[a-z]/.test(pezzo)) {
            if (!civile) continue;                       // «art. 117-bis» non è un articolo della Costituzione
            out.add(primo); if (secondo) out.add(secondo);
            continue;
          }
          const a = Number(primo), b = Number(secondo);
          if (b && b > a && b - a <= 30) for (let n = a; n <= b; n++) out.add(String(n));
          else out.add(String(a));
        }
      }
      return out;
    };
    const perLezione = new Map(), perDomanda = new Map();
    const segna = (m, n, id) => { if (!m.has(n)) m.set(n, []); if (!m.get(n).includes(id)) m.get(n).push(id); };
    for (const l of lezioni) {
      const testo = [l.sintesi, ...(l.puntiChiave ?? []), ...(l.memoria ?? []).map((x) => `${x.voce} ${x.dettaglio}`)].join('\n');
      for (const n of citati(testo)) segna(perLezione, n, l.id);
    }
    for (const q of domande) {
      const testo = [q.domanda, q.risposta, q.affermazione, q.spiegazione, q.testo, q.traccia, ...(q.opzioni ?? [])].filter(Boolean).join('\n');
      for (const n of citati(testo)) segna(perDomanda, n, q.id);
    }
    let articoli = 0;
    const collega = (gruppi) => {
      for (const g of gruppi) for (const a of g.articoli) {
        articoli++;
        if (a.disposizione || a.serie) continue;
        a.lezioni = perLezione.get(a.n) ?? [];
        a.domande = perDomanda.get(a.n) ?? [];
      }
    };
    if (norme.libri) {
      // Atto lungo (Codice civile): il testo resta in un file per libro, scaricato solo quando serve. In corso.json
      // vanno l'indice (numero, rubrica, libro, titolo) e, per esteso, i soli articoli citati nelle lezioni.
      const fuori = [];   // [percorso relativo, contenuto] da scrivere in public/content/<materia>/
      const indice = [], programma = [];
      norme.libri.forEach((libro, i) => {
        const dati = readJson(path.join(dir, libro.file));
        collega(dati.gruppi);
        const titoli = [];
        for (const g of dati.gruppi) {
          const titolo = g.titolo.split(' › ')[0];
          if (!titoli.includes(titolo)) titoli.push(titolo);
          for (const a of g.articoli) {
            indice.push([a.n, a.tema ?? '', i, titoli.indexOf(titolo), a.abrogato ? 1 : 0, a.serie ? 1 : 0]);
            if (a.lezioni?.length || a.domande?.length) programma.push({ ...a, gruppo: g.titolo, libro: i });
          }
        }
        libro.titoli = titoli;
        fuori.push([libro.file, dati]);
      });
      norme.indice = indice;
      norme.programma = programma;
      corso.normeFile = fuori;
    } else collega(norme.gruppi);
    norme.articoli = articoli;
    corso.norme = norme;
  }

  // Raccolte di norme condivise (Norme/<id>/) che la materia mostra nella sezione Norme: campo `norme` della sua riga in
  // src/data/catalogo-materie.json. In corso.json solo i rimandi (articolo → lezioni e domande che lo citano con la
  // sigla: «art. 575 c.p.»); gli articoli citati, per esteso, in content/<materia>/raccolte/<id>.json (il «programma»),
  // il testo intero in content/_norme/<id>/, scaricato solo quando si apre la raccolta.
  const idsRaccolte = righe.get(materiaSlug)?.norme ?? [];
  if (idsRaccolte.length) {
    const perAtto = new Map(idsRaccolte.map((id) => [id, { lezioni: {}, domande: {} }]));
    const segnaR = (testo, campo, id) => {
      for (const c of citazioniNelTesto(testo, RICONOSCI)) {
        const r = perAtto.get(c.atto.id);
        if (!r) continue;
        const lista = (r[campo][c.n] ??= []);
        if (!lista.includes(id)) lista.push(id);
      }
    };
    for (const l of lezioni) segnaR([l.sintesi, ...(l.puntiChiave ?? []), ...(l.memoria ?? []).map((x) => `${x.voce} ${x.dettaglio}`)].join('\n'), 'lezioni', l.id);
    for (const q of domande) segnaR([q.domanda, q.risposta, q.affermazione, q.spiegazione, q.testo, q.traccia, ...(q.opzioni ?? [])].filter(Boolean).join('\n'), 'domande', q.id);
    corso.raccolte = [];
    corso.normeFile ??= [];
    for (const id of idsRaccolte) {
      const r = RACCOLTE.get(id);
      if (!r) { avvisi.push(`raccolta di norme «${id}» inesistente`); continue; }
      const { lezioni: perLez, domande: perDom } = perAtto.get(id);
      const programma = [];
      const noti = new Set();
      for (const { libro, gruppi } of gruppiDi(r)) for (const g of gruppi) for (const a of g.articoli) {
        noti.add(a.n);
        if (perLez[a.n] || perDom[a.n]) programma.push({ ...a, gruppo: g.titolo, libro: Math.max(libro, 0), lezioni: perLez[a.n] ?? [], domande: perDom[a.n] ?? [] });
      }
      for (const n of new Set([...Object.keys(perLez), ...Object.keys(perDom)])) if (!noti.has(n)) avvisi.push(`citato l'art. ${n} ${r.norme.sigla}, che nella raccolta non c'è`);
      corso.raccolte.push({ id, nome: r.norme.nome, sigla: r.norme.sigla, articoli: r.norme.articoli,
        ...(r.norme.unita ? { unita: r.norme.unita } : {}), ...(r.norme.inVigoreDal ? { inVigoreDal: r.norme.inVigoreDal } : {}),
        lezioni: perLez, domande: perDom });
      corso.normeFile.push([`raccolte/${id}.json`, { id, programma }]);
    }
  }

  // esame.json: tracce d'esame dei docenti, legate a lezioni, voci e domande aperte (vedi CONTENUTI.md).
  // Un file mancante o sbagliato non ferma il sync: si avvisa e si pubblica ciò che è valido.
  const conEsame = domande.filter((q) => Array.isArray(q.esame) && q.esame.length);
  const esameFile = path.join(dir, 'esame.json');
  if (fs.existsSync(esameFile)) {
    let e = null;
    try { e = readJson(esameFile); } catch (err) { avvisi.push(`esame.json: JSON non valido (${err.message})`); }
    if (e && (!Array.isArray(e.fonti) || !Array.isArray(e.tracce))) { avvisi.push('esame.json: servono "fonti" e "tracce"'); e = null; }
    if (e) {
      const lezIds = new Set(lezioni.map((l) => l.id));
      for (const t of e.tracce) if (Array.isArray(t?.concetti)) t.concetti = [...new Set(t.concetti.map(id))];
      const { errors, senzaDomanda } = validateEsame(e, { lezioni: lezIds, concetti: new Set(concetti.keys()), domande, corsi: idCorsi() });
      for (const m of errors.slice(0, 12)) avvisi.push(`esame.json: ${m}`);
      if (errors.length > 12) avvisi.push(`esame.json: altri ${errors.length - 12} errori (node scripts/validate-content.mjs ".../esame.json")`);
      if (senzaDomanda.length) avvisi.push(`esame.json: ${senzaDomanda.length} tracce senza domanda aperta con "esame": ${senzaDomanda.join(', ')}`);
      const fontiEsame = e.fonti.filter((f) => f?.id && f.docente && Array.isArray(f.corsi))
        .map((f) => ({ id: f.id, docente: f.docente, corsi: f.corsi }));
      const idFonti = new Set(fontiEsame.map((f) => f.id));
      const viste = new Set();
      const tracce = [];
      for (const t of e.tracce) {
        if (!t?.id || viste.has(t.id) || !idFonti.has(t.fonte) || !t.testo) continue;
        viste.add(t.id);
        const pulita = {
          id: t.id, fonte: t.fonte, testo: String(t.testo).trim(),
          lezioni: (Array.isArray(t.lezioni) ? t.lezioni : []).filter((l) => lezIds.has(l)),
          concetti: (Array.isArray(t.concetti) ? t.concetti : []).filter((c) => concetti.has(c)),
        };
        pulita.domande = domandeDellaTraccia(pulita, domande).map((q) => q.id);
        tracce.push(pulita);
      }
      corso.esame = { fonti: fontiEsame, tracce };
      // le domande citano solo fonti esistenti: le altre si tolgono (già segnalate sopra)
      for (const q of conEsame) { q.esame = q.esame.filter((f) => idFonti.has(f)); if (!q.esame.length) delete q.esame; }
    }
  } else if (conEsame.length) {
    avvisi.push(`${conEsame.length} domande hanno "esame" ma manca esame.json: il campo viene ignorato`);
  }
  if (!corso.esame) for (const q of conEsame) delete q.esame;

  // migrazione.json: come portare i progressi salvati con id vecchi o sotto un'altra materia (vedi CONTENUTI.md).
  // Un file sbagliato ferma la materia: senza la tabella giusta i progressi di chi studia si mescolerebbero.
  const migrazione = facoltativo('migrazione.json');
  if (migrazione) {
    const tab = (t) => t === 'uguali' || (t && typeof t === 'object' && !Array.isArray(t)
      && Object.entries(t).every(([k, v]) => k && (v === null || typeof v === 'string')));
    const valida = Number.isSafeInteger(migrazione.versione) && migrazione.versione >= 2 && Array.isArray(migrazione.da)
      && migrazione.da.length > 0 && migrazione.da.every((d) => d && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.materia ?? '')
        && (d.finoAVersione === undefined || Number.isSafeInteger(d.finoAVersione)) && tab(d.lezioni) && tab(d.domande));
    if (!valida) throw new Error('migrazione.json non valido: servono "versione" (intero ≥ 2) e "da" [{ materia, lezioni, domande }] con "uguali" o una tabella { vecchio id: nuovo id | null }');
    const lezIds = new Set(lezioni.map((l) => l.id)), domIds = new Set(domande.map((q) => q.id));
    for (const d of migrazione.da) {
      const verso = (t, ids, cosa) => {
        if (t === 'uguali') return;
        const ignoti = [...new Set(Object.values(t).filter((v) => v !== null && /^u\d+[-_]/.test(v) && !ids.has(v)))];
        if (ignoti.length) avvisi.push(`migrazione.json (${d.materia}): ${ignoti.length} ${cosa} di destinazione inesistenti: ${ignoti.slice(0, 8).join(', ')}${ignoti.length > 8 ? '…' : ''}`);
      };
      verso(d.lezioni, lezIds, 'lezioni'); verso(d.domande, domIds, 'domande');
    }
    corso.migrazione = { versione: migrazione.versione, da: migrazione.da.map((d) => ({ materia: d.materia,
      ...(d.finoAVersione !== undefined ? { finoAVersione: d.finoAVersione } : {}), lezioni: d.lezioni, domande: d.domande })) };
  }

  // programma.json: domande, voci e date messe da parte nella rassegna (restano nei file, non entrano da sole nel ripasso).
  // Non cancella niente e non tocca gli id: chi le ha già studiate conserva scheda e voti (vedi CONTENUTI.md).
  const programma = facoltativo('programma.json');
  if (programma) {
    const segna = (ids, elenco, cosa, campo) => {
      const perId = new Map(elenco.map((x) => [x.id, x])), ignoti = [];
      for (const id of new Set(ids ?? [])) { const x = perId.get(id); if (x) x[campo] = true; else ignoti.push(id); }
      if (ignoti.length) avvisi.push(`programma.json: ${ignoti.length} ${cosa} inesistenti: ${ignoti.slice(0, 8).join(', ')}${ignoti.length > 8 ? '…' : ''}`);
    };
    segna(programma.facoltative, domande, 'domande', 'facoltativa');
    segna(programma.vociSecondarie, corso.concetti, 'voci', 'secondaria');
    // le date `minore`/`doppioneDi` sono già fuori dalla cronologia: in dateSecondarie non sono un errore (brief-chiusura le mette in entrambi)
    segna((programma.dateSecondarie ?? []).filter((x) => !fuoriCronologia.has(x)), corso.eventi, 'date', 'secondaria');
    const esame = domande.filter((q) => q.facoltativa && q.esame);
    if (esame.length) throw new Error(`programma.json mette da parte ${esame.length} domande d'esame dei docenti: ${esame.slice(0, 6).map((q) => q.id).join(', ')}`);
    // essenziali: le domande che un docente chiede all'orale; entrano per prime nel ripasso (solo l'ordine, mai le scadenze).
    if (programma.essenziali !== undefined && !Array.isArray(programma.essenziali)) avvisi.push('programma.json: "essenziali" deve essere un elenco di id di domande');
    else {
      segna(programma.essenziali, domande, 'domande essenziali', 'essenziale');
      // una domanda sia messa da parte sia essenziale: vince «facoltativa» (la scelta più prudente per il ripasso)
      const doppie = domande.filter((q) => q.essenziale && q.facoltativa);
      for (const q of doppie) delete q.essenziale;
      if (doppie.length) avvisi.push(`programma.json: ${doppie.length} domande sono sia in "facoltative" sia in "essenziali" (vale facoltativa): ${doppie.slice(0, 8).map((q) => q.id).join(', ')}${doppie.length > 8 ? '…' : ''}`);
    }
  }

  const quadro = facoltativo('quadro.json');
  if (quadro) {
    const pulisci = (x, dove) => { if (x && typeof x === 'object') { if ('concetto' in x) x.concetto = voce(x.concetto, dove); for (const v of Object.values(x)) (Array.isArray(v) ? v : [v]).forEach((y) => pulisci(y, dove)); } };
    for (const s of quadro.schemi) pulisci(s, `quadro «${s.id}»`);
    corso.quadro = quadro;
  }
  const stats = {
    unita: unita.length,
    lezioni: lezioni.length,
    pagine: pagesUnion(lezioni),
    paginePdf: meta.fonte?.pagine ?? null,
    concetti: corso.concetti.length,
    eventi: corso.eventi.length,
    domande: domande.length,
    ...(corso.esame ? { tracceEsame: corso.esame.tracce.length } : {}),
  };
  return { corso, stats, avvisi };
}

// Tabella unica delle materie (src/data/catalogo-materie.json): entra nel manifest solo una cartella elencata lì con
// `stato: "pronta"`. Una cartella con unità ma assente dalla tabella o ancora «in-arrivo» resta fuori con un avviso:
// una materia scritta a metà non rompe build e controlli. Il colore viene dalla tabella.
const catalogo = leggiCatalogo();
const erroriCatalogo = controllaCatalogo(catalogo);
if (erroriCatalogo.length) {
  for (const e of erroriCatalogo) console.error(`[sync] ERRORE ${e}`);
  process.exit(1);
}
const righe = new Map(catalogo.map((m) => [m.slug, m]));

// Raccolte di norme condivise (Norme/<id>/, vedi scripts/lib/atti.mjs): pubblicate in public/content/_norme/<id>/ a ogni
// sync (anche con --solo), con il registro degli atti per l'app in src/lib/atti.json (riscritto solo se cambia).
const RACCOLTE = new Map(leggiRaccolte().map((r) => [r.id, r]));
const REGISTRO = registroDi([...RACCOLTE.values()]);
const RICONOSCI = riconoscitore(REGISTRO);
function pubblicaRaccolte() {
  const base = path.join(outRoot, '_norme');
  fs.rmSync(base, { recursive: true, force: true });
  for (const r of RACCOLTE.values()) {
    const { norme, file } = pubblicabile(r);
    fs.mkdirSync(path.join(base, r.id), { recursive: true });
    fs.writeFileSync(path.join(base, r.id, 'norme.json'), JSON.stringify(norme));
    for (const [f, dati] of file) {
      fs.mkdirSync(path.dirname(path.join(base, r.id, f)), { recursive: true });
      fs.writeFileSync(path.join(base, r.id, f), JSON.stringify(dati));
    }
  }
  const fileRegistro = path.join(studioRoot, 'src', 'lib', 'atti.json');
  const testo = `${JSON.stringify(REGISTRO, null, 1)}\n`;
  if (!fs.existsSync(fileRegistro) || fs.readFileSync(fileRegistro, 'utf8') !== testo) fs.writeFileSync(fileRegistro, testo);
  console.log(`[sync] ${RACCOLTE.size} raccolte di norme in public/content/_norme`);
}
// --solo <slug>: ricostruisce una materia sola, le altre restano come nell'ultimo sync.
const iSolo = process.argv.indexOf('--solo');
const solo = iSolo > 0 ? process.argv[iSolo + 1] : null;
if (iSolo > 0 && !righe.has(solo)) { console.error(`[sync] --solo: «${solo ?? ''}» non è nella tabella delle materie`); process.exit(1); }

// La cartella di uscita non si svuota prima: se una materia ha un errore (per esempio mentre qualcuno la sta
// modificando) le altre vengono aggiornate, quella resta com'era nell'ultimo sync riuscito e lo script esce con errore.
fs.mkdirSync(outRoot, { recursive: true });
pubblicaRaccolte();
const manifest = { generatedAt: new Date().toISOString(), materie: [] };
const precedente = (() => { try { return readJson(path.join(outRoot, 'manifest.json')).materie ?? []; } catch { return []; } })();
const falliti = [];
const fuori = [];
const viste = new Set();
const tienePrecedente = (s) => {
  const vecchia = precedente.find((m) => m.slug === s);
  if (vecchia && fs.existsSync(path.join(outRoot, s, 'corso.json'))) manifest.materie.push({ ...vecchia, fonti: [], colore: righe.get(s)?.colore ?? vecchia.colore });
};

for (const entry of fs.readdirSync(iurisRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || SKIP.has(entry.name) || entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
  const materiaDir = path.join(iurisRoot, entry.name);
  const materiaSlug = slug(entry.name);
  const riga = righe.get(materiaSlug);
  const contenutiDir = path.join(materiaDir, CONTENUTI);
  const haUnita = fs.existsSync(contenutiDir) && fs.readdirSync(contenutiDir).some((f) => /^u\d+\.json$/.test(f));
  if (riga) viste.add(materiaSlug);

  // Materia in preparazione (cartella pronta, ancora nessuna unità) o non ancora «pronta» nella tabella: resta fuori
  // dal manifest; nell'app la annunciano le righe «in-arrivo» della tabella.
  if (!riga) {
    if (haUnita) fuori.push(`${entry.name.trim()}: ha unità ma non è nella tabella delle materie (src/data/catalogo-materie.json): resta fuori`);
    continue;
  }
  if (riga.stato !== 'pronta') {
    if (haUnita) fuori.push(`${entry.name.trim()}: ha unità ma nella tabella è ancora «${riga.stato}»: resta fuori`);
    else console.log(`[sync] ${entry.name.trim()}: in arrivo, nessuna unità`);
    continue;
  }
  if (!haUnita) {
    fuori.push(`${entry.name.trim()}: «pronta» nella tabella ma senza unità in «${CONTENUTI}»: resta fuori`);
    continue;
  }
  if (riga.cartella !== entry.name) fuori.push(`${entry.name}: nella tabella la cartella è scritta «${riga.cartella}»`);
  if (solo && materiaSlug !== solo) { tienePrecedente(materiaSlug); continue; }
  let esito;
  try { esito = buildCorso(materiaDir, materiaSlug, entry.name.trim()); }
  catch (e) {
    falliti.push(`${entry.name.trim()}: ${e.message}`);
    tienePrecedente(materiaSlug);
    continue;
  }
  const { corso, stats, avvisi } = esito;
  corso.materia.colore = riga.colore;
  fs.rmSync(path.join(outRoot, materiaSlug), { recursive: true, force: true });
  fs.mkdirSync(path.join(outRoot, materiaSlug), { recursive: true });
  for (const [file, dati] of corso.normeFile ?? []) {
    const dest = path.join(outRoot, materiaSlug, file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, JSON.stringify(dati));
  }
  delete corso.normeFile;
  fs.writeFileSync(path.join(outRoot, materiaSlug, 'corso.json'), JSON.stringify(corso));
  // Atto di cui la materia porta il testo (norme.json): la Costituzione e il Codice civile si cercano così, non dallo slug.
  const atto = corso.norme?.sigla === 'Cost.' ? 'cost' : corso.norme?.sigla === 'c.c.' ? 'cc' : undefined;
  manifest.materie.push({
    slug: materiaSlug, nome: corso.materia.nome, breve: corso.materia.breve ?? corso.materia.nome,
    // Il manifest è pubblico. Le materie pronte descrivono le fonti nel corso,
    // i nomi dei file locali possono contenere dati personali e restano sul Mac.
    colore: riga.colore, disponibile: true, fonti: [],
    file: `content/${materiaSlug}/corso.json`, stats,
    ...(atto ? { atto } : {}),
    originali: riga.originali === true,
    // Nel manifest solo la descrizione (le tabelle stanno in corso.json): serve all'avvio per la materia scelta
    // e per fondere le materie confluite.
    ...(corso.migrazione ? { migrazione: { versione: corso.migrazione.versione, da: corso.migrazione.da.map((d) => ({ ...d,
      lezioni: d.lezioni === 'uguali' ? 'uguali' : 'tabella', domande: d.domande === 'uguali' ? 'uguali' : 'tabella' })) } } : {}),
  });
  console.log(`[sync] ${corso.materia.nome}: ${stats.unita} unità, ${stats.lezioni} lezioni, ${stats.pagine} pagine, ${stats.concetti} concetti, ${stats.domande} domande`);
  for (const a of avvisi) console.warn(`[sync]   avviso: ${a}`);
}
for (const m of catalogo) if (m.stato === 'pronta' && !viste.has(m.slug)) fuori.push(`${m.slug}: «pronta» nella tabella ma la cartella «${m.cartella}» non esiste`);
for (const f of fuori) console.warn(`[sync] avviso: ${f}`);

manifest.materie.sort((a, b) => Number(b.disponibile) - Number(a.disponibile) || a.nome.localeCompare(b.nome, 'it'));
// materie tolte o tornate «in preparazione»: la loro cartella non deve restare pubblicata
for (const d of fs.readdirSync(outRoot, { withFileTypes: true })) {
  // le cartelle con «_» davanti non sono materie (_norme: raccolte di norme condivise); «cerca» è l'indice della ricerca
  // (indice-cerca.mjs): toglierla lasciava la ricerca «non disponibile» nel server di sviluppo fino alla build
  if (d.isDirectory() && !d.name.startsWith('_') && d.name !== 'cerca' && !manifest.materie.some((m) => m.slug === d.name)) fs.rmSync(path.join(outRoot, d.name), { recursive: true, force: true });
}
fs.writeFileSync(path.join(outRoot, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`[sync] ${manifest.materie.length} materie in public/content`);
if (falliti.length) {
  for (const f of falliti) console.error(`[sync] ERRORE ${f}\n[sync]   (resta pubblicata la versione dell'ultimo sync riuscito, se c'era)`);
  process.exit(1);
}
