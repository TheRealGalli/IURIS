export const meta = {
  name: 'iuris-materia',
  description: 'Costruisce una materia IURIS degli anni 2-5: piano (Opus), scrittura per blocchi (Sonnet), verifica (Opus), approfondimenti e chiusura',
  phases: [
    { title: 'Piano', detail: 'ossatura, unità, blocchi, id delle voci, aggiornamenti', model: 'opus' },
    { title: 'Scrittura', detail: 'testo IURIS e unità, un agente per blocco', model: 'sonnet' },
    { title: 'Verifica', detail: 'fedeltà alla fonte, diritto vigente, barra di qualità', model: 'opus' },
    { title: 'Oltre', detail: 'approfondimenti e schede inverse per blocco', model: 'sonnet' },
    { title: 'Chiusura', detail: 'file unici della materia e controllo finale', model: 'opus' },
    { title: 'Riscontro', detail: 'fatti dal 2024 in poi riscontrati su fonti ufficiali, dubbi ridotti', model: 'opus' },
  ],
}

const M = args
const PAR = M.paralleli || 5
const RADICE = 'Lavori sul progetto IURIS: la radice è /Users/carlogalli/Desktop/IURIS (fai `cd` lì: tutti i percorsi che seguono sono relativi a quella cartella). Sei un subagente della costruzione delle materie degli anni 2–5; il coordinatore non può risponderti: decidi con le regole dei brief e scrivi i dubbi nel file dei dubbi.'
const MAT = `Materia «${M.nome}», cartella «${M.cartella}», slug ${M.slug}.`
const LAV = `${M.cartella}/00 - Appunti e fonti/lavoro`

function leggi(r) {
  if (!r) return { esito: 'nullo' }
  if (typeof r === 'object') return r
  const righe = String(r).trim().split('\n').reverse()
  for (const l of righe) {
    const i = l.indexOf('{')
    if (i >= 0) { try { return JSON.parse(l.slice(i)) } catch (e) { /* riga non JSON */ } }
  }
  return { esito: 'ignoto', grezzo: String(r).slice(-400) }
}

function limita(n) {
  let attivi = 0
  const coda = []
  const avanti = () => {
    while (attivi < n && coda.length) {
      attivi++
      const { f, fine } = coda.shift()
      f().then((v) => { attivi--; fine(v); avanti() }, (e) => { attivi--; fine({ esito: 'errore', nota: String(e && e.message || e) }); avanti() })
    }
  }
  return (f) => new Promise((fine) => { coda.push({ f, fine }); avanti() })
}

const PIANO_SCHEMA = {
  type: 'object',
  properties: {
    esito: { type: 'string' },
    pagineIuris: {},
    paroleFonte: {},
    blocchi: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, unita: {}, pagine: {}, parole: {}, tracce: {}, aggiornamenti: {} }, required: ['id'] } },
    unita: {}, lezioni: {}, voci: {}, vociRiusate: {}, tracce: {}, tracceSenzaFonte: {}, dubbi: {},
    cancello: {},
    nota: { type: 'string' },
  },
  required: ['esito', 'blocchi', 'nota'],
}

// ---------- a. Piano ----------
phase('Piano')
let piano = M.blocchi ? { esito: 'verde', blocchi: M.blocchi, nota: 'piano già fatto' } : null
if (!piano) {
  const pPiano = `${RADICE}

STADIO a — PIANO. ${MAT}
Leggi per intero piani/fase-anni/brief.md e piani/fase-anni/brief-piano.md ed esegui lo stadio fino al cancello verde (\`node piani/strumenti/cancello.mjs "${M.cartella}" --stadio piano\`).

Riga della materia (dal coordinatore):
- nome (deve essere identico in materia.json): «${M.nome}» · breve: «${M.breve}» · colore: ${M.colore} · anno: ${M.anno}
- riga completa con docenti, CFU e classi: studio/src/data/catalogo-materie.json (slug ${M.slug}); quadro generale e fonti scelte: piani/fase-anni/mappa.md
${M.scheda}

Alla fine restituisci il risultato con lo strumento di output strutturato, con gli stessi campi della «Risposta al coordinatore» del brief (in particolare \`blocchi\`: uno per scrittore, con id g1, g2, …).`
  piano = await agent(pPiano, { label: `piano ${M.slug}`, phase: 'Piano', model: 'opus', effort: 'medium', schema: PIANO_SCHEMA })
  if (piano && piano.esito !== 'verde') {
    log(`piano ${M.slug}: esito ${piano.esito} — secondo passaggio`)
    const p2 = await agent(`${RADICE}

STADIO a — PIANO (ripresa). ${MAT}
Un altro agente ha preparato il piano ma il cancello non è verde (esito «${piano.esito}»; nota: ${piano.nota}). Leggi piani/fase-anni/brief.md, piani/fase-anni/brief-piano.md e il resoconto piani/fase-anni/resoconti/${M.slug}-piano.md; senza rifare ciò che è valido, porta il piano al cancello verde (\`node piani/strumenti/cancello.mjs "${M.cartella}" --stadio piano\`). Restituisci il risultato con lo strumento di output strutturato, come da brief.`, { label: `piano ${M.slug} (ripresa)`, phase: 'Piano', model: 'opus', effort: 'medium', schema: PIANO_SCHEMA })
    if (p2) piano = p2
  }
}
if (!piano || !piano.blocchi || !piano.blocchi.length) {
  return { materia: M.slug, esito: 'rosso', fase: 'piano', nota: piano ? piano.nota : 'il piano non ha risposto' }
}
const blocchi = M.soloBlocchi ? piano.blocchi.filter((b) => M.soloBlocchi.includes(b.id)) : piano.blocchi
log(`piano ${M.slug}: ${blocchi.length} blocchi (${piano.unita || '?'} unità, ${piano.lezioni || '?'} lezioni) — ${piano.nota}`)
if (M.soloPiano) return { materia: M.slug, esito: piano.esito, piano }

