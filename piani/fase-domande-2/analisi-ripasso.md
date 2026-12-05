# Ripasso: etichette delle schede e importanza per l'esame — analisi e progetto

5 dicembre 2026. Solo analisi: nessun file dell'app è stato toccato. I numeri vengono da script node sui
`studio/public/content/<slug>/corso.json` correnti (dopo lo sfoltimento: ~40% delle domande `facoltativa`).

Richieste di Carlo: (1) capire a colpo d'occhio che cosa è una scheda (programma, approfondimento, traccia d'esame,
a che cosa serve); (2) nel ripasso del giorno prima i concetti grandi (per Romano: Polibio e la costituzione mista,
istituti, evoluzioni), poi il resto, senza togliere a chi punta al 30 la possibilità di arrivare a tutto; (3) contesto
della domanda visibile (l'app può aiutare con unità/lezione).

---

## 0. Come funziona oggi (letto nel codice)

**Quali schede esistono.** `indicizza` (`src/lib/data.ts:52`) unisce tre famiglie:
- *lezioni*: `corso.domande` (dai `uNN.json`), nell'ordine del file pubblicato, cioè per **id di unità** (u01, u02… u16),
  non per `ordine` (in Romano u16 «età regia» è l'unità 2 ma le sue domande stanno in fondo);
- *glossario*: una scheda per voce (`creaDomandeGlossario`/`creaSchedeInverse`, `src/lib/inverse.ts`), `livello: 'base'`
  fisso, `facoltativa` se la voce è `secondaria`;
- *cronologia*: una scheda «Quando…?» per evento e gruppi «Ordina» (`src/lib/domande-eventi.ts`), `livello` fisso
  `base`/`medio`, `facoltativa` se la data (o la maggioranza del gruppo) è secondaria.

**Quali entrano nel ripasso.** `domandeSbloccate` (`srs.ts:159`): via le tolte dallo studente; dentro tutte quelle che
hanno già una carta FSRS (anche se facoltative); fuori le `facoltativa` senza carta; per le altre decide
`requisitiDomanda`: domanda di lezione → lezione studiata; glossario → **una qualsiasi** lezione che cita la voce (in
`lezione.concetti`, in `voce.lezioni` o nei `concetti` di una domanda della lezione, `data.ts:69-77`); cronologia →
lezione che copre le pagine dell'evento.

**Come si scelgono e si ordinano le nuove.** `ripassoDiOggi` (`srs.ts:196`):
1. `nuove` = sbloccate senza carta, **nell'ordine di `idx.domandaById`** (lezioni nell'ordine del file, poi glossario,
   poi cronologia);
2. `mescolaFamiglie` (`srs.ts:176`) prende dalle tre code con il giro fisso `lezioni, glossario, lezioni, cronologia,
   lezioni` (3:1:1) fino al limite `nuovePerGiorno − nuoveFatteOggi` (default 150, `store.ts:15`); dentro ogni coda
   l'ordine è quello del file;
3. le «verifiche iniziali» di una lezione segnata oggi (`verificaIniziale`, fissata da `segnaStudiata`, `store.ts:279`:
   le prime 18 domande non ancora provate, **nell'ordine del file**) entrano anche oltre il limite (`extra`);
4. le scadute si ordinano per ultimo voto, poi ricordo (decimi), poi a caso (`srs.ts:227-229`).

`sessioneRipasso` (`Allena.tsx:159`) mette prima le verifiche, **mescolate a caso** da `distanzia` (solo per non avere
due domande sulla stessa voce vicine), poi `alternaRipasso(scadute, altre nuove)` che intercala le nuove tra i ripassi
conservando l'ordine di entrambe.

**Conseguenze pratiche.**
- Dopo lo sfoltimento ogni lezione ha **al massimo 13** domande nel programma (misurato su tutte e 7 le materie): le
  18 verifiche le coprono sempre tutte. La domanda «quali delle 18 per prime» è quindi solo una questione di **ordine
  nella sessione**: oggi è casuale.
- Con limite 150 il tetto delle nuove quasi non morde: decide l'ordine, non la selezione. Chi non finisce la sessione
  lascia indietro ciò che è in coda, a caso rispetto all'importanza.
- In una lezione di Romano studiata oggi arrivano ~11 domande di lezione **più** le schede di glossario delle voci
  citate: studiare l'unità 9 «Il giurista e il principe» (10 lezioni) sblocca 114 domande di lezione e **94 schede di
  glossario**, fra cui 17 persone (Adriano, Labeone, Antonino Pio, Celso, Diocleziano, Savigny, Gaio, Marco Aurelio,
  Papiniano, Trebazio Testa…). Il mix 3:1:1 dà al glossario e alla cronologia 2 nuove su 5. È questa, con buona
  probabilità, la «pioggia di autori dell'età augustea» che Carlo vede, insieme alle domande di lezione su persone.
- **Difetto trovato** (`src/views/LettoreTesto.tsx:107`): «segna come studiata» dagli Originali passa a `segnaStudiata`
  **tutte** le domande della lezione, comprese le facoltative; `segnaStudiata` filtra tolte e già provate ma non le
  facoltative, che occupano posti della riserva e poi spariscono (non sono «nuove» sbloccate). Misura: lezioni segnate
  dagli Originali che perdono la priorità per alcune domande del programma — Romano 16 lezioni/28 domande, Privato
  59/117, Costituzionale 78/238, Filosofia A-L 6/10, Filosofia M-Z 27/48, SSG 23/48, Italiano 29/63. Le domande non
  vanno perse (entrano come nuove ordinarie), ma non sono prioritarie. Correzione di una riga: `nelProgramma(p, …)`
  come fa già `Lezione.tsx:58`.

---

## 1. Misure: quanto discriminano i dati che già ci sono

Domande di lezione **nel programma** (non facoltative). «Voce di traccia» = la domanda tocca una voce elencata nei
`concetti` di una traccia d'esame; «mappa» = una voce presente nella mappa dell'unità (alta = entro il 2° livello);
«grado ≥ 6» = voce con almeno 6 relazioni; «solo persone/opere» = tutte le voci della domanda sono persone, opere o luoghi.

| Materia | Lezioni | Nel programma | Per lezione | Con `esame` | Tocca voce di traccia | In lezione con traccia | Aperte | Mappa (alta) | Grado ≥ 6 | Solo persone/opere | Livello base/medio/avanzato |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Diritto romano | 103 | 1.166 | 11,3 | 43 (3,7%) | 50% | 40% | 107 | 94% (76%) | 76% | 15% | 33/51/16 |
| Diritto privato | 98 | 1.174 | 12,0 | 62 (5,3%) | 33% | 41% | 207 | 97% (97%) | 35% | 0% | 31/56/13 |
| Diritto costituzionale | 116 | 1.369 | 11,8 | 31 (2,3%) | 30% | 27% | 174 | 95% (86%) | 58% | 0% | 33/51/16 |
| Filosofia A-L | 63 | 725 | 11,5 | 21 (2,9%) | 34% | 31% | 71 | 94% (86%) | 65% | 2% | 31/49/20 |
| Filosofia M-Z | 58 | 685 | 11,8 | 0 | 0% | 0% | 91 | 94% (90%) | 64% | 11% | 28/53/18 |
| Filosofia SSG | 77 | 891 | 11,6 | 0 | 0% | 0% | 90 | 90% (90%) | 67% | 8% | 24/64/12 |
| Storia del diritto italiano | 69 | 819 | 11,9 | 63 (7,7%) | 47% | 58% | 100 | 87% (85%) | 60% | 12% | 29/63/8 |

Lettura:
- **`esame` è prezioso ma raro** (2–8% delle domande del programma, 0 dove non ci sono tracce): da solo non ordina il
  ripasso, ma ogni domanda con `esame` va sicuramente in testa.
- **«Tocca una voce di traccia» discrimina a metà** (30–50%) e solo dove ci sono tracce; mescola il centrale con il
  dettaglio (una domanda su «Secondo Pomponio chi introdusse lo ius respondendi?» tocca `ius-respondendi`, voce di traccia).
- **Mappa e relazioni non discriminano**: 87–97% delle domande tocca una voce della mappa, 35–76% una voce molto collegata.
- **Il `livello` non misura l'importanza**: in Romano le domande «base» toccano una voce di traccia nel 47% dei casi,
  le «medio» nel 48%, le «avanzato» nel 63%; quelle «solo persone/opere» sono 17% / 14% / 13%. Esempio: la traccia
  Starace «Polibio e la costituzione mista» ha la sua aperta `u02-q048` «avanzato», mentre «Che cos'è la costituzione
  mista e quali sono le sue componenti?» (`u02-q034`) è «base». Carlo ha ragione: il badge confonde.
- **Le domande «solo persone/opere»** pesano dove c'è storia della giurisprudenza: Romano 15%, Italiano 12%, Filosofia
  M-Z 11%. Nel glossario: Romano 78 persone/opere su 439 voci nel programma, Italiano 157 su 620, Filosofia M-Z 58 su 294.

**Prova di un punteggio calcolato** (esame = 3; altrimenti 1 + voce di traccia + voce «nucleo» — non persona/opera,
grado ≥ 6 o citata in ≥ 3 lezioni o in alto nella mappa — + aperta − «solo persone/opere», limitato a 1–3):

| Materia | Peso 3 | Peso 2 | Peso 1 | Peso 3 per lezione |
|---|---|---|---|---|
| Romano | 43% | 32% | 26% | 4,8 |
| Privato | 41% | 50% | 10% | 4,9 |
| Costituzionale | 34% | 53% | 13% | 4,0 |
| Filosofia A-L | 37% | 49% | 14% | 4,2 |
| Filosofia M-Z | 13% | 70% | 18% | 1,5 |
| Filosofia SSG | 10% | 73% | 17% | 1,2 |
| Italiano | 39% | 35% | 26% | 4,6 |

A campione (Romano, unità 9) sbaglia in modo visibile: «Che cosa comporta per il principe la tribunicia potestas?»
e «Augusto nascose il potere assoluto dietro una restaurazione repubblicana» finiscono a peso 1, «Secondo Pomponio,
chi introdusse per primo lo ius respondendi?» a peso 3. Dove mancano le tracce (Filosofia M-Z e SSG) quasi tutto
finisce in mezzo. **Un punteggio calcolato non basta**: serve una scelta fatta leggendo, come per lo sfoltimento.

Altre due misure utili:
- **Il titolo della lezione regala raramente la risposta**: nelle multiple e nelle «completa» del programma la risposta
  compare nel titolo della lezione nell'1–3% dei casi (Romano 4/205, Privato 3/333, Costituzionale 0/168, Italiano 2/133).
- **Restringere lo sblocco del glossario non serve**: contando solo `lezione.concetti` e `voce.lezioni` (senza i
  concetti delle domande) gli sblocchi per lezione passano da 17,2 a 16,7 (Romano), da 18,4 a 16,9 (Costituzionale).
  Le persone di Romano restano citate in ~7 lezioni ciascuna. La leva è l'**ordine**, non lo sblocco.

---

## 2. Criterio di importanza (B) — raccomandazione

### Le alternative

1. **Campo nuovo nei contenuti** deciso da una rassegna: affidabile, leggibile, ma costa una passata per materia.
2. **Punteggio calcolato**: gratis, ma lo provano le misure sopra: rumoroso e cieco dove non ci sono tracce.
3. **Combinazione**: regole automatiche certe + una lista scritta a mano, con il calcolo solo come proposta iniziale
   per i revisori.

**Raccomandazione: (3)**, con tre gradi soltanto, che coincidono con le etichette dello studente:

| Grado | Che cosa | Da dove viene |
|---|---|---|
| **Essenziale** | ciò che serve per passare: i concetti grandi, istituti, evoluzioni, le tracce dei docenti | automatico: ogni domanda con `esame`; a mano: lista `essenziali` in `programma.json` |
| **Programma** | il resto del ripasso: serve per un'esposizione completa (fino al 30) | tutto ciò che non è né essenziale né facoltativo |
| **Approfondimento** | dettagli, citazioni, bibliografia | `facoltative` in `programma.json` (c'è già) |

Niente `peso` 1–3 numerico: i gradi esistono già in parte (facoltativa), un booleano in più basta e si spiega da solo.

**Formato** (estende `programma.json`, `CONTENUTI.md` § «Programma di ripasso»):

```jsonc
{ "essenziali": ["u02-q034", "u02-q048", …],  // nuovo: domande da sapere per passare (≈ 4–5 per lezione)
  "facoltative": [...], "vociSecondarie": [...], "dateSecondarie": [...] }
```

`sync-content.mjs` (accanto a `segna(programma.facoltative, …)`, riga ~436) pubblica `essenziale: true`; errore se una
domanda è sia essenziale sia facoltativa; ogni domanda con `esame` diventa essenziale anche se non elencata; avviso se
una lezione ha meno di 2 o più di 7 essenziali, o nessuna aperta essenziale quando la lezione ha un'aperta. Tipo in
`types.ts` (`DomandaBase.essenziale?: boolean`). Nessun id cambia.

**Rassegna** (un subagente per materia, solo `programma.json` e il resoconto, come in `piani/fase-sfoltimento/`):
obiettivo 4–5 essenziali per lezione (~35–40% del programma, ≈ 400–500 per materia); criteri: definizioni e
struttura degli istituti, sequenze evolutive, distinzioni classiche, tutte le tracce; **non** essenziali: date
esatte, attribuzioni («secondo X…»), titoli di opere, biografie (salvo le figure chiave: Polibio, Labeone, Gaio,
Giustiniano per Romano). Il punteggio calcolato (script in `piani/strumenti/`, non nell'app) serve solo come proposta
iniziale ordinata per lezione. Per Romano la lista Polibio/costituzione mista/istituti richiesta da Carlo è il banco di
prova: `u02-q034`, `u02-q048`, `u02-q049`, `u05-q003`… devono risultare essenziali.

**Schede generate (glossario e cronologia)**: nessuna lista a mano, un **rango derivato** in `srs.ts`:
- glossario: rango 0 se la voce è nei `concetti` di una traccia d'esame (Romano 79 voci, Privato 113, Costituzionale 68,
  Filosofia A-L 50, Italiano 210; 0 in M-Z e SSG); rango 2 se persona/opera/luogo non di traccia (Romano 62, Italiano
  97, M-Z 58, SSG 46); rango 1 il resto;
- cronologia: rango 0 se l'evento tocca una voce di traccia (Romano 42 date su 99, Italiano 77/209), altrimenti 1;
  «Ordina» rango 1.
- Facoltativo più avanti: `vociEssenziali` in `programma.json` per le materie senza tracce (M-Z, SSG).

### Come usarlo nell'ordine del ripasso (senza toccare FSRS)

Funzione nuova in `srs.ts`:

```ts
/** 0 essenziale · 1 programma · 2 contorno: decide solo l'ordine delle nuove, mai le scadenze FSRS. */
export function rangoDomanda(idx: Indice, q: Domanda): 0 | 1 | 2
```
(per le domande di lezione: `esame`/`essenziale` → 0, `facoltativa` → 2, altrimenti 1; per glossario e cronologia le
regole sopra; servono le voci di traccia: aggiungere a `Indice` un `vociTracce: Set<string>` calcolato in `indicizza`
da `corso.esame.tracce`).

1. **Nuove** (`ripassoDiOggi`): prima di `mescolaFamiglie`, ordinamento **stabile** di `nuove` per (rango, posizione
   della lezione in `idx.lezioni`). In `mescolaFamiglie` il giro 3:1:1 si applica **per gradi**: prima tutte le nuove di
   rango 0 delle tre famiglie, poi quelle di rango 1, poi 2, sempre entro `limite`. Effetto: le persone del glossario
   di Romano e le date di contorno arrivano dopo le domande essenziali e le voci delle tracce; con il limite a 150
   entrano lo stesso in giornata (chi punta al 30 non perde nulla), con un limite basso aspettano i giorni successivi
   (`inAttesa`). Usare `idx.lezioni` corregge anche l'ordine per unità (oggi per id di file).
2. **Verifiche iniziali** (`sessioneRipasso`, `Allena.tsx:159`): `distanzia` per grado e poi concatenare
   (`[...distanzia(rango0), ...distanzia(rango1)]`): la sessione si apre con le essenziali della lezione appena
   studiata, sempre senza due domande della stessa voce vicine. In `segnaStudiata` la riserva può restare nell'ordine del
   file (copre già tutte le ≤ 13 domande); conviene però passarle ordinate per rango da `Lezione.tsx` e `LettoreTesto.tsx`
   (con il `nelProgramma` mancante in quest'ultimo), così resta giusta anche se una lezione superasse 18.
3. **Resto della sessione**: `alternaRipasso(scadute, nuove)` conserva l'ordine delle nuove, quindi le essenziali
   escono per prime in mezzo ai ripassi senza altre modifiche.
4. **Scadute**: non si tocca chi è scaduto né quando. Solo lo spareggio finale (oggi `caso`) diventa
   `rango, caso`: a parità di voto e di ricordo prima l'essenziale. Effetto piccolo, nessun rischio.
5. **Quota glossario/cronologia**: con l'ordinamento per gradi non serve cambiare il 3:1:1. Se dopo la prova Carlo
   vede ancora troppe schede di glossario, abbassare il giro a 4:1:1 solo per il rango 2.

**Progressi e compatibilità**: nessun id cambia; nessun campo nuovo in `Progresso` (il rango si calcola dai contenuti);
le carte esistenti continuano il loro ciclo; le chiavi in localStorage restano valide. Le sessioni salvate
(`iuris:v1:sessione:*`) contengono copie delle domande: quelle vecchie non hanno `essenziale` e mantengono l'ordine con
cui erano nate; `validaSessione`/`domanda()` in `backup-dati.ts:156` ignorano i campi in più, quindi va tutto bene.
Attenzione invece a **non togliere `livello` dai dati**: `domanda()` in `backup-dati.ts:159` lo pretende nelle
sessioni salvate (un backup con una sessione in corso diventerebbe «non valido»).

**Test da aggiornare/aggiungere** (`studio/scripts/`):
- `check-review-plan.mjs`: i casi esistenti usano domande tutte uguali (nessuna essenziale): l'ordinamento è stabile,
  quindi le asserzioni sull'ordine (righe 98–99, 153) devono restare verdi — se cambiano, il sort non è stabile. Nuovi
  casi: nuove essenziali prima delle altre, anche di un'altra lezione; giro 3:1:1 per gradi (voce di traccia prima di una
  persona); facoltative ancora escluse; le scadute sono le stesse con e senza essenziali (solo l'ordine a pari voto
  cambia); `sessioneRipasso` apre con le verifiche essenziali; ordine per `idx.lezioni` e non per id di file;
  `segnaStudiata` dagli Originali non riserva facoltative.
- `check-domande.mjs`: ogni traccia ha almeno una domanda essenziale (vero per costruzione); nessuna domanda essenziale e
  facoltativa; avvisi per lezioni senza essenziali.
- `validate-content.mjs` / `sync-content.mjs`: formato di `essenziali`, id inesistenti (avviso come per `facoltative`).
- `check-backup.mjs`: solo se si aggiunge l'impostazione del § C; altrimenti nulla. Aggiungere comunque un caso: una
  sessione salvata con domande `essenziale: true` passa la validazione.
- `check-responsive.mjs`: la testata della scheda con le nuove etichette non deve andare a capo male a 375 px.

---

## 3. Etichette delle schede (A)

### Oggi
Testata della scheda (`Domande.tsx:27-38`, classi `.qcard-testa`, `.chip`, `.q-togli` in `styles.css:259-273, 455-460`):
`[tipo] [livello] [pagine] [Chiesta all'esame (prof. X)] … [Togli dal programma]`. Sopra la scheda, fuori dalla card,
la riga `Ripasso del giorno · titolo della lezione` (`Allena.tsx:426`), o «Glossario · Dal termine alla definizione»,
«Cronologia · Date e periodi».

Problemi: niente dice se la scheda è del programma o un approfondimento; `livello` sembra un'importanza ma non lo è;
il tipo `aperta` si chiama «Domanda d'esame» (`types.ts:241`, e `indice-cerca.mjs:65`), che si confonde con il badge
«Chiesta all'esame»; per il glossario il chip dice «Flashcard».

### Proposta: tre posti, sempre gli stessi

1. **Ruolo** (primo chip, uno solo, con `title` che spiega a che cosa serve):
   - `BadgeEsame` esistente (`components/Esame.tsx`, classi `chip-esame` / `chip-esame-altra`) se `q.esame`;
   - altrimenti **«Essenziale»** — `chip chip-accent` — titolo: «Concetto centrale per l'esame: entra per primo nel ripasso»;
   - altrimenti **«Approfondimento»** se `q.facoltativa` — chip nuovo `chip chip-approfondimento` (bordo tratteggiato e
     `--ink-3`, come `.chip-esame-altra`) — titolo: «Dettaglio messo da parte: non entra da solo nel ripasso. La ritrovi
     perché l'hai provata dal quiz libero»;
   - altrimenti **«Programma»** — `chip faint` (senza sfondo) — titolo: «Nel programma di ripasso: serve per
     un'esposizione completa».
   Prima che esista la lista `essenziali` si mostrano già Esame / Programma / Approfondimento.
2. **Tipo e famiglia** (secondo chip, `chip`): «Glossario», «Glossario · inversa», «Cronologia», «Cronologia · ordina»,
   altrimenti `TIPI_DOMANDA[q.tipo]` con `aperta` rinominata **«Domanda orale»** (in `types.ts`, `indice-cerca.mjs:65`
   e nei filtri di Allena/Progressi che usano la stessa tabella). La riga sopra la scheda può allora smettere di ripetere
   «Glossario · …» e dare solo il contesto (punto 3).
3. **Pagine** (`chip faint`, com'è).
4. **Livello: toglierlo dalla scheda** (non dai dati: serve a `backup-dati.ts` e ai validatori). Al suo posto c'è il
   ruolo. Se si vuole conservare un'indicazione di difficoltà, solo nel `title` del chip del tipo.

Stesso numero di chip di oggi (tipo, livello, pagine, esame → ruolo, tipo, pagine), niente affollamento; su telefono
`Togli` è già abbreviato (`.q-togli-breve`). Per il touch, dove il `title` non si vede, una legenda di tre righe in
«Come funziona il ripasso» (`spiegazioneRipasso`, `Allena.tsx:274`) e nella guida (`tour-passi.ts`).

Componente: un `ChipRuolo({ q })` in `components/Esame.tsx` (o un file `components/Ruolo.tsx`) riusato ovunque:

| Dove | Che cosa |
|---|---|
| Scheda nel quiz (`Domande.tsx:27`) | ruolo + tipo + pagine |
| Tolte dal programma (`Progressi.tsx:204`, `etichetta`) | stesso `ChipRuolo` accanto al tipo |
| Lezione (`Lezione.tsx:142`, testo «le sue N domande entrano…») | «N domande: E essenziali, P di programma; A approfondimenti nel quiz libero» |
| Ricerca (`indice-cerca.mjs:107`) | etichetta «Domanda orale · Essenziale» / «· Approfondimento» nel record |
| Quiz libero (`Allena.tsx:258`) | accanto a «Anche le N domande di approfondimento» un chip «Solo essenziali» |
| Progressi | riga «Essenziali: viste X/Y, padronanza Z%» (dice a chi punta al 18 dove è arrivato) |

### Contesto (punto 3)
La riga sopra la scheda (`Allena.tsx:426`) oggi ripete il titolo della sessione («Ripasso del giorno»), già noto.
Proposta: per le domande di lezione **«Unità N · titolo della lezione»** (es. «Unità 3 · Polibio e la costituzione
mista»), con il titolo della sessione solo nella schermata finale; per il glossario diretto **«Glossario · Unità N ·
titolo dell'unità»** (dà il periodo: «Chi era Trebazio Testa?» con «Unità 9 · Il giurista e il principe»). Non
regala la risposta: il titolo della lezione contiene la risposta nell'1–3% delle multiple/completa misurate (vedi § 1).
**Non** aggiungere contesto alle schede inverse (lo vieta già il commento in `inverse.ts`: il titolo suggerirebbe il
termine) né alle «Quando si colloca…?» della cronologia (il titolo dell'unità, es. «L'età regia», indica già il periodo).
Non serve un campo «periodo» nuovo: il contesto vero lo danno le domande riscritte dall'altro agente; l'app aggiunge
solo l'unità.

---

## 4. Impostazione «Ripasso: essenziale / completo» (C)

Possibile forma: campo per materia in `Progresso` (`ripasso?: 'essenziale' | 'completo'`), in Progressi accanto a
«Domande nuove al giorno»; con «essenziale» il limite delle nuove vale solo per il rango 0 e le altre restano in attesa.

Rischi:
- campo nuovo nei progressi: validazione in `validaProgresso` (`backup-dati.ts:113`), fusione fra dispositivi in
  `migrazione.ts` (come `nuovePerGiorno`, riga 114), casi in `check-backup.mjs`; una scelta diversa su PC e telefono
  va risolta («vince la più recente» richiede anche una data);
- padronanza, stato della lezione («Padroneggiata»), conteggi in Allena e Progressi andrebbero ricalcolati sul solo
  essenziale, o diventerebbero incoerenti con quello che lo studente vede;
- chi la attiva dimentica di toglierla e scopre a ridosso dell'esame centinaia di domande mai viste;
- le verifiche iniziali di una lezione dovrebbero restare complete o no? Due regole in più da spiegare.

**Non la consiglio adesso.** L'ordine per gradi dà già «prima l'essenziale» a tutti, senza togliere nulla a chi vuole
il 30. Per chi ha poco tempo bastano strumenti senza stato: il filtro «Solo essenziali» nel quiz libero e nei punti
deboli, e l'indicatore «Essenziali viste X/Y» in Progressi. Se dopo qualche settimana Carlo la chiede ancora, la si fa
con il campo nel `Progresso` e tutti i punti sopra.

---

## 5. Passi di implementazione (D), in ordine

| # | Passo | File e funzioni | Difficoltà | Quando |
|---|---|---|---|---|
| 1 | Riserva di verifica senza facoltative dagli Originali | `views/LettoreTesto.tsx:107`: `nelProgramma(p, idx.domandePerLezione.get(l.id) ?? [])`; caso in `check-review-plan.mjs` | minima (1 riga + test) | subito |
| 2 | Etichetta di ruolo senza lista nuova: Esame / Programma / Approfondimento; via il chip `livello`; `aperta` → «Domanda orale» | `Domande.tsx:27-31`, nuovo `ChipRuolo`, `.chip-approfondimento` in `styles.css`, `types.ts:241`, `indice-cerca.mjs:65`, `Progressi.tsx:204`; legenda in `Allena.tsx:274` | bassa | subito |
| 3 | Contesto sopra la scheda: «Unità N · lezione», glossario con l'unità; niente per inverse e date | `Allena.tsx:426` | bassa | subito |
| 4 | Rango derivato e ordine per gradi (esame, voci di traccia, persone/opere in fondo) | `data.ts` (`vociTracce` nell'`Indice`), `srs.ts`: `rangoDomanda`, `ripassoDiOggi` (sort stabile per rango e `idx.lezioni`), `mescolaFamiglie` per gradi, spareggio delle scadute; `Allena.tsx` `sessioneRipasso` (verifiche per grado); test in `check-review-plan.mjs` | media | subito: funziona già con `esame` e con le voci di traccia; dà il grosso dell'effetto su Romano (79 voci di traccia prima, 62 persone/opere dopo) |
| 5 | Formato `essenziali` in `programma.json` | `sync-content.mjs` (~436), `validate-content.mjs`, `types.ts`, `CONTENUTI.md`, `check-domande.mjs` | bassa | subito (vuoto finché non c'è la rassegna) |
| 6 | Proposta calcolata per i revisori | `piani/strumenti/proposta-essenziali.mjs` (punteggio del § 1, per lezione) | bassa | prima della rassegna |
| 7 | **Rassegna** degli essenziali, un subagente per materia; prima Romano (Polibio e costituzione mista, istituti, evoluzioni) | `<Materia>/05 - Contenuti/programma.json`, resoconti in `piani/fase-domande-2/` | alta (lettura di ~800–1.400 domande per materia) | dopo i passi 4–6 |
| 8 | Strumenti senza stato: «Solo essenziali» nel quiz libero e nei punti deboli; «Essenziali viste X/Y» in Progressi; conteggi nella pagina della lezione | `Allena.tsx` (`pool`), `Progressi.tsx`, `Lezione.tsx` | bassa | dopo la rassegna |
| 9 | (Solo se richiesta) impostazione essenziale/completo | `store.ts`, `backup-dati.ts`, `migrazione.ts`, `Progressi.tsx`, `check-backup.mjs` | media-alta | non ora |
| 10 | (Opzionale) `vociEssenziali` per M-Z e SSG, che non hanno tracce | `programma.json`, `sync-content.mjs`, `rangoDomanda` | bassa + rassegna | dopo |

Per ogni passo: `validate-content` sulle materie toccate, poi (solo il coordinatore) sync, `npm run build`,
`npm run check:build`; prova a mano sulla porta 7101 con un progresso di prova (segnare una lezione di Romano
dell'unità 3 e controllare che la sessione si apra con Polibio e la costituzione mista).

**Che cosa vedrà Carlo dopo i passi 1–4** (senza rassegna): ogni scheda dice Programma / Approfondimento / Chiesta
all'esame; niente più «base/medio/avanzato»; sopra c'è unità e lezione; nel ripasso arrivano prima le tracce dei
docenti, le voci che i docenti chiedono e gli istituti, le persone e le opere del glossario per ultime. Dopo la
rassegna (passi 5–7) compare anche «Essenziale», e l'ordine distingue davvero il concetto grande dal dettaglio anche
dentro la lezione.
