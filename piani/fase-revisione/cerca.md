# Cerca: ricerca generale nel corso (23 novembre 2026)

Richiesta di Carlo: sul desktop una voce «Cerca» vicino alla linea fra Studio e Backup, per trovare una parola o una
frase in tutte le materie del corso scelto. Subagente `cerca`, solo nel worktree, nessun commit.

## Dove sta e come si apre

- **Desktop**: pulsante «Cerca ⌘K» (Ctrl K fuori da Mac) nel piede fisso della barra laterale, **subito sopra la
  linea** che separa Studio da Backup; poi Backup completo e Demo, come prima. Resta nello stesso punto cambiando
  pagina o materia.
- **Telefono / iPad**: la lente in alto a destra (che prima apriva la vecchia «palette» della sola materia aperta) apre
  ora la ricerca generale, a tutto schermo, con il pulsante ✕.
- **Tastiera**: ⌘K / Ctrl+K (apre e chiude), `/` fuori dai campi di testo; Esc chiude; ↑/↓ scelgono, Invio apre;
  Tab resta nella finestra (campo e ✕). Il cursore è già nel campo. Durante la Demo la ricerca non si apre.
- ARIA: `role="dialog"` con `aria-modal`, campo `role="combobox"` con `aria-activedescendant`, elenco `listbox`
  con gruppi (materia → tipo) e opzioni; stato in `role="status"`; campo a 16 px sul telefono (niente zoom di iOS).
- La vecchia `components/Palette.tsx` (solo materia aperta) è stata tolta.

Per far stare «Cerca» senza che Studio debba scorrere da 720 px: la barra compatta vale ora fino a **920 px** di
altezza (prima 800) e lì sono un po' più strette voci (4 px invece di 5) e margini; nelle finestre compatte si
nasconde la riga «studio del diritto» sotto il marchio; fra 921 e 960 px lo spazio fra i blocchi passa da 18 a 14 px.
Misure: tutte le sezioni visibili da **705 px** in su (margine 15 px a 720, con nove sezioni del privato).

## Che cosa indicizza

Per ogni materia del corso scelto (prima quella aperta):

