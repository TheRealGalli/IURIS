# app-domande: «Togli dal programma di studio» e 50 domande nuove al giorno

## 1. Togli dal programma di studio

**Dove sta.** Nella scheda della domanda (`DomandaView` in `studio/src/views/Domande.tsx`), in fondo alla riga delle
etichette (tipo, livello, pagine, badge d'esame), allineato a destra: icona (cerchio con il meno) + «Togli dal programma»
(«Togli» sotto i 560 px). `aria-label` e `title` = «Togli dal programma di studio». Pulsante `btn-sm btn-ghost`: sul
touch è alto 44 px (regole già presenti in `responsive.css`), non si sovrappone al testo della domanda, che sta sotto.
Compare in ogni sessione dell'Allenamento (ripasso, quiz libero, schede inverse, cronologia, domande d'esame,
lezione/unità/voce/articolo/traccia), per ogni tipo di domanda, generate comprese.

**Che cosa succede.** Il tocco toglie la domanda (`togliDalProgramma`), la toglie dalla coda della sessione (anche le
sue ripetizioni) senza contare una risposta, e si passa subito alla successiva. Compare in basso un avviso per 7 s,
«Domanda tolta dal programma» con il pulsante **Annulla**, che la rimette nel programma e la riporta sullo schermo.
Se la sessione resta senza domande, si vede la fine della sessione («Fatto», con il rimando a Progressi), senza 0/0%.

**Dove si rimette.** In **Progressi**, sezione «Tolte dal programma (N)»: elenco (testo della domanda, tipo, lezione)
con «Rimetti» per ciascuna e «Rimetti tutte». Nell'Allenamento, accanto al numero di domande disponibili, il link
«N tolte dal programma» apre `/progressi?tolte=1` (sezione aperta e portata in vista).

**Da dove escono le tolte.** `domandeSbloccate` le esclude (quindi coda del ripasso, domande in scadenza, nuove,
`nuoveTotali`, `inAttesa`, contatore del menu, «da ripassare oggi»); `padronanza` le esclude (percentuali, livelli dei
concetti, stato delle lezioni, mappa, glossario, Oggi, Progressi per unità, Quadro); `prossimaScadenza` le salta;
la verifica iniziale di una lezione non le sceglie; pool e sessioni dirette dell'Allenamento le filtrano; una sessione
ripresa (anche da un altro dispositivo) le salta (`integraRipasso`, nuovo `senzaTolte`); «Per tipo di domanda» in
Progressi non conta le loro risposte; nella Lezione il chip «N domande» le esclude. Le domande introdotte oggi e poi
tolte restano nel conteggio del budget del giorno (sono state davvero fatte).
**Limite noto:** `Percorso.tsx` (da non toccare) mostra ancora il numero grezzo di domande per lezione; la padronanza
che mostra è già corretta perché passa da `padronanza`.

## Modello dei dati

`Progresso.fuoriProgramma?: Record<idDomanda, { fuori: boolean; quando: ISO }>` (in `store.ts`), per materia, nello
stesso archivio dei progressi. Id = id stabile della domanda (anche `glossario-inversa-…`, `cronologia-data-…`, ecc.).
Rimettere non cancella la voce: la lascia con `fuori: false` e la sua data, così fra due dispositivi vince la scelta
più recente. Carte FSRS ed esiti non si toccano mai: rimessa, la domanda riprende da dove era (anche in scadenza).
Funzioni: `fuoriProgramma(p, id)`, `domandeTolte(p)`, `togliDalProgramma(slug, id)`, `rimettiNelProgramma(slug, ids)`;
in `srs.ts` `nelProgramma(p, domande)`. Un progresso senza tolte non ha il campo (nessuna migrazione dei dati esistenti).

