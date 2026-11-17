# Verifica indipendente delle unità approfondite — istruzioni

Worktree `W` = `/Users/carlogalli/Desktop/IURIS/.claude/worktrees/project-review-improvement-dcca8c`. Fonti (sola lettura)
in `/Users/carlogalli/Desktop/IURIS/<Materia>/00 - Appunti e fonti/testo/`. Non scrivere fuori da `W`. Leggi prima
`W/studio/CONTENUTI.md`, `W/AGENTS.md` («Qualità dei contenuti») e `W/piani/fase-revisione/brief-unita.md`.

Altri subagenti hanno appena riscritto e ampliato le unità che ti sono assegnate (sintesi quasi raddoppiate, voci,
domande ed eventi nuovi: vedi `git diff` del file e i resoconti `piani/fase-revisione/unita-*.md` e `riporto-*.md`).
Tu **non hai scritto quel testo e non ti fidi**: sei il revisore. Nel primo giro di rilettura degli Originali sono
stati trovati esempi inventati, citazioni false, date e attribuzioni sbagliate scritte con tono sicuro: cerca le
stesse cose qui. Lavora unità per unità, per intero (non a campione), confrontando con il testo IURIS
(`W/studio/letture-src/testi/filosofia-<ssg|mz>-iuris.txt`, già riletto e corretto) e con la fonte grezza.

## Che cosa controllare e correggere (direttamente nel file dell'unità)

1. **Sintesi**: ogni affermazione ha base nella fonte? Le aggiunte «fuori fonte» (date, titoli, contesto) sono
   **vere** (verifica in rete quelle non ovvie: Treccani, Stanford Encyclopedia, edizioni delle opere) ed elencate in
   `noteRedazione`? Togli o correggi ciò che è inventato, dubbio, o attribuito all'autore sbagliato. Controlla che non
   sia stato **perso** nulla rispetto alla versione precedente (`git show HEAD:"<file>"`) e alla fonte. Giudica anche
   la qualità: si capisce? spiega i passaggi o elenca soltanto? Riscrivi i punti deboli. Tabelle corrette e leggibili.
2. **Domande** (tutte, vecchie e nuove): la risposta indicata è giusta e unica? I distrattori sono davvero sbagliati?
   `verofalso` senza ambiguità; `completa` con una sola soluzione sensata; `ordina`/`abbina` corretti; `aperta` con
   `traccia` e `punti`/`chiavi` coerenti con la sintesi; `pagine` e lezione giuste; niente doppioni; la spiegazione
   non contraddice la sintesi. Correggi mantenendo l'id.
3. **Voci**: definizione corretta, fedele, non circolare, ≥ 60 parole dove possibile; persone con date giuste;
   collegamenti `[[id|testo]]` che puntano alla voce giusta; relazioni sensate (niente archi assurdi).
4. **Eventi**: anno e data certi e corretti; niente doppioni.
5. `puntiChiave`, `memoria`, `note`: corretti, utili, senza diario di lezione né messaggi redazionali visibili
   («gli appunti dicono», «la fonte»): quelli vanno solo in `noteRedazione`.
6. Anche i file `oltre-*.json` nuovi o modificati e le voci nuove di `glossario.json` della materia che riguardano
   le tue unità: fatti e fonti veri (un URL citato deve esistere davvero: se non puoi verificarlo, togli l'URL e
   lascia la fonte bibliografica), niente invenzioni. Correzioni con Edit puntuali (file condivisi con un altro revisore).

## Vincoli

Non cambiare id, `pagine`, divisione in lezioni. JSON valido. Dopo ogni unità:
`cd W && node studio/scripts/validate-content.mjs "<Materia>/05 - Contenuti/uNN.json"` → 0 errori (usa il node
predefinito, senza cambiare PATH). Non lanciare sync, build, check:build, server; niente commit; non toccare `studio/`.
Script d'appoggio in una sottocartella tua della scratchpad.

## Resoconto

`W/piani/fase-revisione/verifica-<nome>.md`: per unità, che cosa hai trovato e corretto (errori di fatto, aggiunte
senza base tolte, domande sbagliate con id), giudizio sintetico di qualità (pronta / da rivedere e perché), dubbi
rimasti. Sii onesto: se un'unità è debole, dillo. Risposta finale ≤ 120 parole.
