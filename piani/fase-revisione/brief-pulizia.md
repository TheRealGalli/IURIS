# Pulizia del glossario: solo termini di materia — istruzioni (vale per tutti i subagenti di questo giro)

Worktree `W` = `/Users/carlogalli/Desktop/IURIS/.claude/worktrees/project-review-improvement-dcca8c`. Non scrivere fuori
da `W`. Node predefinito (arm64), non cambiare PATH. Niente commit, niente server, non lanciare `sync`, `build`,
`check:build`. Lavora da solo (niente sotto-agenti: il limite è raggiunto). Leggi `W/studio/CONTENUTI.md` e
`W/AGENTS.md` («Qualità dei contenuti»). Punto della situazione: `W/piani/fase-revisione/PUNTO.md`.

## La richiesta di Carlo

«Nel glossario ci sono cose che non servono, per esempio *Cappuccetto Rosso*. È solo un esempio, non c'entra con la
materia. Distingui i termini che hanno davvero bisogno di glossario dalle cose che si sanno dalle elementari o che
non sono di materia. Non mettere nel glossario gli esempi.»

## Criterio

**Resta** una voce se uno studente potrebbe doverla definire o spiegare all'esame, o se serve per capire la materia:
concetti e istituti, distinzioni tecniche, termini latini/stranieri del lessico giuridico o filosofico, autori e
opere **di cui la materia discute il pensiero o il contenuto**, leggi, sentenze, organi, periodi e scuole.

**Va tolta** una voce se è:
- un **esempio** usato per illustrare un concetto (fiabe, personaggi, film/romanzi/quadri citati solo di passaggio
  come esempio, oggetti e situazioni di vita quotidiana, casi di scuola senza nome proprio di istituto);
- **cultura generale** o lessico comune che si conosce già (parole d'uso corrente senza significato tecnico nella
  materia, personaggi e fatti notissimi citati solo per inciso);
- **non di materia**: nozioni di altre discipline citate solo di contorno.
Attenzione ai casi di confine: se un'opera o un film è **oggetto del corso** (per esempio *Antigone*, *Il mercante di
Venezia*, i film analizzati nel modulo «diritto e cinema» di Filosofia SSG, il *Panopticon*) la voce resta. Nel
dubbio, chiediti: «il docente potrebbe chiedermi di parlarne?». Se no, via.

## Come si toglie una voce (senza rompere nulla)

Per ogni voce da togliere, in **tutta** la cartella `05 - Contenuti/` della materia:
1. toglila dai `concetti` dell'unità (o delle unità) che la definiscono, da `glossario.json`, `alias.json`,
   `concetti-extra.json`, `oltre-*.json`, `schede-inverse.json`, `quadro.json`, `esame.json` se presenti;
2. togli il suo id dai `concetti` delle lezioni, dalle `relazioni`, dalla `mappa`, dai `concetti` di eventi e domande;
3. nei testi (sintesi, definizioni, spiegazioni, approfondimenti) trasforma `[[id|testo]]` in `testo`;
4. le domande che chiedevano **solo** di quella voce («Che cos'è Cappuccetto Rosso?») si tolgono; se così una lezione
   scende sotto le soglie del validatore (≥ 4 flashcard, 2 multipla, 2 verofalso, 1 completa, 1 aperta; ≥ 14 domande),
   sostituiscile con domande nuove sul concetto che l'esempio illustrava (id nuovi in coda). Una domanda che usa
   l'esempio per chiedere il concetto resta, senza l'id tolto;
5. togli la voce anche da `W/studio/letture-src/glossario-<slug-materia>.json` (elenco `{id, etichette}` dei termini
   collegati nei testi degli Originali: una voce inesistente fa fallire il sync). In quello stesso file togli anche
   le **etichette** che collegano parole comuni o esempi a una voce (un collegamento sbagliato è peggio di uno mancante).
Scrivi nel resoconto l'elenco completo delle voci tolte (id e motivo) e delle voci di confine che hai tenuto.
Le voci tolte non si rinominano e non si riusano. Tutte le altre restano con il loro id.

## Dopo

`cd W && for f in "<Materia>/05 - Contenuti"/u*.json "<Materia>/05 - Contenuti"/oltre-*.json; do node studio/scripts/validate-content.mjs "$f"; done`
→ 0 errori; controlla con grep che gli id tolti non compaiano più in nessun file della materia né nel glossario dei
testi; ogni file JSON deve restare valido e con la stessa indentazione.
