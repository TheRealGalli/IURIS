# Revisione di qualità — Diritto romano, gruppo g04

File rivisto: `Diritto Romano /05 - Contenuti/u04.json` — unità 5, «Sacerdoti e interpreti» (pp. 49–54, 3 lezioni).
Controllato su `00 - Appunti e fonti/testo/pennacchio.txt` e su `studio/letture-src/testi/romano-iuris.txt`.

## Numeri

| | u04 |
|---|---|
| Rimandi corretti | 5 |
| Domande corrette sul posto | 8 (q002, q006, q008, q009, q010, q041, q042, q055) |
| Domande aggiunte | 7 (u04-q056 … u04-q062) → da 55 a 62 |
| Eventi corretti | 1 (ev-noctes-atticae) |
| Eventi aggiunti | 0 |
| Altri ritocchi (D) | 4 (due collegamenti sbagliati tolti, una riga di raccordo in l3, una definizione) |

## Correzioni principali

**A. Rimandi**
- l1, apertura: «Il quarto capitolo del manuale» (questa è l'unità 5) → «Il capitolo del manuale che corrisponde a
  questa unità»; «abbiamo già visto» ora dice dove: unità 4, *Il costume e la legge nell'esperienza arcaica*.
- l1: «Gli appunti riprendono qui una distinzione già vista nelle Premesse» → «già vista nell'unità 1 (*Premesse*)».
- l2: l'interpretatio «già incontrata» ora rinvia all'unità 4; sotto «Gli esempi di interpretazione pontificale» una
  riga dice che emancipatio, in iure cessio e mancipatio sono già state studiate nell'unità 4 (tolto il «già vista»
  senza riferimento).

**B. Quiz**
- **u04-q042** (multipla, l3): la risposta giusta era lunga il triplo dei distrattori. Distrattori riscritti, dello
  stesso genere e della stessa lunghezza.
- **u04-q010**, **u04-q009**, **u04-q041** (multiple): risposta giusta riconoscibile perché più lunga o più precisa;
  opzioni pareggiate (indice della corretta invariato).
- **u04-q008** (multipla): il distrattore «come maghi e indovini» si tradiva da solo; riformulato, spiegazione più utile.
- **u04-q055** (flashcard): diceva che la formula tramandata da Gellio era del testamentum calatis comitiis; è la
  formula dell'adrogatio (Noctes Atticae 5.19.9), pronunciata nella stessa assemblea. Risposta corretta.
- **u04-q002**, **u04-q006** (flashcard): domande «Elenca…» / «Spiega…» rese più precise.
- Aggiunte per punti senza domande: **q056** (multipla, diritto pubblico come «diritto del popolo»), **q057** (V/F, i
  pontefici consiglieri in ogni ambito, non solo nel sacro), **q058** (multipla, il precetto delle tre vendite
  nell'emancipatio), **q059** (V/F vero: in l2 c'era un solo vero su tre), **q060** (V/F, manus e non patria potestas
  sulla uxor in manu), **q061** (multipla, la donna entra nel potere del suocero se il marito è ancora figlio),
  **q062** (completa, adsertor libertatis e festuca).

**C. Cronologia**
- **ev-noctes-atticae**: titolo «Aulo Gellio scrive le Noctes Atticae» → «Le Noctes Atticae di Aulo Gellio» (uguale a
  quello dell'unità 3); descrizione che dice perché conta qui (unica fonte della formula dell'adrogatio).
- Nessun evento aggiunto: l'unità non cita altre date.

**D. Chiarezza**
- l2 e l3: `[[condicio|condizione]]` puntava alla voce «condicio» (condizione come elemento accidentale del negozio),
  ma il testo parla di condizione personale (del fiduciario, della moglie): collegamento tolto, testo invariato.
- Voce `testamentum-calatis-comitiis` (definizione): stessa imprecisione di q055 sulla formula di Gellio, corretta
  (id e resto della voce invariati).
- l3: la lezione cominciava con «### 4. Manumissio vindicta» senza dire di quale elenco; aggiunta una riga di raccordo.

## Dubbi rimasti (non toccati)

- **Gerarchia sacerdotale (p. 49)**: gli appunti danno rex sacrorum, flamini, auguri, feziali, pontefici, duoviri. Nella
  fonte antica (Festo, *ordo sacerdotum*) l'ordine è rex sacrorum, i tre flamini maggiori, pontefice massimo: il
  «quinto posto» è del pontefice massimo dopo i tre flamini, non dopo auguri e feziali. Sintesi, voce
  `ordini-sacerdotali`, mappa e domande q001, q007, q016, q049 seguono gli appunti. Da verificare sul manuale di
  Bretone prima di cambiare; annotato in `noteRedazione`.
- **Usus**: sintesi e domande lo presentano come rimedio «a un errore od omissione della coemptio» (così gli appunti);
  la voce di glossario aggiunge già la versione di Gaio (convivenza di un anno, *trinoctium*). Lasciato così.
- **Emancipatio**: «il precetto che impediva di vendere il figlio più di tre volte» è la formula degli appunti; la
  norma delle XII Tavole dice che dopo tre vendite il figlio è libero dal padre. Non è un errore, ma è impreciso.

## Difetti visti fuori dai file assegnati

- `ev-noctes-atticae` esiste con lo stesso id in u02 (unità 3) e in u04, con descrizioni e `annoFine` diversi (u02
  non ha `annoFine`, u04 ha 199): da controllare come li unisce il sync.

## Conferme

- `validate-content.mjs` su u04.json: **0 errori, 0 avvisi** (come prima).
- Nessun id tolto o cambiato: i 3 id di lezione e i 55 id di domanda di `id-prima.json` ci sono tutti; id delle voci, relazioni,
  mappa e `ordine` identici a prima; nessuna domanda ha cambiato tipo o lezione. Id nuovi: u04-q056 … u04-q062.
