# Revisione di qualità — Diritto Costituzionale, gruppo g06 (u06, u07)

1 dicembre 2026. File toccati: `u06.json` (unità 6, *L'organizzazione e gli atti dei pubblici poteri*) e `u07.json`
(unità 7, *La Costituzione dello Stato*). Nessun altro file modificato.

## Numeri

| | u06 | u07 |
|---|---|---|
| Rimandi interni corretti | 0 (nessun rimando a unità/capitoli nei testi per lo studente) | 0 (idem) |
| Domande corrette o riscritte sul posto | 9 | 13 |
| di cui riscritte su un altro punto (doppioni) | 2 | 1 |
| Domande aggiunte | 3 (q704–q706) | 6 (q702–q707) |
| Eventi corretti | 0 (l'unità non ha eventi) | 7 |
| Eventi aggiunti | 0 | 1 |
| Domande totali prima → dopo | 81 → 84 | 110 → 116 |

## Correzioni principali

**u06**
- `u06-q502` era un doppione di `u06-q701` (parere facoltativo/obbligatorio/vincolante): riscritta sulla
  rappresentanza usata solo in via eccezionale da Stato ed enti pubblici.
- `u06-q024` era un doppione di `u06-q702` (i tre controlli): riscritta su organi esterni/interni e primari/secondari.
- `u06-q504`, `u06-q505`, `u06-q515` (multiple): distrattori implausibili («atto legislativo che sostituisce la
  decisione», «è una sentenza perché applica un indirizzo politico») rifatti nello stesso genere della risposta giusta.
- `u06-q035` (abbina): con gli esempi c'erano doppie soluzioni (vice-prefetto e direttore generale sono anche organi
  individuali; il Consiglio di Stato è anche collegiale): ora abbina il tipo di organo al suo carattere.
- `u06-q503` e `u06-q511` (flashcard): domanda e risposta rese precise. `u06-q519`: chiave `rigidita` → `rigidit`.
- Nuove: `u06-q704` (Locke, Montesquieu, conflitto di attribuzione), `u06-q705` (incompetenza assoluta e relativa),
  `u06-q706` (provvedimento e atti strumentali): punti della sintesi senza domande.

**u07**
- `u07-q525` e `u07-q526` (serie «procedimenti»): la prima deliberazione dell'art. 138 era detta «a maggioranza
  relativa» → «maggioranza semplice» (annotato in `noteRedazione`). In `u07-q526` anche chiavi dei punti sensate
  (prima erano pezzi di parole: «devono», «passare») e punteggiatura; `u07-q527` domanda e risposta ripulite.
- `u07-q519` (vero/falso) ripeteva `u07-q013` e `u07-q009` (Statuto flessibile): riscritta sul significato
  prescrittivo di costituzione (art. 16 della Dichiarazione del 1789), che non aveva domande.
- `u07-q009`, `q027`, `q028`, `q048`, `q065`, `q502`: la risposta giusta era riconoscibile perché molto più lunga;
  opzioni riequilibrate. `u07-q512`: distrattori rifatti (principi e articoli vicini).
- `u07-q036` (ordina cronologica): voci nella forma «fatto (data)».
- `u07-q516` (completa): frase finale resa chiara.
- Sintesi `u07-l3`: riga vuota dell'art. 44 nella tabella dello Stato sociale completata con il testo della norma.
- Eventi: descrizioni rese autonome e legate alla materia (`ev-marcia-su-roma`, `ev-prima-seduta-costituente`,
  `ev-enrico-de-nicola`, `ev-promulgazione-della-costituzione`, `ev-costituzione-italiana`,
  `ev-proclamazione-del-regno-d-italia`); titolo parlante per `ev-decreto-luogotenenziale-151-1944`;
  `ev-commissione-dei-75` (31 gennaio 1947) spostato prima degli eventi di dicembre 1947.
  Nuovo: `ev-decreto-luogotenenziale-98-1946` (16 marzo 1946, referendum istituzionale affidato al popolo).
- Nuove: `u07-q702` (forza attiva e passiva), `q703` (costituzione materiale), `q704` (sistema elettorale e partiti
  della Costituente), `q705` (primo voto politico delle donne), `q706` (art. 9 modificato nel 2022), `q707`
  (adattamento automatico alle consuetudini internazionali).

## Dubbi rimasti

- u06-l3, sintesi: «la maggioranza semplice è la metà più uno dei presenti» convive con la tabella finale («più
  favorevoli che contrari fra i voti rilevanti»). È una semplificazione già discussa nell'audit del 17 novembre:
  lasciata com'è.
- u07: i tipi di tre eventi della stessa vicenda non sono uniformi (`ev-approvazione-costituzione` = legge,
  `ev-promulgazione-della-costituzione` = codificazione, `ev-costituzione-italiana` = istituzione). Non cambiati,
  perché gli stessi id possono essere definiti anche in altre unità.
- u07: `ev-costituente` (2 giugno 1946) e, in u08, `ev-primo-voto-delle-donne-in-un-elezione-politica-nazionale`
  cadono nello stesso giorno: sono due fatti distinti, ma in cronologia compaiono affiancati.

## Difetti visti in file non miei

- Nessun difetto da segnalare nei file sorgente di altri. La frase «a maggioranza relativa» corretta in `u07-q525`/`q526`
  compare ancora solo nei file generati (`studio/public/content/…`), che il `sync` del coordinatore rigenera.

## Conferme

- `validate-content.mjs`: `u06.json` 0 errori, 0 avvisi; `u07.json` 0 errori, 0 avvisi (come prima).
- Controllo con script sugli id: tutti gli id di lezioni, domande, voci ed eventi presenti prima nei due file (e in
  `id-prima.json` per la materia) ci sono ancora; nessun `tipo` e nessuna `lezione` di domanda cambiati; nessun id
  doppio. Formato dei file invariato (u06 rientro 2, u07 rientro 1).
