# Economia politica · integrazione (stadio e)

Prima materia degli anni 2–5 portata nell'app: è servita anche da collaudo della strada (vedi «Modifiche all'app e
agli script»).

## Controllo d'ingresso
- Cancello `--stadio chiusura`: **VERDE**, 0 errori, 85 avvisi (gli stessi spiegati nel resoconto di chiusura:
  pochi eventi per unità in una materia teorica, mappe di u13–u15 sotto 50 nodi, tre lezioni con 19–22 domande).
  Rilanciato dopo le mie correzioni: ancora VERDE.
- Cartella `lavoro/testo-iuris/piani/` lasciata da uno scrittore (copia vecchia del resoconto g3, diversa da quella in
  `piani/fase-anni/resoconti/`): spostata fuori dal progetto, nello scratchpad della sessione.
- Dati personali: `grep` su `05 - Contenuti` e sul testo IURIS unito vuoto.

## Lettura a campione (u02-l2 e u13-l2 con le loro domande, contro le pp. 10–13 e 96–97)
Sintesi complete, esempi numerici corretti, domande autosufficienti, risposte piene. Corretto solo:
- u13-l2: due voci collegate due volte di fila (`[[istat|ISTAT]], l'[[istat|istituto…]]` e
  `[[prodotto-nazionale-lordo|…]] ([[prodotto-nazionale-lordo|PNL]])`): tolto il secondo collegamento.
- Eventi di tipo `periodo` usati male: `ev-marginalismo` (1871–1874) → `opera`; `ev-inflazione-2022` (senza
  `annoFine`, quindi **invisibile** in cronologia) → `altro`. Id invariati.

## Numeri della materia
15 unità, 38 lezioni, 110 pagine IURIS, 227 voci (148 con approfondimento), 600 domande, 26 eventi in cronologia
(28 nei file, 2 `minore`), 0 tracce d'esame (nessuna disponibile, niente `esame.json`), 499 relazioni.

## Originale
`economia-iuris-v1` (solo testo, `testoMarkdown`, 110 pagine, 784 blocchi, sha256 `1b9572c3…8252`), 38 sezioni, una
per lezione, tutte aperte da un titolo; **nessun confine ritoccato** (`check-confini-letture` pulito al primo colpo).
Misure: 248 titoli, 13 tabelle, 488 capoversi e 105 voci d'elenco, mediana 60 parole.

## Modifiche all'app e agli script (valgono per tutte le prossime materie)
- `src/lib/md.ts` (**difetto visibile**): le sintesi vanno a capo con un solo `\n` tra due capoversi; con
  `breaks: false` il Markdown le fondeva in un capoverso unico, e una riga di testo subito dopo una tabella finiva
  dentro la tabella come riga in più. Nuova `capoversi()`: un a capo singolo prima di una riga di testo diventa un
  capoverso (elenchi, tabelle, titoli, righe rientrate e codice restano come sono). Non tocca i blocchi degli Originali
  (`renderMd(…, { grezzo: true })` in `letture-client.ts` e `migrazione-segni.ts`, così ancore e segni non cambiano).
  Migliora anche il 1° anno (Storia del diritto italiano, Romano: elenchi con «•» e titoletti in grassetto fusi).
- `src/views/Cronologia.tsx`: un `periodo` senza `annoFine` spariva del tutto (ora è un evento come gli altri: c'era
  già `ev-decennio-francese` di Storia del diritto italiano); l'etichetta «Prima di Roma» era scritta per Romano e
  compariva sopra Adam Smith (1776): ora «Prima di Roma» solo se il primo periodo comincia entro il 753 a.C.,
  altrimenti «Prima del <anno>». `scripts/check-cronologia.mjs` allineato.
- `scripts/indice-cerca.mjs`, `check-estrazione-letture.mjs`, `validate-content.mjs`: toglievano come «tag HTML»
  tutto ciò che sta tra un `<` e un `>` («(X < Z) … (I > S)»): la ricerca perdeva parole delle formule e il controllo
  dell'estrazione falliva. Ora tolgono solo i tag veri.
