# Revisione di qualità — Diritto romano, gruppo g03

File: `Diritto Romano /05 - Contenuti/u03.json` (unità 4 per lo studente, «Il costume e la legge nell'esperienza arcaica»).

## Numeri

| | u03.json |
|---|---|
| Rimandi corretti | 3 |
| Domande corrette sul posto | 21 (15 a scelta multipla riequilibrate, 4 «completa», 1 «ordina», 1 «abbina») |
| Domande aggiunte | 6 (`u03-q163` … `u03-q168`): da 162 a 168 |
| Eventi corretti | 15 su 23 (2 date, 2 titoli, 15 descrizioni) |
| Eventi aggiunti | 0 |
| Altri ritocchi | 2 collegamenti errati tolti, 12 secoli completati con l'era |

Lunghezza delle sintesi: 9.227 → 9.235 parole.

## Correzioni principali

1. **`ev-lex-hortensia`**: `anno` era -286 con data «287 a.C.» → -287 (finiva fuori posto in cronologia).
2. **`ev-codice-di-hammurabi`**: data «II millennio a.C. (≈200 anni dopo…)», anno -1800 → «XVIII sec. a.C.», anno -1750
   (regno di Hammurabi 1792–1750 a.C.); stessa forma nella voce di `u03-q155` (ordina), che prima diceva «(≈200 anni dopo)»
   e suggeriva la posizione.
3. **`u03-l8`, tabella dei soggetti della mancipatio**: «Mancipio dans» portava alla voce `mancipatio-familiae` e «Mancipio
   accipiens» a `testamentum-per-aes-et-libram`: collegamenti tolti.
4. **Rimandi**: abstract e `u03-l1` dicevano «il capitolo (terzo)» → «l'unità»; in `u03-l2` «Le abbiamo già viste» ora
   rimanda a «(unità 3, *Le «leggi antiche»*)».
5. **Scelta multipla con la risposta giusta riconoscibile perché più lunga o più precisa**: riscritte le opzioni di
   `u03-q007`, `q024`, `q037`, `q038`, `q040`, `q055`, `q072`, `q085`, `q101`, `q102`, `q115`, `q130`, `q132`, `q147`;
   in `u03-q100` il distrattore «18 mesi» (fuori genere) è diventato «90 giorni». Indice della risposta giusta invariato.
6. **Completa**: `u03-q077` aveva una frase sgrammaticata («si dividono in di accertamento»); aggiunte varianti accettate in
   `u03-q045` (Fabio Pittore), `u03-q137` (mancipazioni), `u03-q152` (rapporti obbligatori).
7. **`u03-q160` (abbina)**: «Mancipatio → Trasferisce le res mancipi» poteva andare anche alla in iure cessio → «…con bronzo
   e bilancia».
8. **Domande nuove** su punti senza copertura: massima di Giuliano (`q163`, vero/falso, l4), possesso temporaneo della cosa
   nel sacramentum in rem (`q164`, multipla, l6), pignoris capio e giorni nefasti (`q165`, completa, l7), dominium ex iure
   Quiritium (`q166`, flashcard, l8), i *sui* (`q167`, flashcard, l10), taglione e patto (`q168`, multipla, l10).
9. **Eventi**: descrizioni riscritte perché dicano che cosa è successo e perché conta (provocatio 509/449/300 a.C. e leges
   Porciae, lex Aemilia, Liciniae Sextiae, Silia e Calpurnia, Institutiones di Gaio, raccolte orientali); lex Valeria del
   509 a.C. segnata come data tradizionale; titoli «Prime leggi in Mesopotamia» e «Lex Valeria del 300 a.C. sulla provocatio».
10. **Secoli senza era** («V secolo», «IV secolo», «II sec.») completati in sintesi, punti chiave, memoria, mappa,
    etichetta di una relazione e in un punto di `u03-q030`.

Le correzioni di fatto sono annotate in `noteRedazione`.

## Dubbi rimasti (non toccati)

- **Obvagulatio «per tre giorni»** (sintesi `u03-l10`, voce, `u03-q144`, memoria): così gli appunti (p. 48), ma il testo
  decemvirale «tertiis diebus» si intende di solito «ogni terzo giorno». Da decidere se precisare.
- **Catene «non più di 15 libbre»** (`u03-l7`): il testo di XII Tab. 3.3 è discusso nella tradizione manoscritta (massimo
  o minimo); la sintesi segue la lettura «massimo» già scelta in redazione. Non ho aggiunto domande su questo punto.
- **Condictio «entro 30 giorni»** e poi «il trentesimo giorno» (`u03-l6`, voce, `u03-q083`): è la formulazione degli
  appunti; Gaio parla del trentesimo giorno. Lasciato com'è.
- **`ev-tempio-di-cerere`** resta un periodo approssimato (VI–V sec. a.C.), come negli appunti; la dedica tradizionale del
  tempio (493 a.C.) non è negli appunti e non l'ho inserita.

## Difetti in file non miei

Nessuno rilevato: non ho aperto in scrittura altri file. I collegamenti di `u03.json` puntano tutti a voci esistenti nella materia.

## Chiusura

- `validate-content.mjs` su `u03.json`: **0 errori, 0 avvisi**.
- Controllo con script: tutti gli id di lezioni (10), domande (162), voci (74) ed eventi (23) presenti prima ci sono
  ancora (confronto con `id-prima.json` e con la versione in git); nessun `tipo` o `lezione` di domanda cambiato;
  formattazione del file invariata (indentazione a 2 spazi).
