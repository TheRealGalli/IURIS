# Riporto — Filosofia del diritto SSG (secondo passaggio, `filosofia-ssg`)

Letti: i tre resoconti dei blocchi (`filosofia-ssg-001-074`, `-075-149`, `-150-221`), i quattro resoconti delle unità
(`unita-ssg-a…d`) e `brief-unita.md`. Modificati: le unità u01–u04, u06–u09, u11–u18, `glossario.json`, `oltre-10.json`,
`schede-inverse.json`, il nuovo `oltre-52.json` e i tre blocchi in `lavoro/`. Ogni intervento sulle unità è annotato
in fondo al `noteRedazione` dell'unità («Riporto…» / «Secondo passaggio…»).

## 1. Errori riportati dagli Originali nelle unità

Nessuno degli errori segnalati dai rilettori era già stato corretto dai subagenti delle unità (alcuni erano ancora
nella forma sbagliata); nessuno è stato reintrodotto nei blocchi.

| Unità | Dove | Prima → dopo |
|---|---|---|
| u03 | sintesi u03-l2, puntiChiave, spiegazione u03-q062 | famiglie di fatto: aggiunto che oggi le convivenze di fatto sono disciplinate dalla l. 20 maggio 2016, n. 76 |
| u06 | sintesi u06-l1, definizione `john-l-austin` | «insegnò a Oxford nella seconda metà del Novecento» → (1911–1960) insegnò a Oxford fino alla morte; libro postumo 1962 |
| u07 | sintesi (Las Meninas, seconda lezione) | il pittore «che intravediamo nel riflesso dello specchio» → ritratto accanto alla tela; nello specchio il re e la regina |
| u07 | sintesi (Spinoza/Hobbes) | *homo homini lupus* accanto al *Leviatano* → formula di Plauto ripresa da Hobbes nella dedica del *De cive* (1642) |
| u08 | sintesi (tre punti) | Ross «anni Sessanta» → tra gli anni Cinquanta e Sessanta (*Diritto e giustizia* 1953, ed. inglese 1958) |
| u14 | sintesi, definizioni `friedrich-von-hayek` e `ordine-spontaneo`, u14-q004, u14-q049 | Hayek «padre della dottrina liberale» → tra i maggiori teorici del liberalismo del Novecento |
| u14 | sintesi, puntiChiave, definizione | Fiat «in Romania e Polonia» → Polonia (Tychy) e Serbia (Kragujevac); Fiat «oggi nel gruppo Stellantis»; Trump/Musk come fatto del novembre 2024 |
| u15 | tabella del frontespizio, puntiChiave | «nulla è al di sopra del Leviatano» → scritta «Non est potestas super terram quae comparetur ei» (Giobbe): nessun potere è pari al suo |
| u01, u02 | sintesi | fallacia con «premesse valide» e conclusione che «le contraddice» → premesse anche vere, conclusione che non ne discende |

## 2. Errori del testo IURIS segnalati dalle unità → blocchi

- p. 115 (Searle «allievo di Foucault»), p. 23, p. 33, p. 40, p. 9, p. 120 (Louvre), p. 122 (Hart), p. 133, p. 143,
  p. 145 (Honneth), p. 146 (Irti), p. 158: già corretti nei blocchi dal primo passaggio (verificato con grep).
- p. 88 (blocco 075-149): Gödel «amico di Kelsen» (non verificato) → «attivo nella stessa Vienna di Kelsen». Allineati
  anche u08 (sintesi, memoria, `kurt-godel`, u08-q013) e `schede-inverse.json`.
- p. 153: «nessun potere sta al di sopra del suo» → «nessun potere è paragonabile al suo» (*comparetur*).
- p. 91, p. 122: *Diritto e giustizia* «1958» → 1953 (danese), edizione inglese 1958.

## 3. Verifiche (dubbi aperti)

- **Fiat, p. 148**: la fonte dice «Romania e Polonia». In Romania non risulta uno stabilimento Fiat. Ho verificato in
  rete (novembre 2026: stampa Stellantis su Tychy, stampa di settore su Stellantis Serbia a Kragujevac, dove si produce
  la Grande Panda) che Fiat produce in Polonia e in Serbia. Ho tenuto «Polonia e Serbia» nel testo e nelle unità.
- **Tonga, p. 55**: lo studio non è identificabile. Non trovo nessuno studio su Tonga. La tesi «manca la promessa» è
  nota per gli Ilongot (M. Rosaldo, 1982), che però non sono ungheresi e non vivono a Tonga. Ho tolto il dettaglio
  «antropologi ungheresi» (testo p. 55 e u06): resta «uno studio antropologico ricordato a lezione».
- **«parità», p. 156**: la fonte dice proprio «la parità o la legittimità». È probabilmente una trascrizione errata, ma
  non si può ricostruire. Testo e u15 ora dicono solo «non è più la legittimità, ma l'efficienza».
- **Film, pp. 180–188**: identificati con certezza e aggiunti nel testo (p. 188) e in u17:
  - la serie Sky *Il Re* (2022), con Luca Zingaretti, l'interprete di Montalbano (la fonte dice «l'autore»);
  - *Ariaferma* (2021) di Leonardo Di Costanzo.

  Restano non identificati: il film di guerra di Kubrick, *Rivolta delle recluse*, *Rivolta al braccio della morte*,
  «il primo Bones» e *Il quinto potere* (p. 104).
