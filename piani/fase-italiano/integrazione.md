# Storia del diritto italiano — integrazione dei contenuti

Lavoro dell'integratore su `Storia del Diritto Italiano/05 - Contenuti/` (24 unità, `esame.json`, `glossario.json`).
Esito finale: `validate-content` **0 errori, 0 avvisi** su tutte le unità e su `esame.json`; `sync-content` senza
avvisi per la materia (nessun id citato e non definito, 56 tracce tutte con domanda); `check-domande` verde.

Attenzione: le unità sono state corrette **direttamente nei JSON**. I sorgenti compatti dei gruppi
(`piani/fase-italiano/lavoro-gN/`) non sono aggiornati: non rigenerare le unità da lì, o si perdono le correzioni.
Copia delle unità prima dell'integrazione: non in git (nella cartella temporanea della sessione).

## 1. Id uniformi

### Stesso concetto con id diversi (vecchio → nuovo, rinominato ovunque: concetti, `concetti` di lezioni, domande ed eventi, relazioni, mappe, `[[id|…]]`)

| Vecchio | Nuovo | Unità | Nota |
|---|---|---|---|
| `samuel-von-cocceius` | `samuel-von-cocceji` | u16 → u13 | nome «Samuel von Cocceji» |
| `diritto-intermedio` | `droit-intermediaire` | u28 → u14, u16 | tipo `periodo`, nome «Diritto intermedio (droit intermédiaire)» |
| `iura-propria` | `ius-proprium` | u05 → u09 | |
| `corporazioni-delle-arti` | `corporazioni` | u05 → u07, u13 | |
| `intendente` | `intendenti` | u13 → u10 | intendenti francesi e sabaudi: stessa figura |
| `leggi-fondamentali` | `leggi-fondamentali-del-regno` | u11 → u14 | |
| `notaio-medievale` | `notaio` | u05 → u09, u10 | |
| `ordonnances-di-luigi-xiv` | `ordonnances` | u13 → u10 | |
| `parlamento-di-parigi` | `parlements` | u10 → u14 | nome «Parlements (parlamenti francesi)» |
| `potere-di-banno` | `bannum` | u04 → u03 | |
| `supremo-tribunale-camerale` | `tribunale-camerale-imperiale` | u09 → u10 | |
| `abolizione-della-feudalita`, `legge-eversiva-della-feudalita` | `eversione-della-feudalita` | u16, u25 → u29 | la legge del 2 agosto 1806; tipo `norma` |
| `leggi-del-maggio-1808` | `riforma-giudiziaria-del-1808` | u25 → u29 | |
| `foro-ecclesiastico` | `privilegium-fori` | u19 → u01 | stesso privilegio, dal Teodosiano alle leggi Siccardi |
| `dominio-temporale-del-papa`, `monarchia-pontificia` | `stato-pontificio` | u03, u08 → u12 | tipo `luogo` |

I vecchi nomi sono rimasti come `alias`. Persone e fatti del Decennio francese (`giuseppe-bonaparte`,
`gioacchino-murat`, `napoleone-bonaparte`, `codice-napoleone`, `regno-delle-due-sicilie`, `decennio-francese`,
`ferdinando-i-delle-due-sicilie`…) avevano già lo stesso id in tutti i gruppi: nessun cambio.

### Stesso id per concetti diversi (separati)