// ---------- b–d1. Un blocco ----------
function pScrittura(b, consigli) {
  return `${RADICE}

STADIO b — SCRITTURA del blocco ${b.id}. ${MAT}
Leggi per intero piani/fase-anni/brief.md e piani/fase-anni/brief-scrittura.md, poi il tuo blocco in "${LAV}/piano.json" (unità ${JSON.stringify(b.unita || '')}, pagine ${JSON.stringify(b.pagine || '')}). Esegui lo stadio fino al cancello verde (\`node piani/strumenti/cancello.mjs "${M.cartella}" --blocco ${b.id} --stadio scrittura\`). Prima il testo IURIS delle pagine del blocco, poi le unità. Scrivi il resoconto man mano.
${consigli ? `\nAvvertenze dal verificatore del primo blocco di questa materia (errori da non ripetere):\n${consigli}\n` : ''}${M.consigli ? `\nAvvertenze del coordinatore:\n${M.consigli}\n` : ''}
Rispondi con una sola riga JSON, come indicato nel brief.`
}
function pRipresa(b, r) {
  return `${RADICE}

STADIO b — SCRITTURA del blocco ${b.id} (ripresa). ${MAT}
Un altro scrittore ha iniziato questo blocco e non è arrivato al cancello verde (esito «${r.esito}»; nota: ${r.nota || r.grezzo || 'nessuna'}). Leggi piani/fase-anni/brief.md, piani/fase-anni/brief-scrittura.md, il blocco in "${LAV}/piano.json" e il resoconto piani/fase-anni/resoconti/${M.slug}-scrittura-${b.id}.md (se esiste; guarda anche che cosa c'è già in "${LAV}/testo-iuris/${b.id}.txt" e nelle unità del blocco in "${M.cartella}/05 - Contenuti/"). Riprendi da dove si è fermato, senza rifare ciò che è già valido, e porta il blocco al cancello verde (\`node piani/strumenti/cancello.mjs "${M.cartella}" --blocco ${b.id} --stadio scrittura\`). Rispondi con una sola riga JSON, come indicato nel brief.`
}
function pVerifica(b, conConsigli) {
  return `${RADICE}

STADIO c — VERIFICA del blocco ${b.id}. ${MAT}
Leggi per intero piani/fase-anni/brief.md e piani/fase-anni/brief-verifica.md, poi il blocco in "${LAV}/piano.json" e il resoconto dello scrittore. Verifica fedeltà alla fonte, diritto vigente (controllato in rete su fonti ufficiali) e barra di qualità; correggi sul posto; arriva al cancello verde (\`node piani/strumenti/cancello.mjs "${M.cartella}" --blocco ${b.id} --stadio verifica\`). Se lo scrittore ha lasciato il blocco incompleto, completalo tu con le stesse regole.
Rispondi con una sola riga JSON, come indicato nel brief${conConsigli ? '; aggiungi il campo "consigli": una stringa di al massimo 120 parole con gli errori ricorrenti che hai dovuto correggere e che gli altri scrittori di questa materia devono evitare (stringa vuota se non ce ne sono)' : ''}.`
}
function pRiparazione(b, r) {
  return `${RADICE}

STADIO c — VERIFICA del blocco ${b.id} (secondo passaggio). ${MAT}
La prima verifica non ha portato il blocco al cancello verde (esito «${r.esito}»; nota: ${r.nota || r.grezzo || 'nessuna'}). Leggi piani/fase-anni/brief.md, piani/fase-anni/brief-verifica.md e il resoconto piani/fase-anni/resoconti/${M.slug}-verifica-${b.id}.md; lancia il cancello con --dettagli, correggi ciò che resta rosso (senza abbassare la qualità: se una soglia non è raggiungibile per un motivo reale, spiega il motivo nel resoconto e nel file dei dubbi) e arriva al verde (\`node piani/strumenti/cancello.mjs "${M.cartella}" --blocco ${b.id} --stadio verifica\`). Rispondi con una sola riga JSON, come indicato nel brief.`
}
function pOltre(b) {
  return `${RADICE}

STADIO d1 — APPROFONDIMENTI «oltre» e schede inverse del blocco ${b.id}. ${MAT}
Leggi per intero piani/fase-anni/brief.md e piani/fase-anni/brief-chiusura.md (ti riguarda la parte d1) ed eseguila per il solo blocco ${b.id}, fino al cancello verde (\`node piani/strumenti/cancello.mjs "${M.cartella}" --blocco ${b.id} --stadio oltre\`). Ogni fatto e ogni fonte vanno controllati davvero in rete su siti ufficiali o istituzionali. Rispondi con una sola riga JSON, come indicato nel brief.`
}