- **Date verificate in rete**:
  - John Searle è morto il 17 settembre 2025 → 1932–2025 in u06 e nella premessa del glossario.
  - Amedeo G. Conte è 1934–2019, non «nato nel 1939» come scriveva unita-ssg-d → corretto in `noteRedazione` u18 e
    nella premessa del glossario.
  - L. M. Friedman: nessuna notizia di morte, resta «nato nel 1930».
- **Non risolti**:
  - le due formule di Radbruch (p. 38);
  - Habermas a p. 7;
  - Wittgenstein a p. 15;
  - Critical Legal Studies (il corso dice «anni Ottanta»).

  Restano come nei resoconti, con formulazione prudente.

## 4. Unione delle proposte

- **`oltre-52.json`** (file nuovo, segue lo schema dei nomi 40–51): contiene i 17 approfondimenti proposti, tutti su id
  esistenti nelle unità e senza doppioni negli `oltre` esistenti.
  - a: `circolo-di-vienna`, `paradosso-del-barbiere`, `il-problema-della-giustizia`, `ricerche-logiche`,
    `interpretazione-teleologica`.
  - b: `franco-cordero`, `storia-della-follia`, `dogmatica-giuridica`.
  - c: `contenuto-minimo-di-diritto-naturale`, `metro-campione`, `decidere-di-non-decidere`, `soft-power`, `rizoma`,
    `thomas-mathiesen`.
  - d: `codice-napoleone`, `negozio-simulato`, `dottrina-della-costituzione`.

  Ritocchi rispetto alle proposte:
  - il barbiere è «reso celebre» da Russell, non «proposto»;
  - il guerriero valoroso è «ricondotto dal corso a Husserl»; tolto il collegamento ricerche-logiche → guerriero-valoroso;
  - tolte le fonti senza URL e i due link a Wikipedia, che il validatore non accetta. I riferimenti bibliografici restano
    in `daSapere`.
- **`glossario.json`** (da 93 a 120 voci, in ordine alfabetico):
  - premesse più ricche per `kant` e `kelsen`, come proposto;
  - `domanda` per `caso-di-nordhausen`;
  - premessa per `amedeo-g-conte` (1934–2019) e per `john-searle` (1932–2025);
  - premessa per **tutte le 26 opere** che ne erano prive, tra cui le 7 proposte da unita-ssg-c. La premessa di
    *La condizione postmoderna* è corretta: il libro non ha «fatto nascere» il termine.

  Ora ogni persona e ogni opera ha la sua premessa. Per 17 opere la definizione cominciava ripetendo titolo, autore e
  anno: ho accorciato l'apertura della definizione, così premessa e definizione non si ripetono.
- **`oltre-10.json`**: date di Ross allineate (*Diritto e giustizia* 1953, in inglese 1958).

## 5. Coerenza tra le unità

- **Evento di Ross**: `ev-diritto-e-giustizia-ross` (u11) ora è 1953, con l'edizione inglese 1958 nella descrizione.
  Allineati anche la nota «Da sapere», la sintesi di u11 e la definizione di `il-concetto-di-diritto` (u12).
- **Doppione tolto**: `ev-hart-concetto-di-diritto` (u18), nuovo e uguale a `ev-concetto-di-diritto` (u11).
- **`ev-problema-della-giustizia`**: ora 1960 esatto, non più «approssimato».
- **Date**: date di eventi, unità e testo IURIS confrontate per una quarantina di opere (script): coincidono.
- **Id definiti in più unità** (`alf-ross`, `john-searle`, `analogia`, `governance`, `spettatore`, `pubblicizzabilita`,
  `norma-di-chiusura`): nessuna contraddizione tra le definizioni.
- **Id diversi da Filosofia A-L / M-Z** per la stessa persona o lo stesso concetto, tutti già in HEAD: non li ho
  cambiati, come vuole il vincolo. Li segnalo al coordinatore:

  | SSG | A-L / M-Z |
  |---|---|
  | `herbert-hart` | `hart` |
  | `edmund-husserl` | `husserl` |
  | `jean-jacques-rousseau` | `rousseau` |
  | `martin-heidegger` | `heidegger` (M-Z) |
  | `articolo-12-preleggi` | `art-12-preleggi` |
  | `muessen` | `mussen` |
  | `sintasseologica` | `validita-sintasseologica` |
  | `norma-costitutiva` | `regola-costitutiva` |

  Anche il nuovo `sintasseonomica` segue la convenzione SSG (`sintasseologica`), non quella di A-L.
- **Lunghezza delle sintesi**:
  - u13: ho aggiunto dal testo il titolo e la rivista dello scritto di Marx (1842), la disobbedienza civile di Cappato e
    l'anno di *Documentalità*.
  - u04: confrontata pagina per pagina con le pp. 33–43, è già completa.

  Le due unità restano poco sotto le 300 parole per pagina perché le pagine sono dense, non per contenuti mancanti.

## 6. Controlli

- `validate-content.mjs`: **0 errori** su u01–u20 e su tutti gli `oltre-*.json`, compreso `oltre-52.json`.
  - Avvisi (u06, u16–u19): pagine di voci condivise e la sintesi «corta» di u06-l1 (pp. 58–62 vuote). Erano già
    presenti prima di questo passaggio.
  - `glossario.json` e `schede-inverse.json` non sono file che il validatore controlla: JSON valido.
- `controlla-iuris.py` sui tre blocchi: **0 sequenze copiate**. A p. 153 il controllo ne aveva trovata una nuova,
  nata dal corsivo di *homo homini lupus*: ho riscritto la frase. Le altre segnalazioni sono le date delle lezioni,
  omesse di proposito.
- Titoli `###` e `##` non toccati. Non ho lanciato sync, build né commit.
