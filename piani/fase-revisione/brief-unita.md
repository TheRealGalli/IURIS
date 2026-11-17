# Approfondimento delle unità di Filosofia SSG e Filosofia M-Z — istruzioni per i subagenti

Cartella di lavoro (worktree): `/Users/carlogalli/Desktop/IURIS/.claude/worktrees/project-review-improvement-dcca8c`
(di seguito `W`). Le **fonti** non sono in git: si leggono, in sola lettura, in
`/Users/carlogalli/Desktop/IURIS/<Materia>/00 - Appunti e fonti/testo/`. Non scrivere mai fuori da `W`.
Scrivi in italiano. Leggi prima `W/studio/CONTENUTI.md` (formato) e `W/AGENTS.md` («Qualità dei contenuti»).

## Il problema

Carlo trova Filosofia SSG e Filosofia M-Z «meno studiate» di Filosofia A-L e di Diritto romano. Le misure lo confermano:

| Materia | Parole di sintesi per pagina di fonte | Parole per lezione (mediana) |
|---|---|---|
| Filosofia A-L (riferimento) | ~380 | 981 |
| Diritto romano (riferimento) | ~375 | 875 |
| Filosofia M-Z | ~285 | 630 |
| Filosofia SSG | ~200 | 568 |

**Prima di cominciare leggi per intero due unità di riferimento** e prendi quello come livello:
`W/Filosofia del Diritto/05 - Contenuti/u05.json` e `W/Diritto Romano /05 - Contenuti/u06.json`
(sintesi articolate con titoletti, tabelle, esempi, passaggi logici spiegati; punti chiave e aiuti di memoria;
definizioni piene; domande che vanno a fondo).

## Che cosa fare sulle tue unità (`uNN.json` assegnate: sono gli unici file di contenuto che modifichi)

Fonti da usare insieme: il testo IURIS della materia (`W/studio/letture-src/testi/filosofia-<ssg|mz>-iuris.txt`, già
ripulito, stessa numerazione di pagina) e la fonte grezza (`ssg-fonte.txt` / `mz-fonte.txt` in `testo/`), per non
perdere nulla. Per ogni lezione rileggi **tutte** le sue pagine e poi:

1. **Sintesi**: riscrivila/ampliala finché basta per ripetere senza riaprire il testo. Obiettivo ~350 parole per
   pagina di fonte (per le sbobinature SSG, dove la pagina è diluita, almeno ~300 e comunque ogni concetto, autore,
   opera, esempio, distinzione e passaggio argomentativo della fonte); lezione tipica 800–1.100 parole. Titoletti `###`,
   tabelle per le distinzioni e i confronti tra autori, esempi della fonte, collegamenti `[[id|testo]]` alla prima
   occorrenza di ogni voce. **Spiega**, non elencare: perché l'autore sostiene la tesi, contro chi, con quale
   argomento, che obiezioni riceve. Niente riempitivi e niente fatti non presenti nella fonte, salvo ciò che è
   **certo** e serve a capire (date di nascita/morte, anno e titolo esatto di un'opera, contesto storico essenziale):
   ogni aggiunta di questo tipo va elencata in `noteRedazione`. Mai inventare; un dubbio va in `noteRedazione`.
2. **`puntiChiave` e `memoria`**: completi e utili (confronta con le unità di riferimento).
3. **Concetti dell'unità**: definizioni piene (obiettivo ≥ 60 parole, nessuna sotto 40), scritte dalla fonte; aggiungi
   le voci che la fonte tratta e mancano (autori con `premessa`, opere, concetti), riusando gli id già esistenti
   nella materia e nelle altre filosofie (`W/Filosofia del Diritto*/05 - Contenuti/`, stesso id per Kelsen, Hart, Kant…)
   e gli ID CANONICI di `CONTENUTI.md`. Ogni voce nuova va nei `concetti` della lezione giusta e ha almeno una domanda.
4. **Domande**: rileggi quelle esistenti (risposta giusta? distrattori plausibili ma sbagliati? `pagine` e lezione
   corrette? niente domande banali o doppie) e correggi. Aggiungi domande sul contenuto nuovo, soprattutto `aperta`
   (con `traccia` e `punti` con `chiavi`) e domande di ragionamento/confronto tra autori. Obiettivo ≥ 16 per lezione.
5. **Eventi** con date certe (opere, nascite di scuole, sentenze, leggi) dove mancano; **relazioni** tra voci sensate.
6. **Errori**: correggi quelli che trovi e annota in `noteRedazione`. `note` («Da sapere») solo consigli di studio brevi.

## Vincoli tecnici

- **Non cambiare mai gli id esistenti** di unità, lezioni, domande, concetti, eventi (i progressi degli studenti
  sono legati agli id) e non cancellare domande valide: una domanda sbagliata si corregge mantenendo l'id.
  Id nuovi in coda, secondo lo schema dell'unità. Non cambiare `pagine` delle lezioni né la divisione in lezioni.
- File condivisi (`glossario.json`, `oltre-*.json`, `schede-inverse.json`, `quadro.json`, `materia.json`): **non
  modificarli**. Proposte per il glossario (voci nuove o definizioni/premesse da migliorare che non stanno nella tua
  unità) e nuovi approfondimenti «oltre» per le voci importanti: scrivile in
  `W/piani/fase-revisione/<tuo-nome>-glossario.json` e `<tuo-nome>-oltre.json`, nello stesso formato dei file veri
  (guarda `glossario.json` e un `oltre-NN.json` della materia); il coordinatore le unisce. Gli «oltre» sono
  approfondimenti che vanno **oltre** la fonte: solo fatti certi, con fonti (opera, anno), niente invenzioni.
- Dopo ogni unità: `export PATH=/usr/local/bin:$PATH && cd W && node studio/scripts/validate-content.mjs "<Materia>/05 - Contenuti/uNN.json"`
  → 0 errori (gli avvisi vanno letti e ridotti). JSON sempre valido.
- Non lanciare `sync`, `build`, `check:build`, né server. Non fare commit. Non toccare `studio/` né altre materie.
- Lavora un'unità alla volta e completala prima di passare alla successiva: meglio tutte le unità fatte bene che
  metà perfette. Se il lavoro è molto, dai priorità a sintesi → domande → definizioni → resto.

## Resoconto

`W/piani/fase-revisione/<tuo-nome>.md`: per unità, parole di sintesi prima/dopo, domande prima/dopo, voci aggiunte,
errori corretti (anche quelli che riguardano il testo IURIS degli Originali: pagina e correzione, li riporta il
coordinatore), aggiunte non presenti nella fonte, dubbi. Risposta finale al coordinatore: ≤ 100 parole.