| Id | Prima | Ora |
|---|---|---|
| `bill-of-rights` | u12 = Bill of Rights inglese (1689); u14 = primi dieci emendamenti americani (1791) | u14 → `bill-of-rights-americano` (anche l'evento → `ev-bill-of-rights-americano`) |
| `podesta` | u05, u07 = podestà del Comune medievale; u20 = podestà fascista (1926) | u20 → `podesta-fascista` |

### Eventi doppi

`ev-poitiers` → `ev-battaglia-di-poitiers`; `ev-dei-difetti-della-giurisprudenza` → `ev-difetti-della-giurisprudenza`;
`ev-colpo-di-stato-di-brumaio` → `ev-18-brumaio`; `ev-abolizione-della-feudalita`, `ev-legge-eversiva-della-feudalita` →
`ev-eversione-della-feudalita`; `ev-leggi-del-maggio-1808` → `ev-riforma-giudiziaria-del-1808`;
`ev-codex-iuris-canonici` → `ev-codice-di-diritto-canonico`; `ev-ordinanza-sulla-marina-del-1681` → `ev-ordonnance-marine`.
Tolti perché doppioni (concetti spostati sull'evento che resta): `ev-codice-napoleone-proprieta` (u04, in
`ev-codice-napoleone`), `ev-fine-potere-temporale` (u08, in `ev-breccia-di-porta-pia`), `ev-supremo-tribunale-camerale`
(u09, in `ev-dieta-di-worms`), `ev-concordato-del-1801` di u14 (resta quello di u16).

### Tipi, nomi e alias

- Le voci definite in più unità hanno ora lo stesso `nome` e `tipo` in tutte (il sync usa la prima definizione).
  Scelte: `sacro-romano-impero` e `stato-pontificio` → `luogo` (come i regni); `codex-theresianus` → `opera`
  (progetto mai entrato in vigore); `droit-intermediaire` → `periodo`; `notaio` → «Notaio».
- Alias che coincidevano con il nome di un'altra voce, tolti: «Federico II» (dal re di Prussia), «Medici» (da Luigi
  Medici), «Consiglio di Stato» (da quello napoletano), «stati generali» e «tre stati» (dai parlamenti medievali),
  «diritto naturale» (dal giusnaturalismo), «contratto sociale» (dal contrattualismo), «scuola di Bologna» (dai
  glossatori), «regalie» e «De regalibus» (dalla dieta di Roncaglia), «Worms», «codice», «interpretatio»,
  «instrumentum», «pubblica fede», «consiglio», «Consulta», «bartolismo», «vassi», «briganti», «tolleranza religiosa»,
  «personalità del diritto».

### Contraddizioni tra unità

Controllati anni e date ripetuti nelle definizioni delle voci comuni e nelle sintesi (Roncaglia, Worms, Costanza,
Legnano, Melfi, Rotari, Quierzy, Theresianus, Leopoldina, ALR, ABGB, Code civil e altri codici, Statuto, Moncalieri,
Congresso di Vienna, Acerbo, leggi fascistissime, Patti): coincidono. Le sole incoerenze erano gli id usati per due
cose diverse (sopra). Corretti anche: la spiegazione di `u19-q013`, che parlava di «appunti» allo studente, e due
secoli senza era nelle definizioni («secoli XVII e XVIII d.C.», «secoli XV e XVI d.C.» → Seicento e Settecento,
Quattro e Cinquecento), segnalati da `check-domande`.

## 2. Pagine 92 e 109

Regola: la pagina che apre un capitolo va all'unità di quel capitolo, che la tratta per intero.

- **p. 92** (inizio del cap. 12, riordino napoleonico) → **u16**. u14 ora 85–91, lezione u14-l3 90–91: la sezione «Il
  riordino napoleonico» è sostituita da un rinvio di due righe; i due dettagli che mancavano in u16-l1 (laurea dei
  giudici tranne i giudici di pace, prime riviste di giurisprudenza) sono stati aggiunti lì. Le domande u14-q039,
  q043, q047 sono passate a u16-l1 (u16-q050, q051, q052); tolte da u14 le voci `prefetto` e `banque-de-france` (pp. 92)
  e l'evento del Concordato, già in u16. Annotato in `noteRedazione` di u14.
- **p. 109** (inizio del cap. 15, elasticità dello Statuto e proclami di Moncalieri) → **u19**. u18 ora 104–108:
  la lezione u18-l3 (108–109) è confluita in u18-l2 (106–108) con le parti su tricolore e bilancio dello Statuto;
  le parti su Moncalieri erano già tutte in u19-l1, a cui ho aggiunto la frase sulla continuità del regime statutario.
  Domande: sei passate a u19-l1 (u18-q032, q033, q035, q037, q040, q041 → u19-q072…q077), due tolte perché doppioni
  di u19 (u18-q031, q039), le altre ricollegate a u18-l2; l'`ordina` u18-q043 senza la voce su Moncalieri. Gli eventi
  dei due proclami sono ora in u19. Annotato in `noteRedazione` di u18.