async function blocco(b, consigli, conConsigli) {
  let s = leggi(await agent(pScrittura(b, consigli), { label: `scrive ${M.slug} ${b.id}`, phase: 'Scrittura', model: 'sonnet', effort: 'medium' }))
  if (s.esito !== 'verde') {
    log(`${M.slug} ${b.id}: scrittura «${s.esito}» — ripresa`)
    s = leggi(await agent(pRipresa(b, s), { label: `riprende ${M.slug} ${b.id}`, phase: 'Scrittura', model: 'sonnet', effort: 'medium' }))
  }
  let v = leggi(await agent(pVerifica(b, conConsigli), { label: `verifica ${M.slug} ${b.id}`, phase: 'Verifica', model: 'opus', effort: 'medium' }))
  if (v.esito !== 'verde') {
    log(`${M.slug} ${b.id}: verifica «${v.esito}» — secondo passaggio`)
    const v2 = leggi(await agent(pRiparazione(b, v), { label: `ripara ${M.slug} ${b.id}`, phase: 'Verifica', model: 'opus', effort: 'medium' }))
    if (v2.esito !== 'nullo') v = { ...v2, consigli: v.consigli || v2.consigli }
  }
  let o = { esito: 'saltato' }
  if (v.esito === 'verde') {
    o = leggi(await agent(pOltre(b), { label: `oltre ${M.slug} ${b.id}`, phase: 'Oltre', model: 'sonnet', effort: 'medium' }))
  }
  log(`${M.slug} ${b.id}: scrittura ${s.esito}, verifica ${v.esito}, oltre ${o.esito}`)
  return { id: b.id, scrittura: s.esito, verifica: v.esito, oltre: o.esito, nota: v.nota || s.nota || '', consigli: v.consigli || '' }
}

if (M.soloChiusura) log(`${M.slug}: solo chiusura`)
// Il primo blocco fa da prova: le correzioni del suo verificatore diventano avvertenze per gli altri scrittori.
const esiti = []
let consigli = ''
let resto = M.soloChiusura ? [] : blocchi
if (!M.soloChiusura && M.canarino !== false && blocchi.length > 1) {
  const primo = await blocco(blocchi[0], '', true)
  esiti.push(primo)
  consigli = primo.consigli || ''
  resto = blocchi.slice(1)
  log(`${M.slug}: primo blocco ${primo.verifica}; avvertenze per gli altri: ${consigli || 'nessuna'}`)
}
const lim = limita(PAR)
const altri = await parallel(resto.map((b) => () => lim(() => blocco(b, consigli, false))))
altri.forEach((r, i) => esiti.push(r || { id: resto[i].id, scrittura: 'nullo', verifica: 'nullo', oltre: 'nullo', nota: 'agente interrotto' }))

if (M.senzaChiusura) return { materia: M.slug, cartella: M.cartella, esito: esiti.every((e) => e.verifica === 'verde') ? 'verde' : 'rosso', parte: M.soloBlocchi || 'tutti', consigli, blocchi: esiti }