- `scripts/check-estrazione-letture.mjs`: niente più elenchi a mano. Titolo in apertura di sezione per ogni documento
  `testoMarkdown` (eccezione storica: costituzionale, una sezione senza titolo); soglie IURIS predefinite per i
  documenti nuovi (titoli ≥ 1,5 per pagina, capoversi e voci ≥ 4 per pagina, mediana ≤ 80); copertura delle lezioni per
  ogni materia di `attese-originali.json`.
- `scripts/check-mappa-personale.mjs` (in `check:build`, non lanciato): avrebbe fallito con 8 testi
  (`assert … 7`) e non conosceva il corso delle materie nuove. Ora: i 7 testi del 1° anno più 2 materie nuove a
  rotazione sul giorno (il giro nel browser non cresce), corso preso dalla tabella delle materie.
- `scripts/sync-content.mjs`: (a) le date `minore`/`doppioneDi` elencate anche in `dateSecondarie` (come chiede
  `brief-chiusura.md`) davano l'avviso «date inesistenti»: ora sono accettate; (b) ogni sync cancellava
  `public/content/cerca` (non è una materia), e la ricerca nel server di sviluppo restava «non disponibile» fino alla
  build: ora la cartella resta.
- Già guidati dai dati, nessuna modifica: `check-originali`, `check-review-plan` (campione a rotazione), `check-corsi`,
  `attese-originali.json`, griglia delle materie, Cerca, Backup.

## Controlli passati
`sync-content` (le 7 materie pronte invariate nel manifest, economia entra con 15/38/110/227/600), `check-corsi`,
`check-domande`, `npm run build` (due volte), `check-norme --build`, `check:letture` intero (estrazione, confini,
letture, ordine segni, mappa geometrica, mappa corpus, selezione), `check:originali`, `check-review-plan`,
`check-statistiche`, `check-varianti`, `check-build`, `check-tour`, `check-graph-layout`, `check-cronologia`,
`gruppi-cronologia --controlla`, `check-migrazione`, `check-segni-migrati`. Non lanciati (browser pesanti, li fa il
coordinatore): `check:responsive`, `check:mappa`, `check:navigazione`, `check:cerca`, `check:backup`.
`cronologia-gruppi.json`: 4 gruppi nuovi di Economia registrati (da committare con i contenuti).

## Prova nel browser (porta 7101)
Classe A-L, griglia «Secondo anno»: Oggi, Percorso, lezioni u01-l1, u02-l2, u12-l2, u13-l1, u14-l2 (formule,
tabelle, collegamenti alle voci, «art. 81 Cost.» apre la Costituzione di Diritto costituzionale, «art. 127 TFUE» apre
la raccolta TFUE), mappa dell'unità 12, tre domande in Allena (multipla, flashcard, risposta), cronologia (26 eventi,
tutti sulla striscia dopo la correzione), Originale u01-l1 e u13-l1 (tabella con «X > Z», «I < S» giusta), Cerca
(trova il testo della tabella), Backup. A larghezza telefono: lezioni, tabelle (nessuna esce dallo schermo: al massimo
5 px di scorrimento interno in tre tabelle a tre colonne), Originale, Allena, menu e scelta della materia.
Norme: la materia non ha raccolte proprie (nessuna voce «Norme» nel menu, corretto).

## Difetti lasciati aperti
- Le formule nel testo vanno a capo sul segno («P = 10 / − q»): normale testo corrente, non corretto.
- Il Percorso (file di Carlo, non toccato) scrive «110 pagine di appunti» anche per un testo IURIS.

## Dubbi per Carlo
- Programma 2026/27 della prof.ssa De Felice non pubblicato; quello 2024/25 comprende AD-AS, bilancia dei pagamenti ed
  economia aperta, che il testo (lezioni del 2021) non tratta: servirebbe una fonte in più.
- Nessuna traccia d'esame disponibile (esame scritto, quesiti brevi e a scelta multipla).
- Tassi BCE fermi alla decisione di settembre 2026: da ricontrollare dopo quella del 17 dicembre 2026.
