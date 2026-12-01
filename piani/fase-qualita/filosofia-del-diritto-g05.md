# Revisione di qualità — Filosofia del Diritto, gruppo g05

File rivisto: `Filosofia del Diritto/05 - Contenuti/u07.json` (unità 7, «Regole ed eide e ius publicum: dalla
Grundnorm alla pubblicità kantiana»). Revisione A–D completa: 6 lezioni, 89 domande, 10 eventi letti per intero.

## Numeri

| | u07 |
|---|---|
| Rimandi corretti | 3 |
| Domande corrette o ritoccate | 24 |
| Domande aggiunte | 2 (`u07-q090`, `u07-q091`) → da 89 a 91 |
| Eventi corretti | 10 (2 date precisate, 10 descrizioni, 2 liste di voci) |
| Eventi aggiunti | 0 |
| Collegamenti a voce sbagliata tolti | 2 |

## Correzioni principali

1. **Rimandi (A)** — `u07-l2`: «studiate nei capitoli precedenti» → «nelle unità 5 e 6 (*Doveri pragmatici* e
   *Doveri sintattici*)». `u07-l1`: «i due significati della Grundnorm già stabiliti» → «già distinti nell'unità 6
   (*Doveri sintattici e norma fondamentale*)». `u07-l3`: «Con il capitolo «Ius publicum»» → «Con «Ius publicum»,
   seconda parte di questa unità» (il capitolo del manuale non corrisponde a un'unità).
2. **Collegamenti sbagliati (D)** — `u07-l6`: *vollkommene Pflichten* puntava a `imperativo-categorico` (tolto: la
   voce giusta, `dovere-perfetto`, è già collegata accanto); «giustizia sociale tra i popoli» puntava a
   `giustizia-societaria`, che è la voce di Cotta (unità 14): collegamento tolto.
3. **Multiple con la risposta giusta riconoscibile dalla lunghezza** — `u07-q018`, `q019`, `q032`, `q046`, `q060`,
   `q061` (la giusta era lunga il doppio dei distrattori: accorciata, il dettaglio è passato nella spiegazione) e
   `q007`, `q033`, `q045`, `q059`, `q075` (distrattori allungati e resi dello stesso genere). Ora le quattro opzioni
   hanno lunghezze simili in tutte le multiple. Posizione della risposta giusta invariata.
4. **`u07-q082` (ordina cronologica)** — voci nella forma «Nome (data)»; spiegazione riscritta.
5. **`u07-q065` (completa)** — aggiunte le varianti accettate («tramite», «medio»; «esterna»).
6. **«Secondo il testo» / «Il testo dice»** tolti da domande e spiegazioni: `q008`, `q010`, `q022`, `q028`, `q031`,
   `q034`, `q036`, `q043`, `q045`, `q048`, `q050`, `q066`.
7. **Domande nuove** — `u07-q090` (flashcard, lezione 4): regole d'ingaggio segrete del 2004, Luftsicherheitsgesetz
   e sentenza del 15 febbraio 2006, prima presenti solo in una spiegazione; `u07-q091` (completa, lezione 6): doveri
   perfetti (negazione impensabile) e imperfetti (impossibile da volere), che non avevano un completamento.
8. **Cronologia (C)** — `ev-intervento-nato-jugoslavia` → «24 marzo 1999»; `ev-guerra-iraq-2003` → «20 marzo 2003»;
   `ev-zum-ewigen-frieden`: tolto «Il testo indica il 1796», sostituito con il fatto (prima edizione 1795, seconda
   ampliata 1796); `ev-luftsicherheitsgesetz`: data della legge (11 gennaio 2005) e della sentenza nella descrizione;
   tutte le descrizioni ora dicono perché l'evento conta nell'argomento di Incampo; aggiunta la voce
   `universalizzabilita` a `ev-fondazione-metafisica-costumi` e `ev-commentario-stuckart-globke`.
9. `noteRedazione` (stringa) aggiornata con le correzioni di fatto.

## Dubbi rimasti

- **Regole d'ingaggio italiane del 2004**: nessun evento aggiunto, perché l'atto è classificato e la data
  (2 aprile 2004) viene solo da letteratura secondaria, come già annotato in `noteRedazione`.
- Le date del giorno per NATO 1999 e Iraq 2003 non sono nel manuale: sono date notorie (inizio delle operazioni).
- `ev-luftsicherheitsgesetz` resta con `data` «2005–2006 d.C.» (intervallo): i giorni esatti sono nella descrizione.
- Coppie di domande sullo stesso punto ma di tipo diverso (`q060`/`q064` forma → giustizia; `q073`/`q078` primato
  della forma; `q044`/`q049` il tiranno): lasciate, perché non sono poste nello stesso modo.
- La regola «Nome (data)» per le `ordina` cronologiche non è ancora controllata da `validate-content.mjs`
  (il caso `ordina` verifica solo consegna ed elementi): se la si vuole obbligatoria, va aggiunta allo script.

## Difetti in file non miei

Nessuno riscontrato. Nota: `ev-ricerche-filosofiche` (Wittgenstein) esiste solo nell'unità 3; qui l'opera è citata
senza data, quindi non ho duplicato l'evento.

## Chiusura

- `validate-content.mjs` su `u07.json`: **0 errori, 0 avvisi** (come prima).
- Id: nessun id tolto o cambiato rispetto a `HEAD` e a `id-prima.json` (lezioni 6/6, domande 89/89 + 2 nuove,
  voci 38/38, eventi 10/10); nessuna domanda ha cambiato `tipo` o `lezione`. Formato del file invariato
  (indentazione a 2 spazi).
