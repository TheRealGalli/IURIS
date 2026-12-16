# Norme e codici per gli anni 2–5: analisi e prova di fattibilità

Scritto il 15 dicembre 2026. Nessuna modifica ad app e contenuti: le prove sono in
`/private/tmp/claude-501/s/439719576151/scratchpad` (script in `code/`, scaricati in `dl2/`; la cartella è temporanea:
gli script utili vanno ricopiati in `studio/scripts/` da chi fa il lavoro).

**Esito in una riga.** Normattiva funziona per tutti gli atti provati (37 URN verificati, l. 241/1990 intera in 2
richieste e 2,6 secondi, 146 articoli del codice penale in 148 richieste senza un errore); EUR-Lex respinge gli script
(sfida anti-bot) ma lo stesso testo si prende dal Cellar dell'Ufficio delle pubblicazioni UE, in una richiesta per
trattato. Lo script di oggi (`codice-normattiva.py`) però è cucito sul Codice civile: serve uno script generico
(bozza funzionante in scratchpad) e l'app va estesa, perché oggi conosce una sola raccolta per materia e due sole sigle.

## 1. Come funziona oggi

### Percorso dei dati

| Passo | Dove | Che cosa fa |
|---|---|---|
| Base del Codice civile | `studio/scripts/codice-civile.py` | scarica Wikisource (una pagina per titolo) in `Diritto Privato/00 - Appunti e fonti/codice-civile-wikisource/`, genera `norme.json` (indice dei 7 libri) e `norme/<libro>.json` |
| Allineamento | `studio/scripts/codice-normattiva.py` | `--scarica`: indice Normattiva + una pagina per articolo (3.212 file in `codice-civile-normattiva/`, 3 richieste in parallelo, pausa 0,25 s); `--confronta`/`--scrivi`: differenze in `05 - Contenuti/norme-aggiornamenti.json` (1,1 MB, campi `fonte`, `verificato`, `vigenteDal`, `nuovo`, `abrogato`, `precedente`); poi `codice-civile.py` rigenera i libri |
| Costituzione | `Diritto Costituzionale/05 - Contenuti/norme.json` | file unico da 94 kB, 17 gruppi, scritto a mano da Wikisource e controllato (non c'è uno script) |
| Sync | `studio/scripts/sync-content.mjs` righe 272–361 e 503–508 | legge **un solo** `norme.json` per materia; collega gli articoli a lezioni e domande che li citano; per gli atti lunghi mette in `corso.json` indice + articoli citati (`programma`) e pubblica i libri a parte |
| App | `src/views/Norme.tsx`, `src/lib/norme.ts`, `src/lib/articoli.ts`, `src/lib/types.ts` (`Norme`, `Articolo`) | voce di menu con il `nome` dell'atto (`App.tsx` righe 52–60), rotta `/norme/N` (`pN` preleggi, `dN` disposizioni transitorie) |
| Citazioni | `src/lib/letture-client.ts` (`collegaArticoli`, `collegaArticoliHtml`), `src/lib/materie-corso.ts` (`attiDelCorso`), `src/components/ConceptPop.tsx`, `App.tsx` riga 139 | «art. 3 Cost.» e «art. 1321 c.c.» diventano `a.ax` con `data-art`, e `data-materia` se l'atto sta in un'altra materia; scheda al passaggio del mouse, clic che cambia materia |
| Ricerca | `scripts/indice-cerca.mjs` righe 112–116, `check-cerca.mjs` | gli articoli entrano nell'indice di ricerca della materia |

### Formato (`studio/CONTENUTI.md`, «Testo di un atto»)

`{ nome, atto, sigla, aggiornamento, fonte{titolo,url}, gruppi[{titolo, articoli[{n, tema, commi[], abrogato?, modificato?, disposizione?, serie?, precedente?}]}] }`;
per gli atti lunghi `libri[{id, titolo, file}]` al posto di `gruppi`. `n` è una stringa («315-bis»).

### Controlli di allineamento

- Il confronto con Normattiva è lo script stesso (`--confronta` stampa uguali/diversi/assenti/abrogati); la data è nel
  campo `aggiornamento` («confrontato … il 2026-11-10»). **Non c'è un controllo in `check:build`** che verifichi il
  testo: `check-cerca` controlla solo che gli articoli siano nell'indice di ricerca.
- `validate-content.mjs` non conosce `norme.json`.

### Limiti di oggi

1. **Una raccolta per materia**: `corso.norme` è un oggetto solo; una sola voce di menu; `/norme/N` non dice di quale atto.
2. **Due atti noti in tutto**: `attiDelCorso` restituisce `{ costituzione, codice }` e li cerca per prefisso dello slug
   (`diritto-costituzionale*`, `diritto-privato*`). Una materia senza `norme.json` collega solo «Cost.» e «c.c.».
3. **Sigle riconosciute**: «Cost.» / «della Costituzione» e «c.c.» / «cod. civ.» / «codice civile» (più «disp. prel.» /
   «preleggi»). Tutto il resto è nella lista `ALTRO_ATTO` (c.p., TUE, TFUE, TUB, TUF, d.lgs., legge n., Statuto, CEDU…),
   che serve solo a **non** collegare. Limiti numerici fissi: Costituzione 1–139, Codice 1–2969.
4. **Regola del sync**: con `sigla: "c.c."` si collega solo ciò che ha la sigla; con qualunque altra sigla l'articolo
   «nudo» («art. 77») è dell'atto di casa. La scelta è `norme.sigla === 'c.c.'`, cablata.
5. **Suffissi**: l'app si ferma a `decies` (`SUFFISSO` in `letture-client.ts`, `SUFF` in `sync-content.mjs`). Nel codice
   penale esistono `undecies … sexiesdecies, septiesdecies, duodevicies, undevicies` (artt. 518-bis…518-undevicies) e la
   forma con il punto («416-bis.1», «648-ter.1», «270-quinquies.3»: 19 articoli). Oggi «art. 609-undecies c.p.»
   verrebbe letto come art. 609.
6. **Lo script Normattiva è specifico del c.c.**: percorsi fissi, `flagTipoArticolo=2`, etichette «art. N», pulizia
   dell'intestazione «CODICE CIVILE», confronto con una base Wikisource che per gli altri atti non esiste.

## 2. Che testi servono, materia per materia

Tutti gli URN sotto sono stati **aperti davvero** il 15 dicembre 2026 (una richiesta ciascuno): il numero è quello degli
articoli vigenti nell'indice di Normattiva (compresi bis/ter e, dove indicato, gli allegati). Si aprono con
`https://www.normattiva.it/uri-res/N2Ls?<urn>` (aggiungendo `!vig=2026-12-15` per fissare la data).
«Intero» = una sola richiesta con «visualizza atto intero»; «a pezzi» = un articolo per richiesta.

| Materia | Atto | URN (prefisso `urn:nir:stato:`) | Articoli | Come | Tutto o estratto | Citato come |
|---|---|---|---|---|---|---|
| Tutte | Costituzione | `costituzione:1947-12-27` | 139 + XVIII | intero | già nell'app (controllo incrociato utile) | Cost. |
| Commerciale, lavoro, famiglia, civile | Codice civile | `regio.decreto:1942-03-16;262` | 3.042 | — | **già nell'app**: nessuna copia, si cita quello di Diritto privato | c.c., cod. civ. |
| Commerciale | Codice della crisi | `decreto.legislativo:2019-01-12;14` | 415 | intero se sta sotto ~1 MB, altrimenti a pezzi | tutto | CCII, c.c.i.i., «codice della crisi» |
| | Legge fallimentare (r.d. 267/1942) | `regio.decreto:1942-03-16;267` (non provato) | ~270 | — | **no**: solo link e nota «sostituita dal CCII dal 15 luglio 2022» | l. fall., l.f. |
| | TUF | `decreto.legislativo:1998-02-24;58` | 575 | a pezzi (indice da 1,1 MB) | estratto (artt. citati: OPA, società quotate, abusi di mercato) | TUF, t.u.f. |
| | TUB | `decreto.legislativo:1993-09-01;385` | 389 | a pezzi | estratto | TUB, t.u.b. |
| | Responsabilità degli enti | `decreto.legislativo:2001-06-08;231` | 110 | intero | tutto (serve anche a penale) | d.lgs. 231/2001 |
| Lavoro e sindacale | Statuto dei lavoratori | `legge:1970-05-20;300` | 41 | intero | tutto | St. lav., l. 300/1970, «Statuto dei lavoratori» |
| | Contratti di lavoro | `decreto.legislativo:2015-06-15;81` | 66 | intero | tutto | d.lgs. 81/2015 |
| | Licenziamenti individuali | `legge:1966-07-15;604` | 14 | intero | tutto | l. 604/1966 |
| | Tutele crescenti | `decreto.legislativo:2015-03-04;23` | 12 | intero | tutto | d.lgs. 23/2015 |
| | Sciopero nei servizi essenziali | `legge:1990-06-12;146` | 23 | intero | tutto | l. 146/1990 |
| Penale I e II | Codice penale | `regio.decreto:1930-10-19;1398` | 1.001 | **a pezzi** (l'intero si tronca all'art. 528) | tutto, diviso in tre libri | c.p., cod. pen. |
| Procedura penale | Codice di procedura penale | `decreto.del.presidente.della.repubblica:1988-09-22;447` | 907 | a pezzi | tutto, per libri | c.p.p. |
| | Disp. att. c.p.p. | `decreto.legislativo:1989-07-28;271` | 325 | a pezzi | estratto | disp. att. c.p.p. |
| Procedura civile | Codice di procedura civile | `regio.decreto:1940-10-28;1443` | 1.056 | a pezzi | tutto, per libri | c.p.c., cod. proc. civ. |
| | Disp. att. c.p.c. | `regio.decreto:1941-12-18;1368` | 307 | a pezzi | estratto | disp. att. c.p.c. |
| Amministrativo | Procedimento amministrativo | `legge:1990-08-07;241` | 51 | intero (**provato**) | tutto | l. 241/1990, l. n. 241/1990, «legge sul procedimento» |
| | Codice del processo amministrativo | `decreto.legislativo:2010-07-02;104` | 139 (allegato 1) + 19 + 3 + 4 negli allegati 2–4 | intero | allegato 1 tutto; gli altri allegati no | c.p.a. |
| | Pubblico impiego | `decreto.legislativo:2001-03-30;165` | 106 | intero | tutto o estratto | d.lgs. 165/2001, TUPI |
| | Contratti pubblici | `decreto.legislativo:2023-03-31;36` | 233 + 324 negli allegati | intero o a pezzi | solo l'articolato (tipo 0), senza allegati | d.lgs. 36/2023, «codice dei contratti pubblici» |
| Tributario | Accertamento | `decreto.del.presidente.della.repubblica:1973-09-29;600` | 107 | intero o a pezzi | estratto | d.P.R. 600/1973 |
| | IVA | `decreto.del.presidente.della.repubblica:1972-10-26;633` | 172 | a pezzi | estratto | d.P.R. 633/1972 |
| | TUIR | `decreto.del.presidente.della.repubblica:1986-12-22;917` | 235 | a pezzi | estratto ampio | TUIR, t.u.i.r. |
| | Statuto del contribuente | `legge:2000-07-27;212` | 37 | intero | tutto | l. 212/2000, «Statuto del contribuente» |
| | Processo tributario | `decreto.legislativo:1992-12-31;546` | 94 | intero | tutto | d.lgs. 546/1992 |
| | Nuovi testi unici | `decreto.legislativo:2024-11-05;173` (sanzioni, 153), `…2024-11-05;174` (tributi erariali minori, 113), `…2024-11-14;175` (giustizia tributaria, 142), `…2025-03-24;33` (versamenti e riscossione, 246), `…2025-08-01;123` (registro e altri tributi indiretti, 205) | — | intero | **solo dopo aver controllato da quando si applicano** (vedi «Dubbi») | «TU sanzioni», «TU giustizia tributaria»… |
| Unione europea | TUE | Cellar `celex/12016M%2FTXT` | 55 | 1 richiesta (**provato**) | tutto | TUE |
| | TFUE | Cellar `celex/12016E%2FTXT` | 358 | 1 richiesta (**provato**) | tutto | TFUE |
| | Carta dei diritti fondamentali | Cellar `celex/12016P%2FTXT` | 54 | 1 richiesta (**provato**) | tutto | CDFUE, «Carta di Nizza», «Carta» |
| Internazionale | Diritto internazionale privato | `legge:1995-05-31;218` | 80 (molti abrogati) | intero | tutto | l. 218/1995 |
| | Carta ONU, Convenzione di Vienna 1969, CEDU | non hanno un testo italiano ufficiale su Normattiva articolo per articolo (sono allegati alle leggi di esecuzione: l. 848/1957, l. 112/1974, l. 848/1955). Traduzione italiana ufficiale della Confederazione svizzera su `fedlex.admin.ch` (RS 0.120, 0.111, 0.101); CEDU in italiano anche su `echr.coe.int` | 111 / 85 / 59 + protocolli | a mano o script dedicato (non provato) | estratto degli articoli citati, con la fonte dichiarata «traduzione non ufficiale» | «Carta ONU», «Conv. Vienna», CEDU |
| Ecclesiastico e canonico | Accordo di Villa Madama | `legge:1985-03-25;121` | 14 + protocollo addizionale (nell'allegato, tipo 1) | intero | tutto | «Accordo 1984», l. 121/1985 |
| | Enti e beni ecclesiastici | `legge:1985-05-20;222` | 75 | intero | estratto | l. 222/1985 |
| | Intese (Tavola valdese l. 449/1984, UCEI l. 101/1989…) | una legge per intesa | — | — | solo link o 2–3 intese citate negli appunti | «intesa», l. n./anno |
| | Codex iuris canonici 1983 | `https://www.vatican.va/archive/cod-iuris-canonici/cic_index_it.html` (non provato) | 1.752 canoni | — | **solo i canoni citati**: il testo è della Libreria Editrice Vaticana, non di pubblico dominio; riportare brevi estratti e il link | can., cann., CIC |
| Ordinamento giudiziario | r.d. 12/1941 | `regio.decreto:1941-01-30;12` | 339 | a pezzi | estratto | ord. giud. |
| | CSM | `legge:1958-03-24;195` | 53 | intero | tutto | l. 195/1958 |
| | Accesso e carriera | `decreto.legislativo:2006-04-05;160` | 74 | intero | estratto | d.lgs. 160/2006 |
| Famiglia | c.c. libro I | già nell'app | — | — | si cita quello di Diritto privato | c.c. |
| | Divorzio | `legge:1970-12-01;898` | 18 | intero | tutto | l. div., l. 898/1970 |
| | Adozione | `legge:1983-05-04;184` | 92 | intero | tutto o estratto | l. 184/1983 |
| | Unioni civili | `legge:2016-05-20;76` | **1 articolo, 69 commi** | intero | tutto; va diviso per commi («art. 1, comma 20») | l. 76/2016 |
| Costituzionale | Corte costituzionale | `legge:1953-03-11;87` | 53 | intero | tutto | l. 87/1953 |
| Comparato | Costituzioni straniere | nessuna fonte unica in italiano (il Conseil constitutionnel pubblica una traduzione italiana della Costituzione francese) | — | — | **niente raccolta**: citazioni brevi nelle lezioni e link ufficiali | — |

Regola pratica: **tutto il testo** per i codici e per le leggi brevi che sono l'oggetto del corso; **estratto** (gli
articoli citati negli appunti, trovati con una ricerca per sigla nei testi di `_fonti-anni/testo/`) per i testi unici
grandi e per le fonti di contorno. Un estratto usa lo stesso formato e dichiara in `aggiornamento` che è un estratto.

## 3. Prova reale (15 dicembre 2026, tra le 00:50 e le 01:10)

Richieste totali a Normattiva: circa 195 in venti minuti, in sequenza, con pause di 0,6–1,5 s; al Cellar 5; a EUR-Lex 2.
User-agent generico, nessun dato personale. Nessun blocco e nessun rallentamento da parte di Normattiva.

### Script

- `code/norme-normattiva.py` (bozza generica, adattata da `codice-normattiva.py` senza toccare l'originale):
  `norme-normattiva.py <urn> <cartella> --sigla … --nome … (--intero | --articoli [--da N --a M]) [--vig AAAA-MM-GG]`
  → `norme.json` nel formato dell'app, con i gruppi presi dall'albero dell'indice.
- `code/verifica-urn.py`: apre gli URN della tabella e conta gli articoli (esito in `dl2/urn/esito.json`).
- `code/trattati-ue.py`: dal file XHTML del Cellar agli articoli.

### Risultati

| Prova | Esito | Tempo |
|---|---|---|
| l. 241/1990, `--intero` | 51 articoli su 51 (20 con bis/ter…), capi I–VI come gruppi, commi numerati «1.», «1-bis.», 99 kB | 2 richieste, **2,6 s** |
| Codice penale, intero | **troncato**: 1,1 MB, si ferma all'art. 528 (687 blocchi su 1.001) — lo stesso limite che Carlo aveva visto sul c.c. | 10 s |
| Codice penale, `--articoli` 39–62 | 28 articoli su 28, nessun errore | 29 richieste, 24 s |
| Codice penale, `--articoli` 575–630 | 118 articoli su 118 (62 con suffisso, 9 abrogati), nessun errore | 119 richieste, 97 s (**0,8 s ad articolo**) |
| 37 URN della tabella | tutti risolti al primo colpo | 0,3–3,5 s l'uno |
| TFUE da EUR-Lex | **no**: HTTP 202, corpo vuoto, intestazione `x-amzn-waf-action: challenge` (sfida JavaScript anti-bot: non va aggirata) | — |
| TFUE dal Cellar (`http://publications.europa.eu/resource/celex/12016E%2FTXT`, `Accept: application/xhtml+xml`, `Accept-Language: it`) | 358 articoli su 358, 78 gruppi (parti/titoli/capi), 361 kB | 1 richiesta, 2,1 s |
| TUE e Carta dal Cellar | 55 su 55 e 54 su 54 (la Carta ha anche le rubriche) | 0,6 s e 0,3 s |

Stima per i codici interi, in sequenza con pausa: **c.p. ~14 minuti, c.p.c. ~15, c.p.p. ~13**; tutte le leggi «intere»
della tabella insieme, meno di 2 minuti. Se due agenti scaricano insieme da Normattiva conviene comunque **una sola
coda**, per non raddoppiare il carico.

### Problemi trovati (e come si risolvono)

1. **Sessione obbligatoria.** `caricaArticolo` senza il cookie della pagina dell'atto risponde **HTTP 500**. Lo script
   originale tiene l'indice in un file: se si riprende uno scarico in un secondo momento parte senza cookie. Rimedio
   (già nella bozza): una richiesta viva all'indice all'inizio di ogni esecuzione.
2. **«Atto intero» si tronca intorno a 1,1 MB.** Va bene per quasi tutte le leggi; per codici e testi unici grandi serve
   lo scarico a pezzi. Strategia mista consigliata: intero, poi si confronta con l'indice e si scaricano a pezzi solo gli
   articoli mancanti.
3. **Etichette dell'indice diverse da atto ad atto**: «art. 1» nei codici (allegato), «1», «2 bis» nelle leggi, e nel
   c.p. anche «art. 613-bis» e 19 articoli con il punto («art. 416 bis.1», «art. 648 ter.1», «art. 518.1»). La bozza
   oggi ne perde 22 su 1.004: la chiave va generalizzata a `N[-suffisso][.M]` (es. `416-bis.1`).
4. **`flagTipoArticolo` cambia**: 0 = articolato della legge; 1 = allegato (c.p., c.p.c., testi unici 2024–2025); 2 = c.c.
   e allegato 1 del c.p.a.; 3–9 = altri allegati (norme di attuazione, tabelle). Va scelto per atto (la bozza prende il
   tipo più numeroso; per il d.lgs. 36/2023 e il c.p.a. va indicato a mano).
5. **Due formati di pagina**: le leggi recenti hanno classi ordinate (`article-num-akn`, `article-heading-akn`,
   `art-comma-div-akn`), i codici storici testo libero in `attachment-just-text`. La bozza li legge entrambi.
6. **Rubriche**: tra parentesi negli articoli storici («(Difesa legittima)»), senza parentesi e su una riga a sé in
   quelli recenti del c.p. (7 su 118 sono finiti nel primo comma: serve l'euristica che `codice-normattiva.py` ha già).
   TUE e TFUE non hanno rubriche: `tema` va lasciato vuoto o scritto a mano per gli articoli principali; il «(ex articolo
   234 del TCE)» si può tenere come nota.
7. **Abrogati**: «ARTICOLO ABROGATO DALLA L. …» come unico testo (9 casi nel campione: va in `abrogato` con la nota in
   minuscolo), ma anche «COMMA ABROGATO…» dentro articoli vigenti (artt. 58, 599, 602 c.p.): la bozza li segna per errore
   come abrogati, la regola giusta è «abrogato solo se non resta altro testo».
8. **Suffissi lunghi**: `septiesdecies`, `duodevicies`, `undevicies` esistono davvero (art. 518 c.p.); vanno aggiunti agli
   elenchi di script e app (punto 5 dei limiti).
9. **Vigenza**: `!vig=2026-12-15` è accettato; ogni pagina d'articolo dà la data d'inizio vigenza (`artInizio`), utile per
   `vigenteDal`. Normattiva mostra il testo vigente, non dice se una disposizione è «applicabile da»: per i testi unici
   tributari va letto l'articolo finale.
10. **Albero dell'indice piatto**: riporta libro, titolo, capo e sezione come voci in fila («TITOLO TERZO», «CAPO II»,
    «Sezione 2A») e non sempre la prima suddivisione (manca «CAPO I» dove coincide con l'inizio del titolo): i gruppi
    «Libro › Titolo › Capo» vanno ricostruiti per rango, come fa `codice-civile.py` con `percorso`.
11. **Segni redazionali**: `((…))` per le modifiche e `(12)` per le note si tolgono (già fatto); la coda della pagina
    «atto intero» (data, firme, piè di pagina) va tagliata dopo l'ultimo articolo.
12. **Cellar**: nelle tabelle le lettere «a)» stanno in una cella separata dal testo: vanno unite (fatto in
    `trattati-ue.py`). La versione consolidata è quella del 2016 (GU C 202), tuttora il testo vigente dei trattati.
13. **Dimensioni**: un codice è 1,2–1,6 MB di JSON: serve il formato a `libri` (file per libro), come il Codice civile.

### Dubbi da sciogliere prima di pubblicare

- **Testi unici tributari**: esistono e sono su Normattiva, ma la data da cui si applicano è stata rinviata più volte;
  non l'ho verificata. Finché non è certa, per l'esame valgono d.lgs. 546/1992, d.P.R. 600/1973 ecc., con una nota
  «dal … confluirà nel testo unico …». Un eventuale testo unico IVA non è stato cercato.
- **Fedlex, echr.coe.int, vatican.va** non sono stati provati (nessuna richiesta fatta).
- La **Costituzione** dell'app viene da Wikisource: ora che Normattiva la dà intera (139 + XVIII), conviene un confronto
  automatico una tantum.

## 4. Che cosa estendere nell'app (proposta minima)

Idea: un **registro degli atti** unico per tutta l'app e una **biblioteca** di raccolte condivise; la materia dichiara
quali usa. Il Codice civile e la Costituzione restano dove sono, con gli stessi indirizzi, così segni e progressi non
cambiano.

### Contenuti

- Cartella nuova in radice **`Norme/<id-atto>/`** (es. `Norme/codice-penale/norme.json` + `norme/libro-i.json`…), stesso
  formato di oggi, più tre campi: `id`, `citazioni` (le forme con cui è citato: `["c.p.", "cod. pen.", "codice penale"]`)
  e `soloConSigla` (di norma `true`). In `.gitignore` le tre righe per `Norme/`.
- `materia.json` di ogni materia: `"norme": ["codice-penale", "costituzione"]` (la prima è quella «di casa», mostrata
  per prima). Le materie esistenti non cambiano: il loro `norme.json` vale come raccolta di casa.

### Script

| File | Modifica |
|---|---|
| `scripts/norme-normattiva.py` (nuovo, dalla bozza) | generico per URN; `--intero`/`--articoli`; scrive in `Norme/<id>/` e tiene le pagine in `Norme/<id>/fonte/` fuori da git |
| `scripts/sync-content.mjs` | (a) pubblica ogni raccolta in `public/content/_norme/<id>/` (indice + libri) e scrive `src/lib/atti.json` = registro `{id, nome, sigla, citazioni, articoli, dove}` dove `dove` è `_norme/<id>` oppure la materia che la ospita (c.c. → `diritto-privato`, Cost. → `diritto-costituzionale`); (b) la funzione `citati()` diventa per atto: per ogni raccolta della materia collega gli articoli citati **con una delle sue `citazioni`** (la regola «nudo = atto di casa» resta solo per la Costituzione in costituzionale); (c) `corso.normeAltre = [{id, nome, sigla, articoli, programma}]` accanto a `corso.norme`; (d) `SUFF` con tutti i suffissi e la forma `.N` |
| `scripts/validate-content.mjs` | controllo leggero di `norme.json` (campi, `n` unici, commi non vuoti) |
| `scripts/indice-cerca.mjs`, `check-cerca.mjs` | articoli delle raccolte dichiarate dalla materia, con indirizzo `/norme/<id>/<n>` |
| `scripts/check-norme.mjs` (nuovo, in `check:build`) | ogni `citazioni` è unica nel registro; ogni raccolta dichiarata esiste; nessun articolo doppio; le sigle usate nelle lezioni e non riconosciute vengono elencate (avviso) |

### App

| File | Modifica |
|---|---|
| `src/lib/types.ts` | `Norme` con `id?`, `citazioni?`; `Corso.normeAltre?` |
| `src/lib/materie-corso.ts` | `attiDelCorso` restituisce un elenco dal registro (`{id, slug o _norme, inCorso, re}`) invece di `{costituzione, codice}`; `costituzione` e `codice` restano come casi del registro (compatibilità con `__iurisAtti`) |
| `src/lib/letture-client.ts` | `collegaArticoli` guidata dal registro: dopo il numero cerca **la prima sigla nota** nei 48 caratteri seguenti («art. 15 disp. prel. c.c.» resta alle preleggi) e crea `a.ax` con `data-atto`; `ALTRO_ATTO` resta solo per ciò che non è nel registro; `SUFFISSO`/`NUMERO` estesi; via i limiti fissi 139 e 2969 (si usa `articoli` del registro) |
| `src/lib/articoli.ts` | `caricaArticolo(idx, chiave, materia?, atto?)`: se l'atto è in biblioteca legge `content/_norme/<id>/…` |
| `src/components/ConceptPop.tsx`, `App.tsx` (riga 139) | passano `data-atto`; il clic apre `/norme/<id>/<n>` **nella materia aperta** (niente cambio di materia per gli atti di biblioteca; resta per c.c. e Cost. ospitati in un'altra materia) |
| `src/views/Norme.tsx`, `App.tsx` (rotte e menu) | rotta `/norme/<id>/<n>` oltre a `/norme/<n>` (= raccolta di casa, come oggi); in testa alla vista una fila di etichette per scegliere la raccolta; voce di menu «Norme» quando sono più d'una |
| `src/views/Lezione.tsx`, `Allena.tsx`, `src/lib/norme.ts` | «Articoli della lezione» e allenamento per articolo raggruppati per atto |

Ordine consigliato: prima registro + `collegaArticoli` + scheda al passaggio del mouse (le citazioni funzionano subito,
anche senza la nuova vista), poi la vista con più raccolte, poi ricerca e allenamento.

Regole di scrittura per chi prepara le lezioni stanotte (valgono già ora, anche prima dell'estensione): **sempre la
sigla dopo il numero** («art. 52 c.p.», «art. 2082 c.c.», «art. 27 Cost.», «art. 21-octies l. 241/1990», «art. 267
TFUE»), suffissi con il trattino («612-bis», «416-bis.1»), una sola forma per atto scelta dalla colonna «Citato come».

## 5. Raccomandazione e ordine dei lavori per la notte

**Chi possiede che cosa.** Un solo agente «norme» possiede `Norme/`, `studio/scripts/norme-normattiva.py` e la coda
degli scarichi (una richiesta alla volta verso Normattiva). L'agente dell'app possiede `studio/src` e `sync-content.mjs`.
Gli agenti di materia **non scaricano niente**: scrivono le citazioni con la sigla e, se serve un atto che manca, lo
chiedono all'agente «norme». Le pagine scaricate stanno in `Norme/<id>/fonte/` (fuori da git).

1. **Subito (10 minuti)**: portare la bozza in `studio/scripts/norme-normattiva.py` sistemando i punti 3, 6, 7 e 10
   dell'elenco dei problemi; provarla su l. 241/1990 e su 30 articoli del c.p.
2. **Leggi intere, una richiesta l'una (2–3 minuti in tutto)**: l. 241/1990, Statuto dei lavoratori, d.lgs. 81/2015,
   l. 604/1966, d.lgs. 23/2015, l. 146/1990, c.p.a., l. 212/2000, d.lgs. 546/1992, l. 218/1995, l. 121/1985, l. 898/1970,
   l. 184/1983, l. 76/2016, l. 87/1953, l. 195/1958, d.lgs. 231/2001, d.lgs. 165/2001.
3. **Trattati UE dal Cellar (3 richieste)**: TUE, TFUE, Carta.
4. **Codici a pezzi, uno dopo l'altro (~45 minuti)**: codice penale, c.p.c., c.p.p.; poi Codice della crisi.
5. **Estratti** (dopo che gli agenti di materia hanno l'elenco degli articoli citati): TUIR, d.P.R. 600 e 633, TUF, TUB,
   ordinamento giudiziario, disposizioni di attuazione, d.lgs. 36/2023.
6. **A mano, con calma**: CEDU, Carta ONU, Convenzione di Vienna (estratti con fonte dichiarata), canoni del CIC citati,
   intese. Comparato: nessuna raccolta.
7. **App**: registro e citazioni (punto 4) in parallelo ai passi 2–4; vista con più raccolte quando almeno un codice è
   pronto. Poi `sync`, `build`, `check:build` del coordinatore.
8. **Prima di pubblicare**: controllo a campione di 20 articoli per atto contro Normattiva, data in `aggiornamento`,
   verifica dei testi unici tributari.
