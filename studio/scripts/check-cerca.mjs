// Ricerca generale («Cerca»): l'indice copre tutte le materie e tutti i tipi, le ricerche campione trovano ciò che
// devono, il clic su un risultato di un'altra materia porta nel punto giusto e «indietro» riporta dove si era.
// Prima `npm run build`. Browser e progressi di prova separati da quelli personali.
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, webkit, devices } from 'playwright';

const studio = fileURLToPath(new URL('../', import.meta.url));
const root = path.join(studio, 'dist') + path.sep;
assert(fs.existsSync(path.join(root, 'index.html')), 'Eseguire prima la build.');
const leggi = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
const errori = [];
let controlli = 0;
const verifica = (ok, messaggio) => { controlli++; if (!ok) errori.push(messaggio); };

/* ───────── 1. Indice: tutte le materie, tutti i tipi, testi puliti ───────── */
const { preparaMateria, cerca, interpreta, piega } = await import(path.join(studio, 'src/lib/cerca-motore.ts'));
const manifest = leggi('content/manifest.json');
const catalogo = JSON.parse(fs.readFileSync(path.join(studio, 'src/lib/letture-catalogo.json'), 'utf8'));
const materie = new Map();
for (const m of manifest.materie.filter((x) => x.disponibile)) {
  const file = leggi(`content/cerca/${m.slug}.json`);
  const corso = leggi(m.file);
  const g = file.gruppi;
  const lezioni = corso.unita.reduce((s, u) => s + 1 + u.lezioni.length, 0);
  verifica(g.lezioni.length === lezioni, `${m.slug}: lezioni e unità nell'indice ${g.lezioni.length}, attese ${lezioni}`);
  verifica(g.glossario.length >= corso.concetti.length, `${m.slug}: voci del glossario mancanti`);
  verifica(g.domande.length === corso.domande.length + (corso.esame?.tracce.length ?? 0), `${m.slug}: domande e tracce d'esame mancanti`);
  verifica(g.cronologia.length === corso.eventi.length, `${m.slug}: eventi mancanti`);
  if (corso.norme) verifica(g.norme.length >= Math.min(corso.norme.articoli, 100), `${m.slug}: articoli di ${corso.norme.atto} mancanti`);
  const blocchi = catalogo.filter((d) => d.materia === m.slug).flatMap((d) => d.sezioni.filter((s) => !s.soloTitolo))
    .reduce((s, sez) => s + leggi(sez.file).blocchi.length, 0);
  verifica(blocchi > 0 && g.originali.length >= blocchi * 0.95 && g.originali.length <= blocchi, `${m.slug}: blocchi degli Originali nell'indice ${g.originali.length} su ${blocchi}`);
  const testi = Object.values(g).flatMap((rr) => rr.flatMap((r) => r.filter((x) => typeof x === 'string')));
  for (const segno of ['[[', '{{', '**', '<sup', '](']) {
    const t = testi.find((x) => x.includes(segno));
    verifica(!t, `${m.slug}: marcatore «${segno}» nei testi dell'indice: ${t?.slice(Math.max(0, t.indexOf(segno) - 40), t.indexOf(segno) + 40)}`);
  }
  const titolo = testi.find((x) => /(?:^|\s)#{2,6}\s/.test(x) || /^#\s/.test(x));
  verifica(!titolo, `${m.slug}: titoli Markdown nei testi dell'indice: ${titolo?.slice(0, 120)}`);
  materie.set(m.slug, preparaMateria(file));
}
verifica(materie.size >= 6, `Indici della ricerca: ${materie.size} materie`);

/* ───────── 2. Ricerche campione sul motore ───────── */
const AL = ['diritto-romano', 'diritto-costituzionale', 'diritto-privato', 'filosofia-del-diritto'].filter((s) => materie.has(s));
const tutte = (slugs) => slugs.map((s) => materie.get(s));
const testi = (slug, tipo) => materie.get(slug).gruppi.get(tipo).pagliaio;
/** Una parola che c'è solo in un tipo di una materia (in nessun altro testo del corso): scelta dai dati, non scritta a mano. */
function parolaSolo(slug, tipo) {
  const altrove = AL.flatMap((s) => ['lezioni', 'glossario', 'originali', 'domande', 'cronologia', 'norme'].filter((t) => s !== slug || t !== tipo).map((t) => testi(s, t)));
  const parole = [...new Set(testi(slug, tipo).match(/[a-z]{8,14}/g))].sort();
  return parole.find((p) => altrove.every((x) => !x.includes(p)) && new RegExp(`(^|[^a-z])${p}([^a-z]|$)`).test(testi(slug, tipo)));
}
const soloOriginali = parolaSolo('diritto-privato', 'originali');
const soloGlossario = parolaSolo('diritto-romano', 'glossario');
verifica(!!soloOriginali && !!soloGlossario, 'Nessuna parola campione trovata nei dati');
const gruppiDi = (q, slugs = AL) => cerca(tutte(slugs), q);
const segnati = (gg) => gg.flatMap((g) => g.voci.flatMap((v) => [...v.titolo, ...v.frammento].filter(([, m]) => m).map(([t]) => t)));

let r = gruppiDi(soloOriginali);
verifica(r.length === 1 && r[0].materia === 'diritto-privato' && r[0].tipo === 'originali', `«${soloOriginali}» (solo negli Originali di privato): ${r.map((g) => `${g.materia}/${g.tipo}`)}`);
verifica(r[0]?.voci[0]?.to.startsWith('/originali?doc=') && r[0].voci[0].to.includes('&blocco=p'), 'Un risultato degli Originali non porta al blocco');
r = gruppiDi(soloGlossario);
verifica(r.length === 1 && r[0].materia === 'diritto-romano' && r[0].tipo === 'glossario', `«${soloGlossario}» (solo nel glossario di romano): ${r.map((g) => `${g.materia}/${g.tipo}`)}`);
r = gruppiDi('proprieta');
verifica(r.length > 3 && segnati(r).some((t) => t === 'proprietà' || t === 'Proprietà'), '«proprieta» senza accento non trova «proprietà»');
const frase = gruppiDi('"buona fede"'), sciolte = gruppiDi('buona fede');
verifica(frase.length > 0 && segnati(frase).every((t) => piega(t) === 'buona fede'), 'La frase tra virgolette non è cercata come frase esatta');
verifica(frase.reduce((s, g) => s + g.totale, 0) < sciolte.reduce((s, g) => s + g.totale, 0), 'La frase esatta non restringe la ricerca delle due parole');
verifica(gruppiDi('"fede buona"').reduce((s, g) => s + g.totale, 0) < frase.reduce((s, g) => s + g.totale, 0), 'L\'ordine delle parole nella frase esatta non conta');
r = gruppiDi('norma');
verifica(new Set(r.map((g) => g.materia)).size >= 3, `«norma» si trova in ${new Set(r.map((g) => g.materia)).size} materie`);
r = gruppiDi('pretor');
verifica(r.some((g) => g.materia === 'diritto-romano'), 'Il prefisso «pretor» non trova «pretore»');
r = gruppiDi('pretore').find((g) => g.materia === 'diritto-romano' && g.tipo === 'glossario');
verifica(!!r && /\bpretore\b/.test(piega(r.voci[0].titolo.map((p) => p[0]).join(''))), 'Prima la voce con la parola intera nel titolo');
verifica(!interpreta('a').valida && gruppiDi('a').length === 0, 'Una sola lettera non deve cercare');
r = gruppiDi('art 3', ['diritto-costituzionale']).find((g) => g.tipo === 'norme');
verifica(!!r && r.voci[0].to === '/norme/3', `«art 3» non porta prima all'art. 3 della Costituzione (${r?.voci[0]?.to})`);
for (const q of ['imperium', 'contratto', 'kelsen', 'stato']) for (const g of gruppiDi(q)) for (const v of g.voci) {
  const t = [...v.titolo, ...v.frammento].map((p) => p[0]).join('');
  if (/\[\[|\*\*|\{\{|<sup|(?:^|\s)#{2,6}\s/.test(t)) { verifica(false, `Marcatori nel frammento di «${q}»: ${t.slice(0, 80)}`); break; }
}
const t0 = performance.now(); gruppiDi('di'); gruppiDi('contratto'); gruppiDi('"norma fondamentale"');
const ms = (performance.now() - t0) / 3;
verifica(ms < 400, `Ricerca lenta: ${Math.round(ms)} ms in media`);

/* ───────── 3. Nel browser: apertura, tastiera, punto esatto, indietro ───────── */
const tipi = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
let server;
let base = process.env.IURIS_BASE;
if (!base) {
  server = http.createServer((req, res) => {
    const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
    const file = path.resolve(root, rel);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'content-type': tipi[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  base = `http://127.0.0.1:${server.address().port}/`;
}
const PREF = JSON.stringify({ materia: 'diritto-romano', corso: 'uniba-lmg-1-al' });
const dialogo = (p) => p.locator('[role="dialog"][aria-label="Cerca nel corso"]');
const opzioni = (p) => p.locator('#cerca-elenco [role="option"]');
const pref = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('iuris:v1:pref') ?? '{}').materia);
const pronto = (p) => p.waitForFunction(() => document.querySelector('main h1') && !document.querySelector('main .empty.faint'));
async function scrivi(p, q) {
  await p.locator('[role="dialog"] input[role="combobox"]').fill(q);
  await p.waitForFunction((x) => {
    const s = document.querySelector('.cerca-stato')?.textContent ?? '';
    // tutte le materie del corso pronte, risultati della ricerca appena scritta
    return document.querySelector('[role="dialog"] input')?.value === x && /risultat/i.test(s) && !document.querySelector('.cerca-vecchi, .cerca-preparo');
  }, q, { timeout: 20000 });
}

for (const [nome, motore] of [['Chromium', chromium], ['WebKit', webkit]]) {
  const browser = await motore.launch();
  const prima = errori.length;
  try {
    /* desktop */
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'block' });
    await ctx.addInitScript((x) => { if (!sessionStorage.getItem('pref-fatta')) { localStorage.setItem('iuris:v1:pref', x); sessionStorage.setItem('pref-fatta', '1'); } }, PREF);
    const p = await ctx.newPage();
    const problemi = [];
    p.on('pageerror', (e) => problemi.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error') problemi.push(m.text()); });
    await p.goto(`${base}#/percorso`); await pronto(p);
    const indici = [];
    p.on('request', (q) => { if (q.url().includes('/content/cerca/')) indici.push(q.url()); });
    verifica(indici.length === 0, `${nome}: indice scaricato prima di aprire la ricerca`);

    // tastiera: Ctrl+K apre con il cursore nel campo; la materia aperta prima nell'elenco
    await p.keyboard.press('Control+K');
    await dialogo(p).waitFor();
    verifica(await p.evaluate(() => document.activeElement?.getAttribute('role') === 'combobox'), `${nome}: il campo non ha il cursore`);
    await scrivi(p, 'norma');
    verifica(new Set(indici.map((u) => u.split('/').pop())).size >= 4, `${nome}: non tutte le materie del corso sono state caricate (${indici.length})`);
    const materieRisultati = await p.locator('.cerca-materia-testa b').allInnerTexts();
    verifica(materieRisultati.length >= 3 && /romano/i.test(materieRisultati[0]), `${nome}: risultati di «norma» per materia: ${materieRisultati.join(', ')}`);
    verifica(await p.locator('#cerca-elenco mark').count() > 0, `${nome}: parola non evidenziata nei risultati`);
    // «mostra altri»
    const altri = p.locator('.cerca-altri').first();
    const n0 = await opzioni(p).count();
    await altri.click();
    await p.waitForFunction((n) => document.querySelectorAll('#cerca-elenco [role="option"]').length > n, n0);
    verifica(await opzioni(p).count() > n0, `${nome}: «Mostra altri» non aggiunge risultati`);
    // Anche se il puntatore resta sopra l'elenco che scorre, la scelta segue i tasti.
    await p.locator('[role="dialog"] input').focus();
    await p.keyboard.press('Control+Home');
    await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown');
    await p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => ok()))));
    const scelta = await p.evaluate(() => {
      const attiva = document.querySelector('[role="dialog"] input')?.getAttribute('aria-activedescendant');
      const righe = [...document.querySelectorAll('#cerca-elenco [role="option"]')];
      return righe.findIndex((r) => r.id === attiva && r.getAttribute('aria-selected') === 'true');
    });
    verifica(scelta === 2, `${nome}: dopo due frecce la scelta è sulla riga ${scelta + 1} invece della terza`);
    // accenti
    await scrivi(p, 'proprieta');
    verifica((await p.locator('#cerca-elenco mark').allInnerTexts()).some((t) => /^proprietà$/i.test(t)), `${nome}: «proprieta» non evidenzia «proprietà»`);
    // frase esatta
    await scrivi(p, '"buona fede"');
    verifica((await p.locator('#cerca-elenco mark').allInnerTexts()).every((t) => /^buona fede$/i.test(t)), `${nome}: frase esatta`);

    // una parola che c'è solo negli Originali di privato: Invio apre la sezione al blocco giusto, nell'altra materia
    await scrivi(p, soloOriginali);
    verifica((await p.locator('.cerca-materia-testa b').allInnerTexts()).length === 1 && await p.locator('.cerca-tipo', { hasText: 'Originali' }).count() === 1, `${nome}: «${soloOriginali}» non è solo negli Originali di privato`);
    await p.locator('[role="dialog"] input').focus();
    await p.keyboard.press('Enter');
    await p.waitForFunction(() => location.hash.includes('privato-iuris-v1') && location.hash.includes('blocco='));
    const blocco = new URLSearchParams(await p.evaluate(() => location.hash.split('?')[1])).get('blocco');
    await p.locator(`[data-lettura-block="${blocco}"]`).waitFor({ timeout: 20000 });
    verifica(await pref(p) === 'diritto-privato', `${nome}: la materia non è cambiata`);
    verifica(await dialogo(p).count() === 0, `${nome}: la ricerca resta aperta dopo la scelta`);
    await p.waitForFunction(() => !('highlights' in CSS) || (CSS.highlights.get('iuris-cerca')?.size ?? 0) > 0, null, { timeout: 8000 }).catch(() => {});
    verifica(await p.evaluate(() => !('highlights' in CSS) || (CSS.highlights.get('iuris-cerca')?.size ?? 0) > 0), `${nome}: la parola non è evidenziata negli Originali`);
    const box = await p.locator(`[data-lettura-block="${blocco}"]`).boundingBox();
    verifica(!!box && box.y < 800 && box.y + box.height > 0, `${nome}: il blocco trovato non è in vista`);
    // indietro: stessa pagina e stessa materia di prima
    await p.goBack();
    await p.waitForFunction(() => location.hash === '#/percorso');
    await p.waitForFunction(() => JSON.parse(localStorage.getItem('iuris:v1:pref') ?? '{}').materia === 'diritto-romano');
    await pronto(p);
    verifica(/percorso/i.test(await p.locator('main h1').first().innerText()), `${nome}: indietro non riporta al Percorso di romano`);
    verifica(await p.evaluate(() => !('highlights' in CSS) || !CSS.highlights.has('iuris-cerca')), `${nome}: l'evidenza resta dopo il cambio di pagina`);

    // «/» apre; un clic su una voce del glossario apre la scheda
    await p.keyboard.press('/');
    await dialogo(p).waitFor();
    await scrivi(p, soloGlossario);
    await opzioni(p).first().click();
    await p.waitForFunction(() => location.hash.startsWith('#/concetto/')); await pronto(p);
    verifica(await p.locator('main h1').count() > 0, `${nome}: la voce del glossario non si apre`);
    // Esc chiude
    await p.locator('.side .side-cerca button').click();
    await dialogo(p).waitFor();
    await p.keyboard.press('Escape');
    verifica(await dialogo(p).count() === 0, `${nome}: Esc non chiude la ricerca`);
    // una domanda (non una traccia): si apre in Allenamento
    await p.keyboard.press('Control+K');
    await scrivi(p, 'pretore');
    await p.locator('.cerca-gruppo', { has: p.locator('.cerca-tipo', { hasText: 'Domande' }) }).first().locator('a[role="option"][href*="domanda="]').first().click();
    await p.waitForFunction(() => location.hash.includes('allena?domanda=') && !document.querySelector('main .empty.faint') && (document.querySelector('main')?.innerText.length ?? 0) > 40);
    verifica(await p.locator('main').innerText().then((t) => !/Pagina non trovata/.test(t) && t.length > 40), `${nome}: la domanda non si apre`);
    // una lezione di un'altra materia, dal clic
    await p.keyboard.press('Control+K');
    await scrivi(p, '"forma di governo"');
    const lezione = p.locator('.cerca-materia', { hasText: 'Diritto costituzionale' }).locator('.cerca-gruppo', { has: p.locator('.cerca-tipo', { hasText: 'Lezioni' }) }).locator('a[role="option"]').first();
    const dove = await lezione.getAttribute('href');
    await lezione.click();
    await p.waitForFunction((h) => location.hash === h, dove); await pronto(p);
    verifica(await pref(p) === 'diritto-costituzionale', `${nome}: la lezione di costituzionale non cambia materia`);
    // materie di più anni: all'inizio si cerca nell'anno della materia aperta, le altre solo con «Cerca in tutte le materie»
    await p.keyboard.press('Control+K');
    await dialogo(p).waitFor();
    if (await p.locator('.cerca-tutte').count()) {
      const scaricati = new Set(indici.map((u) => u.split('/').pop())).size;
      await p.locator('.cerca-tutte').click();
      await scrivi(p, 'norma');
      verifica(new Set(indici.map((u) => u.split('/').pop())).size > scaricati, `${nome}: «Cerca in tutte le materie» non carica le altre materie`);
      verifica(await p.locator('.cerca-tutte').count() === 0, `${nome}: «Cerca in tutte le materie» resta dopo il clic`);
    }
    await p.keyboard.press('Escape');
    verifica(problemi.length === 0, `${nome}: errori nel browser: ${problemi.join('; ')}`);
    await ctx.close();

    /* telefono: la lente apre la ricerca a tutto schermo, campo a 16 px, niente sbordi */
    const tel = await browser.newContext({ ...devices['iPhone 13'], serviceWorkers: 'block' });
    await tel.addInitScript((x) => localStorage.setItem('iuris:v1:pref', x), PREF);
    const t = await tel.newPage();
    const problemiTel = [];
    t.on('pageerror', (e) => problemiTel.push(e.message));
    await t.goto(`${base}#/`); await pronto(t);
    await t.locator('.mobile-header button[aria-label="Cerca"]').click();
    await dialogo(t).waitFor();
    verifica(await t.evaluate(() => parseFloat(getComputedStyle(document.querySelector('[role="dialog"] input')).fontSize) >= 16), `${nome} telefono: campo sotto i 16 px`);
    await scrivi(t, 'pretore');
    const misure = await t.evaluate(() => ({ larga: document.documentElement.scrollWidth, vista: innerWidth, dialogo: document.querySelector('.cerca').getBoundingClientRect().width,
      sborda: [...document.querySelectorAll('.cerca *')].some((el) => el.getBoundingClientRect().right > innerWidth + 1) }));
    verifica(misure.larga <= misure.vista && misure.dialogo <= misure.vista && !misure.sborda, `${nome} telefono: la ricerca sborda (${JSON.stringify(misure)})`);
    await opzioni(t).first().tap();
    await t.waitForFunction(() => !document.querySelector('.cerca')); await pronto(t);
    verifica(problemiTel.length === 0, `${nome} telefono: errori nel browser: ${problemiTel.join('; ')}`);
    await tel.close();
    console.log(`${nome}: ${errori.length === prima ? 'apertura, tastiera, risultati per materia, punto esatto, indietro e telefono verificati' : `${errori.length - prima} problemi`}.`);
  } finally { await browser.close(); }
}
await new Promise((ok) => (server ? server.close(ok) : ok()));
assert.deepEqual(errori, [], errori.join('\n'));
console.log(`Ricerca verificata: ${controlli} controlli (indice di ${materie.size} materie, ricerche campione «${soloOriginali}» e «${soloGlossario}», ${Math.round(ms)} ms per ricerca).`);
