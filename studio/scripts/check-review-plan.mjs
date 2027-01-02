// Verifica il piano e la ripresa del ripasso usando gli stessi moduli dell'app.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

class MemoryStorage {
  #items = new Map();
  getItem(key) { return this.#items.get(String(key)) ?? null; }
  setItem(key, value) { this.#items.set(String(key), String(value)); }
  removeItem(key) { this.#items.delete(String(key)); }
  clear() { this.#items.clear(); }
  get length() { return this.#items.size; }
  key(i) { return [...this.#items.keys()][i] ?? null; }
}

const originalGlobals = new Map(['localStorage', 'window', 'location'].map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
const previousTZ = process.env.TZ;
process.env.TZ = 'Europe/Rome';
const storage = new MemoryStorage();
const location = { hash: '#/allena?modo=ripasso' };
const window = Object.assign(new EventTarget(), { location, scrollTo() {} });
for (const [key, value] of Object.entries({ localStorage: storage, window, location })) {
  Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
}

let server;
try {
  server = await createServer({
    root: fileURLToPath(new URL('../', import.meta.url)),
    logLevel: 'error',
    // Il caricamento SSR non richiede porte HTTP o WebSocket.
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  const store = await server.ssrLoadModule('/src/lib/store.ts');
  const { domandeSbloccate, famigliaDomanda, ordinaRipasso, padronanza, prossimaScadenza, registraRisposta, ripassoDiOggi, Rating } = await server.ssrLoadModule('/src/lib/srs.ts');
  const { indicizza } = await server.ssrLoadModule('/src/lib/data.ts');
  const { integraRipasso, senzaTolte, sessioneRipasso } = await server.ssrLoadModule('/src/views/Allena.tsx');
  const { statoStudioSezione } = await server.ssrLoadModule('/src/lib/letture.ts');
  const now = new Date('2026-11-06T12:00:00+01:00');
  const yesterday = new Date('2026-11-05T12:00:00+01:00');
  const tomorrow = new Date('2026-11-07T12:00:00+01:00');
  let fixtures = 0, checks = 0;
  const check = (name, fn) => {
    try { fn(); checks++; } catch (error) { error.message = `${name}: ${error.message}`; throw error; }
  };
  const ids = (questions) => questions.map((q) => q.id);
  const read = (slug) => JSON.parse(store.esporta(slug)).progresso;
  const fixture = (counts, inverseCount = 0, eventCount = 0) => {
    const slug = `review-check-${++fixtures}`;
    const lessons = counts.map((_, i) => ({ id: `l${i + 1}`, unita: 'u1', titolo: `Lezione ${i + 1}`,
      minuti: 20, sintesi: '', puntiChiave: [], memoria: [], concetti: [] }));
    const questions = counts.flatMap((count, i) => Array.from({ length: count }, (_, n) => ({
      id: `l${i + 1}-q${n + 1}`, lezione: lessons[i].id, unita: 'u1', livello: 'base',
      tipo: 'flashcard', domanda: `Domanda ${i + 1}/${n + 1}`, risposta: 'Risposta',
    })));
    const concepts = Array.from({ length: inverseCount }, (_, i) => ({ id: `c${i + 1}`, nome: `Termine ${i + 1}`,
      tipo: 'concetto', alias: [], breve: '', definizione: '', unita: ['u1'], lezioni: [], pagine: [],
      approfondimenti: [], schedaInversa: `Definizione del termine ${i + 1}` }));
    const idx = indicizza({ generatedAt: now.toISOString(), materia: { slug, nome: 'Corso di prova' },
      unita: [{ id: 'u1', ordine: 1, titolo: 'Unità', capitolo: null, abstract: '', note: null,
        lezioni: lessons, mappa: { testo: 'Unità' } }],
      concetti: concepts, relazioni: [], eventi: Array.from({ length: eventCount }, (_, i) => ({
        id: `ev-${i + 1}`, anno: i * 100 - 300, data: `Data ${i + 1}`, titolo: `Evento ${i + 1}`,
        descrizione: `Descrizione evento ${i + 1}`, tipo: i === 0 ? 'periodo' : 'evento', unita: 'u1',
      })), domande: questions, mancanti: [] });
    // I casi storici verificano ancora un limite personalizzato25; il default150 ha casi dedicati.
    store.impostaNuove(slug, 25);
    return {
      slug, idx,
      questions: (i) => idx.domandePerLezione.get(lessons[i].id),
      mark: (i, date = now, order) => store.segnaStudiata(slug, lessons[i].id, true, order ?? ids(idx.domandePerLezione.get(lessons[i].id)), date),
      answer: (question, date = now) => registraRisposta(slug, typeof question === 'string' ? question : question.id, Rating.Easy, date),
      read: () => read(slug),
      plan: (date = now) => ripassoDiOggi(idx, read(slug), date),
    };
  };
  const noDuplicates = (plan) => {
    const all = ids([...plan.scadute, ...plan.nuove]);
    assert.equal(new Set(all).size, all.length, 'domande duplicate nel piano');
  };

  check('Limite ordinario e verifica della terza lezione', () => {
    const f = fixture([30, 30, 30]);
    f.mark(0, yesterday); f.mark(1, yesterday);
    let p = f.plan();
    assert.equal(p.nuove.length, 25);
    assert.equal(p.extraNuove, 0);
    assert.equal(p.inAttesa, 35);
    noDuplicates(p);
    f.mark(2);
    p = f.plan();
    assert.equal(p.nuove.length, 43);
    assert.equal(p.extraNuove, 18);
    assert.equal(p.verifiche.length, 18);
    assert.equal(p.inAttesa, 47);
    assert.deepEqual(ids(p.nuove.filter((q) => q.lezione === 'l3')), ids(f.questions(2).slice(0, 18)));
    assert.deepEqual(f.read().lezioni.l3.verificaIniziale.domande, ids(f.questions(2).slice(0, 18)));
    noDuplicates(p);
  });

  check('Diciotto domande fisse dopo aver esaurito il limite', () => {
    const f = fixture([25, 45]);
    f.mark(0, yesterday);
    f.questions(0).forEach((q) => f.answer(q));
    f.mark(1);
    const initial = f.plan();
    assert.equal(initial.nuoveFatteOggi, 25);
    assert.equal(initial.nuove.length, 18);
    assert.equal(initial.extraNuove, 18);
    assert.equal(initial.inAttesa, 27);
    initial.nuove.forEach((q) => f.answer(q));
    const after = f.plan();
    assert.equal(after.nuoveFatteOggi, 43);
    assert.equal(after.nuove.length, 0, 'la riserva non deve scorrere alle successive diciotto');
    assert.equal(after.extraNuove, 0);
    assert.equal(after.verifiche.length, 0);
    assert.equal(after.inAttesa, 27);
    noDuplicates(after);
  });

  check('Le ripetizioni non riaprono posti per domande nuove', () => {
    const f = fixture([25, 10]);
    f.mark(0, yesterday); f.mark(1, yesterday);
    f.questions(0).forEach((q) => f.answer(q));
    const introduced = f.read().carte[f.questions(0)[0].id].introdotta;
    f.questions(0).slice(0, 8).forEach((q) => f.answer(q, new Date('2026-11-06T15:00:00+01:00')));
    const p = f.plan(new Date('2026-11-06T16:00:00+01:00'));
    assert.equal(p.nuoveFatteOggi, 25);
    assert.equal(p.nuove.length, 0);
    assert.equal(p.inAttesa, 10);
    assert.equal(f.read().carte[f.questions(0)[0].id].introdotta, introduced);
    const old = fixture([30]);
    old.mark(0, yesterday);
    old.answer(old.questions(0)[0], yesterday);
    old.answer(old.questions(0)[0], now);
    assert.equal(old.plan().nuoveFatteOggi, 0, 'ripetere oggi una vecchia carta non è una prima introduzione');
    assert.equal(old.plan().nuove.length, 25);
  });

  check('Compatibilità con i backup precedenti', () => {
    const f = fixture([25, 45]);
    f.mark(0, yesterday); f.mark(1);
    f.questions(0).forEach((q) => f.answer(q));
    const backup = f.read();
    for (const c of Object.values(backup.carte)) delete c.introdotta;
    for (const l of Object.values(backup.lezioni)) delete l.verificaIniziale;
    store.importa(f.slug, JSON.stringify({ progresso: backup }));
    let p = f.plan();
    assert.equal(p.nuoveFatteOggi, 25, 'le vecchie carte con una sola risposta hanno ancora la data ricostruibile');
    assert.equal(p.nuove.length, 18, 'una lezione già marcata oggi riceve comunque la verifica iniziale');
    assert.deepEqual(ids(p.nuove), ids(f.questions(1).slice(0, 18)));
    f.answer(f.questions(0)[0], new Date('2026-11-06T13:00:00+01:00'));
    p = f.plan(new Date('2026-11-06T14:00:00+01:00'));
    assert.equal(p.nuoveFatteOggi, 25, 'la prima ripetizione dopo la migrazione deve conservare la data nota');
    p.nuove.forEach((q) => f.answer(q, new Date('2026-11-06T14:00:00+01:00')));
    assert.equal(f.plan(new Date('2026-11-06T15:00:00+01:00')).nuove.length, 0, 'anche la riserva ricostruita resta sulle stesse diciotto domande');
    noDuplicates(p);
  });

  check('Il giorno dopo non eredita gli extra', () => {
    const f = fixture([30, 30, 30]);
    f.mark(0); f.mark(1); f.mark(2);
    assert.equal(f.plan().nuove.length, 61);
    const p = f.plan(tomorrow);
    assert.equal(p.nuoveFatteOggi, 0);
    assert.equal(p.nuove.length, 25);
    assert.equal(p.extraNuove, 0);
    assert.equal(p.verifiche.length, 0, 'la priorità della verifica scade con il giorno locale');
    assert.equal(p.inAttesa, 65);
    noDuplicates(p);
  });

  check('Il conteggio usa il giorno locale italiano, non la data UTC', () => {
    const f = fixture([30]);
    f.mark(0, yesterday);
    const midnight = new Date('2026-11-05T23:30:00Z');
    assert.equal(midnight.getDate(), 6, 'il controllo richiede Europe/Rome');
    f.questions(0).slice(0, 7).forEach((q) => f.answer(q, midnight));
    const p = f.plan();
    assert.equal(p.nuoveFatteOggi, 7);
    assert.equal(p.nuove.length, 18);
    assert.equal(f.read().giorni['2026-11-06'].risposte, 7);
    assert.equal(f.read().carte[f.questions(0)[0].id].introdotta, midnight.toISOString());
  });

  check('Le scadute non hanno limite; le inverse non ancora viste si attivano con lo studio', () => {
    const f = fixture([40], 3);
    f.mark(0, yesterday);
    f.questions(0).forEach((q) => f.answer(q, yesterday));
    f.idx.schedeInverse.slice(0, 2).forEach((q) => f.answer(q, yesterday));
    store.aggiorna(f.slug, (p) => { for (const c of Object.values(p.carte)) c.due = yesterday.toISOString(); });
    const p = f.plan();
    assert.equal(p.scadute.length, 42);
    assert.equal(p.nuove.length, 1);
    assert.deepEqual(ids(p.scadute.filter((q) => q.inversa)).sort(), ids(f.idx.schedeInverse.slice(0, 2)).sort());
    assert(ids(p.nuove).includes(f.idx.schedeInverse[2].id));
    noDuplicates(p);
  });

  check('Togliere e rimettere Studiata non rigenera la riserva', () => {
    const f = fixture([25, 15]);
    f.mark(0, yesterday);
    f.questions(0).forEach((q) => f.answer(q));
    f.mark(1);
    const reservation = structuredClone(f.read().lezioni.l2.verificaIniziale);
    f.plan().nuove.forEach((q) => f.answer(q));
    store.segnaStudiata(f.slug, 'l2', false);
    f.mark(1, now, ids(f.questions(1)).reverse());
    assert.deepEqual(f.read().lezioni.l2.verificaIniziale, reservation);
    assert.equal(f.plan().nuove.length, 0);
    store.segnaStudiata(f.slug, 'l2', false);
    f.mark(1, tomorrow, ids(f.questions(1)).reverse());
    assert.deepEqual(f.read().lezioni.l2.verificaIniziale, reservation);
    assert.equal(f.plan(tomorrow).extraNuove, 0);
  });

  check('Backup e ripristino conservano introduzioni e verifiche', () => {
    const f = fixture([25, 15]);
    f.mark(0, yesterday);
    f.questions(0).forEach((q) => f.answer(q));
    f.mark(1);
    f.answer(f.plan().nuove[0]);
    const before = f.read();
    const backup = store.esporta(f.slug);
    store.azzera(f.slug);
    assert.equal(Object.keys(f.read().carte).length, 0);
    store.importa(f.slug, backup);
    const after = f.read();
    assert.deepEqual(after, before);
    assert.deepEqual(ripassoDiOggi(f.idx, after, now), f.plan());
    const persisted = JSON.parse(storage.getItem(`iuris:v1:prog:${f.slug}`));
    assert.deepEqual(persisted.lezioni.l2.verificaIniziale, before.lezioni.l2.verificaIniziale);
    assert.equal(persisted.carte[f.questions(0)[0].id].introdotta, now.toISOString());
  });

  check('Riprendere il ripasso aggiunge solo ID nuovi e conserva posizione e voti', () => {
    const f = fixture([6]);
    const [a, b, c, d, e] = f.questions(0);
    const saved = { origine: 'modo=ripasso', s: { titolo: 'Ripasso del giorno', domande: [a, b, c], registra: true },
      coda: [a, b, a, c], i: 2, voti: [Rating.Again, Rating.Good], quando: now.toISOString() };
    const unchanged = structuredClone(saved);
    const resumed = integraRipasso(saved, [b, d, d, e, c]);
    assert.equal(resumed.i, 2);
    assert.strictEqual(resumed.voti, saved.voti);
    assert.equal(resumed.origine, saved.origine);
    assert.equal(resumed.quando, saved.quando);
    assert.deepEqual(ids(resumed.coda), [a.id, b.id, a.id, c.id, d.id, e.id]);
    assert.deepEqual(ids(resumed.s.domande), [a.id, b.id, c.id, d.id, e.id]);
    assert.deepEqual(saved, unchanged, 'la sessione salvata non viene mutata');
    assert.strictEqual(integraRipasso(resumed, [d, b, e]), resumed, 'una seconda integrazione non duplica le aggiunte');
    for (const title of ['Quiz libero', 'Schede inverse', 'Simulazione d\'orale']) {
      const other = { ...saved, s: { ...saved.s, titolo: title } };
      assert.strictEqual(integraRipasso(other, [d, e]), other, 'gli altri tipi di sessione restano invariati');
    }
  });

  check('La sessione nuova propone le verifiche prima di tutte le scadute e delle nuove ordinarie', () => {
    const f = fixture([40, 15, 8], 1);
    f.mark(0, yesterday);
    f.questions(0).slice(0, 10).forEach((q) => f.answer(q, yesterday));
    f.answer(f.idx.schedeInverse[0], yesterday);
    store.aggiorna(f.slug, (p) => { for (const c of Object.values(p.carte)) c.due = yesterday.toISOString(); });
    f.mark(1); f.mark(2);
    const plan = f.plan();
    assert.equal(plan.verifiche.length, 23);
    assert.equal(plan.extraNuove, 23, 'le verifiche restano extra quando le ordinarie sono delle lezioni precedenti');
    const session = sessioneRipasso(f.idx, f.read(), now);
    const verificationIds = new Set(ids(plan.verifiche));
    assert.deepEqual(new Set(ids(session.domande.slice(0, 23))), verificationIds);
    const resto = session.domande.slice(23);
    assert(resto.every((q) => !verificationIds.has(q.id)));
    const scaduteIds = new Set(ids(plan.scadute));
    const ripassi = resto.filter((q) => scaduteIds.has(q.id));
    assert.deepEqual(ids(ripassi).sort(), ids(plan.scadute).sort(), 'tutti i ripassi FSRS, una volta sola');
    const votoDi = (q) => f.read().esiti[q.id]?.ultimo ?? 3;
    assert(ripassi.every((q, i) => i === 0 || votoDi(ripassi[i - 1]) <= votoDi(q)), 'prima le carte con il voto più basso: a pari merito l\'ordine può cambiare');
    const ordinarie = plan.nuove.filter((q) => !verificationIds.has(q.id));
    assert.deepEqual(ids(resto.filter((q) => !scaduteIds.has(q.id))), ids(ordinarie), 'le nuove ordinarie conservano il loro ordine');
    assert(resto.findIndex((q) => !scaduteIds.has(q.id)) < plan.scadute.length, 'le nuove non aspettano la fine dei ripassi');
    assert(resto.slice(0, 6).some((q) => scaduteIds.has(q.id)) && resto.slice(0, 6).some((q) => !scaduteIds.has(q.id)), 'ripassi e nuove si alternano in proporzione');
    assert.equal(session.domande.length, plan.scadute.length + plan.nuove.length);
    assert.equal(new Set(ids(session.domande)).size, session.domande.length);
    assert(session.domande.some((q) => q.inversa), 'le inverse già introdotte rimangono fra le scadute');
  });

  check('Ordinamento stabile, con verifiche già nelle 25 e ripetizioni lasciate al loro posto relativo', () => {
    const f = fixture([8, 8]);
    f.mark(0, yesterday); f.mark(1);
    const plan = f.plan(), verificationIds = new Set(ids(plan.verifiche));
    assert.equal(plan.extraNuove, 0);
    assert.equal(plan.verifiche.length, 8);
    const [a, b] = f.questions(0), [c, d] = plan.verifiche;
    const input = [a, c, b, d, a];
    const ordered = ordinaRipasso(input, plan.verifiche);
    assert.deepEqual(ids(ordered), [c.id, d.id, a.id, b.id, a.id]);
    assert.deepEqual(ids(input), [a.id, c.id, b.id, d.id, a.id]);
    assert.strictEqual(ordinaRipasso(ordered, plan.verifiche), ordered);
    assert.strictEqual(ordinaRipasso(input, []), input);
    const session = sessioneRipasso(f.idx, f.read(), now);
    assert(session.domande.slice(0, 8).every((q) => verificationIds.has(q.id)));
  });

  check('Ripresa dopo una nuova lezione: verifiche davanti alla coda, prefisso e ripetizioni conservati', () => {
    const f = fixture([8, 8]);
    f.mark(0, yesterday);
    const [a, b, c] = f.questions(0);
    registraRisposta(f.slug, a.id, Rating.Again, now);
    const saved = { origine: 'modo=ripasso', s: { titolo: 'Ripasso del giorno', domande: [a, b, c], registra: true },
      coda: [a, b, c, a], i: 1, voti: [Rating.Again], quando: now.toISOString() };
    const before = structuredClone(saved);
    f.mark(1);
    const plan = f.plan();
    const resumed = integraRipasso(saved, [...plan.scadute, ...plan.nuove, plan.verifiche[0]], plan.verifiche);
    assert.equal(resumed.i, saved.i); assert.strictEqual(resumed.voti, saved.voti);
    assert.strictEqual(resumed.coda[0], saved.coda[0]);
    assert.deepEqual(ids(resumed.coda.slice(resumed.i, resumed.i + 8)), ids(plan.verifiche));
    assert.deepEqual(ids(resumed.coda.slice(resumed.i + 8, resumed.i + 11)), [b.id, c.id, a.id]);
    assert.equal(resumed.coda.filter((q) => q.id === a.id).length, 2, 'la ripetizione già prevista rimane');
    assert(resumed.s.domande.every((q, i) => i >= saved.s.domande.length || q === saved.s.domande[i]));
    assert.equal(new Set(ids(resumed.s.domande)).size, resumed.s.domande.length);
    assert.deepEqual(saved, before, 'il salvataggio originale non viene mutato');
    assert.strictEqual(integraRipasso(resumed, [...plan.scadute, ...plan.nuove], plan.verifiche), resumed);
  });

  check('Le verifiche già presenti in fondo risalgono anche senza nuove aggiunte', () => {
    const f = fixture([8]);
    const [a, b, c, d] = f.questions(0);
    const saved = { origine: 'modo=ripasso', s: { titolo: 'Ripasso del giorno', domande: [a, b, c, d], registra: true },
      coda: [a, b, c, d, a], i: 1, voti: [Rating.Again], quando: now.toISOString() };
    const resumed = integraRipasso(saved, [a, b, c, d], [d, c]);
    assert.deepEqual(ids(resumed.coda), [a.id, c.id, d.id, b.id, a.id]);
    assert.strictEqual(resumed.s, saved.s); assert.strictEqual(resumed.voti, saved.voti);
    assert.equal(resumed.i, 1);
    assert.strictEqual(integraRipasso(resumed, [d, c], [d, c]), resumed);
  });

  check('Una carta già introdotta non riceve più la priorità della verifica', () => {
    const f = fixture([8]);
    f.mark(0);
    const first = f.plan().verifiche[0];
    f.answer(first);
    store.aggiorna(f.slug, (p) => { p.carte[first.id].due = yesterday.toISOString(); });
    const plan = f.plan();
    assert.equal(plan.verifiche.length, 7, 'la riserva non scorre a un\'altra domanda');
    assert(!ids(plan.verifiche).includes(first.id));
    assert(ids(plan.scadute).includes(first.id));
    const session = sessioneRipasso(f.idx, f.read(), now);
    assert.equal(session.domande[7].id, first.id, 'la carta introdotta torna fra i ripassi, dopo le verifiche ancora nuove');
    const saved = { origine: 'modo=ripasso', s: { titolo: 'Ripasso del giorno', domande: [first, ...plan.verifiche], registra: true },
      coda: [first, ...plan.verifiche, first], i: 1, voti: [Rating.Again], quando: now.toISOString() };
    const resumed = integraRipasso(saved, plan.verifiche, [first, ...plan.verifiche]);
    assert.strictEqual(resumed, saved, 'anche una priorità errata non deve anticipare la ripetizione di una risposta nel prefisso');
  });

  check('La priorità segue il giorno locale anche intorno alla mezzanotte', () => {
    const f = fixture([8]);
    const midnight = new Date('2026-11-05T23:30:00Z');
    f.mark(0, midnight);
    assert.equal(f.plan().verifiche.length, 8);
    assert.equal(f.plan(tomorrow).verifiche.length, 0);
  });

  check('Le altre sessioni restano identiche anche se vengono passate verifiche prioritarie', () => {
    const f = fixture([4]);
    const [a, b, c, d] = f.questions(0);
    for (const title of ['Quiz libero', 'Schede inverse', 'Punti deboli', 'Sfida cronologica', 'Simulazione d\'orale']) {
      const saved = { origine: '', s: { titolo: title, domande: [a, b, c], registra: true },
        coda: [a, b, c, a], i: 1, voti: [Rating.Again], quando: now.toISOString() };
      assert.strictEqual(integraRipasso(saved, [d], [c, d]), saved);
    }
  });

  check('Solo «Non la sapevo» torna in giornata; le vecchie schede ferme ai passi brevi passano al ciclo a giorni', () => {
    const f = fixture([8]); f.mark(0, yesterday);
    const [a, b, c, d, e] = f.questions(0), ore = (id) => (Date.parse(f.read().carte[id].due) - now) / 3600e3;
    registraRisposta(f.slug, a.id, Rating.Again, now); registraRisposta(f.slug, b.id, Rating.Hard, now);
    registraRisposta(f.slug, c.id, Rating.Good, now); registraRisposta(f.slug, d.id, Rating.Easy, now);
    assert(ore(a.id) > 0 && ore(a.id) < 1, 'una domanda non saputa torna in giornata');
    for (const q of [b, c, d]) assert(ore(q.id) >= 20, `${q.id}: una domanda saputa non torna prima di un giorno`);
    assert(ore(b.id) <= ore(c.id) && ore(c.id) < ore(d.id), 'più la sapevi, più tardi torna');
    const dopo = new Date(Date.parse(f.read().carte[a.id].due));
    registraRisposta(f.slug, a.id, Rating.Good, dopo);
    assert((Date.parse(f.read().carte[a.id].due) - dopo) / 3600e3 >= 20, 'saputa al secondo tentativo: torna domani, non tra dieci minuti');
    // una scheda salvata con i vecchi passi brevi: «La sapevo» e scadenza a dieci minuti
    const vecchia = { ...f.read().carte[c.id], state: 1, scheduled_days: 0, due: new Date(+now + 600e3).toISOString(), last_review: now.toISOString() };
    const rossa = { ...vecchia };
    const salvato = { ...f.read(), carte: { ...f.read().carte, [c.id]: vecchia, [e.id]: rossa }, esiti: { ...f.read().esiti, [e.id]: { ultimo: 1, n: 1, giuste: 0, quando: now.toISOString() } } };
    storage.setItem('iuris:v1:prog:passi-brevi', JSON.stringify(salvato));
    const letto = read('passi-brevi');
    assert.equal(letto.carte[c.id].state, 2); assert.equal(letto.carte[c.id].scheduled_days, 2);
    assert.equal(Date.parse(letto.carte[c.id].due) - now, 2 * 86400e3);
    assert.deepEqual(letto.carte[e.id], rossa, 'una scheda non saputa resta nei passi brevi');
    assert.deepEqual(letto.carte[d.id], f.read().carte[d.id], 'le schede già nel ciclo a giorni non cambiano');
  });

  check('Gli approfondimenti messi da parte restano fuori da ripasso e conteggi, ma chi li ha già studiati non perde niente', () => {
    const f = fixture([10], 2, 3); f.mark(0, yesterday);
    const [a, b, c] = f.questions(0);
    f.answer(a, yesterday); // già studiata prima della rassegna
    store.aggiorna(f.slug, (p) => { p.carte[a.id].due = yesterday.toISOString(); });
    const prima = structuredClone(f.read());
    for (const q of [a, b]) q.facoltativa = true;
    const voce = f.idx.domandeGlossario[0], data = f.idx.domandeCronologia.find((q) => q.tipo === 'flashcard');
    voce.facoltativa = true; data.facoltativa = true;
    const plan = f.plan(), sbloccate = ids(domandeSbloccate(f.idx, f.read()));
    assert(ids(plan.scadute).includes(a.id), 'la scheda già avviata continua il suo ciclo');
    assert(sbloccate.includes(a.id) && !sbloccate.includes(b.id) && sbloccate.includes(c.id));
    for (const q of [b, voce, data]) assert(![...plan.nuove, ...plan.scadute].some((x) => x.id === q.id) && !sbloccate.includes(q.id), `${q.id} non deve entrare da sola nel ripasso`);
    assert.deepEqual(f.read(), prima, 'mettere da parte non tocca i progressi salvati');
    const m = padronanza(f.read(), f.questions(0));
    assert.equal(m.totali, 9, 'conta la messa da parte già studiata, non quella mai vista'); assert.equal(m.viste, 1);
    // provata di propria scelta (quiz libero, ricerca): da quel momento è nel ripasso come le altre
    f.answer(b, yesterday); store.aggiorna(f.slug, (p) => { p.carte[b.id].due = yesterday.toISOString(); });
    assert(ids(f.plan().scadute).includes(b.id)); assert.equal(padronanza(f.read(), f.questions(0)).totali, 10);
    for (const q of [a, b, voce, data]) delete q.facoltativa;
  });

  check('Default150, vecchi default25, 35 e50 migrati, limiti personalizzati sopravvivono al riavvio/import', () => {
    assert.equal(store.NUOVE_PER_GIORNO_DEFAULT, 150);
    const fresh = read('default50'); assert.equal(fresh.nuovePerGiorno, 150);
    for (const vecchio of [25, 35, 50]) {
      storage.setItem(`iuris:v1:prog:legacy${vecchio}`, JSON.stringify({ ...fresh, nuovePerGiorno: vecchio }));
      assert.equal(read(`legacy${vecchio}`).nuovePerGiorno, 150, `il vecchio default ${vecchio} passa a 150`);
      store.importa(`import-legacy${vecchio}`, JSON.stringify({ ...fresh, nuovePerGiorno: vecchio }));
      assert.equal(read(`import-legacy${vecchio}`).nuovePerGiorno, 150);
      store.importaTutto(JSON.stringify({ ...fresh, nuovePerGiorno: vecchio }), `full-legacy${vecchio}`);
      assert.equal(read(`full-legacy${vecchio}`).nuovePerGiorno, 150);
    }
    storage.setItem('iuris:v1:prog:legacy40', JSON.stringify({ ...fresh, nuovePerGiorno: 40 }));
    assert.equal(read('legacy40').nuovePerGiorno, 40);
    for (const scelto of [25, 35, 50]) {
      store.impostaNuove('default50', scelto);
      assert.equal(read('default50').nuovePerGiornoPersonalizzato, true);
      store.importa(`explicit${scelto}`, store.esporta('default50'));
      assert.equal(read(`explicit${scelto}`).nuovePerGiorno, scelto, `${scelto} scelto a mano resta`);
      storage.setItem(`iuris:v1:prog:explicit-reload${scelto}`, JSON.stringify(read(`explicit${scelto}`)));
      assert.equal(read(`explicit-reload${scelto}`).nuovePerGiorno, scelto);
    }
  });

  check('Una domanda tolta dal programma esce da piano, verifiche, conteggi e scadenze; rimessa, rientra con i suoi dati', () => {
    const f = fixture([10], 2, 0); f.mark(0, yesterday);
    const [a, b, c] = f.questions(0), inversa = f.idx.schedeInverse[0];
    assert(ids(f.plan().nuove).includes(a.id) && ids(f.plan().nuove).includes(inversa.id));
    f.answer(b, yesterday);
    store.aggiorna(f.slug, (p) => { p.carte[b.id].due = yesterday.toISOString(); });
    const cartaB = f.read().carte[b.id], esitoB = f.read().esiti[b.id];
    assert(ids(f.plan().scadute).includes(b.id));
    for (const q of [a, b, inversa]) store.togliDalProgramma(f.slug, q.id, now);
    const p = f.read(), plan = f.plan();
    for (const q of [a, b, inversa]) {
      assert.equal(p.fuoriProgramma[q.id].fuori, true);
      assert(![...plan.nuove, ...plan.scadute].some((x) => x.id === q.id), `${q.id} resta nel piano`);
      assert(!ids(domandeSbloccate(f.idx, p)).includes(q.id));
    }
    assert.equal(plan.nuoveTotali, 10 + 2 - 1 - 2, 'le tolte non contano fra le nuove disponibili (b ha già una carta)');
    assert.deepEqual(p.carte[b.id], cartaB, 'la carta della domanda tolta non si cancella'); assert.deepEqual(p.esiti[b.id], esitoB);
    assert.equal(prossimaScadenza(p), null, 'una domanda tolta non è «in scadenza»');
    const m = padronanza(p, f.questions(0));
    assert.equal(m.totali, 8); assert.equal(m.viste, 0, 'le risposte alle tolte non contano nella padronanza');
    // La verifica iniziale di una lezione studiata dopo non sceglie le domande tolte.
    const g = fixture([8]); store.togliDalProgramma(g.slug, g.questions(0)[0].id, now); g.mark(0);
    assert(!g.read().lezioni.l1.verificaIniziale.domande.includes(g.questions(0)[0].id));
    assert.equal(g.plan().verifiche.length, 7);
    // Una sessione ripresa salta le tolte (anche quelle già in coda), senza toccare le risposte date.
    const saved = { origine: 'modo=ripasso', s: { titolo: 'Ripasso del giorno', domande: [c, a, b], registra: true },
      coda: [c, a, b, a], i: 1, voti: [Rating.Good], quando: now.toISOString() };
    const ripresa = integraRipasso(saved, [...plan.scadute, ...plan.nuove], plan.verifiche, p);
    assert(!ripresa.coda.slice(1).some((x) => x.id === a.id || x.id === b.id)); assert.equal(ripresa.coda[0].id, c.id);
    const libera = senzaTolte({ ...saved, s: { ...saved.s, titolo: 'Quiz libero' } }, p);
    assert.deepEqual(ids(libera.coda), [c.id]); assert.strictEqual(libera.voti, saved.voti);
    // Rimessa: rientra con la stessa carta, e torna in scadenza.
    store.rimettiNelProgramma(f.slug, [a.id, b.id, inversa.id], tomorrow);
    const dopo = f.read(), di = f.plan();
    assert.equal(dopo.fuoriProgramma[b.id].fuori, false); assert.equal(dopo.fuoriProgramma[b.id].quando, tomorrow.toISOString());
    assert.deepEqual(dopo.carte[b.id], cartaB);
    assert(ids(di.scadute).includes(b.id)); assert(ids(di.nuove).includes(a.id) && ids(di.nuove).includes(inversa.id));
    assert.equal(padronanza(dopo, f.questions(0)).totali, 10);
    // Togliere due volte o rimettere una domanda mai tolta non cambia niente.
    const prima = JSON.stringify(f.read());
    store.rimettiNelProgramma(f.slug, [c.id], tomorrow); assert.equal(JSON.stringify(f.read()), prima);
  });

  check('Glossario e date richiedono lezioni pertinenti, poi unità/corso completi come fallback', () => {
    const f = fixture([2, 2]);
    const corso = structuredClone(f.idx.corso);
    corso.unita[0].lezioni[0].pagine = [1, 2];
    corso.unita[0].lezioni[1].pagine = [3, 4];
    corso.unita.push({ ...corso.unita[0], id: 'u2', ordine: 2, lezioni: [{ ...corso.unita[0].lezioni[0], id: 'l3', unita: 'u2', concetti: [] }] });
    const concept = (id, lezioni, unita, inversa = false) => ({ id, nome: id, tipo: 'concetto', alias: [], breve: 'Breve', definizione: 'Definizione',
      lezioni, unita, pagine: [], approfondimenti: [], ...(inversa ? { schedaInversa: 'Definizione curata senza nome' } : {}) });
    corso.concetti = [concept('legato-a-l2', ['l2'], ['u1'], true), concept('solo-unita', [], ['u1']), concept('senza-riferimenti', [], [])];
    corso.eventi = [
      { id: 'con-pagina', anno: 100, data: '100', titolo: 'Data pagina3', descrizione: '', tipo: 'evento', unita: 'u1', pagine: [3, 3] },
      { id: 'solo-unita', anno: 200, data: '200', titolo: 'Data unità', descrizione: '', tipo: 'periodo', unita: 'u1' },
      { id: 'senza-unita', anno: 300, data: '300', titolo: 'Data corso', descrizione: '', tipo: 'evento', unita: 'inesistente' },
    ];
    const idx = indicizza(corso), p = f.read();
    const unlocked = () => new Set(ids(domandeSbloccate(idx, p)));
    assert.equal(unlocked().size, 0);
    p.lezioni.l1 = { studiata: yesterday.toISOString() };
    assert(!unlocked().has('glossario-inversa-legato-a-l2'));
    assert(!unlocked().has('glossario-diretta-solo-unita'));
    assert(!unlocked().has('cronologia-data-con-pagina'));
    p.lezioni.l2 = { studiata: yesterday.toISOString() };
    assert(unlocked().has('glossario-inversa-legato-a-l2'));
    assert(unlocked().has('glossario-diretta-solo-unita'));
    assert(unlocked().has('cronologia-data-con-pagina'));
    assert(unlocked().has('cronologia-data-solo-unita'));
    assert(!unlocked().has('glossario-diretta-senza-riferimenti'));
    assert(!unlocked().has('cronologia-data-senza-unita'));
    p.lezioni.l3 = { studiata: yesterday.toISOString() };
    assert.equal(unlocked().size, idx.domandaById.size);
    assert.equal(idx.schedeInverse.length, 1); assert.equal(idx.domandeGlossario.length, 3);
    assert(!idx.domandeGlossario.find((q) => q.id === 'glossario-diretta-solo-unita').inversa);
  });

  check('Le pagine delle date non confondono fonti diverse della stessa materia', () => {
    const f = fixture([1, 1]);
    const corso = structuredClone(f.idx.corso);
    corso.unita[0].lezioni.forEach((l, i) => { l.fonteNome = i ? 'Moro' : 'Incampo'; l.pagine = [1, 2]; });
    corso.eventi = [{ id: 'moro', anno: 1900, data: '1900', titolo: 'Evento Moro', descrizione: '', tipo: 'evento', unita: 'u1', fonteNome: 'Moro', pagine: [1, 1] }];
    const idx = indicizza(corso), p = f.read(); p.lezioni.l1 = { studiata: yesterday.toISOString() };
    assert(!ids(domandeSbloccate(idx, p)).includes('cronologia-data-moro'));
    p.lezioni.l2 = { studiata: yesterday.toISOString() };
    assert(ids(domandeSbloccate(idx, p)).includes('cronologia-data-moro'));
  });

  check('Ordina cronologico conserva il formato, ID stabili e prerequisiti di tutti gli eventi', () => {
    const f = fixture([1, 1, 1]); const corso = structuredClone(f.idx.corso);
    corso.unita[0].lezioni.forEach((l, i) => { l.pagine = [i + 1, i + 1]; });
    corso.eventi = Array.from({ length: 3 }, (_, i) => ({ id: `puntuale-${i}`, anno: 100 + i * 100, data: String(100 + i * 100),
      titolo: `Evento ${i}`, descrizione: '', tipo: 'evento', unita: 'u1', pagine: [i + 1, i + 1] }));
    corso.eventi.push({ ...corso.eventi[0], id: 'stesso-anno', titolo: 'Altro evento stesso anno' },
      { ...corso.eventi[0], id: 'approssimata', anno: 150, approssimato: true },
      { ...corso.eventi[0], id: 'range', anno: 170, annoFine: 180 },
      { ...corso.eventi[0], id: 'periodo', anno: 190, tipo: 'periodo' });
    const idx = indicizza(corso), [q] = idx.domandeCronologia.filter((q) => q.tipo === 'ordina');
    assert(q); assert.equal(q.elementi.length, 3); assert.equal(new Set(q.elementi).size, 3);
    assert(q.eventiCronologia.every((id) => !['approssimata', 'range', 'periodo'].includes(id)));
    assert.equal(indicizza(corso).domandeCronologia.find((x) => x.tipo === 'ordina').id, q.id);
    const p = f.read();
    p.lezioni.l1 = p.lezioni.l2 = { studiata: yesterday.toISOString() };
    assert(!ids(domandeSbloccate(idx, p)).includes(q.id));
    p.lezioni.l3 = { studiata: yesterday.toISOString() };
    assert(ids(domandeSbloccate(idx, p)).includes(q.id));
    store.importa(f.slug, JSON.stringify(p)); f.answer(q, yesterday);
    store.aggiorna(f.slug, (p) => { p.carte[q.id].due = yesterday.toISOString(); });
    assert(ids(ripassoDiOggi(idx, f.read(), now).scadute).includes(q.id));
  });

  check('Passaggio al ripasso progressivo con archivio unico e sessione interrotta', () => {
    const f = fixture([3, 2], 2);
    const corso = structuredClone(f.idx.corso);
    const [prima, dopo] = corso.unita[0].lezioni;
    prima.pagine = [1, 2]; dopo.pagine = [3, 4];
    prima.concetti = dopo.concetti = ['c1', 'c2'];
    for (const c of corso.concetti) c.pagine = [{ unita: 'u1', pagine: [3, 4] }];
    const [votata, rimandata] = f.idx.domandeGlossario;
    const [fatta, facoltativa, nuova] = corso.domande;
    f.mark(0, yesterday);
    f.answer(votata, yesterday); f.answer(fatta, yesterday);
    store.aggiorna(f.slug, p => { p.carte[votata.id].due = yesterday.toISOString(); });
    const coda = [fatta, rimandata, facoltativa, nuova, votata];
    const salvata = { origine: 'modo=ripasso', s: { titolo: 'Ripasso del giorno', domande: coda, registra: true },
      coda, i: 1, voti: [4], quando: now.toISOString() };
    const key = 'iuris:v1:sessione:' + f.slug;
    storage.setItem(key, JSON.stringify(salvata));
    const primaDelCambio = f.read();
    const archivio = store.esportaTutto();
    storage.clear();
    store.importaTutto(archivio);
    assert.deepEqual(f.read(), primaDelCambio);
    assert.deepEqual(JSON.parse(storage.getItem(key)), salvata);
    corso.domande = corso.domande.map(q => q.id === facoltativa.id ? { ...q, facoltativa: true }
      : q.id === nuova.id ? { ...q, risposta: 'Risposta rivista' } : q);
    const idx = indicizza(corso), p = f.read(), piano = ripassoDiOggi(idx, p, now);
    assert(ids(piano.scadute).includes(votata.id));
    const ripresa = integraRipasso(JSON.parse(storage.getItem(key)), [...piano.scadute, ...piano.nuove], piano.verifiche, p);
    assert.deepEqual(ripresa.voti, [4]); assert.equal(ripresa.i, 1);
    assert.equal(ripresa.coda[0].id, fatta.id);
    assert(!ids(ripresa.coda).includes(rimandata.id));
    assert(!ids(ripresa.coda).includes(facoltativa.id));
    assert.equal(ripresa.coda.find(q => q.id === nuova.id).risposta, 'Risposta rivista');
    assert.deepEqual(p, primaDelCambio);
    p.lezioni.l2 = { studiata: now.toISOString() };
    assert(ids(domandeSbloccate(idx, p)).includes(rimandata.id));
  });

  check('Carte manuali entrano in FSRS senza sbloccare gli altri contenuti non studiati', () => {
    const f = fixture([8], 4, 4);
    assert.equal(f.plan().nuove.length, 0);
    const qs = [f.idx.domandeGlossario[0], f.idx.domandeCronologia[0]];
    qs.forEach((q) => f.answer(q, yesterday));
    store.aggiorna(f.slug, (p) => { qs.forEach((q) => { p.carte[q.id].due = yesterday.toISOString(); }); });
    const p = f.plan();
    assert.equal(p.nuove.length, 0); assert.deepEqual(new Set(ids(p.scadute)), new Set(ids(qs)));
    qs.forEach((q) => { assert.equal(f.read().carte[q.id].reps, 1); assert(f.read().esiti[q.id]); });
    assert.equal(f.read().giorni['2026-11-05'].risposte, 2);
    assert.deepEqual(ids(indicizza(f.idx.corso).domandeCronologia), ids(f.idx.domandeCronologia), 'ID persistenti a ogni indicizzazione');
  });

  check('Base35 unica con mix stabile per tutte le famiglie e senza starvation nei giorni seguenti', () => {
    const f = fixture([50], 30, 20); f.mark(0, yesterday); store.impostaNuove(f.slug, 35);
    const first = f.plan();
    assert.equal(first.nuove.length, 35); assert.equal(first.extraNuove, 0);
    assert.deepEqual(first.nuovePerFamiglia, { lezioni: 21, glossario: 7, cronologia: 7 });
    assert.deepEqual(ids(f.plan().nuove), ids(first.nuove), 'il piano non cambia senza risposte o nuovi studi');
    const seen = new Set();
    for (let day = 0; day < 6; day++) {
      const date = new Date(now); date.setDate(date.getDate() + day);
      const plan = f.plan(date); assert(plan.nuove.length <= 35);
      for (const q of plan.nuove) { assert(!seen.has(q.id)); seen.add(q.id); f.answer(q, date); }
      assert.equal(f.plan(date).nuove.length, 0, 'nessun nuovo posto dopo aver consumato il budget del giorno');
    }
    assert.equal(seen.size, f.idx.domandaById.size, 'tutte le famiglie e tutti gli ID vengono raggiunti');
    const small = fixture([5], 5, 5); small.mark(0, yesterday); store.impostaNuove(small.slug, 1);
    const families = new Set();
    for (let day = 0; day < 5; day++) {
      const date = new Date(now); date.setDate(date.getDate() + day);
      const [q] = small.plan(date).nuove; families.add(famigliaDomanda(q)); small.answer(q, date);
    }
    assert.equal(families.size, 3, 'anche un limite personalizzato1 raggiunge glossario e cronologia');
  });

  check('Ripresa con nuovo mix preserva risposte e ripetizioni senza prenotare nuove oltre budget', () => {
    const f = fixture([5]); f.mark(0, yesterday); store.impostaNuove(f.slug, 2);
    const [a, b, c, d] = f.questions(0); f.answer(a);
    const saved = { origine: 'modo=ripasso', s: { titolo: 'Ripasso del giorno', domande: [a, b, c, d], registra: true },
      coda: [a, b, c, d, a], i: 1, voti: [Rating.Again], quando: now.toISOString() };
    const plan = f.plan(), p = f.read();
    const resumed = integraRipasso(saved, [...plan.scadute, ...plan.nuove], plan.verifiche, p);
    assert.deepEqual(ids(resumed.coda), [a.id, b.id, a.id]);
    assert.equal(resumed.i, saved.i); assert.strictEqual(resumed.voti, saved.voti);
    assert.equal(resumed.coda.slice(resumed.i).filter((q) => !p.carte[q.id]).length, 1);
  });

  check('Vecchi registri con molte sole lezioni non affamano né lezioni né nuove famiglie', () => {
    const f = fixture([70], 20, 20); f.mark(0, yesterday); store.impostaNuove(f.slug, 35);
    f.questions(0).slice(0, 30).forEach((q) => f.answer(q, yesterday));
    assert.deepEqual(f.plan().nuovePerFamiglia, { lezioni: 21, glossario: 7, cronologia: 7 });
  });

  check('Backup totale conserva carte delle nuove famiglie, flag custom e sessioni con ripetizioni', () => {
    const f = fixture([2], 1, 1); const qs = [f.idx.domandeGlossario[0], f.idx.domandeCronologia[0]];
    qs.forEach((q) => f.answer(q));
    const session = { origine: 'modo=ripasso', s: { titolo: 'Ripasso del giorno', domande: qs, registra: true },
      coda: [...qs, qs[0]], i: 1, voti: [Rating.Again], quando: now.toISOString() };
    const backup = { formato: 'iuris-backup', versione: 1, materie: { [f.slug]: f.read() }, preferenze: {}, sessioni: { [f.slug]: session }, altriDati: {} };
    store.azzera(f.slug); store.importaTutto(JSON.stringify(backup));
    assert.deepEqual(f.read(), backup.materie[f.slug]);
    assert.deepEqual(JSON.parse(storage.getItem(`iuris:v1:sessione:${f.slug}`)), JSON.parse(JSON.stringify(session)));
    assert.equal(f.read().nuovePerGiorno, 25); assert.equal(f.read().nuovePerGiornoPersonalizzato, true);
    const invalid = structuredClone(backup); invalid.materie[f.slug].nuovePerGiornoPersonalizzato = 'sì';
    assert.throws(() => store.ispezionaBackup(JSON.stringify(invalid)));
  });

  // ───────── Grado delle schede (lib/grado.ts): essenziali e domande d'esame prima, contorno per ultimo ─────────
  check('Le nuove essenziali e d\'esame entrano prima delle altre, anche di una lezione successiva', () => {
    const f = fixture([12, 12]); f.mark(0, yesterday); f.mark(1, yesterday); store.impostaNuove(f.slug, 6);
    const prima = ids(f.plan().nuove);
    assert.deepEqual(prima, ids(f.questions(0).slice(0, 6)), 'senza essenziali: l\'ordine di sempre');
    const [e1, e2, e3] = f.questions(1).slice(4, 7), esame = f.questions(1)[9];
    for (const q of [e1, e2, e3]) q.essenziale = true;
    esame.esame = ['docente'];
    const plan = f.plan();
    assert.deepEqual(ids(plan.nuove.slice(0, 4)), [esame.id, e1.id, e2.id, e3.id], 'prima quella d\'esame, poi le essenziali');
    assert.deepEqual(ids(plan.nuove.slice(4)), ids(f.questions(0).slice(0, 2)), 'poi il programma nell\'ordine delle lezioni');
    assert.equal(plan.nuove.length, 6); assert.equal(plan.inAttesa, 18);
    // facoltativa vince: una domanda messa da parte non entra nemmeno se è marcata essenziale
    e3.facoltativa = true;
    assert(!ids(f.plan().nuove).includes(e3.id));
    for (const q of [e1, e2, e3]) { delete q.essenziale; delete q.facoltativa; }
    delete esame.esame;
    assert.deepEqual(ids(f.plan().nuove), prima, 'tolte le essenziali si torna all\'ordine di prima');
  });

  check('Le scadute sono le stesse con e senza essenziali: il grado spareggia solo a pari voto e ricordo', () => {
    const f = fixture([12]); f.mark(0, yesterday);
    f.questions(0).forEach((q) => f.answer(q, yesterday));
    const carta = f.read().carte[f.questions(0)[0].id];
    store.aggiorna(f.slug, (p) => { for (const id of Object.keys(p.carte)) p.carte[id] = { ...carta, due: yesterday.toISOString() }; });
    const senza = f.plan();
    const essenziali = f.questions(0).slice(8);
    for (const q of essenziali) q.essenziale = true;
    const con = f.plan();
    assert.deepEqual(new Set(ids(con.scadute)), new Set(ids(senza.scadute)), 'nessuna carta entra o esce dalle scadute');
    assert.equal(con.scadute.length, 12);
    assert.deepEqual(new Set(ids(con.scadute.slice(0, 4))), new Set(ids(essenziali)), 'a parità di voto e ricordo prima le essenziali');
    for (const q of essenziali) delete q.essenziale;
  });

  check('La sessione si apre con le verifiche essenziali della lezione appena studiata', () => {
    const f = fixture([12]);
    const essenziali = f.questions(0).slice(7, 11);
    for (const q of essenziali) q.essenziale = true;
    f.mark(0, now, ids(f.questions(0)));
    const plan = f.plan();
    assert.equal(plan.verifiche.length, 12);
    for (let k = 0; k < 5; k++) {
      const session = sessioneRipasso(f.idx, f.read(), now);
      assert.deepEqual(new Set(ids(session.domande.slice(0, 4))), new Set(ids(essenziali)), 'prima le essenziali');
      assert.equal(session.domande.length, 12);
    }
    for (const q of essenziali) delete q.essenziale;
  });

  check('Le nuove seguono l\'ordine delle unità nel Percorso, non l\'id del file', () => {
    const lezione = (id, unita) => ({ id, unita, titolo: id, minuti: 10, sintesi: '', puntiChiave: [], memoria: [], concetti: [] });
    const domanda = (id, l, unita) => ({ id, lezione: l, unita, livello: 'base', tipo: 'flashcard', domanda: id, risposta: 'r' });
    const slug = 'ordine-unita';
    // come pubblica sync-content: unità ordinate per «ordine», domande nell'ordine dei file (u01 prima di u16)
    const idx = indicizza({ generatedAt: now.toISOString(), materia: { slug, nome: 'Prova' },
      unita: [{ id: 'u01', ordine: 1, titolo: 'Origini', capitolo: null, abstract: '', note: null, lezioni: [lezione('u01-l1', 'u01')], mappa: { testo: 'u' } },
        { id: 'u16', ordine: 2, titolo: 'Età regia', capitolo: null, abstract: '', note: null, lezioni: [lezione('u16-l1', 'u16')], mappa: { testo: 'u' } },
        { id: 'u02', ordine: 3, titolo: 'Repubblica', capitolo: null, abstract: '', note: null, lezioni: [lezione('u02-l1', 'u02')], mappa: { testo: 'u' } }],
      concetti: [], relazioni: [], eventi: [], mancanti: [],
      domande: [domanda('u01-q1', 'u01-l1', 'u01'), domanda('u02-q1', 'u02-l1', 'u02'), domanda('u16-q1', 'u16-l1', 'u16')] });
    const p = read(slug);
    for (const l of idx.lezioni) p.lezioni[l.id] = { studiata: yesterday.toISOString() };
    assert.deepEqual(ids(ripassoDiOggi(idx, p, now).nuove), ['u01-q1', 'u16-q1', 'u02-q1']);
  });

  check('Glossario e cronologia per grado: voci delle tracce prima, persone e opere per ultime', () => {
    const f = fixture([4]);
    const corso = structuredClone(f.idx.corso);
    const voce = (id, tipo) => ({ id, nome: id, tipo, alias: [], breve: 'Breve', definizione: 'Definizione', lezioni: ['l1'], unita: ['u1'], pagine: [], approfondimenti: [] });
    // in ordine alfabetico (come le pubblica il sync): la persona verrebbe per prima
    corso.concetti = [voce('a-persona', 'persona'), voce('b-istituto', 'istituto'), voce('c-traccia', 'istituto'), voce('d-opera-di-traccia', 'opera'), voce('e-di-essenziale', 'concetto')];
    corso.esame = { fonti: [{ id: 'doc', docente: 'Mario Rossi', corsi: [] }], tracce: [{ id: 't1', fonte: 'doc', testo: 'Traccia', lezioni: ['l1'], concetti: ['c-traccia', 'd-opera-di-traccia'], domande: [] }] };
    corso.domande[3].essenziale = true; corso.domande[3].concetti = ['e-di-essenziale'];
    corso.eventi = [{ id: 'ev-a', anno: 100, data: '100', titolo: 'Evento qualunque', descrizione: '', tipo: 'evento', unita: 'u1', concetti: ['b-istituto'] },
      { id: 'ev-b', anno: 200, data: '200', titolo: 'Evento della traccia', descrizione: '', tipo: 'evento', unita: 'u1', concetti: ['c-traccia'] }];
    const idx = indicizza(corso), p = f.read();
    p.lezioni.l1 = { studiata: yesterday.toISOString() };
    const plan = ripassoDiOggi(idx, p, now);
    assert.deepEqual(ids(plan.nuove.filter((q) => q.glossario)), ['glossario-diretta-c-traccia', 'glossario-diretta-d-opera-di-traccia',
      'glossario-diretta-e-di-essenziale', 'glossario-diretta-b-istituto', 'glossario-diretta-a-persona']);
    assert.deepEqual(ids(plan.nuove.filter((q) => q.cronologia)), ['cronologia-data-ev-b', 'cronologia-data-ev-a']);
    assert.equal(plan.nuove[0].id, 'l1-q4', 'la domanda essenziale apre il giro');
    assert.equal(plan.nuove.at(-1).id, 'glossario-diretta-a-persona', 'la persona di contorno chiude');
    assert.equal(plan.nuove.length, 4 + 5 + 2, 'nessuna scheda resta fuori: cambia solo l\'ordine');
  });

  check('Una sessione salvata con domande essenziali passa la validazione del backup', () => {
    const f = fixture([3]); const qs = f.questions(0).map((q) => ({ ...q, essenziale: true }));
    const session = { origine: 'modo=ripasso', s: { titolo: 'Ripasso del giorno', domande: qs, registra: true },
      coda: qs, i: 1, voti: [Rating.Good], quando: now.toISOString() };
    const backup = { formato: 'iuris-backup', versione: 1, materie: { [f.slug]: f.read() }, preferenze: {}, sessioni: { [f.slug]: session }, altriDati: {} };
    store.ispezionaBackup(JSON.stringify(backup));
    store.importaTutto(JSON.stringify(backup));
    assert.deepEqual(JSON.parse(storage.getItem(`iuris:v1:sessione:${f.slug}`)), JSON.parse(JSON.stringify(session)));
  });

  const catalogoLetture = JSON.parse(await readFile(new URL('../src/lib/letture-catalogo.json', import.meta.url), 'utf8'));
  // Le sette materie storiche più un campione delle altre del manifest (al massimo 8, a rotazione sul giorno):
  // il controllo non cresce con il numero di materie.
  const STORICHE = ['diritto-romano', 'filosofia-del-diritto', 'filosofia-del-diritto-ssg', 'diritto-costituzionale', 'diritto-privato', 'filosofia-del-diritto-mz', 'storia-del-diritto-italiano'];
  const manifestMaterie = JSON.parse(await readFile(new URL('../public/content/manifest.json', import.meta.url), 'utf8')).materie.filter((m) => m.disponibile).map((m) => m.slug);
  const nuove = manifestMaterie.filter((s) => !STORICHE.includes(s)).sort();
  const giro = new Date().getDate() % Math.max(1, nuove.length);
  const campione = [...nuove.slice(giro), ...nuove.slice(0, giro)].slice(0, 8);
  for (const slug of [...STORICHE.filter((s) => manifestMaterie.includes(s)), ...campione]) {
    const corso = JSON.parse(await readFile(new URL(`../public/content/${slug}/corso.json`, import.meta.url), 'utf8'));
    if (catalogoLetture.some((d) => d.materia === slug)) check(`Studio reale Originali ${slug}: tutte le lezioni da sezioni complete, nessun titolo scambiato per testo`, () => {
      const idx = indicizza(corso), p = read(`sezioni-${slug}`);
      const sezioni = catalogoLetture.filter((d) => d.materia === slug).flatMap((d) => d.sezioni);
      for (const meta of sezioni) {
        for (const id of statoStudioSezione(meta, p.lezioni).ids) {
          assert(idx.lezioneById.has(id), 'la sezione non deve segnare lezioni inesistenti');
          p.lezioni[id] = { studiata: yesterday.toISOString() };
        }
      }
      assert(sezioni.filter((s) => !s.soloTitolo && (s.lezione || s.lezioni?.length)).every((s) => statoStudioSezione(s, p.lezioni).studiata));
      for (const s of sezioni.filter((s) => s.soloTitolo)) assert.equal(statoStudioSezione(s, p.lezioni).ids.length, 0);
      const residue = idx.lezioni.filter((l) => !p.lezioni[l.id]?.studiata);
      assert.equal(residue.length, 0, 'anche le dodici ricostruzioni hanno il testo completo negli Originali');
      assert.equal(domandeSbloccate(idx, p).length, [...idx.domandaById.values()].filter((q) => !q.facoltativa).length);
    });
    check(`Corso reale ${slug}: intero studio raggiunge ogni quiz, ogni voce glossario e ogni data`, () => {
      const idx = indicizza(corso), p = read(`real-${slug}`);
      assert.equal(domandeSbloccate(idx, p).length, 0);
      p.lezioni = Object.fromEntries(idx.lezioni.map((l) => [l.id, { studiata: yesterday.toISOString() }]));
      const all = domandeSbloccate(idx, p);
      const ordini = idx.domandeCronologia.filter((q) => q.tipo === 'ordina');
      assert(ordini.length > 0, 'il formato Ordina rimane presente anche nel corso reale');
      // a lezioni tutte studiate entra nel ripasso tutto il programma, tranne gli approfondimenti messi da parte
      const daParte = [...idx.domandaById.values()].filter((q) => q.facoltativa).length;
      assert.equal(all.length, corso.domande.length + corso.concetti.length + corso.eventi.length + ordini.length - daParte);
      assert(all.every((q) => !q.facoltativa));
      assert.equal(idx.domandeGlossario.length, corso.concetti.length);
      assert.equal(idx.domandeCronologia.length, corso.eventi.length + ordini.length);
      assert.equal(new Set(ids(all)).size, all.length);
      assert.deepEqual(new Set(idx.domandeGlossario.map((q) => q.glossario)), new Set(corso.concetti.map((c) => c.id)));
      assert.deepEqual(new Set(idx.domandeCronologia.filter((q) => q.tipo === 'flashcard').map((q) => q.cronologia)), new Set(corso.eventi.map((e) => e.id)));
      const plan = ripassoDiOggi(idx, p, now);
      assert.equal(plan.nuove.length, Math.min(150, all.length)); assert.equal(plan.nuoveTotali, all.length);
      for (const family of ['lezioni', 'glossario', 'cronologia']) assert(plan.nuovePerFamiglia[family] > 0);
      const seen = new Set();
      // Simula solo le prime introduzioni: FSRS e persistenza sono verificati separatamente sopra.
      for (let day = 0; day <= Math.ceil(all.length / 150); day++) {
        const date = new Date(now); date.setDate(date.getDate() + day);
        const daily = ripassoDiOggi(idx, p, date); assert(daily.nuove.length <= 150);
        for (const q of daily.nuove) {
          assert(!seen.has(q.id)); seen.add(q.id);
          p.carte[q.id] = { due: '2099-01-01T00:00:00Z', introdotta: date.toISOString(), reps: 1 };
        }
      }
      assert.equal(seen.size, all.length, 'anche il piano limitato, nei giorni successivi, raggiunge ogni ID reale');
      console.log(`${slug}: ${corso.domande.length} domande, ${corso.concetti.length} glossario, ${corso.eventi.length} date, ${ordini.length} sequenze; copertura ${seen.size}/${all.length}.`);
    });
  }

  console.log(`Ripasso verificato: ${checks} scenari su limite, verifiche iniziali, date locali, backup e sessioni riprese.`);
} finally {
  await server?.close();
  for (const [key, descriptor] of originalGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else delete globalThis[key];
  }
  if (previousTZ === undefined) delete process.env.TZ;
  else process.env.TZ = previousTZ;
}