**Backup.** Il campo viaggia da solo nel backup completo e in quello di una materia; `validaProgresso` lo accetta
opzionale e controlla forma (`fuori` booleano, `quando` data valida). Backup vecchi senza campo: validi, nessun campo
creato. **Unione** (`fondi` in `migrazione.ts`, usata quando due progressi si fondono): unione delle chiavi, per chiave
vince il `quando` più recente (indipendente dall'ordine, idempotente). Le tabelle di migrazione rinominano anche
queste chiavi (`rinomina`). Nota: il ripristino di un backup, come per il resto dei dati, sostituisce i progressi
della materia (il giro PC → telefono → PC funziona perché ogni dispositivo parte dall'ultimo backup).

**Demo.** Le scritture passano da `archivio()`: durante la visita guidata vanno nell'archivio temporaneo
(verificato in `check-tour.mjs`).

## 2. Domande nuove al giorno: 50

`NUOVE_PER_GIORNO_DEFAULT = 50` (`store.ts`). `migraLimiteNuove`: i vecchi default 25 **e 35** passano a 50 se
`nuovePerGiornoPersonalizzato` non è vero; un valore scelto a mano (anche 25 o 35) resta. Progressi: opzioni
10, 15, 25, 35, 40, 50, 60, 100 (più il valore corrente se diverso). Aggiornati testo della visita guidata
(`tour-passi.ts`) e `README.md`.

## File toccati

`studio/src/lib/store.ts`, `srs.ts`, `backup-dati.ts`, `migrazione.ts`, `tour-passi.ts`;
`studio/src/views/Allena.tsx`, `Domande.tsx`, `Progressi.tsx`, `Lezione.tsx`; `studio/src/components/ui.tsx` (icona
`togli`); `studio/src/styles.css`; `README.md`; controlli `check-review-plan.mjs`, `check-statistiche.mjs`,
`check-backup.mjs`, `backup-dispositivi.mjs`, `check-tour.mjs`, `check-responsive.mjs`.

## Controlli aggiunti

- `check-review-plan`: default 50, migrazione di 25/35 non personalizzati, 25/35 scelti a mano restano; domanda tolta
  fuori da piano/scadute/nuove/verifiche/padronanza/`prossimaScadenza`, carta ed esito intatti; sessione ripresa senza
  tolte; rimessa rientra con la stessa carta; operazioni ripetute senza effetti. Corso reale: 50 al giorno.
- `check-statistiche`: livelli e totali senza le tolte, di nuovo uguali dopo averle rimesse.
- `check-backup`: tolte nel backup totale e di una materia; backup vecchi; forme sbagliate rifiutate senza scritture;
  unione tra dispositivi (vince la più recente, ordine indifferente, idempotente) e rinomina con tabella.
  Giro tra dispositivi: sul PC si tolgono due schede inverse (una dopo un «Annulla» di prova), sul telefono le tolte
  compaiono in Progressi e se ne rimette una, il PC riceve le scelte aggiornate.
- `check-tour`: togliere domande nella visita non tocca l'archivio personale.
- `check-responsive`: su tutti gli 11 dispositivi il pulsante sta nella scheda, a destra, ≥ 44×44, non copre il testo,
  nessuno sbordo; avviso dentro lo schermo con «Annulla» ≥ 44 px; Annulla rimette la domanda e la riporta sullo schermo.

## Esito

- `npx tsc --noEmit -p .`: verde. `npm run build`: verde al primo giro; alle prove finali il **sync** si ferma su un
  contenuto di Diritto romano in riscrittura da un altro subagente (`schede-inverse.json`, scheda `bona-fides`: «la
  definizione contiene già la risposta "pistis"»), errore che persiste dopo l'attesa; non l'ho toccato. `tsc` + `vite build`
  (senza sync) verdi. `check-review-plan`, `check-statistiche`, `check-tour`: verdi.
- Il nuovo controllo di `check-responsive` ha trovato due difetti, corretti: l'avviso con «Annulla» durante
  l'animazione d'entrata usciva a destra sui telefoni (`.toast` centrato con `translateX`, annullato dal `transform`
  dell'animazione: ora centrato con `left/right` e `margin: auto`); un campo di «Completa» con risposta lunga
  sbordava su iPhone SE (`.cloze-input` ora con `max-width: 100%`).
- `check-domande` (dentro `check:review`) segnala 1 problema di **contenuto** non mio:
  `diritto-romano/glossario-diretta-annalisti` («Chi…?» solo per le persone), da Diritto romano in riscrittura.
- **Browser di Playwright non installati** su questo Mac (`~/Library/Caches/ms-playwright` assente): `check:backup`
  (giro), `check:responsive`, `check:navigazione` falliscono all'avvio con «esegui npx playwright install chromium
  webkit». Installarli è un download: lo deve autorizzare Carlo. Li ho fatti girare sostituendo Chromium e WebKit con
  il Chrome di sistema (preload solo nella scratchpad, nessuna modifica al progetto): `check:backup` completo verde
  (18 scenari + 8 passi del giro); `check:responsive` verde (2509 controlli su 11 dispositivi, dopo le due correzioni
  sotto); `check:navigazione` verde (402 controlli). Da rifare con i veri WebKit/Chromium di Playwright dopo
  l'installazione.
- Schermate (Chrome di sistema; PC 1366×860, iPad Pro 11, iPhone 15 Pro; chiaro e scuro): domanda con pulsante,
  avviso con Annulla, Progressi con l'elenco, link nell'Allenamento — nella scratchpad della sessione,
  cartella `app-domande/schermate/`.

## Scelte e alternative scartate

- **Annulla immediato invece di conferma**: un tocco, nessuna finestra; l'errore si ripara subito o da Progressi.
- **Voce con data anche per «rimetti»** (tombstone) invece di un semplice elenco: senza data, l'unione fra dispositivi
  non saprebbe se vince il «togli» o il «rimetti».
- **Esclusione al centro** (`domandeSbloccate`, `padronanza`) invece che in ogni vista: coerenza automatica in tutte
  le statistiche, anche in `Percorso.tsx` che non si può modificare.
- **Non cancellare carte/esiti**: richiesto; la domanda rimessa riprende con la sua storia.
- **Posto per rimettere in Progressi** (non esiste un elenco Domande per materia); scartato un filtro nell'Allenamento,
  che sceglie sessioni e non gestisce elenchi.
