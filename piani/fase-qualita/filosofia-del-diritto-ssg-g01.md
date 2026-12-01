# Revisione di qualità — Filosofia del Diritto SSG, gruppo g01 (u01, u02)

Data: 1 dicembre 2026. File toccati: `u01.json`, `u02.json` (solo domande, un evento, `noteRedazione`). Sintesi invariate.

## Numeri

| Unità | Rimandi corretti | Domande corrette / riscritte | Domande aggiunte | Eventi corretti | Eventi aggiunti |
|---|---|---|---|---|---|
| 1 (u01) | 0 | 15 | 2 (q068, q069) | 0 | 0 |
| 2 (u02) | 0 | 16 | 2 (q068, q069) | 1 | 0 |

Rimandi (A): nelle due unità non ci sono rimandi a «unità N», «capitolo N» o id di file nei testi per lo studente.
Gli unici rimandi sono generici e giusti («la si vedrà nella lezione successiva», «le lezioni successive», «più avanti il corso…»).

## Correzioni più importanti

Unità 1
- `u01-q024` (flashcard): la risposta cominciava con «Perché…» a una domanda «Quali conseguenze…»; riscritta.
- `u01-q008` (vero/falso): la lezione 1 aveva tre vero/falso tutti falsi; ora è un'affermazione vera (i segnali obbligano, non descrivono).
- `u01-q049`, `u01-q057` (vero/falso): affermazioni oscure («una prescrizione che descrive correttamente…») riformulate, con spiegazione che dice la versione giusta.
- `u01-q047`, `q048`, `q059`, `q061`, `q064`, `q006`, `q051`, `q052` (multipla): la risposta giusta era riconoscibile perché molto più lunga; opzioni riequilibrate, stesso indice corretto.
- `u01-q055`: allineata all'esempio della lezione (il vigile vieta di imboccare una strada contromano).
- `u01-q044` (ordina): data di Hume tra parentesi «(1739–1740)» nella forma «Nome (data)»; aggiunta la spiegazione.
- `u01-q039`: spiegazione completata (perché «norma invalida» è una contraddizione).
- Nuove: `u01-q068` (vero/falso: per Moore Hume è l'eccezione), `u01-q069` (multipla: non cognitivismo etico), entrambe nella lezione 3, che aveva solo 2 vero/falso e 3 multiple.

Unità 2
- `u02-q005` (multipla): era un doppione di `u02-q061` (volontà del più forte); riscritta sul giudizio di conformità, punto centrale della lezione 1 senza multipla.
- `u02-q053`, `q059`, `q035`, `q036`, `q016`, `q006`, `q048`, `q061` (multipla): opzioni riequilibrate (giusta troppo lunga).
- `u02-q009`, `u02-q020` (completa): varianti accettate («significato», «superiore»); a q020 aggiunta la spiegazione.
- `u02-q052`, `u02-q055` (vero/falso): spiegazioni che ora dicono la versione giusta (trascendentale ≠ trascendente; statico = deduzione dal contenuto).
- `u02-q015`, `q024`, `q032`: ritocchi di lingua («Nel statico» → «Nello statico», «in modo procedurale corretto», contenuto della Grundnorm come nella sintesi).
- Evento `ev-teoria-dei-tipi-logici`: descrizione allineata alla sintesi («per uscire dai paradossi», non «per risolvere») e completata con ciò che conta per la materia (Kelsen ne ricava la norma fondamentale); aggiunto il concetto `grundnorm`.
- Nuove: `u02-q068` (flashcard: i tre punti sulla validità, che la sintesi dice chiesti all'esame uno per uno), `u02-q069` (vero/falso falso: conformità solo procedurale nello Stufenbau; la lezione 2 aveva 3 veri su 4).

## Dubbi rimasti (non toccati)

- Eventi dell'unità 1: `data` è «1903 d.C.» e «1739 d.C.»; il Trattato di Hume esce nel 1739–1740 (lo dice già la descrizione). Lasciati così per coerenza con gli altri eventi della materia; se il coordinatore preferisce «1739–1740» va cambiato solo il campo `data`.
- Unità 2, lezione 1: il «filosofo del Novecento» delle domande giuste è indicato come Wittgenstein «per richiamo» (gli appunti non lo nominano): non ho aggiunto domande su questo punto.
- Unità 2: non ho aggiunto un evento per la *Dottrina pura del diritto* (1934): esiste già `ev-dottrina-pura` in un'altra unità e la sintesi di u02 non cita la data.
- `u01-q045` (abbina) è assegnata alla lezione 4 ma copre nozioni di tutta l'unità (pp. 2–11): lasciata dov'è (vietato spostare).

## Difetti in file non miei

Nessuno rilevato (non ho aperto glossario, oltre, schede inverse).

## Conferma

- `validate-content.mjs`: `u01.json` 0 errori, 0 avvisi; `u02.json` 0 errori, 0 avvisi.
- Nessun id tolto o cambiato: confronto con `HEAD` (lezioni, domande, voci, eventi di ogni file tutti presenti) e con `id-prima.json` (chiave «Filosofia del Diritto SSG»: tutti gli id presenti nella cartella; u01 67 → 69 domande, u02 67 → 69). Nessun tipo cambiato, nessuna domanda spostata. Formato dei file invariato (indentazione a 2 spazi).
