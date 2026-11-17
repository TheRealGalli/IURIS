# Secondo passaggio: riporto nelle unità, verifica dei dubbi, uniformità — istruzioni

Cartella di lavoro (worktree) `W` = `/Users/carlogalli/Desktop/IURIS/.claude/worktrees/project-review-improvement-dcca8c`.
Fonti (sola lettura) in `/Users/carlogalli/Desktop/IURIS/<Materia>/00 - Appunti e fonti/testo/`. Non scrivere fuori da `W`.
Leggi prima `W/AGENTS.md` («Qualità dei contenuti»), `W/studio/CONTENUTI.md` e `W/piani/fase-revisione/brief-originali.md`.

Il primo passaggio ha riletto per intero gli Originali (testi IURIS) a blocchi. Ogni blocco ha un resoconto
`W/piani/fase-revisione/<materia>-<da>-<a>.md` con: correzioni fatte, tabella **«Da riportare nelle unità»**, **dubbi
aperti**. Tu chiudi il lavoro per la tua materia (o per la parte indicata).

## Che cosa fare

1. **Riporto nelle unità.** Leggi tutti i resoconti dei tuoi blocchi. Ogni errore di fatto corretto nel testo va
   corretto anche nei contenuti del Percorso: cerca (grep) la forma sbagliata in **tutta** la cartella
   `<Materia>/05 - Contenuti/` (unità `uNN.json`: sintesi, puntiChiave, memoria, definizioni, domande con risposte e
   spiegazioni, eventi; e anche `glossario.json`, `oltre-*.json`, `schede-inverse.json`, `quadro.json`, `esame.json`)
   e correggi ovunque. Non fermarti alla tabella: scorri anche l'elenco delle correzioni di «esattezza» di ogni
   resoconto, perché non tutte sono state messe in tabella. Annota ogni correzione nel `noteRedazione` dell'unità.
   Una domanda la cui risposta giusta era l'errore va riscritta (stesso id) in modo che sia corretta e sensata.
2. **Dubbi aperti.** Per ciascuno: verifica (in rete se serve: Normattiva, Gazzetta Ufficiale, Corte costituzionale,
   Treccani, edizioni delle fonti; per il diritto vigente conta la data di novembre 2026). Se trovi conferma,
   correggi testo e unità; se non la trovi, lascia la formulazione prudente che non afferma il fatto incerto.
   **Mai inventare** numeri di leggi, sentenze o date. Ricontrolla anche gli **aggiornamenti normativi introdotti
   nel primo passaggio** che il resoconto dice verificati solo su fonti secondarie o non verificati.
3. **Uniformità del testo** tra i blocchi della materia: stessa convenzione per titoli di opere (corsivo `*…*`;
   se un titolo lungo in corsivo fa scattare il controllo di originalità, quello è un falso positivo accettabile:
   segnalalo), parole straniere in corsivo, grafie dei nomi, date. Capoversi oltre 200 parole: dividili in due nel
   punto logico. Titoli `###` anomali segnalati nei resoconti (numeri doppi, «(segue)», titolo senza testo): sistemali
   se non aprono una sezione (vedi sotto).
4. **Controlli**: unità modificate → `export PATH=/usr/local/bin:$PATH && cd W && node studio/scripts/validate-content.mjs "<file>"`
   (0 errori); blocchi di testo → `python3 piani/strumenti/controlla-iuris.py "<blocco>" --fonte=… --extra=…`
   (0 sequenze copiate).

## Dove si modifica il testo degli Originali

Solo nei blocchi `W/piani/fase-revisione/lavoro/<materia>-<da>-<a>.txt` (il coordinatore li ricompone; **non**
modificare `studio/letture-src/testi/*.txt`). Vincoli come nel primo passaggio: mai toccare `=== pagina N ===` né i
titoli `## `; non spostare testo tra pagine; preferire correzioni dentro i capoversi. I titoli `###` che aprono una
sezione dell'app sono elencati (campo `titolo` o primo blocco) in `W/studio/letture-src/catalogo.json` e
`W/studio/letture-src/confini-sezioni.json`: se devi cambiarne uno, scrivilo nel resoconto (vecchio → nuovo).

## Vincoli

Non cambiare id esistenti (unità, lezioni, domande, concetti, eventi). JSON sempre valido. Non lanciare `sync`,
`build`, `check:build`, server. Niente commit. Tocca solo la tua materia. Script d'appoggio: in una sottocartella
tua della scratchpad (la scratchpad è condivisa tra subagenti).

## Resoconto

`W/piani/fase-revisione/riporto-<nome>.md`: errori riportati (dove: unità, campo, id), dubbi risolti (con la fonte
della verifica) e non risolti, uniformità, titoli cambiati, esito dei controlli. Risposta finale ≤ 120 parole.
