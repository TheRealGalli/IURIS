# Mappa personale dalle sottolineature: verifica (17 novembre 2026)

Subagente `mappa`. Richiesta di Carlo: controllare che il sistema che genera la mappa dai segni fatti negli Originali
sia ottimale, sui testi riletti e rigenerati oggi, e capire il fallimento intermittente di `check:mappa`.

## Come funziona (in breve)

1. **Sezioni con segni** (`letture-hooks.ts`, `useSezioniAnnotate`): si caricano solo le lezioni che hanno segni; prima
   quella aperta e le prime due, le altre a lotti dopo il primo disegno.
2. **Struttura del testo** (`strutturaBlocco`): dall'HTML del lettore si ricavano le unità (titoli `#…######`, capoversi,
   voci d'elenco annidate, ora anche righe di tabella) con gli stessi offset del `textContent` usati dalle ancore dei segni.
3. **Proiezione dei segni** (`proiettaSegnoTesto`, `ritrovaNellaSezione`): ogni segno si ritrova nel suo blocco; se il
   testo è cambiato si cerca la citazione (o il suo tratto più lungo, almeno sei parole) nella lezione; se non c'è più va
   in coda «Segni da ricollocare» (`daRicollocare`): nessun segno sparisce.
4. **Albero** (`alberoGeometrico`): pila per rango (titolo per livello, poi capoverso, poi voci); restano i nodi segnati e
   i loro antenati. I pezzi di ogni nodo sono il testo segnato con un contesto minimo (attacco in grassetto o 4 parole,
   «…» per i tratti lunghi non segnati); colore e tipo dal segno più recente su ogni tratto.
5. **Concetti** (`semanticaGeometrica`): i concetti del glossario nominati per esteso da ogni nodo (chip, al più 3);
   archi «torna: concetto» per lo stesso concetto in punti lontani e archi per le relazioni del glossario confermate
   (domanda che unisce i due concetti, o stessa unità/lezione); al più 9 per lezione, prima quelle gerarchiche.
6. **Disegno** (`MappaGeometrica.tsx`, `fasceGeometriche`): fasce per `#`/`##`, gruppi per `###`, schede in riga (4, 2 sul
   telefono), capoverso che introduce un elenco con le voci accanto; collegamenti spenti di base, accesi al passaggio o al
   tocco; etichette posate fuori dalle schede (`posaEtichetta`); misure una volta per layout.

## Casi provati

Script nella scratchpad del subagente (`mappa/studente.mjs`, `mappa/visivo.mjs`, `mappa/sonda-pannello.mjs`), sulla
build di oggi, per tutte e sei le materie. Segni «da studente» generati sul testo attuale:

- lezione più lunga di ogni testo segnata fitta: parole in grassetto (1–2 per capoverso), definizioni intere, tutte le
  voci degli elenchi, segni che cominciano a metà di un grassetto e finiscono dopo, titoli sottolineati, un tratto
  evidenziato in giallo e in parte sottolineato in rosa;
- una lezione «leggera» con due soli segni;
- una cella/riga in ogni tabella (costituzionale 6, romano 2, privato 2, filosofia A-L 1);
- un segno a cavallo di due pagine (due ancore);
- tre segni «da verificare» per lezione in tre lezioni: offset spostati e contesto cambiato, una parola rettificata,
  frase sparita.

In tutto 724 segni (130 costituzionale, 96 romano, 224 privato, 75 filosofia M-Z, 101 SSG, 98 filosofia A-L); privato ha
una lezione con 169 parti segnate. Controlli sulla struttura: tutti i segni presenti, nessun nodo vuoto o doppio, ordine
dei nodi = ordine del testo, ogni nodo sotto l'ultimo titolo che lo precede, schede = parti segnate, nessun titolo
dentro una riga di schede, semantica sotto gli 80 ms per lezione. Nel browser (Chromium PC 1366×860, WebKit iPad Pro 11
e iPhone 16; 90 lezioni-configurazione): schede quante le parti segnate, nessuna scheda sovrapposta, vuota o fuori dal
disegno, nessuna freccia di base, «Mostra tutti» con tutte le frecce e nessuna etichetta sopra schede o altre etichette,
nessun errore in pagina. I testi nuovi non hanno salti di livello nei titoli né capoversi-titolo in grassetto.

Esito: struttura, ordine, gerarchia e segni «da verificare» corretti in tutte le materie (le due filosofie riscritte e
Romano comprese). Due difetti veri, sotto.

## Difetti trovati e corretti