## 3. `esame.json`

Fonte unica `mastroberti` (Francesco Mastroberti; corsi `uniba-lmg-1-al`, `uniba-lmg-1-mz`, `uniba-ssg-1`), 56 tracce
`esame-mastroberti-01…56` con testo come in `tracce.md`. Tutte le tracce hanno lezioni, voci e una domanda aperta con
`"esame": ["mastroberti"]` (scelta come fa `domandeDellaTraccia`: aperte della fonte nelle lezioni della traccia, a
parità la più vicina per parole e voci). Non è servito aggiungere domande: i gruppi le avevano scritte tutte.

| NN | Traccia | Lezioni | Domanda collegata |
|---|---|---|---|
| 01 | Alciato | u10-l3 | u10-q048 |
| 02 | Umanesimo giuridico | u10-l3 | u10-q047 |
| 03 | Rivoluzione americana e costituzionalismo | u14-l1 | u14-q016 |
| 04 | Il feudo | u04-l1, u04-l2, u04-l4 | u04-q031 |
| 05 | Decretazione d'urgenza | u19-l4, u20-l2 | u19-q060 |
| 06 | Leggi germaniche | u02-l2 | u02-q028 |
| 07 | Legge Salica | u02-l2 | u02-q029 |
| 08 | Editto di Rotari | u03-l1 | u03-q017 |
| 09 | Glossa e glossatori | u05-l2, u05-l3 | u05-q033 |
| 10 | Accursio | u05-l3 | u05-q048 |
| 11 | Decretum Gratiani | u07-l1 | u07-q017 |
| 12 | Ius mercatorum | u07-l2 | u07-q036 |
| 13 | Il Regno delle Due Sicilie | u17-l1 | u17-q015 |
| 14 | Scuola di Orléans | u09-l1 | u09-q020 |
| 15 | Giovan Battista De Luca | u12-l3 | u12-q057 |
| 16 | Gian Vincenzo Gravina e l'Arcadia | u12-l3 | u12-q058 |
| 17 | Ludovico Antonio Muratori | u12-l3 | u12-q059 |
| 18 | La scuola di Salamanca e Bartolomé de Las Casas | u11-l1 | u11-q017 |
| 19 | Il Leviatano di Hobbes | u12-l3 | u12-q053 |
| 20 | Consilia sapientis pro veritate | u09-l2, u11-l1 | u09-q041, u11-q018 |
| 21 | La Restaurazione e lo Statuto albertino | u18-l1, u17-l1 | u18-q014 |
| 22 | Codificazione penale in Italia | u19-l4, u19-l2 | u19-q061 |
| 23 | La fase del «droit intermédiaire» | u16-l1, u14-l3 | u14-q052, u16-q014 |
| 24 | Differenze tra ALR e Code Napoléon | u16-l2 | u16-q029 |
| 25 | Problema dell'interpretazione del Code Napoléon | u16-l2 | u16-q030 |
| 26 | Fascismo e leggi fascistissime | u20-l2, u20-l1 | u20-q034 |
| 27 | Il caso di Carmina di Lucia | u23-l2, u23-l1 | u23-q028 |
| 28 | Gli usi civici | u25-l1, u25-l2 | u25-q015 |
| 29 | Giuseppe Capecelatro | u27-l1 | u27-q015 |
| 30 | Rapporti tra Regno delle Due Sicilie e Santa Sede | u27-l2 | u27-q032 |
| 31 | La Cassazione napoletana | u28-l1 | u28-q018 |
| 32 | Dibattimento pubblico e libero convincimento del giudice | u28-l3 | u28-q051 |
| 33 | Thomas Reid | u29-l3 | u29-q044 |
| 34 | Jacques Rambaud | u29-l4 | u29-q058 |
| 35 | Codice austriaco o prussiano | u13-l4, u17-l2 | u13-q064 |
| 36 | Cosa sai dirmi sui Longobardi | u03-l1 | u03-q016 |
| 37 | Cosa prevedeva l'editto di Rotari | u03-l1 | u03-q018 |
| 38 | Cosa fanno i Franchi | u03-l2 | u03-q032 |
| 39 | Cosa sono gli Stati Generali | u14-l2, u10-l2 | u14-q032 |
| 40 | Cos'è la questione romana | u19-l3 | u19-q044 |
| 41 | Il feudo | u04-l1, u04-l2, u04-l4 | u04-q015 |
| 42 | Scuola del commento | u09-l1 | u09-q021 |
| 43 | Differenza tra commentatori e glossatori | u09-l1 | u09-q022 |
| 44 | Graziano e lo sviluppo del Decretum | u07-l1 | u07-q018 |
| 45 | Cos'è il diritto canonico | u07-l1 | u07-q019 |
| 46 | Editto di Rotari | u03-l1 | u03-q017 |
| 47 | Fascismo | u20-l1, u20-l2 | u20-q018 |
| 48 | Codice prussiano | u13-l4, u16-l1 | u13-q063, u16-q015 |
| 49 | Scuola di Salamanca | u11-l1 | u11-q016 |
| 50 | Scuola di pensiero nel Seicento | u12-l3 | u12-q055 |
| 51 | Concetto di guerra giusta e giusnaturalismo | u12-l3, u11-l1 | u12-q056 |
| 52 | Scuola storica tedesca | u17-l1 | u17-q016 |
| 53 | Pandettistica | u17-l1 | u17-q017 |
| 54 | Che cos'è la marcia su Roma | u20-l1 | u20-q017 |
| 55 | Hobbes | u12-l3 | u12-q053, u12-q054 |
| 56 | Cosa c'è stato nel 1918: rivoluzione | u20-l1 | u20-q016 |

