# Domande: meno «che cosa ha detto il prof», più concetto — istruzioni

Worktree `W` = `/Users/carlogalli/Desktop/IURIS/.claude/worktrees/project-review-improvement-dcca8c`. Non scrivere fuori
da `W`. Node predefinito (arm64), non cambiare PATH. Niente commit, niente server, non lanciare `sync`, `build`,
`check:build`. Lavora da solo (niente sotto-agenti). Leggi `W/studio/CONTENUTI.md` (formato delle domande) e
`W/AGENTS.md` («Qualità dei contenuti»).

## La richiesta di Carlo

Sta studiando con l'app e trova le domande quasi tutte «ben calibrate e sul programma». Alcune però «stanno molto a
quello che ha detto il prof, e a quello che c'è scritto negli appunti di quando l'ha detto»: chiedono un dettaglio
d'aula invece del concetto. Esempio vero (Filosofia SSG, flashcard): *«Con quale senso percepiamo, a prima vista, che
intorno a noi c'è un ordine fatto di regole?»* → risposta: «Con la vista: segnali stradali, strisce pedonali…».
All'esame nessuno chiede questo; il punto della lezione era un altro (i segni non descrivono ma prescrivono: la
dimensione normativa si riconosce dalla forza deontica). Vanno **sviluppate meglio**.

## Che cosa cercare (rileggi TUTTE le domande delle unità assegnate, ogni tipo)

Una domanda è da riscrivere se:
- chiede un **dettaglio aneddotico o d'aula**: l'esempio, l'immagine, la battuta, l'ordine in cui il docente ha detto le
  cose, «quale esempio usa il corso per…», «che cosa si vede uscendo di casa», il nome di un personaggio di contorno;
- si risponde **solo ricordando la frase degli appunti**, non capendo l'argomento (completamenti su una parola
  qualsiasi della frase, vero/falso su un dettaglio irrilevante, «secondo gli appunti…», «il corso dice che…»);
- è **banale** (la risposta è nella domanda o è senso comune) o **vaga** (più risposte accettabili);
- è un **doppione** di un'altra della stessa lezione.

Come riscriverla (stesso `id`, stesso `tipo` salvo che un altro tipo sia chiaramente migliore, stessa `lezione`,
`pagine` e `concetti` coerenti): chiedi **il concetto che l'esempio serviva a illustrare** — definizione, distinzione,
argomento, conseguenza, confronto tra autori, applicazione a un caso — in modo che la risposta sia quella che
servirebbe all'esame. L'esempio del docente può restare **nella risposta o nella spiegazione** come aiuto alla
memoria («il corso lo illustra con…»), non essere la cosa richiesta. Per l'esempio sopra: «Perché un segnale stradale
non è una semplice informazione? Che cosa lo distingue da una descrizione?» → «Perché non descrive un fatto ma
prescrive un comportamento: ha forza deontica (obbliga, vieta, permette)…». Le risposte devono essere corrette,
complete ma brevi, fedeli al testo IURIS della materia (`W/studio/letture-src/testi/<materia>-iuris.txt`); mai
inventare. Distrattori plausibili ma sbagliati. Non abbassare il numero di domande per lezione: una domanda non si
toglie, si riscrive (un doppione diventa una domanda nuova su un punto della lezione non ancora coperto).

**Non toccare** ciò che va già bene (la grande maggioranza): niente riscritture di stile. Non cambiare id, lezioni,
sintesi, voci.

## Schede «Ordina» cronologiche

Nelle domande di tipo `ordina` che chiedono un ordine **cronologico**, le voci da ordinare **non devono contenere la
data** (anno, secolo, «a.C./d.C.», «fine II sec.»), altrimenti la risposta è già scritta: per esempio «XII Tavole
(451–450 a.C.)» → «XII Tavole». L'app (un altro subagente ci sta lavorando) nasconderà da sola le date scritte **tra
parentesi in fondo alla voce** e le mostrerà dopo la verifica: quindi le voci nella forma «Nome (data)» puoi lasciarle
così. Tu sistema quelle in cui la data sta **dentro il testo** («Lex Hortensia del 287 a.C.», «Nel 242 a.C. nasce il
pretore peregrino»): riscrivile come «Nome dell'evento (data)», con la data tra parentesi in fondo. Controlla anche che
l'ordine indicato sia giusto e che non ci siano due voci con la stessa data.

## Dopo

Valida ogni unità toccata: `cd W && node studio/scripts/validate-content.mjs "<Materia>/05 - Contenuti/uNN.json"` →
0 errori. Resoconto in `W/piani/fase-revisione/domande-<nome>.md`: domande lette e riscritte per unità, 8–10 esempi
«prima → dopo», voci `ordina` sistemate, dubbi. Risposta finale ≤ 100 parole.