1. **Tabelle illeggibili nella scheda.** Una tabella era un unico «capoverso»: segnando una riga, la scheda mostrava come
   contesto le celle dell'intestazione fuse con la riga («… chiede Effetto tipico Cronologico Una norma…»), e due righe
   segnate finivano nella stessa scheda. Ora l'intestazione è un capoverso e ogni riga una voce sotto di essa: la riga
   segnata ha la sua scheda («Cronologico Una norma successiva sostituisce la precedente?»), sotto l'intestazione
   «Criterio · Che cosa chiede · Effetto tipico».
   `studio/src/lib/mappa-geometrica.ts`, `strutturaBlocco` (ramo `TABLE`, righe 73–82). Offset invariati: i segni salvati
   non cambiano.
2. **Pagina sbagliata e ordine dei segni da ricollocare.** In coda «Segni da ricollocare» ogni scheda mostrava l'ultima
   pagina della lezione (es. p. 16 per un segno fatto a p. 15), e i segni stavano nell'ordine in cui erano salvati.
   Ora ogni scheda porta la pagina in cui il segno era stato fatto (la prima delle sue pagine dentro la lezione) e la
   coda è in ordine di pagina (stabile).
   `studio/src/lib/mappa-geometrica.ts`, `daRicollocare` (righe 89–105); `studio/src/lib/letture-hooks.ts`, righe 145 e 153–154.

## Controlli aggiunti

- `scripts/check-mappa-geometrica.mjs`: scenario «tabella» (intestazione + righe come voci, offset uguali al testo del
  blocco, riga segnata senza le celle delle altre righe, sotto l'intestazione); scenario sulle pagine e sull'ordine dei
  segni da ricollocare. Ora 12 scenari.
- `scripts/check-mappa-corpus.mjs` verifica già che ogni unità segnata per intero compaia per intero nel suo nodo: copre
  anche le righe di tabella su tutto il corpus.
- `scripts/check-mappa-personale.mjs`: pannello del lettore misurato a mappa assestata e con le etichette (vedi sotto).

## Fallimento intermittente («ipad diritto-romano pannello: collegamenti accesi senza passaggio»)

**Causa: il test, non l'app.** Su iPad il controllo apriva il pannello della mappa con `click()` di Playwright, cioè
con il **mouse** (`pointerType: mouse`). Il puntatore restava fermo sul pulsante «Mappa personale», in basso; il foglio
della mappa si apre proprio lì sotto, e ~100 ms dopo WebKit, ridisegnando, manda un `mouseover` sulla scheda che ora sta
sotto il puntatore fermo: per l'app è un passaggio vero e accende i collegamenti di quella scheda (sonda: 0 archi al
primo fotogramma, 1 arco da 100 ms in poi). Il controllo misurava al primo fotogramma, quindi passava solo se arrivava
prima del `mouseover`; con la macchina carica la misura slittava e falliva. Con il dito l'app ignora questi passaggi
(`ultimoTocco`), con un mouse vero accenderli è il comportamento voluto: nessun difetto dell'app.

**Rimedio** (`check-mappa-personale.mjs`, pannello): su iPad i pulsanti del lettore si **toccano** (`tap()`), come col
dito; sul PC resta il clic. La misura si fa **dopo** che la mappa ha finito («Lettura…» sparito) e altri 500 ms, e
controlla anche che non ci siano etichette: il controllo è più severo di prima (prima un'accensione spuria arrivata
dopo il primo fotogramma passava inosservata).

## Proposte non applicate

- **Alias ambigui nel glossario** (utilità media): i chip e gli archi si basano sui nomi e sugli alias dei concetti; un
  alias come «Giuliano» o un nome di persona ripetuto da un privato omonimo (Romano u08-l5: «Fabio Antonino» e suo figlio
  Antonino) può agganciare un concetto al capoverso sbagliato. Nei casi provati gli archi erano pertinenti; servirebbe una
  rilettura degli alias brevi nei glossari (contenuti, non codice).
- **Celle della tabella separate nella scheda** (bassa): la riga mostra le celle separate da uno spazio; si potrebbe
  mostrare «Cronologico · Una norma…» con un separatore visivo (solo stile).
- **Gruppi con una o due schede affiancati** (media, già proposta il 12 novembre): con segni sparsi la mappa resta lunga.
- **Chip troncati sul telefono** (bassa): con due chip lunghi il secondo si taglia («Norma giuridi…»); si potrebbe
  mostrarne uno solo più il numero degli altri.
- **Archi lunghi in «Mostra tutti»** (bassa, estetica): un arco fra schede lontane attraversa le schede intermedie;
  si vede solo con «Mostra tutti».

## Esito dei controlli (da `studio/`)

- `npx tsc --noEmit -p .`: ok
- `npm run build`: ok
- `npm run check:letture`: ok (check-mappa-geometrica 12 scenari, check-mappa-corpus 11 controlli)
- `npm run check:mappa`: ok tre volte di seguito (952 controlli ciascuna); in più una volta solo iPad con tutti i core
  occupati da processi di carico (`yes`): ok (230 controlli)
- `npm run check:responsive`: ok (2454 controlli su 11 dispositivi, visita guidata compresa)
