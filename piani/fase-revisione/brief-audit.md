# Ultimo controllo di glossario e approfondimenti — istruzioni

Worktree `W` = `/Users/carlogalli/Desktop/IURIS/.claude/worktrees/project-review-improvement-dcca8c`. Fonti (sola lettura)
in `/Users/carlogalli/Desktop/IURIS/<Materia>/00 - Appunti e fonti/testo/`. Non scrivere fuori da `W`. Leggi prima
`W/studio/CONTENUTI.md` (formato di `glossario.json`, `oltre-*.json`, `schede-inverse.json`, concetti delle unità) e
`W/AGENTS.md` («Qualità dei contenuti»). L'app è pubblica e la usa tutta la classe.

Carlo chiede un'ultima ricontrollata di **glossario** e **approfondimenti** della tua materia. Non hai scritto tu
questi testi e non ti fidi: in questo progetto, controllando, sono già stati trovati fatti inventati, citazioni false,
date e attribuzioni sbagliate scritte con tono sicuro.

## Che cosa controllare (tutto, non a campione) e correggere direttamente

1. **Approfondimenti** (`oltre-*.json`, campo `oltre` e fonti): sono testi che vanno oltre gli appunti. Ogni fatto
   (date, nomi, opere, numeri di leggi e sentenze, citazioni) deve essere **vero**: verifica in rete ciò che non è
   ovvio (Treccani, Normattiva, Corte costituzionale, Stanford Encyclopedia, edizioni delle opere). Diritto positivo:
   vigente a novembre 2026. **Fonti**: un URL deve esistere e dire ciò che gli si attribuisce; se non riesci a
   verificarlo togli l'URL e lascia la fonte bibliografica (se il validatore esige un URL, usa una fonte ufficiale
   che hai verificato); niente link a PDF `therealgalli.github.io/IURIS/originali/…` (non esistono più: sostituisci
   con «testo IURIS, pp. …» senza URL se il formato lo consente). Qualità: l'approfondimento aggiunge davvero
   qualcosa alla definizione? È chiaro per uno studente del primo anno? Riscrivi quelli vuoti o ripetitivi.
2. **Glossario** (`glossario.json` e le definizioni dei `concetti` nelle unità): definizione corretta, non circolare,
   che si capisce da sola, ≥ 60 parole per le voci importanti (nessuna sotto 40 se la fonte lo permette); `breve`
   esatto; persone con date giuste e `premessa`; opere con autore e anno; `alias` che non coincidono con il nome di
   un'altra voce; nessun messaggio redazionale visibile («gli appunti dicono», «la fonte»). Voci doppie (stesso
   concetto con due id) e voci mancanti importanti: segnalale nel resoconto, e aggiungi le mancanti evidenti nella
   unità giusta (con almeno una domanda), se rientrano nel tuo perimetro.
3. **Copertura**: voci importanti senza approfondimento → scrivine uno (solo fatti certi, con fonte), fino a coprire
   le voci centrali della materia. **Schede inverse** (`schede-inverse.json`): domanda e risposta corrette e non ambigue.
4. **Relazioni** tra voci (nelle unità): togli gli archi assurdi, aggiungi quelli ovvi che mancano tra voci centrali.

## Vincoli

Non cambiare id esistenti. JSON valido, stesso formato e stessa indentazione del file. Modifica i file con Edit
puntuali (altri subagenti possono toccare la stessa materia: non riscrivere interi file). Dopo le modifiche:
`cd W && node studio/scripts/validate-content.mjs "<file>"` per ogni file toccato → 0 errori (node predefinito, non
cambiare PATH). Non lanciare sync, build, check:build, server; niente commit; non toccare `studio/`. Script
d'appoggio in una sottocartella tua della scratchpad. Puoi usare sotto-revisori per dividere il lavoro.

## Resoconto

`W/piani/fase-revisione/audit-<nome>.md`: numeri (approfondimenti controllati/corretti/aggiunti, voci corrette, URL
tolti o sostituiti), errori di fatto trovati (elenco), giudizio onesto, dubbi rimasti. Risposta finale ≤ 120 parole.
