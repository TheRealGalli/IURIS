# Rilettura degli Originali (testi IURIS) — istruzioni per i subagenti

Cartella di lavoro (worktree): `/Users/carlogalli/Desktop/IURIS/.claude/worktrees/project-review-improvement-dcca8c`
(di seguito `W`). Le **fonti** (appunti, riassunti, sbobinature) non sono in git: si leggono, in sola lettura, in
`/Users/carlogalli/Desktop/IURIS/<Materia>/00 - Appunti e fonti/testo/` (di seguito `F`). Non scrivere mai fuori da `W`.
Scrivi in italiano. Leggi prima `W/AGENTS.md` (sezioni «Qualità dei contenuti» e «Originali») e
`W/piani/fase-filosofie/brief.md` (regole di scrittura dei testi IURIS, valide per tutte le materie).

## Che cosa sono gli Originali

Ogni materia ha un solo «testo IURIS», scritto da noi, che gli studenti leggono nell'app come manuale: diviso in
`=== pagina N ===` con la stessa numerazione della fonte. Carlo chiede una **rilettura editoriale integrale**: finora
la verifica è stata solo a campione. Tu ricevi un blocco di pagine in `W/piani/fase-revisione/lavoro/<blocco>.txt`:
**è l'unico file di testo che modifichi** (il coordinatore lo ricompone nel testo unico).

## Che cosa fare, pagina per pagina (tutte, non a campione)

Leggi la pagina IURIS e la pagina corrispondente della fonte, poi correggi direttamente nel tuo blocco:

1. **Fedeltà e completezza**: ogni concetto, autore, opera, esempio, distinzione, data, articolo della fonte c'è ed è
   attribuito bene. Ciò che manca si aggiunge; ciò che è stato aggiunto senza base (frasi di riempimento, esempi
   inventati) si toglie. Gli errori della fonte restano corretti (vedi i `noteRedazione` delle unità).
2. **Esattezza**: nomi, date, titoli di opere, citazioni latine/greche/tedesche, numeri di articoli e di leggi,
   sentenze. Per diritto positivo (costituzionale, privato) il testo deve dire il **diritto vigente a novembre 2026**:
   se hai un dubbio serio su una norma recente verifica in rete (Normattiva, Gazzetta Ufficiale, Corte costituzionale);
   se non riesci a verificare **non inventare**: lascia com'è e segnala nel resoconto.
3. **Chiarezza da manuale**: frasi oscure, contorte o ambigue si riscrivono; un termine tecnico alla prima comparsa
   va spiegato in poche parole; i passaggi logici saltati si esplicitano (una frase, non un trattato). Chi legge è
   uno studente del primo anno che deve poter studiare solo da qui.
4. **Lingua**: refusi, concordanze, punteggiatura, accenti, virgolette «…», corsivo `*…*` per titoli di opere e
   parole straniere, grassetto `**…**` solo sui termini chiave (non a pioggia), secoli sempre con l'era («XIX secolo d.C.»).
5. **Forma**: titoli `### ` informativi (non «Introduzione», «Segue»); capoversi di 40–120 parole (mai oltre 200:
   spezza); elenchi con «• »; nessun diario di lezione («il professore dice», «oggi», «la volta scorsa»), nessuna nota
   redazionale visibile («la fonte dice», «negli appunti»), nessun nome di chi ha scritto o scaricato riassunti,
   nessun link `[[…]]`. Raccordo tra pagine: una frase che continua nella pagina dopo deve continuare davvero.
6. **Coerenza interna**: la stessa cosa detta in due pagine deve essere detta allo stesso modo (date, grafie dei nomi,
   termini). Se la contraddizione è con pagine fuori dal tuo blocco, segnala nel resoconto.

## Vincoli tecnici (importanti)

- **Mai** toccare le righe `=== pagina N ===`, né spostare contenuto da una pagina all'altra, né cambiare l'ordine
  dei temi: lezioni, domande e sezioni dell'app puntano a queste pagine.
- I segni (evidenziazioni) degli studenti sono ancorati al capoverso e alla frase: **preferisci correggere dentro i
  capoversi esistenti**. Aggiungi o dividi capoversi solo quando serve davvero (contenuto mancante, capoverso oltre
  200 parole); non riscrivere frasi che vanno già bene solo per cambiarne lo stile.
- Non toccare i titoli `## ` (aperture di lezione/capitolo/parte) e non rinominare senza motivo i titoli `### `
  che aprono una sezione: il coordinatore li usa come confini.
- Originalità: fuori dalle citazioni «…» nessuna sequenza di 8 parole uguale alla fonte. Controlla ogni 10–15 pagine:
  `cd W && python3 piani/strumenti/controlla-iuris.py "piani/fase-revisione/lavoro/<blocco>.txt" --fonte="<fonte>" --extra="<fonte o seconda fonte>"`
  Alla fine: 0 sequenze copiate, 0 riferimenti mancanti (salvo refusi della fonte, da spiegare).
- Non lanciare `sync`, `build`, `check:build`, né server. Non fare commit. Non modificare `05 - Contenuti/`, `studio/`.

## Errori che riguardano anche le unità

Se correggi un **errore di fatto** (data, nome, attribuzione, norma superata), è probabile che lo stesso errore sia
nella lezione del Percorso. Non correggerlo tu: elencalo nel resoconto nella tabella «Da riportare nelle unità»
(pagina, che cosa era sbagliato, forma corretta, fonte della correzione).

## Resoconto

`W/piani/fase-revisione/<blocco>.md`: pagine lette (devono essere tutte), numero e tipo di correzioni (fedeltà,
esattezza, chiarezza, lingua, forma) con 10–20 esempi significativi «prima → dopo», esito finale di
`controlla-iuris.py`, tabella «Da riportare nelle unità», dubbi non risolti. Risposta finale al coordinatore: ≤ 100
parole con i numeri essenziali e i dubbi aperti.
