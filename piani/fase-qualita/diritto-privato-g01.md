# Revisione di qualità — Diritto privato, gruppo 01 (u01, u02, u03)

1 dicembre 2026. File toccati: `Diritto Privato/05 - Contenuti/u01.json`, `u02.json`, `u03.json` (più questo resoconto).

## Incidente da controllare (coordinatore)

Durante la validazione ho lanciato per errore `git stash` nel checkout principale. L'ho annullato subito con
`git stash pop`: nessun conflitto, e il confronto con lo stash (`git diff 79797a0273a8fddd31cfb5aa482478bef75e7d97`)
era vuoto, quindi tutti i 33 file modificati (Costituzionale u01–u28, Privato u01–u04, `Percorso.tsx`) sono tornati
identici. Per alcuni secondi, però, quei file sono stati alla versione di HEAD: se un altro revisore in quel momento
ha **letto** un file con uno script e lo ha riscritto dopo, può aver perso le proprie modifiche precedenti. Il
commit dello stash resta raggiungibile per hash finché git non fa pulizia: per ogni file,
`git diff 79797a0273a8fddd31cfb5aa482478bef75e7d97 -- "<file>"` deve mostrare solo aggiunte successive, mai il
ritorno di testo vecchio. I miei tre file sono stati verificati dopo il ripristino.

## Numeri

| Unità | Rimandi corretti | Domande corrette o riscritte | Domande aggiunte | Eventi corretti | Eventi aggiunti |
|---|---|---|---|---|---|
| 1 (u01) | 0 | 12 | 4 (q051–q054) | 10 | 0 |
| 2 (u02) | 0 | 18 (3 riscritte: q021, q039, q043) | 5 (q051–q055) | 8 | 0 |
| 3 (u03) | 0 | 9 (1 riscritta: q028) | 4 (q036–q039) | 2 | 0 |
| Totale | 0 | 39 | 13 | 20 | 0 |

Rimandi (A): nei tre file non c'è nessun rimando a unità, capitoli o lezioni nei testi che lo studente legge
(gli unici `u01-l1` ecc. sono in `noteRedazione`).

## Correzioni principali

