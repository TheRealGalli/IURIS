# Stadio a — PIANO di una materia (Opus, uno per materia)

Prima leggi `piani/fase-anni/brief.md` (regole comuni). Il piano è il **contratto** tra gli scrittori dei blocchi,
che lavoreranno in parallelo senza vedersi: tutto ciò che devono condividere (pagine, id delle voci, chi le definisce,
tracce, aggiornamenti) lo decidi tu, adesso. Non scrivi unità né testo IURIS.

## Ingressi

- La riga della materia nella tabella del coordinatore (nome, cartella, slug, anno, classi, PDF scelti).
- Inventari: `piani/fase-anni/analisi/pdf-<anno>*.md` (che cosa c'è in ogni PDF, qualità, dati personali) e
  `ufficiale-*.md` (docenti, CFU, programmi e testi per A-L, M-Z, SSG).
- Testo già estratto: `_fonti-anni/testo/<anno>/<nome>.txt` (righe `=== pagina N ===`, intestazioni personali già
  sostituite con «[intestazione con dati personali rimossa]»). I PDF in `~/Desktop/pdf /` (con spazio).
- Id del 1° anno: `piani/fase-anni/analisi/voci-1-anno.tsv` (colonne id, materie, tipo, nome — più nomi separati da
  « | » — breve). Regole sugli id: `piani/fase-anni/analisi/mappe-collegamenti.md` § 2.3–2.5.
- Modello riuscito: `Storia del Diritto Italiano/00 - Appunti e fonti/testo/` (`fonte.txt`, `extra.txt`) e
  `piani/storia-diritto-italiano.md`.

## Uscite (tutte nella cartella della materia, tranne resoconto e dubbi)

| File | Contenuto |
|---|---|
| `00 - Appunti e fonti/testo/<fonte>.txt` | testo pulito di ogni fonte usata (copiato da `_fonti-anni`, ripulito) |
| `00 - Appunti e fonti/domande-esame/` | i PDF o i testi delle tracce, se esistono (copie: i PDF restano fuori da git) |
| `lavoro/fonte.txt` | **ossatura**: pagine 1…N consecutive, `=== pagina N ===`; la sua numerazione è quella del testo IURIS |
| `lavoro/extra.txt` | tutte le altre fonti, pagine numerate 1001…, 2001…, una centinaia per fonte (se non ce ne sono: copia di `fonte.txt`) |
| `lavoro/riservato.txt` | nomi ed email visti nelle intestazioni dei PDF, uno per riga (vuoto se nessuno) |
| `lavoro/piano.json` | il piano (schema sotto) |
| `05 - Contenuti/materia.json` | nome, breve, docente, manuale, fonte, pagine, colore |
| `piani/fase-anni/resoconti/<slug>-piano.md` | resoconto |

## Procedura

1. **Ossatura.** Scegli il testo che copre meglio il programma del docente di A-L (classe di Carlo) e che è più
   completo e aggiornato: di norma il riassunto o la dispensa più ampia sul manuale indicato. Le altre fonti vanno
   in `extra.txt` come integrazione («temi» da riprendere per blocco) o confronto. Se il programma ha parti che
   l'ossatura non copre (altra parte del corso, altro manuale), aggiungile in coda all'ossatura come pagine
   successive, prese dalla fonte migliore, e dichiaralo in `ossatura.concordanza`.
2. **Pulizia.** In `fonte.txt` e `extra.txt`: niente intestazioni o piè di pagina ripetuti, niente nomi/email di chi
   ha caricato o scaricato (il cancello cerca `@`, «StuDocu», «Docsity», «scaricato da» e i nomi di
   `riservato.txt`), legature rotte corrette («dire@o» → «diretto»), righe spezzate riunite. Pagine vuote o di solo
   indice: tienile (la numerazione non cambia) e segnalale in `ossatura.note`. PDF senza testo: OCR con
   `piani/strumenti/ocr.m` (vedi `AGENTS.md`).
3. **Unità e lezioni.** Un'unità per capitolo (o per gruppo di paragrafi), di norma 6–14 pagine di ossatura;
   lezioni di 2–6 pagine (massimo 6), contigue, che cominciano dove comincia un argomento (titolo nella fonte).
   Id `u01`, `u02`… consecutivi senza buchi, `ordine` = numero; lezioni `u01-l1`… Titoli italiani chiari, senza
   «Capitolo».
4. **Blocchi.** `g1`, `g2`… contigui, ciascuno **6.000–8.000 parole di ossatura** (limite rigido 4.000–10.000),
   di norma 2 unità intere, mai un'unità divisa tra blocchi. Per ogni blocco: pagine di `extra.txt` da integrare
   (`integrare`), con i temi.
5. **Voci** (il lavoro più importante): 5–7 per lezione, tutte le cose che si possono chiedere all'esame (istituti,
   principi, atti, organi, persone, sentenze, opere). Per ognuna: `id`, `nome`, `tipo` (uno dei 13 di
   `CONTENUTI.md`), `blocco` proprietario (quello dove se ne parla di più: lì sarà definita), `unita` facoltativa,
   `riuso` (slug della materia del 1° anno se l'id viene da lì). Per ogni voce cerca nel TSV
   (`grep -i "<radice>" voci-1-anno.tsv`): stesso istituto → stesso id e stesso nome con `riuso`; parola uguale ma
   cosa diversa → id con suffisso di ambito e `nota` («prescrizione del reato, non quella civile»). Controlla anche
   i `piano.json` delle altre materie nuove già scritti (`ls */00\ -\ Appunti\ e\ fonti/lavoro/piano.json`):
   stesso istituto → stesso id e nome. Niente id di una sola parola per voci nuove.
6. **Tracce d'esame.** Se il docente ha pubblicato domande (cartella `domande-esame`, inventari): una voce in
   `fontiEsame` per docente (`id` breve = cognome minuscolo, `docente` nome e cognome, `corsi` tra
   `uniba-lmg-1-al`, `uniba-lmg-1-mz`, `uniba-ssg-1` = partizione A-L, M-Z, SSG, qualunque sia l'anno), e ogni
   traccia in `tracce` con testo come nel PDF, `lezioni`, `blocco`, `concetti` (voci del piano). Traccia senza pagine
   corrispondenti: `"senzaFonte": true` con `nota` e riga nei dubbi (tipo `traccia-senza-fonte`).
7. **Aggiornamenti.** Per ogni tema dell'ossatura che può essere cambiato dopo la data della fonte (soglie,
   riforme, codici nuovi, sentenze della Corte costituzionale, diritto UE): verifica **in rete su fonti ufficiali**
   (Normattiva, Gazzetta Ufficiale, cortecostituzionale.it, EUR-Lex, siti istituzionali) com'è a dicembre 2026, e
   registralo con `prima`, `oggi`, `fonte {titolo, url https}`, `verificato` (data). Lo scrittore lo applicherà
   senza ricercarlo. Ciò che non riesci a chiudere: `"verificato": false` e riga nei dubbi.
8. **Classi.** Per ogni partizione in cui la materia è nel piano di studi: docente, se l'ossatura copre il programma
   (`inProgramma`: `"tutto"` o elenco di unità), differenze in `note` (parti in più o in meno per M-Z o SSG).
9. **`materia.json`**: `nome` ufficiale, `breve`, `docente` (A-L), `manuale` (titolo del manuale d'esame),
   `fonte: { "file": "Testo IURIS", "descrizione": "…", "pagine": N }`, `colore` esadecimale **diverso** da tutte le
   altre materie (il cancello confronta tutti i `materia.json` e `studio/src/data/corsi.ts`).
10. **Cancello**: `node piani/strumenti/cancello.mjs "<Materia>" --stadio piano` fino a VERDE. Poi resoconto e risposta.

## Schema di `piano.json`

```jsonc
{
  "versione": 1,
  "materia": { "slug": "diritto-commerciale", "cartella": "Diritto Commerciale", "nome": "Diritto commerciale",
               "anno": 2, "genere": "positivo",                 // positivo | storico | teorico
               "testoIuris": "commerciale-iuris.txt" },         // nome del testo IURIS unito
  "fonti": [{ "id": "campobasso", "file": "testo/campobasso-riassunto.txt", "pdf": "~/Desktop/pdf /2 anno/…",
              "descrizione": "Riassunto del Campobasso, ed. 2022", "pagine": 180, "parole": 98000,
              "uso": "ossatura",                                 // ossatura | integrazione | confronto | tracce
              "aggiornataAl": 2022 }],
  "ossatura": { "pagine": 180, "parole": 98000,
                "concordanza": [{ "iuris": [1, 180], "fonte": "campobasso", "pagine": [1, 180] }],
                "note": "pp. 1–2 indice" },
  "unita": [{ "id": "u01", "ordine": 1, "titolo": "L'imprenditore", "capitolo": "Parte I, cap. 1",
              "pagine": [1, 9], "blocco": "g1",
              "lezioni": [{ "id": "u01-l1", "titolo": "La nozione di imprenditore", "pagine": [1, 4] },
                          { "id": "u01-l2", "titolo": "Imprenditore agricolo e commerciale", "pagine": [5, 9] }] }],
  "blocchi": [{ "id": "g1", "pagine": [1, 17], "unita": ["u01", "u02"], "parole": 7400,
                "integrare": [{ "fonte": "dispensa-2024", "pagine": [1012, 1019], "temi": "impresa agricola dopo il d.lgs. n. 228/2001" }],
                "note": "" }],
  "voci": [{ "id": "imprenditore", "nome": "Imprenditore", "tipo": "istituto", "blocco": "g1", "unita": "u01",
             "riuso": "diritto-privato", "nota": "" },
           { "id": "azione-societaria", "nome": "Azione (società per azioni)", "tipo": "istituto", "blocco": "g5",
             "riuso": null, "nota": "non l'azione processuale del 1° anno" }],
  "fontiEsame": [{ "id": "rossi", "docente": "Mario Rossi", "corsi": ["uniba-lmg-1-al"],
                   "file": "domande-esame/Rossi, domande d'esame.pdf" }],
  "tracce": [{ "id": "esame-rossi-01", "fonte": "rossi", "testo": "L'imprenditore agricolo",
               "lezioni": ["u01-l2"], "blocco": "g1", "concetti": ["imprenditore-agricolo"],
               "senzaFonte": false, "nota": "" }],
  "aggiornamenti": [{ "id": "agg-01", "blocco": "g3", "pagine": [41, 43], "tema": "Crisi d'impresa",
                      "prima": "legge fallimentare (r.d. n. 267/1942)",
                      "oggi": "Codice della crisi d'impresa e dell'insolvenza (d.lgs. n. 14/2019), in vigore dal 15 luglio 2022",
                      "fonte": { "titolo": "Normattiva, d.lgs. 12 gennaio 2019, n. 14", "url": "https://www.normattiva.it/…" },
                      "verificato": "2026-12-15" }],
  "classi": { "uniba-lmg-1-al": { "docente": "…", "inProgramma": "tutto", "note": "" },
              "uniba-lmg-1-mz": { "docente": "…", "inProgramma": ["u01", "u02"], "note": "M-Z non porta la parte III" } },
  "colore": "#7a5c3e",
  "dubbi": ["…"]
}
```

## Criteri di accettazione (li verifica `--stadio piano`)

`fonte.txt` con pagine 1…N senza buchi né doppioni e senza dati personali; `extra.txt` con marcatori; chiavi tutte
presenti; slug uguale alla cartella; blocchi contigui `g1…` entro i limiti di parole; unità `u01…` consecutive,
contigue, dentro il loro blocco; lezioni contigue di ≤ 6 pagine; voci con id validi, tipo valido, blocco esistente,
nessun nome ripetuto, nessuna collisione con il 1° anno senza `riuso` (o con `riuso` sbagliato); tracce con id
`esame-<fonte>-NN`, lezioni e voci esistenti; aggiornamenti con `agg-NN` e URL https; classi ammesse;
`materia.json` completo con colore unico. Avvisi da guardare: blocchi fuori 6.000–8.000 parole, 4–10 voci per
lezione fuori obiettivo, nomi uguali a voci del 1° anno con id diverso.

## Risposta al coordinatore (una riga JSON)

```json
{"stadio":"piano","materia":"diritto-commerciale","cartella":"Diritto Commerciale","esito":"verde",
 "pagineIuris":180,"paroleFonte":98000,
 "blocchi":[{"id":"g1","unita":["u01","u02"],"pagine":[1,17],"parole":7400,"tracce":3,"aggiornamenti":1}],
 "unita":22,"lezioni":61,"voci":352,"vociRiusate":88,"tracce":30,"tracceSenzaFonte":1,"dubbi":2,
 "cancello":{"esito":"verde","errori":0,"avvisi":4},"nota":"…"}
```

Il coordinatore lancia uno scrittore per ogni elemento di `blocchi`: l'elenco deve essere completo e uguale al piano.