// ---------- d2. Chiusura ----------
phase('Chiusura')
const nonVerdi = esiti.filter((e) => e.verifica !== 'verde').map((e) => e.id)
const senzaOltre = esiti.filter((e) => e.oltre !== 'verde').map((e) => e.id)
const pChiusura = `${RADICE}

STADIO d2 — CHIUSURA della materia. ${MAT}
Leggi per intero piani/fase-anni/brief.md e piani/fase-anni/brief-chiusura.md ed esegui la chiusura (d2) fino al cancello verde (\`node piani/strumenti/cancello.mjs "${M.cartella}" --stadio chiusura\`).
${M.soloChiusura ? `I blocchi sono stati scritti e verificati da altri agenti: controlla tu lo stato di ciascuno in "${LAV}/stato.json" e nei resoconti; se qualche blocco non ha la verifica verde portalo al verde seguendo piani/fase-anni/brief-verifica.md, e fai tu la parte d1 per i blocchi che non l'hanno.` : `Stato dei blocchi secondo il coordinatore: ${esiti.map((e) => `${e.id}: verifica ${e.verifica}, oltre ${e.oltre}`).join('; ')}.`}
${M.soloChiusura ? '' : nonVerdi.length ? `Blocchi senza verifica verde: ${nonVerdi.join(', ')}. Prima di chiudere portali al verde seguendo piani/fase-anni/brief-verifica.md (leggi i loro resoconti).` : 'Tutti i blocchi hanno la verifica verde.'}
${senzaOltre.length ? `Blocchi senza la parte d1 completa: ${senzaOltre.join(', ')}. Falla tu per quei blocchi prima della chiusura.` : 'La parte d1 è stata fatta per tutti i blocchi: controllala soltanto.'}
${M.notaChiusura ? `Note del coordinatore per questa chiusura (punti segnalati dai verificatori dei blocchi, da sistemare): ${M.notaChiusura}
` : ''}Rispondi con una sola riga JSON, come indicato nel brief.`
let c = leggi(await agent(pChiusura, { label: `chiusura ${M.slug}`, phase: 'Chiusura', model: 'opus', effort: 'medium' }))
if (c.esito !== 'verde') {
  log(`${M.slug}: chiusura «${c.esito}» — secondo passaggio`)
  const c2 = leggi(await agent(`${RADICE}

STADIO d2 — CHIUSURA della materia (secondo passaggio). ${MAT}
La chiusura non è arrivata al cancello verde (esito «${c.esito}»; nota: ${c.nota || c.grezzo || 'nessuna'}). Leggi piani/fase-anni/brief.md, piani/fase-anni/brief-chiusura.md e il resoconto piani/fase-anni/resoconti/${M.slug}-chiusura.md; lancia \`node piani/strumenti/cancello.mjs "${M.cartella}" --stadio chiusura --dettagli\`, completa ciò che manca senza rifare ciò che è valido e arriva al verde. Se una soglia non è raggiungibile per un motivo reale, spiegalo nel resoconto e nel file dei dubbi. Rispondi con una sola riga JSON, come indicato nel brief.`, { label: `chiusura ${M.slug} (2)`, phase: 'Chiusura', model: 'opus', effort: 'medium' }))
  if (c2.esito !== 'nullo') c = c2
}
log(`${M.slug}: chiusura ${c.esito} — ${c.nota || ''}`)

// ---------- d3. Riscontro dei fatti recenti e dei dubbi ----------
let riscontro = null
if (c.esito === 'verde' && !M.senzaRiscontro) {
  phase('Riscontro')
  const rr = await agent(`${RADICE}

STADIO d3 — RISCONTRO dei fatti recenti e dei dubbi. ${MAT}
La materia ha il cancello di chiusura verde. Segui alla lettera piani/fase-anni/brief-riscontro.md (leggilo per primo): riscontra su fonti ufficiali ogni fatto datato dal 2024 in poi, a cominciare da quelli che il piano, i resoconti dei blocchi e il file dei dubbi (piani/fase-anni/dubbi/${M.slug}.md) indicano come non verificati; correggi dappertutto ciò che è sbagliato, rendi prudente ciò che non si riesce a riscontrare, porta il file dei dubbi alla forma prevista e lascia il cancello di chiusura VERDE. Lavori solo nella cartella della materia, in piani/fase-anni/resoconti/ e nel file dei dubbi.
Rispondi con il resoconto breve previsto dal brief (6-10 righe, testo semplice).`, { label: `riscontro ${M.slug}`, phase: 'Riscontro', model: 'opus', effort: 'medium' })
  riscontro = typeof rr === 'string' ? rr.slice(0, 1500) : null
  log(`${M.slug}: riscontro ${riscontro ? 'fatto' : 'senza risposta'}`)
}
return { materia: M.slug, cartella: M.cartella, esito: c.esito, riscontro, piano: { unita: piano.unita, lezioni: piano.lezioni, voci: piano.voci, tracce: piano.tracce, pagineIuris: piano.pagineIuris, nota: piano.nota }, blocchi: esiti, chiusura: c }