| Tipo | Contenuto | Dove porta |
|---|---|---|
| Lezioni | unità (titolo, capitolo, abstract) e lezioni (titolo, sintesi, punti chiave, «memoria») | `/lezione/id`; unità → `/percorso?u=id` con il titolo dell'unità illuminato |
| Glossario | voci (nome, latino, alias, breve, definizione), approfondimenti e «oltre gli appunti» | `/concetto/id` |
| Originali | ogni blocco di testo di ogni sezione di ogni documento, nell'ordine del catalogo | `/originali?doc&sezione&blocco`, al blocco |
| Domande | testo e risposta di ogni domanda (risposta, opzione giusta, spiegazioni, traccia e punti dell'aperta, elementi, coppie) e tracce d'esame | domanda: `/allena?domanda=id` (nuovo, una domanda sola); traccia: `/allena?traccia=id` |
| Cronologia | data, titolo, descrizione | `/cronologia?e=id` |
| Norme | Costituzione e tutto il Codice civile (preleggi comprese), testo dei commi | `/norme/<chiave>` |

Le domande generate a runtime (glossario, cronologia, schede inverse) non si indicizzano: ripetono voci ed eventi.

## Regole della ricerca

Maiuscole e accenti non contano (normalizzazione carattere per carattere, stessa lunghezza del testo: i frammenti
restano allineati). Ogni parola deve comparire **all'inizio** di una parola del testo: prima le parole intere, poi i
prefissi. Più parole = tutte presenti, con un premio se sono vicine e nell'ordine scritto («art 3» porta prima
all'art. 3 Cost.). Tra virgolette (anche «» o “”) = frase esatta. Parole di una lettera ignorate (le cifre no);
servono almeno due lettere. Punteggio: parole intere, parola nel titolo, titolo uguale alla ricerca, numero di
occorrenze; a parità, l'ordine dei contenuti. Testo pulito al build: `[[id|testo]]` diventa il testo visibile, niente
Markdown, HTML, `{{…}}` delle domande da completare.

Risultati raggruppati per materia (icona e colore della materia, «aperta», totale) e per tipo (icona, conteggio),
3 per gruppo e «Mostra altri 10 · ne restano N» (il worker ne manda 30 per gruppo, di più se si chiede). Ogni voce:
etichetta (Lezione, Unità, tipo di voce, Approfondimento, p. N, tipo di domanda, Traccia d'esame · prof. X, data,
Costituzione/Codice civile), titolo con la parola evidenziata, frammento di circa 200 caratteri attorno alla prima
occorrenza, riga sotto (unità e pagine, documento, lezione della domanda, rubrica dell'articolo).

## Indice: formato, dimensioni, caricamento

- `studio/scripts/indice-cerca.mjs` scrive `public/content/cerca/<slug>.json` (v1), agganciato a `predev` e `prebuild`
  dopo `sync-content` e `sync-letture`. Come il resto di `public/content` è generato al build e **non va in git**
  (già escluso da `.gitignore`); GitHub Pages lo pubblica con `dist`. Formato: `gruppi.<tipo>` = record
  `[etichetta, titolo, testo, sotto, destinazione]`; Originali `[documento, sezione, blocco, pagina, testo]` con
  tabelle `documenti` e `sezioni`; `generato` = `generatedAt` del corso (`check-build` controlla che coincidano).
- Dimensioni (JSON / gzip): costituzionale 4.134 / 1.181 kB, privato 5.255 / 1.485 kB (3.187 articoli del Codice),
  romano 3.111 / 983 kB, filosofia A-L 2.156 / 651 kB, filosofia SSG 2.367 / 696 kB, filosofia M-Z 1.911 / 571 kB.
  Per corso: A-L ≈ 4,3 MB compressi, M-Z ≈ 4,2 MB, SSG ≈ 4,3 MB. Generazione: 2,5 s.
- Nulla si scarica all'avvio (verificato): alla prima apertura di Cerca un **Web Worker** (`src/lib/cerca.worker.ts`)
  chiede gli indici di tutte le materie del corso insieme, prima quella aperta; ogni materia è cercabile appena
  arriva («Sto preparando la ricerca… 3 di 4 materie pronte», con i risultati di quelle già pronte). Gli indici restano
  in memoria per tutta la sessione. Se il Worker non parte, lo stesso motore gira nella pagina.
- Tempi (Node, 4 materie A-L): preparazione 156 ms; ricerca 18–60 ms («di», la peggiore, 55 ms); battitura 110 ms
  di pausa. Nel browser la risposta è immediata dopo il caricamento.

## Al punto esatto

Il clic (o Invio) chiude la ricerca, ricorda lo scorrimento (`ricordaScroll`) e: nella stessa materia `vai(to)`;
in un'altra materia lo stesso meccanismo dei rimandi fra materie di `App.tsx` (`scriviPref({materia})` e poi
`location.hash`), quindi valgono la protezione dalle risposte fuori ordine e il timbro della materia nella cronologia:
«indietro» riporta pagina, materia e punto. Poi `src/lib/evidenzia.ts` aspetta la pagina d'arrivo (anche il
caricamento del corso) e illumina le parole con la **CSS Custom Highlight API** (nessun nodo aggiunto: React, segni e
selezioni degli Originali non se ne accorgono), portando in vista la prima occorrenza fuori dai titoli; l'evidenza
sparisce al cambio di pagina. Originali: il lettore apre al blocco (`blocco=`), la parola si illumina nel blocco.
Cronologia e Norme scorrono da sé all'evento/articolo; lì si illumina solo dentro l'elemento. Senza Highlight API
(browser vecchi) si porta in vista senza colore. Nessuna modifica a `LettoreTesto.tsx`, `Originali.tsx`,
`letture*.ts` né all'ordine delle sezioni (si usa l'ordine del catalogo, qualunque sia).

## File toccati

