# Testo IURIS e Originali per le materie nuove (analisi del 15 dicembre 2026)

Analisi in sola lettura di: `AGENTS.md` («Originali»), `piani/costituzionale-unica.md`, `piani/storia-diritto-italiano.md`,
`piani/ottimizzazione-originali.md`, `piani/strumenti/controlla-iuris.py`, i brief e i resoconti in `piani/fase-costituzionale/`,
`fase-romano/`, `fase-privato/`, `fase-filosofie/`, `fase-italiano/`, `studio/letture-src/`, `studio/src/lib/originali-catalogo.json`
e gli script `extract-letture.py`, `sezioni-letture.mjs`, `sposta-blocchi.mjs`, `sync-letture.mjs`, `check-confini-letture.mjs`,
`check-estrazione-letture.mjs`, `check-originali.mjs`. I numeri sono misurati sui file di oggi (parole = `[a-zà-ÿ0-9]+`).

## 1. Che cos'è il testo IURIS

### Stato di oggi

Tutte e sette le materie hanno **un solo Originale, ed è un testo IURIS**; nessun PDF è pubblicato
(`check-estrazione-letture.mjs` lo pretende: `originali.filter((d) => d.file).length === 0`).

| Documento | Pagine | Parole | Parole/pagina | Titoli `#` | Fonte (parole) | Rapporto | Gruppi di scrittura |
|---|---|---|---|---|---|---|---|
| `costituzionale-iuris-v1` | 267 | 144.950 | 543 | 1.297 | Martines 138.802 (+ Bin-Pitruzzella 93.864 integrato) | 1,04 sulla base · 0,62 sulla somma | 11 (g01–g11) |
| `privato-iuris-v1` | 238 | 157.501 | 662 | 945 | dispensa 151.390 | 1,04 | 11 (p01–p11) |
| `romano-iuris-v1` | 250 | 108.282 | 433 | 791 | appunti 108.985 su 223 pp (+ 27 pp nostre) | ≈ 0,9 | 10 (r01–r10) |
| `filosofia-al-iuris-v1` | 161 | 73.677 | 458 | 464 | tre fonti numerate di seguito | 0,9–1,3 (brief) | 7 (f01–f07) |
| `filosofia-mz-iuris-v1` | 132 | 48.838 | 370 | 259 | Barberis + Schauer | 0,9–1,3 | 6 (m01–m06) |
| `filosofia-ssg-iuris-v1` | 221 | 84.275 | 381 | 653 | sbobinature + Incampo | 0,7–1,3 | 10 (s01–s10) |
| `storia-italiano-iuris-v1` | 171 | 94.042 | 550 | 721 | `fonte.txt` 72.812 (+ lineamenti 46.229 e tempi 60.046 integrati) | 1,29 sulla base · 0,61 sulle 4 fonti (≈155.000) | 9 (g1–g9) |
| **Totale** | **1.440** | **≈ 706.000** | **490** | | | | **64** |

### Come è stato scritto (costituzionale, poi le altre)

- **Numerazione = quella della fonte di base.** Il testo è un unico file `=== pagina N ===`; la pagina N **riscrive con
  parole nostre la pagina N della fonte** («non è un riassunto»: stesso contenuto, stessa divisione, niente perso) e vi
  integra ciò che le altre fonti aggiungono sullo stesso tema. Così `pagine` di lezioni e domande restano valide e il
  controllo automatico può confrontare pagina con pagina. Per costituzionale la base era il riassunto Martines (267 pp)
  e l'integrazione il percorso A-L (capoversi «**Nel percorso A-L.**»). Per Storia del diritto italiano (materia nuova,
  è **il precedente da copiare**) si è prima costruita una `fonte.txt` numerata 1–171 concatenando le fonti di base, e
  un `extra.txt` con tutte le altre fonti per il controllo di originalità.