Le tracce doppie restano distinte e possono puntare alla stessa domanda (08 e 46) o a domande diverse della stessa
lezione (04 → u04-q031, 41 → u04-q015; 19 → u12-q053, 55 → u12-q053 e q054).

## 4. `glossario.json`

200 voci con `premessa`: tutte le **182 persone** («Giurista fiorentino (c. 1182 – c. 1263), …») e 18 voci la cui
definizione comincia dal contesto invece che da che cosa sono (`stato-pontificio`, `eversione-della-feudalita`,
`ius-proprium`, `notaio`, `parlements`, `brigantaggio`, `carte-di-franchigia`, `comitatus`, `consiglio-di-stato`,
`francia-moderna`, `giustizia-alta-e-bassa`, `giustizieri-e-camerari`, `guerra-per-la-terra`,
`politica-ecclesiastica-del-decennio`, `processo-informativo`, `contratto-feudale`, `grandi-tribunali`,
`fattualita-del-diritto`). Le opere cominciano già tutte con «Opera di…», «Codice…», «Raccolta…»: nessuna premessa.
Date di nascita e morte solo se certe; senza date le figure poco note o di identità incerta (Gaspare Capone,
Winspeare, Giuseppe Raffaelli, Romualdo Trifone, Giacinto Troyse, Giuseppe Carta, Martinangelo De Martino, Matteo De
Augustinis, Giovanni Curis, Manhès, Tommaso Briganti, Irnerio, Graziano…).

## 5. Misure

Calcolate sul corso generato (`public/content/storia-del-diritto-italiano/corso.json`; parole con `\w+`, relazioni per
voce = archi / voci, anni citati almeno due volte nelle sintesi).

| Misura | Obiettivo | Prima | Dopo |
|---|---|---|---|
| Voci | — | 822 | 807 |
| Definizione mediana (parole) | ≥ 60 | 78 | 80 |
| Definizioni sotto 40 parole | < 15% | 0% | 0% |
| Relazioni per voce | ≥ 2,0 | 1,59 | **2,09** (1.688 archi) |
| Voci citate in una lezione | ≥ 95% | 100% | 100% |
| Voci con almeno una domanda | ≥ 95% | 100% | 100% |
| Collegamenti ogni 100 parole di sintesi | ≥ 2 | 2,90 | 2,91 |
| Anni citati ≥ 2 volte senza evento | 0 | 9 (1317, 1770, 1772, 1800, 1853, 1866, 1904, 1913, 1933) | 0 |
| Eventi | — | 352 | 351 |
| Tracce d'esame con domanda | 56 | — (manca esame.json) | 56 |