- **u01-l1, sintesi**: «teorie del contratto sociale» era collegato alla voce `contratto` (collegamento sbagliato): tolto.
- **u01-q022**: la consuetudine *secundum legem* è quella «richiamata dalla legge», non quella che «opera in accordo con la legge» (ora coerente con la sintesi).
- **u01-q006, q033, q034, q037, q038, q041**: distrattori rifatti (prima: «L'arresto del pittore», «Un acquisto originario», «Solo le persone fisiche possono comprare», «Occorre sempre un referendum»…); la risposta giusta non è più riconoscibile per lunghezza. In u01 la risposta giusta era quasi sempre la seconda: posizioni variate.
- **u02-l3 e u02-q044**: il rinvio non è solo «a un terzo ordinamento»: può tornare alla legge italiana (art. 13 l. 218/1995, verificato sulla dispensa p. 14).
- **u02-q021**: era un doppione di q050 (perché il nome «diritto internazionale privato» inganna): riscritta su Roma I e Roma II, che non avevano una domanda propria.
- **u02-q039**: affermazione di comodo («ogni precedente equivale a interpretazione autentica»): riscritta sull'obbligo delle sezioni semplici di rimettere la questione alle Sezioni Unite (art. 374 c.p.c.).
- **u02-q043**: formulazione contorta, riscritta («Un cittadino di un altro Stato dell'Unione gode dei diritti civili solo a condizione di reciprocità»: falso).
- **u02-q033, q034, q037, q038, q041, q042**: distrattori assurdi («Usucapione della norma», «Novazione del diritto», «Par condicio creditorum», «Divieto di patto commissorio») sostituiti con nozioni della stessa lezione.
- **u03-q028**: doppione di q015 (entrambe multiple con risposta «onere»): riscritta sulla sentenza S.U. 500/1999, che non aveva domande chiuse.
- **u03-q004**: diceva che gli artt. 833, 844, 1175 «vietano» l'abuso del diritto; ora: il codice non ha un divieto generale ma ne applica l'idea in quelle norme (come la sintesi).
- **Completa**: varianti accettate aggiunte (u01-q019 «caso singolo / singolo caso / caso concreto»; u02-q009 «quindicesimo / 15°»; u02-q040 «ratio legis / ratio»).
- **Domande nuove** su punti senza copertura: fattispecie semplice/complessa/progressiva, fine della Comunità europea con Lisbona, vie d'accesso alla Corte costituzionale, primato e disapplicazione (u01); ultrattività, sentenza 364/1988, quorum del referendum abrogativo, interpretazione conforme, criteri gerarchico/cronologico/di specialità (u02); assenza di un divieto generale di abuso, natura mista dei diritti personali di godimento, diritti indisponibili, TAR e Consiglio di Stato (u03).
- **Eventi**: titoli con l'oggetto («Regolamento Roma I sui contratti», «Regolamento Roma II sui fatti illeciti», «Risarcibilità degli interessi legittimi (Cass. S.U. 500/1999)», «Ignoranza inevitabile della legge penale (Corte cost. 364/1988)», «Codice civile del 1942», «Riforma Cartabia del processo civile»); descrizioni che dicono che cosa è cambiato (l. 218/1995, Titolo V, negoziazione assistita e riforma Cartabia erano descritte solo per la parte di famiglia, mentre in questa unità contano per la composizione delle liti); pagine precise al posto di `[1, 8]` e `[9, 15]`; `tipo` dei Trattati di Amsterdam e di Lisbona portato a `politica` come gli altri Trattati. Date aggiunte: Codice della crisi in vigore dal 15 luglio 2022; Roma II applicabile dall'11 gennaio 2009; c.p.a. in vigore dal 16 settembre 2010.

Tutte le date degli eventi sono state ricontrollate: nessuna era sbagliata.

## Dubbi e segnalazioni

- **u03-q030** (esercizio e realizzazione del diritto) è assegnata a `u03-l2`, ma l'argomento è nella sintesi di `u03-l1`. Non si può spostare: da decidere.
- **u02-q055** (nuova): la dispensa nomina soltanto i criteri gerarchico, cronologico e di specialità; la risposta li spiega con la definizione corrente. Annotato in `noteRedazione`.
- **Roma I**: sintesi e q021 dicono «in mancanza di scelta, collegamento più stretto»; il regolamento prevede prima criteri fissi per tipo di contratto (art. 4). Semplificazione lasciata; nell'evento ho scritto solo «anzitutto la legge scelta dalle parti».
- **u01**: `ev-trattato-di-lisbona` (firma, 13 dicembre 2007) ed `ev-lisbona-in-vigore` (1° dicembre 2009) sono due eventi per lo stesso Trattato: fatti distinti, lasciati entrambi.
- **u02**: `ev-negoziazione-assistita`, `ev-riforma-cartabia`, `ev-riforma-diritto-di-famiglia`, `ev-riforma-filiazione` hanno id che probabilmente ricorrono nelle unità di famiglia (25): se il sync tiene una sola descrizione, controllare quale prevale.
- u03-l2: «un tempo la mezzadria» tra le situazioni di fatto viene dalla dispensa; lasciato.
- Nessun difetto notato in file che non potevo toccare (non li ho aperti, salvo l'elenco degli id delle voci).

## Chiusura

- `validate-content.mjs`: u01, u02, u03 → **0 errori, 0 avvisi**.
- Controllo sugli id (confronto con HEAD e con `id-prima.json`, chiave «Diritto Privato»): **nessun id di lezione, domanda, voce o evento tolto o cambiato**; nessun `tipo` o `lezione` di domanda cambiato; `ordine`, `concetti`, `relazioni`, `mappa` invariati. Lunghezza delle sintesi invariata (variazioni sotto l'1%).
