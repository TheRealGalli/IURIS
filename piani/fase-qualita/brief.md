# Revisione di qualità (1 dicembre 2026) — istruzioni per i revisori

Scopo: alzare la qualità di ciò che lo studente vede nelle unità già scritte (rimandi, quiz, cronologia, chiarezza),
**senza cambiare la struttura**. L'app è pubblica e già usata: i progressi salvati dipendono dagli id.

## Regole che non si discutono

1. **Mai cambiare, togliere o riusare un `id`** di unità, lezione, domanda, voce (`concetti`) o evento. Mai cancellare
   lezioni, domande, voci, eventi. Mai cambiare il `tipo` di una domanda esistente né spostarla in un'altra lezione.
   Una domanda sbagliata si **corregge sul posto** (stesso id, stesso tipo). Domande ed eventi nuovi hanno id nuovi,
   che continuano la numerazione dell'unità (guarda l'id più alto già usato nel file).
2. Tocchi **solo i file `uNN.json` che ti sono assegnati** (più il tuo resoconto). Non toccare `glossario.json`,
   `oltre-*.json`, `schede-inverse.json`, `esame.json`, `materia.json`, il campo `ordine`, `studio/`, gli Originali.
   Se lì vedi un difetto, scrivilo nel resoconto. Niente `sync`, `build`, git, server: li fa il coordinatore.
3. **Mai inventare.** Un fatto si corregge solo se sei sicuro (appunti in `00 - Appunti e fonti/testo/` o
   `studio/letture-src/testi/`, testo della norma, oppure verifica in rete su fonte seria). Se resta un dubbio: non
   cambiare, e segnalalo nel resoconto. Le correzioni di fatto vanno annotate in `noteRedazione` dell'unità
   (attenzione: può essere una stringa o una lista; rispetta la forma che trovi).
4. Formato: `studio/CONTENUTI.md` (leggi le parti su domande ed eventi). Dopo le modifiche a ogni file:
   `export PATH=/opt/homebrew/bin:$PATH; node studio/scripts/validate-content.mjs "<Materia>/05 - Contenuti/uNN.json"`
   → **zero errori** (gli avvisi che c'erano già possono restare; non aggiungerne). Il JSON deve restare valido:
   modifica con Edit mirati o con uno script Python (`/usr/bin/python3`, `json.dump(..., ensure_ascii=False, indent=2)`
   solo se il file è già formattato così: controlla prima, non riformattare il file).
5. Non riscrivere ciò che va bene. È una revisione, non una nuova stesura: lunghezza delle sintesi invariata (±10%).

## Che cosa controllare, in ordine

### A. Rimandi interni (difetto segnalato da Carlo)
Lo studente vede le unità numerate secondo `ordine` (tabella in `piani/fase-qualita/unita-<materia>.md`), non secondo
il nome del file né il capitolo del manuale. Cerca in sintesi, abstract, note, spiegazioni, tracce e descrizioni ogni
rimando del tipo «unità 2», «capitolo II», «cap. 5», «lezione 3», «come visto prima/nell'unità precedente», «u02»:
- deve portare all'unità **giusta secondo la tabella**. Esempio reale: in Romano l'età regia (file `u16`, unità 2)
  dice «capitolo II» per le «leggi antiche», che ora sono l'unità 3;
- forma da usare: il **titolo** (anche abbreviato) più il numero reale, es. «(unità 3, *Le «leggi antiche»*)»; se nella
  frase basta, solo il titolo. Mai id di file (`u02`, `u02-l3`) in un testo che lo studente legge;
- «capitolo N» va bene solo se parla davvero del capitolo del manuale/appunti e non può essere preso per un'unità:
  in caso di ambiguità, riscrivi con il titolo dell'unità.

### B. Quiz (tutte le domande dell'unità, una per una)
- **Correttezza**: la risposta indicata è giusta e l'unica giusta; le spiegazioni dicono il vero e sono coerenti con
  la sintesi della lezione.
- **Multipla**: distrattori plausibili, dello stesso genere e di lunghezza simile alla risposta giusta (la giusta non
  deve essere riconoscibile perché è la più lunga o la più precisa); niente «tutte le precedenti», niente doppie
  negazioni; la domanda non suggerisce la risposta.
- **Vero/falso**: affermazione netta su un punto che conta; i falsi sono falsi per una ragione istruttiva (non per un
  dettaglio capzioso) e la spiegazione dice qual è la versione giusta. Mix ragionevole di veri e falsi nella lezione.
- **Completa**: una sola parola/espressione possibile; il resto della frase la determina senza ambiguità; varianti
  accettate dove servono.
- **Flashcard**: domanda precisa (non «Parla di…»), risposta breve e completa, che sta in piedi da sola.
- **Aperta**: traccia chiara, `punti` che coprono davvero ciò che un docente si aspetta, `chiavi` sensate.
- **Ordina / abbina**: sequenza davvero univoca; nelle `ordina` cronologiche le voci hanno la forma «Nome (data)»
  (regola nuova: il validatore la pretende); coppie dell'`abbina` senza doppie soluzioni.
- **Doppioni**: due domande che chiedono la stessa cosa nello stesso modo → riscrivine una su un altro punto
  importante della stessa lezione (stesso id, stesso tipo).
- **Copertura**: se un punto centrale della lezione (un istituto, una distinzione, una data d'esame) non ha nessuna
  domanda, aggiungine una o due (id nuovi). Non gonfiare: al massimo 4 domande nuove per lezione.
- Lingua: italiano pulito, secoli sempre con l'era («XIX secolo d.C.»), niente «secondo gli appunti», niente numeri
  di pagina nel testo delle domande.

### C. Cronologia (eventi dell'unità)
- Data esatta (`anno` intero; a.C. negativo; `data` leggibile «1 gennaio 1948») e verificata; se è incerta o solo
  tradizionale, dillo nella descrizione.
- `titolo` breve e parlante (un fatto, non una frase: «Codice del consumo», non «Entra in vigore il d.lgs. …»);
  `descrizione` di 1–3 frasi che dice **che cosa è successo e perché conta per la materia**, comprensibile da sola.
- `concetti` giusti (id che esistono), `tipo` coerente con quelli usati nella materia, `pagine` corrette.
- Lo stesso fatto due volte nella stessa unità → segnalalo nel resoconto (non cancellare).
- Date importanti citate più volte nella sintesi ma senza evento → aggiungi l'evento (solo con data certa).
- In Diritto privato soprattutto: leggi e sentenze devono dire nel titolo l'oggetto, non solo numero e anno; la
  descrizione dice che cosa ha cambiato nella disciplina.

### D. Chiarezza e piccoli difetti
Frasi oscure o troppo lunghe, refusi, collegamenti `[[id|testo]]` che puntano alla voce sbagliata, tabelle rotte,
`note` che non rispettano le regole di AGENTS.md (1–2 frasi utili a chi studia). Solo ritocchi.

## Resoconto
`piani/fase-qualita/<etichetta>.md` (l'etichetta ti viene data): per ogni unità numeri (rimandi corretti, domande
corrette / riscritte / aggiunte, eventi corretti / aggiunti), le 5–10 correzioni più importanti con id, i dubbi rimasti
e i difetti visti in file che non potevi toccare. Chiudi confermando: validazione a zero errori, nessun id tolto.
