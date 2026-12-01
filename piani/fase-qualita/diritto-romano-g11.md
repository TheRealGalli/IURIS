# Revisione di qualità — Diritto Romano, `u11.json` (unità 14, «Il diritto codificato tardo-antico»)

Etichetta: diritto-romano-g11 · 1 dicembre 2026

## Numeri

| Voce | Numero |
|---|---|
| Rimandi interni corretti | 2 |
| Domande corrette o riscritte sul posto | 13 |
| Domande aggiunte | 5 (`u11-q152` … `u11-q156`) |
| Eventi corretti | 7 |
| Eventi aggiunti | 1 (`ev-scoperta-fragmenta-vaticana`) |
| Collegamenti `[[…]]` corretti nelle sintesi | 7 |
| Voci di `memoria` corrette | 2 |
| Note redazionali tolte dalle sintesi | 8 |

Domande: 151 → 156. Eventi: 20 → 21. Lezioni e voci invariate (10 e 59). Sintesi entro il −3% della lunghezza di prima.

## Correzioni principali

1. **Rimandi (A)**: `u11-l1` cominciava con «Il capitolo tredicesimo apre…», che lo studente può scambiare per l'unità 13 (*Le idee giusnaturalistiche*): ora «Questa unità apre…». `u11-l10` chiudeva con «oggetto dell'unità successiva»: ora «unità 15, *La codificazione giustinianea*». I rimandi «§ 1 … § 5» sono paragrafi del manuale e restano.
2. **Memoria `u11-l4`**: il De rebus bellicis era ancora detto rivolto «a Costantino», in contrasto con la sintesi (imperatori regnanti, forse Valentiniano I e Valente). Corretto.
3. **Memoria `u11-l9`**: subscriptio = «anno di emanazione» → «data e luogo di emanazione», come nella sintesi e nella voce.
4. **Collegamenti sbagliati**: «Ermogeniano» inteso come codice puntava al giurista (`ermogeniano`) in `u11-l6`, `u11-l9`, `u11-l10` → ora `codex-hermogenianus`. Tolti i collegamenti di «condizione» (sociale, e «condizione» nel senso di requisito) alla voce `condicio` (`u11-l1`, `u11-l7`) e di «Costantinopoli» (la città) alla voce `scuola-di-costantinopoli` (`u11-l1`, `u11-l2`).
5. **Edictum Theoderici** (`u11-l10` e `ev-edictum-theoderici`): la sintesi e l'evento mostravano allo studente il refuso degli appunti («870 d.C.»). Ora: datazione incerta, tra seconda metà del V e inizio del VI secolo d.C., con i regni dei due Teodorico (453–466 e 493–526, già verificati in `noteRedazione`).
6. **Multiple con la risposta giusta riconoscibile** (la più lunga o l'unica con la data): riscritte le opzioni di `u11-q007`, `q009`, `q051`, `q076`, `q077`, `q092`, `q119`, `q132`, `q134`, `q135` (stessa risposta giusta, stesso indice).
7. **Flashcard**: `u11-q046` aveva una domanda contorta e una risposta senza soggetto, riscritta; `u11-q128` «Che cosa sai dell'Edictum Theoderici?» → domanda precisa (attribuzione, ragioni, fonti).
8. **Note redazionali visibili nelle sintesi** («negli appunti…», «la pagina 196 è bianca», «La prof. sottolinea…») tolte o ridotte in `u11-l3`, `l4`, `l5`, `l8`, `l9`, `l10`; il contenuto è in `noteRedazione`.
9. **Domande nuove** su punti senza copertura: `q152` (v/f, Pauli Sententiae non solo di Paolo e alterate), `q153` (flashcard, i cinque giuristi della Collatio = quelli della Legge delle citazioni), `q154` (v/f, contenuto del Gregoriano contro quello del Teodosiano), `q155` (multipla, compito della commissione del 435), `q156` (flashcard, Eurico).
10. **Eventi**: descrizioni che dicono perché il fatto conta per `ev-codex`, `ev-legge-delle-citazioni`, `ev-codex-theodosianus`, `ev-lex-romana-visigothorum`, `ev-edictum-theoderici`, `ev-codice-di-eurico` (anno 480 → 475 circa, sempre approssimato); `ev-dominato` aveva `data` «dal 284 d.C.» con `annoFine` 565 → «284–565 d.C.». Nuovo evento per il 1821 (scoperta del palinsesto dei Fragmenta Vaticana), data citata in sintesi, memoria e cinque domande.

## Dubbi rimasti (non toccati)

- **Consultatio veteris cuiusdam iurisconsulti**: «poco prima della metà del V secolo d.C.» viene dagli appunti; parte della dottrina la colloca più tardi (fine V – inizio VI secolo, in Gallia). Lasciata com'è in sintesi, domande ed evento.
- **Palinsesto dei Fragmenta Vaticana**: «scrittura del VII secolo sopra una del IV–V» è il dato degli appunti; la scrittura superiore è di solito datata all'VIII secolo. Non cambiato.
- **Primo codice teodosiano «da Costantino in poi (dal 306 d.C.)»**: le costituzioni del Teodosiano partono in realtà dal 312–313. Lasciato il dato degli appunti.
- **Tetrarchia**: la sintesi di `u11-l2` parla di «Impero d'Oriente (capitale Costantinopoli)» già per l'età di Diocleziano, che è un anacronismo degli appunti (Costantinopoli è del 330). Manca la data della Tetrarchia (293), quindi non c'è un evento dedicato.
- Negli enunciati compare «1821 d.C.» (`q072`, `q076`, `q082`, `q083`, `q145`): pesante ma corretto; non so se `check-domande` lo pretende, quindi non toccato.
- Restano in sintesi due rinvii alle pagine del manuale («manuale, pp. 360 e 362», «manuale, p. 368»): sono pagine del Bretone, non degli appunti.

## Difetti visti in file che non potevo toccare

- Nessuna voce «Costantinopoli» (città, nuova capitale): esiste solo `scuola-di-costantinopoli` (`u09.json`, `oltre-04.json`), per questo il collegamento era improprio.
- `alias.json` mappa `rescritto` → `rescripta`: in `u11-l3` convivono i collegamenti `[[rescritto|rescripta]]` e `[[rescripta|procedura per rescriptum]]`, che portano alla stessa voce. Innocuo.

## Chiusura

- `validate-content.mjs` su `u11.json`: **0 errori, 0 avvisi**.
- Confronto con `id-prima.json` (chiave «Diritto Romano ») e con la copia del file prima delle modifiche: **nessun id tolto o cambiato** (lezioni 10/10, domande 151/151, voci 59/59, eventi 20/20 presenti), nessuna domanda con `tipo` o `lezione` cambiati, `ordine` invariato, formato del file invariato.