- **Relazioni**: i gruppi contavano gli estremi (circa 2 per voce), non gli archi. Aggiunti 390 archi scelti tra le
  coppie di voci che già si citano: una voce che nella sua definizione collega l'altra, due voci collegate nella stessa
  frase di una sintesi, nello stesso evento o nella stessa domanda. Ho scartato a mano le coppie solo vicine per caso
  (stesso elenco o stessa tabella). Quasi tutti sono di tipo `collegato` senza etichetta; con tipo esplicito
  solo i casi sicuri (Montesquieu → separazione dei poteri, Irnerio → glossatori, Pothier → Code civil, Mussolini ↔
  Matteotti, Repubblica cisalpina → Regno d'Italia, persona → propria opera…). Voci con un solo arco: da 199 a 59;
  una sola voce resta senza archi.
- **Eventi nuovi** (date certe, dal testo): Clementinae 1317 (u07), edizione 1770 delle Regie Costituzioni (u13),
  riesame senza esito del caso Carmina 1772 (u23), commissione per il codice civile 1800 (u16), codice penale toscano
  1853, Veneto all'Italia e entrata in vigore del codice civile 1866, codice di procedura penale 1913 (u19), IRI 1933
  (u20), Rambaud in Italia 1903–1904 (u29).

## 6. Controlli

- `node studio/scripts/validate-content.mjs` su tutte le unità e su `esame.json`: 0 errori, 0 avvisi.
- `cd studio && node scripts/sync-content.mjs`: «Storia del diritto italiano: 24 unità, 69 lezioni, 171 pagine,
  807 concetti, 1197 domande», nessun avviso.
- `node scripts/check-domande.mjs`: **non richiede la build** (legge i `corso.json` del sync e carica i moduli di
  `src` con Vite in modalità middleware). Esito: verde per tutte le materie.
- Ambiente: `node_modules` ora contiene `@rollup/rollup-darwin-arm64`. Con il node x64 di `/usr/local/bin` (quello
  indicato in AGENTS.md) `check-domande` fallisce («Cannot find module @rollup/rollup-darwin-x64»); funziona con
  `/opt/homebrew/bin/node`. Va aggiornata la nota «Ambiente» di AGENTS.md (non l'ho toccata).

## Dubbi

- Le 390 relazioni aggiunte sono quasi tutte `collegato`: sono corrette ma poco espressive. Una revisione che dia
  tipo ed etichetta alle più importanti migliorerebbe la mappa.
- `intendenti` unisce gli intendenti francesi (u10) e quelli sabaudi di Vittorio Amedeo II (u13); `stato-pontificio`
  unisce origine del potere temporale (u03), monarchia pontificia medievale (u08) e Stato della Chiesa moderno (u12).
  Le tre definizioni restano come approfondimenti della stessa voce.
- Restano voci vicine ma distinte, volutamente: `concordato` (istituto) e `concordato-del-1801`; `consiglio-di-stato`
  e `consiglio-di-stato-del-regno-di-napoli`; `giudice-unico` (legge del 1912) e `giudice-monocratico`;
  `abolizione-del-regime-feudale` (Francia, 4 agosto 1789) ed `eversione-della-feudalita` (Napoli, 1806);
  `scuola-storica` e `scuola-storica-napoletana`; `liberta-religiosa` e `tolleranza-religiosa`.
- Il testo IURIS (p. 112) dice «Congresso di Vienna del 1814»: corretto ma incompleto (1814–1815); è materia
  dell'agente degli Originali.
- Le date nelle premesse sono di conoscenza comune (non dalle fonti del corso); dove non ero sicuro non le ho messe.