Nuovi: `studio/scripts/indice-cerca.mjs`, `studio/scripts/check-cerca.mjs`, `studio/src/components/Cerca.tsx`,
`Cerca.css`, `studio/src/lib/cerca-motore.ts`, `cerca.worker.ts`, `cerca-client.ts`, `evidenzia.ts`.
Modificati: `studio/src/App.tsx` (voce nel piede, scorciatoie, lente, Cerca al posto della Palette),
`studio/src/styles.css` (piede, barra compatta fino a 920 px, `::highlight`), `studio/src/views/Allena.tsx`
(`?domanda=id`), `studio/src/components/GrigliaMaterie.tsx` (`iconaMateria` esportata), `studio/src/lib/tour-passi.ts`
(testo della tappa Glossario), `studio/package.json` (predev, prebuild, `check:cerca` in `check:build`),
`studio/scripts/check-build.mjs` (indici presenti e aggiornati), `studio/scripts/check-navigazione.mjs` (Cerca nel
piede a 600/720/900 px, fermo e sopra Backup; apertura con il cursore nel campo, Esc). Tolto
`studio/src/components/Palette.tsx`. `Percorso.tsx`, contenuti e `letture-src/` intatti.

## Controlli (da `studio`, Chrome di sistema al posto di Chromium/WebKit)

- `npx tsc --noEmit -p .` ✓ · `npm run build` ✓
- `node scripts/check-cerca.mjs` ✓ **131 controlli**: indice di 6 materie e 6 tipi (conteggi contro corso e catalogo,
  nessun marcatore), parola solo negli Originali di privato («abbandonarla», scelta dai dati) e solo nel glossario di
  romano («abbandoni»), «proprieta» → «proprietà», frase esatta e ordine, «norma» in ≥ 3 materie, prefisso,
  parola intera prima, «art 3» → art. 3 Cost., una lettera non cerca, tempi; nel browser: nessun indice prima
  dell'apertura, Ctrl+K e `/`, cursore nel campo, gruppi con la materia aperta prima, evidenze, «Mostra altri»,
  frecce, Invio su un risultato di un'altra materia → Originali di privato al blocco, in vista e illuminato, «indietro»
  → Percorso di romano, evidenza tolta; voce del glossario, domanda, lezione di costituzionale; Esc; telefono (lente,
  16 px, nessuno sbordo, tocco); nessun errore in console.
- `npm run check:navigazione` ✓ 496 controlli · `node scripts/check-tour.mjs` ✓ · `node scripts/check-build.mjs` ✓
- `npm run check:responsive` ✓ 2.506 controlli su 11 dispositivi, nessuno sbordo, campi a 16 px.
- Una prima versione di `check-cerca` era instabile: con una materia arrivata dopo, l'elenco mostrava per un attimo
  i risultati vecchi senza segnalarlo. Corretto nell'app (risultati attenuati finché la ricerca si rifà) e nel
  controllo (attende tutte le materie); poi sei esecuzioni consecutive verdi.

## Schermate

In `/private/tmp/claude-501/-Users-carlogalli-Desktop-IURIS--claude-worktrees-project-review-improvement-dcca8c/e42ad462-7b69-437d-be4b-bb5df844a83d/scratchpad/cerca/schermate/`:
`pc-chiaro-barra.png`, `pc-chiaro-vuota.png`, `pc-chiaro-risultati.png`, `pc-chiaro-arrivo-originali.png`,
`pc-chiaro-arrivo-lezione.png`, le stesse `pc-scuro-*.png`, `pc-basso-720.png`, `ipad-risultati.png`,
`ipad-orizzontale-risultati.png` (scuro), `telefono-risultati.png`, `telefono-scuro-risultati.png`.

## Limiti noti

- Primo caricamento di circa 4,3 MB compressi per corso (una volta per sessione; poi cache del service worker).
  Si potrebbe dimezzare togliendo le risposte delle domande o caricando il Codice civile a parte.
- Una frase che attraversa un collegamento nel testo reso (parte dentro `<a>`, parte fuori) si trova, ma nella
  pagina d'arrivo non si illumina (si illuminano solo occorrenze dentro un nodo di testo).
- Nessuna ricerca dentro le parole (solo inizio di parola): «fede» non trova «affidamento», per scelta.
- Nelle finestre desktop fra 801 e 920 px la barra laterale è ora quella compatta (riquadri delle materie più bassi).
- Il CI usa WebKit vero: le prove qui sono state fatte con Chrome al posto di WebKit.
