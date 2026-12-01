# Revisione di qualità — Storia del diritto italiano, gruppo g08 (u19, u20)

File rivisti: `u19.json` (unità 17, «Dallo Statuto albertino all'Italia liberale») e `u20.json` (unità 18, «Dalla Grande guerra alla Repubblica»).
Lette per intero sintesi, domande ed eventi; confronto con `fonte.txt` pp. 109–126 e `tempi.txt` sui punti dubbi.
Le definizioni delle voci (`concetti`) non sono state rilette una per una.

## Numeri

| | u19 | u20 |
|---|---|---|
| Rimandi interni corretti | 0 (nessun rimando a unità/capitoli nei testi per lo studente) | 0 |
| Domande corrette sul posto | 8 (q006, q008, q020, q026, q038, q054, q070; q073 riscritta) | 8 (q009, q027, q028, q041, q042, q047, q049, q053) |
| Domande aggiunte | 4 (q078–q081) | 4 (q055–q058) |
| Eventi corretti | 26 su 26 (date, descrizioni, pagine, titoli) | 29 su 30 |
| Eventi aggiunti | 4 | 3 |

## Correzioni principali

**u19**
- `u19-q073` era un doppione di `u19-q002` (come lo Statuto cambiò nella prassi): riscritta, stesso id e tipo, sui trattati che richiedevano l'approvazione delle Camere (il nodo della crisi del 1849).
- `u19-q026`: la spiegazione diceva che alla Toscana «non fu esteso nessun codice», ma la procedura penale sarda vi fu estesa nel 1865 (lo dice la sintesi): precisato «nel 1861».
- `u19-q020`: il federalismo penale non comincia nel 1865 ma con l'unità.
- Multiple con la risposta giusta riconoscibile perché molto più lunga: `q006`, `q008`, `q038`, `q054`, `q070` (distrattori riscritti, dello stesso genere e lunghezza).
- Copertura: mancavano del tutto le leggi elettorali (1882, 1891, 1912), la Sinistra storica e i contenuti del codice civile del 1865 → `q078`, `q079`, `q080`, `q081`.
- Eventi: quasi tutti avevano `pagine` [109, 118] (l'intera unità) → pagine della lezione; date precise al posto del solo anno; descrizioni che dicono perché il fatto conta. `ev-veneto-1866` aveva titolo sul Veneto e descrizione che cominciava dal codice civile: riordinato («Annessione del Veneto»). `ev-giovanni-giolitti` (periodo) ora ha `annoFine`. `ev-leggi-siccardi`: «limita la manomorta» (la legge del 5 giugno 1850 non la abolì).
- Eventi nuovi: `ev-sinistra-storica` (1876), `ev-riforma-elettorale-1882`, `ev-attribuzioni-del-presidente-del-consiglio` (14 novembre 1901), `ev-v-sezione-del-consiglio-di-stato` (1907).

**u20**
- `u20-q027`: la spiegazione non motivava la risposta (perché il c.p.p. del 1930 fu sostituito): riscritta.
- `u20-q053` (abbina): «Vincenzo Manzini (con i Rocco)» suggeriva la coppia → «Vincenzo Manzini».
- Multiple sbilanciate: `q009`, `q028`, `q041`, `q042`. `q047`: spiegazione vaga. `q049`: accettata anche «costituzione provvisoria».
- Copertura: Società delle Nazioni, Tribunale speciale, composizione della Camera dei Fasci, «seconda costituzione provvisoria» → `q055`–`q058`.
- Eventi: pagine per lezione, date precise, descrizioni. Tipo corretto per `ev-carta-del-lavoro` (non è una legge → `altro`) e `ev-patti-lateranensi` (trattato → `politica`). Titoli resi nominali («Costituzione della Repubblica», «Corte costituzionale», «IRI», «Gran Consiglio organo dello Stato»).
- Eventi nuovi: `ev-discorso-del-3-gennaio-1925`, `ev-prima-costituzione-provvisoria` (25 giugno 1944), `ev-consulta-nazionale` (5 aprile 1945).

Le correzioni di fatto e le date verificate sono annotate in `noteRedazione` delle due unità.

## Dubbi rimasti

- Leggi Siccardi e manomorta: sintesi, voce e domande (`q004`, `q012`, `q064`, traccia `q014`) dicono «abolizione della manomorta», come la fonte. In realtà la legge del 5 giugno 1850 sottopose ad autorizzazione gli acquisti degli enti ecclesiastici. Non ho cambiato la formula perché è quella del manuale d'esame; solo l'evento dice «limita». Da decidere se allineare tutto.
- 1901: la fonte dice che le attribuzioni del Presidente del Consiglio furono fissate «per legge»; è il r.d. 14 novembre 1901, n. 466. La sintesi dice già «atto normativo»; l'evento nuovo dice «decreto».
- Legge Siccardi sull'inamovibilità (1851), c.p.p. 1913, sottosegretari (1888), V sezione (1907), riforma elettorale 1882: lasciato il solo anno, non avendo verificato il giorno.
- `u19-q062` (ordina) è assegnata alla lezione 1 ma contiene tappe della lezione 3 (convenzione di settembre, Porta Pia, guarentigie): non spostabile per regola; funziona come domanda di unità.
- `u20-q018` e `u20-q034` sono due aperte sul fascismo, vicine ma legate a due tracce d'esame distinte: lasciate.
- `ev-gran-consiglio-del-fascismo` riunisce due fatti del 1928 (legge sul Gran Consiglio, 9 dicembre; legge elettorale, 17 maggio): non ho creato un evento separato per non fare un mezzo doppione.

## Difetti visti fuori dai file assegnati

Nessuno controllato in modo sistematico. Gli id dei nuovi eventi non esistono in altre unità della materia.

## Chiusura

- `validate-content`: `u19.json` 0 errori, 0 avvisi; `u20.json` 0 errori, 0 avvisi.
- Nessun id tolto o cambiato: lezioni 4→4 e 3→3; domande 77→81 e 54→58; voci 59→59 e 52→52; eventi 26→30 e 30→33. Tutti i 7 id di lezione e i 131 id di domanda di `id-prima.json` relativi a u19/u20 sono presenti; tipo e lezione delle domande esistenti invariati. Sintesi non toccate.