- **Gruppi.** Un subagente per blocco di capitoli, con pagine «possedute» (le pagine di confine assegnate a un gruppo
  solo): 18–32 pagine a testa, cioè **9.000–18.000 parole di testo** (italiano g1: 18 pp, 9.246 parole; costituzionale
  g01: 32 pp, ~17.800). Ognuno scrive `<Materia>/00 - Appunti e fonti/testo-iuris/gNN.txt` (fuori da git) e il resoconto
  `piani/fase-<materia>/gNN.md`. Per costituzionale e italiano lo stesso gruppo ha lavorato anche le unità delle sue pagine.
- **Regole di stile** (uguali in tutti i brief): testo da manuale, frasi complete; un titolo `### …` su riga a sé per
  ogni tema, `## Capitolo N · Titolo` a inizio capitolo, p. 1 = `## <Materia>` + due righe di presentazione;
  capoversi brevi (40–120 parole) separati da UNA riga vuota; elenchi con «• » (mai «- »), una voce per riga; tabelle
  Markdown per le distinzioni; grassetto solo sui termini chiave; latino e stranieri in `*corsivo*`; nessun `[[…]]`
  (i collegamenti li mette l'app); citazioni letterali solo tra «…»; secoli con l'era; niente diario di lezione, niente
  riferimenti alla fonte, ai suoi autori o ai suoi errori («la fonte dice…»: 17 note di questo tipo sono state tolte
  dal testo di costituzionale in verifica); diritto vigente scritto nel punto giusto (privato: «Fino al 2013…» in una frase).
- **Lunghezza:** 0,9–1,3 volte la pagina di partenza (fino a 2,0 dove si integra; 0,7 per le sbobinature); di norma
  450–750 parole per pagina.

### Che cosa controlla `controlla-iuris.py` (e che cosa no)

`/usr/bin/python3 piani/strumenti/controlla-iuris.py <file> --fonte=<fonte per pagina> --extra=<altre fonti>` (opzione `--json`).
Per ogni pagina N del testo, confrontata con la pagina N della fonte:

- **errore — originalità**: nessuna sequenza di **8 parole** uguale a `--fonte` o `--extra`, fuori dalle citazioni «…»
  (fino a 1.200 caratteri);
- **errore — completezza**: ogni articolo («art./artt. N»), anno 1600–2029, data a.C./d.C. e numero «N/AAAA» della
  pagina fonte compare nella pagina IURIS;
- **avviso — lunghezza** fuori da 0,8–2,2; **avviso — forma** («il professore», «a lezione», «oggi vediamo»…, righe «- »).

Esce con codice 1 se una pagina ha errori. **Limiti da conoscere:**

1. I percorsi predefiniti sono quelli di costituzionale: per ogni altra materia vanno passati **sempre** `--fonte` e `--extra`.
2. `--extra` è **un solo file**: più fonti vanno concatenate in un `extra.txt` (come per italiano). Un file senza righe
   `=== pagina N ===` viene letto come vuoto, e una pagina IURIS senza pagina fonte corrispondente passa senza controlli:
   il controllo può risultare «verde a vuoto».
3. Non controlla dati personali, non misura quanta parte del testo sta tra «…» (via di fuga), non vede la parafrasi
   stretta sotto le 8 parole, non conosce il manuale vero (abbiamo solo i riassunti).
4. Un anno sbagliato nella fonte e corretto da noi resta «errore»: si lascia e si spiega nel resoconto.

### Come è legato alle lezioni

- Le lezioni hanno `pagine: [da, a]` = pagine del testo IURIS. `sezioni-letture.mjs` crea **una sezione per lezione**
  (id della sezione = id della lezione; lezioni che iniziano sulla stessa pagina condividono la sezione, salvo `DIVISIONI`).
- I confini cadono a inizio pagina; i titoli spesso a metà pagina. `letture-src/confini-sezioni.json` sposta i primi
  blocchi di una sezione in coda alla precedente (chiave del documento), o gli ultimi in testa alla successiva (`avanti`),
  e `sposta-blocchi.mjs --scrivi` li applica. `check-estrazione-letture` pretende (per i documenti elencati) che **ogni
  sezione si apra con un titolo `##`/`###`**; `check-confini-letture` che nessuna cominci a metà frase/elenco o finisca con «:».
- Quanto lavoro di confini: costituzionale 78 sezioni ritoccate su 113 (unità preesistenti), Filosofia M-Z 37 su 58,
  privato 28 su 98, **italiano 10 su 70** (testo e unità scritti dallo stesso gruppo, lezioni tagliate sui titoli).

### Come entra nel catalogo

Voce in `studio/src/lib/originali-catalogo.json`, **senza `file`**:

```json
{ "id": "<breve>-iuris-v1", "materia": "<slug>", "titolo": "<Materia> · testo IURIS",
  "descrizione": "Testo scritto da IURIS sul programma di …: segue l'ordine del manuale di …, aggiornato al diritto vigente.",
  "testoFonte": "testi/<breve>-iuris.txt", "testoMarkdown": true, "pagine": N, "sha256": "<sha256 del .txt>" }
```

`testoFonte` punta a `studio/letture-src/testi/<breve>-iuris.txt` (in git, pubblico); `sha256` è l'impronta di quel file
(l'estrazione si rifiuta se non coincide); `testoMarkdown: true` fa un blocco per capoverso/titolo/tabella senza togliere
righe (funzione `markdown_blocks`), con id stabili `pNNN-bNNN` a cui si ancorano i segni di chi studia.

### Quanto lavoro è stato

- **Costituzionale** (12 novembre): 11 gruppi + 1 agente Originali + 1 verifica (25 pagine e 10 lezioni a campione) +
  coordinatore. Dai commit: piano alle 08:56, materia unica con testo alle 11:08 (≈ 2 h di orologio, in parallelo).
- **Romano, privato, filosofie** (stesso giorno): solo testo, unità già esistenti; brief «lavoro di circa 45–80 minuti»
  per gruppo di ~22 pagine; commit alle 12:04, 12:51 e 17:22.
- **Storia del diritto italiano** (30 novembre, materia nuova completa): 1 agente per i testi puliti, **9 gruppi Opus**
  (testo + unità), 1 integratore, 1 Originali, 2 verifiche di fedeltà, 2 per gli «oltre» ≈ 16 agenti. I nove `gN.txt`
  sono datati 18:30–18:50, il testo unito 19:24, il commit 20:56.
- Regola pratica che ne esce: **un gruppo = 18–24 pagine di fonte ≈ 10.000–13.000 parole di testo IURIS, più le 2–4
  unità di quelle pagine, in una sessione di circa un'ora**.

## 2. Procedura per una materia nuova

Legenda: **[S]** = subagente della materia, solo nelle sue cartelle (`<Materia>/`, `piani/fase-anni/<slug>/`);
**[C]** = solo il coordinatore (o un unico agente «Originali»), **una materia alla volta**, perché i file sono condivisi.

### Passi del subagente [S] (in parallelo tra materie, nessun file condiviso)

1. **Fonte numerata.** In `<Materia>/00 - Appunti e fonti/testo/`: `fonte.txt` (`=== pagina N ===`, 1…N, ossatura del
   testo: una o più fonti di base concatenate e rinumerate), `extra.txt` (tutte le altre fonti, anche loro con righe
   `=== pagina N ===`, numerazione qualsiasi). Intestazioni StuDocu/Docsity, nomi ed email già tolti; legature corrette.
   Tabella di concordanza capitolo → pagine nel brief della materia. Lettura comoda:
   `/usr/bin/python3 piani/strumenti/pagine.py "<Materia>/00 - Appunti e fonti/testo/fonte.txt" 9 15`.
2. **Gruppi**: blocchi di 18–24 pagine, pagine di confine assegnate a un solo gruppo, numeri di unità riservati per
   gruppo (schema di `piani/fase-italiano/brief.md`, da copiare cambiando nomi e tabella).
3. **Testo**: ogni gruppo scrive `<Materia>/00 - Appunti e fonti/testo-iuris/gN.txt` con tutte le sue pagine e ogni
   3–5 pagine lancia, fino a 0 errori:
   ```
   /usr/bin/python3 piani/strumenti/controlla-iuris.py "<Materia>/00 - Appunti e fonti/testo-iuris/gN.txt" \
     --fonte="<Materia>/00 - Appunti e fonti/testo/fonte.txt" --extra="<Materia>/00 - Appunti e fonti/testo/extra.txt"
   ```
   (se non c'è un `extra.txt`, `--extra` = lo stesso `fonte.txt`).
4. **Unità** delle stesse pagine, dopo il testo: `pagine` = pagine IURIS; ogni lezione **comincia su una pagina che si
   apre con un titolo `##`/`###`** (se serve, è il gruppo a mettere il titolo a inizio pagina) e non finisce con un
   capoverso che termina con «:». Validazione:
   `/opt/homebrew/bin/node studio/scripts/validate-content.mjs "<Materia>/05 - Contenuti/uNN.json"`.
5. **Regole in più, ricavate dagli script** (evitano correzioni a mano in `revisioni.json`):
   - ogni capoverso finisce con un segno di punteggiatura: una riga breve (≤ 12 parole) con iniziale maiuscola e senza
     punto finale viene trasformata in titolo da `formatta()` e fa fallire «titoli pubblicati = righe `#`» (è il motivo
     delle 8 voci `senzaRegole` di oggi: frasi spezzate tra due pagine → **mai spezzare una frase tra due pagine**);
   - nessun capoverso o voce d'elenco oltre **200 parole**; nessun capoverso che cominci con un numero di 1–2 cifre
     seguito da spazio («27 Stati…» diventerebbe una nota in apice) o con «> »;
   - nessuna «@», né «StuDocu», «scaricato da», «downloaded by» (il controllo d'estrazione fallisce); per prudenza anche «Docsity»;
   - righe `=== pagina N ===` esatte, tutte le pagine da 1 a N presenti (anche una pagina di solo titolo di parte).
6. **Unione** (coordinatore di materia, sempre nella sua cartella): concatena i `gN.txt` in ordine di pagina in
   `<Materia>/00 - Appunti e fonti/testo-iuris/<breve>-iuris.txt`, verifica 1…N senza buchi né doppioni, rilancia
   `controlla-iuris.py` sul file intero, fa i controlli del punto 3 di questa analisi (dati personali, quota di citazioni).
   Le **verifiche di fedeltà** e le correzioni al testo si fanno **qui, prima dell'estrazione**: dopo, ogni modifica al
   testo cambia lo `sha256` e può cambiare gli id dei blocchi (confini e revisioni da ricontrollare).
7. Facoltativo, sempre in cartella propria: proposta di glossario del lettore
   `piani/fase-anni/<slug>/glossario-lettore.json` (`[{ "id": "<concetto>", "etichette": ["…"] }]`), che il coordinatore
   copierà in `studio/letture-src/glossario-<slug>.json`. Senza glossario curato il lettore collega comunque i concetti
   delle lezioni (prima occorrenza per sezione).
8. Resoconto `piani/fase-anni/<slug>/gN.md`: pagine, parole, rapporto con la fonte, esito dei controlli, riferimenti
   «assenti» giustificati, pagine dove una lezione non può aprirsi con un titolo, dubbi.

### Passi del coordinatore [C] (in sequenza, una materia per volta)

Prerequisito: unità validate, `materia.json`, `.gitignore`, `corsi.ts` e `check-corsi.mjs` aggiornati, e
`cd studio && /opt/homebrew/bin/node scripts/sync-content.mjs` (crea `public/content/<slug>/corso.json`, che
`sezioni-letture` legge).

```
cd /Users/carlogalli/Desktop/IURIS/studio
cp "../<Materia>/00 - Appunti e fonti/testo-iuris/<breve>-iuris.txt" letture-src/testi/<breve>-iuris.txt
shasum -a 256 letture-src/testi/<breve>-iuris.txt          # → sha256 per il catalogo
# 1. aggiungere la voce in src/lib/originali-catalogo.json (schema al punto 1)
/usr/bin/python3 scripts/extract-letture.py --solo <breve>-iuris-v1
/opt/homebrew/bin/node scripts/sezioni-letture.mjs --scrivi --solo <breve>-iuris-v1
/opt/homebrew/bin/node scripts/sync-letture.mjs
/opt/homebrew/bin/node scripts/check-confini-letture.mjs
# 2. se servono: confini in letture-src/confini-sezioni.json, poi
/opt/homebrew/bin/node scripts/sposta-blocchi.mjs --scrivi && /opt/homebrew/bin/node scripts/sync-letture.mjs
# 3. aggiornare i controlli (sotto), poi
npm run check:letture && npm run check:originali && /opt/homebrew/bin/node scripts/check-review-plan.mjs
```

Note: `extract-letture.py` va lanciato con `/usr/bin/python3` (importa pypdf anche per i testi) e si rifiuta di
sovrascrivere `letture-src/<id>/*.md` (per rifare: cancellare la cartella o `--replace-base`). In `sezioni-letture.mjs`
ogni id vuole il suo `--solo` (`--solo a --solo b`); **mai senza `--solo`**: ricalcolerebbe i confini ritoccati a mano
degli altri documenti. `sync-letture.mjs` riscrive `public/letture/` e `src/lib/letture-catalogo.json` di **tutti** i documenti.

File condivisi toccati (ecco perché serve la sequenza):

| File | Che cosa cambia | Chi |
|---|---|---|
| `studio/letture-src/testi/<breve>-iuris.txt`, `studio/letture-src/<id>/`, `studio/public/letture/<id>/`, `glossario-<slug>.json` | file nuovi della materia | C |
| `studio/src/lib/originali-catalogo.json` | una voce in più | C |
| `studio/letture-src/catalogo.json`, `estrazione-verifica.json` | riscritti per intero da `extract-letture.py --solo` (leggi-modifica-scrivi: due estrazioni insieme si sovrascrivono) | C |
| `studio/letture-src/confini-sezioni.json` | chiave del documento, più le chiavi comuni `avanti`, `verificati`, `_nota` | C |
| `studio/letture-src/revisioni.json` | solo se un blocco va esentato (`senzaRegole`) | C |
| `studio/src/lib/letture-catalogo.json` | rigenerato da `sync-letture.mjs` | C |
| `studio/scripts/sezioni-letture.mjs` | `FONTE` solo se il documento copre le unità di una sola fonte; `DIVISIONI` se due lezioni partono dalla stessa pagina ma vogliono sezioni distinte; `APPENDICI`. Di norma **niente** (un testo unico copre tutte le unità) | C |
| `studio/scripts/check-estrazione-letture.mjs` | `docs.length` (oggi 7), `pages` (1440), `soloTesto` (7), elenco degli id le cui sezioni devono aprirsi con un titolo, `SOGLIE_IURIS` (confronto esatto delle chiavi: un documento IURIS senza soglie fa fallire), elenco delle materie per la copertura delle lezioni | C |
| `studio/scripts/check-originali.mjs` | una riga per materia («un solo originale, testo IURIS di N pagine, solo testo») | C |
| `studio/scripts/check-review-plan.mjs` (riga 720) | elenco degli slug | C |
| `.gitignore`, `studio/src/data/corsi.ts`, `check-corsi.mjs`, `README.md`, `INDICE.md` | come per ogni materia nuova | C |

**Consiglio per 30 materie:** prima della notte il coordinatore renda questi controlli guidati dai dati (numero di
documenti e somma delle pagine calcolati da `originali-catalogo.json`; soglie IURIS predefinite, per esempio titoli ≥ 1,5
per pagina, mediana ≤ 80, nessun capoverso oltre 200 parole; regola «ogni sezione si apre con un titolo» per tutti i
documenti `testoMarkdown`; elenco delle materie letto dal manifest). Altrimenti sono ~5 modifiche a mano per materia in tre
script, 150 in tutto, tutte in sequenza. Da provare presto anche `sync-letture.mjs` con molti documenti: a sette materie
ha già avuto bisogno di `--no-regexp-tier-up` per non esaurire la memoria delle espressioni regolari.

Una materia può entrare nell'app **senza** Originale (il controllo di copertura vale solo per le materie elencate):
se il tempo stringe, gli Originali si possono pubblicare a ondate dopo le unità.

## 3. Diritto d'autore e dati personali

Valutazione prudenziale, non un parere legale.

**Regole.**

1. Il testo IURIS è una **riscrittura nostra**: nessuna frase del riassunto né del manuale, salvo citazioni brevi tra «…».
   Tra «…» vanno soprattutto testi normativi e passi di fonti antiche (liberi); le citazioni d'autore restano brevi
   (una o due frasi) e attribuite.
2. **Mai PDF di terzi** in `studio/public/originali/` né in git; `_fonti-anni/` e `00 - Appunti e fonti/` restano fuori da
   git (lo sono già). Nel catalogo mai `file`, solo `testoFonte`.
3. **Mai nomi o email** di chi ha caricato, scaricato o scritto il riassunto; nel testo e nella `descrizione` si nominano
   solo il manuale di riferimento del programma («sul programma del manuale di …») e, se serve, il docente.
4. Niente riferimenti alla fonte nel testo («il riassunto», «la dispensa», «la fonte indica»).
5. Limite reale: riscrivere **pagina per pagina** conserva la selezione e l'ordine del riassunto (che a sua volta segue
   il manuale). Le nozioni giuridiche non sono di nessuno, ma struttura ed esempi originali sì. Conviene quindi: titoli
   nostri e ordine del **programma** più che del riassunto; più fonti integrate dove ci sono; articoli e sentenze
   verificati e aggiornati sul testo ufficiale; esempi rifatti; formule «caratteristiche» del manuale solo tra «…».
   Il brief delle filosofie diceva di «conservare le espressioni caratteristiche del docente o del manuale»: per le
   materie nuove va ristretto alle definizioni brevi tra virgolette.

**Verifica automatica: che cosa c'è e che cosa manca.**

| Controllo | Esiste? | Come |
|---|---|---|
| Nessuna sequenza di 8 parole uguale alle fonti | sì | `controlla-iuris.py` con `--fonte` e `--extra` (tutte le fonti, anche quelle non usate come base) |
| «@», StuDocu, «scaricato da», «downloaded by» nel testo pubblicato | sì | `check-estrazione-letture.mjs` (regex sul file `testoFonte`) |
| Docsity, «caricato da», nomi presenti nelle intestazioni dei PDF | **no** | `grep -niE '@|studocu|docsity|scaricato|caricato da|downloaded|uploaded' <testo>` più un grep dei nomi propri raccolti dalle intestazioni delle fonti grezze (elenco tenuto fuori da git, in `_fonti-anni/`) |
| Quota di testo tra «…» (via di fuga del controllo) | **no** | misurare le parole tra «…»: soglia consigliata ≤ 5% del testo e nessuna citazione non normativa oltre ~60 parole |
| Somiglianza «morbida» (parafrasi stretta) | **no** | per pagina, quota di sequenze di 5 parole in comune con la fonte: avviso sopra ~10%; da rileggere le pagine peggiori |
| Controllo «a vuoto» | **no** | verificare che `fonte.txt` ed `extra.txt` abbiano le righe `=== pagina N ===` e che ogni pagina IURIS abbia `paroleFonte > 1` nell'uscita `--json` |
| Somiglianza con il manuale vero | impossibile | non abbiamo i manuali: resta la regola di scrittura e la lettura a campione |
| PDF pubblicati | sì | `check-estrazione-letture.mjs` (nessun `file`), `check-originali.mjs` |

I tre controlli mancanti stanno in venti righe di Python accanto a `controlla-iuris.py` (stesse funzioni `pagine`,
`parole`, `grammi`): conviene che il coordinatore li aggiunga una volta, come opzioni o come script gemello, e che ogni
gruppo li lanci insieme al controllo principale.

## 4. Prima il testo, prima le unità, o insieme?

**Proposta: insieme, stesso subagente per blocco di capitoli, nell'ordine testo → unità delle stesse pagine**
(schema di Storia del diritto italiano), con la numerazione di `fonte.txt` come spina dorsale.

- **Costituzionale**: le unità Martines esistevano già; il gruppo ha scritto il testo e arricchito le unità nella stessa
  sessione. Il testo ha retto (0 errori del controllo, nessun errore giuridico in verifica), ma le lezioni erano state
  tagliate prima del testo: 78 sezioni su 113 hanno avuto bisogno di confini a mano (707 blocchi spostati con uno script
  di somiglianza e rilettura), e i segni di chi studiava sono andati migrati.
- **Romano, privato, filosofie**: unità prima, testo dopo. Ha funzionato perché si è tenuta la stessa numerazione, ma è
  costato una seconda lettura completa delle fonti (33 gruppi solo per riscrivere), confini da ritoccare (28–45 sezioni per
  materia) e la migrazione dei segni dai vecchi Originali (`allinea-originali`, `migrazione-segni.ts`). Per materie nuove
  non c'è nulla da migrare, ma la doppia lettura sì.
- **Storia del diritto italiano**: testo e unità dallo stesso gruppo, unità «scritte dopo il testo IURIS delle stesse
  pagine e fedeli ad esso», domande verificabili sul testo. Risultato: 171 pagine e 24 unità in una serata, solo 10
  sezioni su 70 con confini da ritoccare, `controlla-iuris` a 0, misure obiettivo raggiunte. Le verifiche hanno trovato
  soprattutto errori ereditati dalle fonti, corretti insieme nel testo e nelle unità perché dicevano la stessa cosa.
  I costi veri sono stati di integrazione tra gruppi (15 id doppi, 2 id per concetti diversi, due pagine di confine
  trattate da due gruppi): si riducono con un elenco di id esistenti e pagine di confine assegnate nel brief.

Motivi in breve: la fonte si legge una volta sola; le unità nascono già fedeli al testo che lo studente leggerà; le
lezioni si tagliano sui titoli e i confini quasi non servono; un solo resoconto per blocco.

**Riserva per stanotte.** Se il volume è troppo (vedi punto 5), l'ordine si può spezzare senza danni **purché `pagine`
sia fin da subito la numerazione di `fonte.txt`**: prima le unità (la materia entra nell'app), poi il testo IURIS a
ondate con gruppi di sola scrittura (come romano e privato). Da evitare invece il testo prima e le unità molto dopo da
un altro agente: è la doppia lettura senza il vantaggio della fedeltà.

## 5. Stima di volume

Misure: il testo IURIS vale **1,0–1,1 volte le parole della fonte di base** quando la fonte è una sola (privato 1,04,
costituzionale sul solo Martines 1,04, romano ≈ 0,9), **≈ 0,6 volte la somma** quando si fondono più fonti che si
sovrappongono (costituzionale 0,62, italiano 0,61). In media 490 parole per pagina IURIS (da 370 a 660 secondo la materia).

Le pagine dei riassunti però non pesano uguale: nelle fonti già estratte in `_fonti-anni/testo/` si va da ~320 parole per
pagina (Castellaneta 225 pp, economia politica 116 pp) a ~610 (Luiso 167 pp) e ~760 (Campobasso 97 pp). **La stima va
fatta sulle parole, non sulle pagine**: `parole IURIS ≈ 1,05 × parole della fonte`.

| Fonte | Parole IURIS attese (pagina media ≈ 500 parole) | Forbice (pagine da 320 a 760 parole) | Gruppi da ~11.000 parole |
|---|---|---|---|
| 100 pagine | ≈ 50.000–55.000 | 35.000–80.000 | 5 |
| 250 pagine | ≈ 125.000–140.000 | 85.000–200.000 | 11–13 |
| 500 pagine | ≈ 250.000–275.000 | 170.000–400.000 | 23–25 |

Ordine di grandezza per 30 materie: se la media è 150–200 pagine di fonte, sono 4.500–6.000 pagine, **2,3–3 milioni di
parole** di testo IURIS e 200–280 gruppi di scrittura (oggi tutto il progetto è 706.000 parole, scritte da 64 gruppi).
Per una notte è il vincolo principale: conviene decidere prima quali materie ricevono subito il testo IURIS e quali
entrano con le sole unità, e per le fonti molto prolisse ammettere il rapporto 0,7–0,8 già usato per le sbobinature
(`controlla-iuris` segnala solo un avviso sotto 0,8).
