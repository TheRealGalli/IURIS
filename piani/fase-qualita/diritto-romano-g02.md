# Revisione di qualità — Diritto Romano, gruppo g02

File rivisto: `Diritto Romano /05 - Contenuti/u02.json` (unità 3 per lo studente, «Le «leggi antiche» e il senso della tradizione»).

## Numeri

| Voce | Numero |
|---|---|
| Rimandi corretti (A) | 3 |
| Domande corrette sul posto | 14 (di cui 2 riscritte su un altro punto) |
| Domande aggiunte | 3 (`u02-q120`, `u02-q121`, `u02-q122`) |
| Eventi corretti | 18 (1 data, 5 titoli, 18 descrizioni) |
| Eventi aggiunti | 0 |
| Ritocchi di chiarezza (D) | 3 |

Domande: 119 → 122. Eventi: 18 → 18. Lunghezza delle sintesi: 6.261 → 6.269 parole.

## Correzioni principali

1. **`ev-lex-hortensia`**: `anno` era -286 mentre `data` diceva «287 a.C.» (la sintesi e le domande usano il 287). Ora -287; la descrizione ricorda la variante 286.
2. **Rimandi** (`u02-l1`, `u02-l3`): «Apertura del capitolo secondo» poteva essere letto come «unità 2» (questa è l'unità 3): ora «capitolo degli appunti sulle «leggi antiche»»; «si chiude anche il capitolo (lezione 7)» → «questa unità (lezione 7, *Giuristi e antiquari*)»; il rinvio all'età regia ora porta il numero reale («unità 2, *Le origini…*»). Tolto anche «Gli appunti inseriscono qui…».
3. **`u02-q028`** (vero/falso, lezione 2): era un doppione di `u02-q019` e la lezione aveva 3 veri su 4. Ora è un'affermazione falsa («l'eguaglianza… cancella le gerarchie sociali e i gradus dignitatis»).
4. **`u02-q089`** (vero/falso, lezione 6): il falso era capzioso («Cicerone, poco esperto di filosofia…»). Riscritta sullo scopo dell'elogio nel De oratore (non erudito ma ideologico e politico).
5. **`u02-q007`**: la domanda diceva «versione più accolta della tradizione», ma Livio parla di bronzo; ora «secondo la ricostruzione più seguita», senza «Secondo il corso» nella spiegazione; opzioni di lunghezza uguale.
6. **Multiple con la risposta giusta riconoscibile perché la più lunga**: riequilibrate `u02-q010`, `q023`, `q025`, `q026`, `q041`, `q042`, `q086`, `q088`, `q104` (posizione della risposta invariata). In `u02-q056` tutte le opzioni hanno ora la data.
7. **`u02-q066`**: la risposta ora nomina Ateio Capitone e Aulo Gellio. **`u02-q031`**: accettate le varianti «dare a ognuno il suo», «dare a ciascuno il proprio».
8. **Domande nuove**: `u02-q120` (multipla, anno delle 35 tribù), `u02-q121` (vero/falso, tribuni della plebe: collegio di dieci con veto), `u02-q122` (flashcard, valore pedagogico delle XII Tavole nel De oratore).
9. **Eventi**: tutte le descrizioni dicono ora che cosa è successo e perché conta. `ev-distruzione-xii-tavole` segnala che il 390 a.C. è la data tradizionale; `ev-tripertita` che il 198 a.C. è l'anno del consolato di Sesto Elio, non dell'opera. Titoli resi nominali: `ev-de-officiis`, `ev-costituzione-mista`, `ev-trentacinque-tribu`, `ev-ius-civile-forme-autonome`, `ev-giurisprudenza-editto-pretorio`.
10. **Secoli con l'era**: «III secolo a.C.» (`u02-l2`), «V secolo a.C.» (`u02-l6`).

Le correzioni sono annotate in fondo a `noteRedazione`.

## Dubbi rimasti (non toccati)

- `u02-l1`: «latino del secondo quarto del VI secolo a.C.» come termine di confronto per la lingua delle XII Tavole. È ciò che dicono gli appunti (`pennacchio.txt`, riga 268) e l'ho lasciato; non ho verificato sul manuale se sia un riferimento al cippo del Foro o un refuso per «V secolo».
- Polibio «storico greco del III–II secolo a.C.»: è vissuto quasi tutto nel II secolo a.C. (nato intorno al 200). Lasciato come negli appunti.
- `ev-tripertita` resta con `anno: -198` senza `approssimato`: la data dell'opera non è nota, ho solo chiarito la descrizione.
- `u02-q048` e `u02-q119` sono due aperte della stessa lezione che si sovrappongono sulle assemblee; entrambe rispondono a tracce d'esame di Starace, quindi non le ho toccate.
- Le sintesi riportano le pagine del manuale («Testo nel manuale a p. 37»): utili, ma da non confondere con le pagine degli appunti. Lasciate.
- Non ho riletto una per una le 61 definizioni delle voci: ho solo controllato che non contengano rimandi a unità o capitoli.

## Difetti in file non miei

- `Diritto Romano /05 - Contenuti/u03.json`: `ev-lex-hortensia` ha ancora `anno: -286` con `data: "287 a.C."` (in `u08.json` è già -287). Dopo il sync lo stesso evento potrebbe avere due anni diversi.

## Conferme

- `validate-content.mjs` su `u02.json`: 0 errori, 0 avvisi.
- Nessun id tolto o cambiato: tutti gli id `u02-*` di lezioni e domande di `id-prima.json` sono presenti; voci ed eventi coincidono con quelli della versione in git. Nessun cambio di `tipo` o di `lezione`; `ordine` invariato.
