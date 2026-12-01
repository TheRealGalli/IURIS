# Revisione di qualità — Diritto Romano, gruppo g06

File rivisto: `Diritto Romano /05 - Contenuti/u06.json` (unità 7, «Una professione aristocratica», pp. 84–110).
Letti per intero: 8 sintesi, 122 domande, 15 eventi, confrontati con il testo degli Originali (`romano-iuris.txt`, pp. 84–110).

## Numeri

| Voce | Numero |
|---|---|
| Rimandi interni corretti | 3 |
| Domande corrette o riscritte (stesso id, stesso tipo) | 14 |
| Domande aggiunte | 6 (`u06-q123` … `u06-q128`): da 122 a 128 |
| Eventi corretti | 14 |
| Eventi aggiunti | 2: da 15 a 17 |
| Ritocchi di chiarezza nelle sintesi | 11 |

Lunghezza delle sintesi: da 8.454 a 8.397 parole.

## Correzioni più importanti

1. **Rimandi (u06-l8)**: «da integrare con il paragrafo 4 del capitolo quinto» ora porta alle lezioni sull'editto dell'unità 6, *Oltre il formalismo*; «bonorum possessio, capitolo quinto» ora dice «capitolo quinto del manuale», perché l'unità 6 dell'app non ne parla. In u06-l3 «(lezione successiva)» ora nomina l'argomento.
2. **u06-q079**: la spiegazione diceva Servio «di circa 25 anni più giovane» di Quinto Mucio, in contrasto con la sintesi (Mucio nato intorno al 140 a.C., Servio intorno al 105 a.C.): ora «più giovane di una generazione». Opzioni riequilibrate.
3. **Multiple con la risposta giusta riconoscibile dalla lunghezza**: riequilibrate `u06-q022`, `q037`, `q051`, `q108`, `q109`, `q110`; in `q067` i distrattori hanno ora il secolo con l'era.
4. **u06-q026** (vero/falso): la lezione 2 aveva tre falsi su tre; riscritta in positivo (il responso giovava alla carriera politica), ora vera.
5. **Completa**: varianti accettate in `u06-q057` (certi/sicuri, auctoritas/autorevolezza), `q084` (25/venticinque), `q100` (genus/genere, species/specie); `q027` con il contesto più preciso.
6. **u06-q118** (ordina): secoli scritti per intero con l'era («III–II sec. a.C.»).
7. **Domande nuove**: `q123` (processo graduale, non contro i patrizi), `q124` (pontefici massimi e certezza del diritto nel De oratore), `q125` (Reprehensa Scaevolae capita), `q126` e `q127` (societas: le tre species in Gaio, l'errore in Pomponio), `q128` (l'editto non «lega le mani»).
8. **Eventi nuovi**: `ev-gneo-flavio` (304 a.C., edile curule) e `ev-tiberio-coruncanio` (254 a.C. circa, approssimato); le due date sono entrate anche nella tabella degli aneddoti di u06-l1 e nella memoria.
9. **Eventi corretti**: descrizioni riscritte perché dicano che cosa è successo e perché conta (prima erano frammenti: «Servio ha allora circa 25 anni…»); `ev-morte-di-cesare` ha ora titolo «Morte di Cesare (idi di marzo)» e data «15 marzo 44 a.C.».
10. **Sintesi**: tolte le annotazioni redazionali sui refusi degli appunti («negli appunti "auri"», «omines», «flemmatico», «Tito Livio», «Mario Manilio»…), che il testo degli Originali non contiene più; restano in `noteRedazione`. La parentesi su Catone pontefice massimo è ora una frase piana.

## Dubbi rimasti

- Tiberio Coruncanio pontefice massimo: la data 254 a.C. è quella corrente (Livio, Per. 18), ma l'evento è marcato come approssimato, come nel testo degli Originali («verso il 254 a.C.»).
- `u06-q058`, `q072`, `q116` (aperte) non hanno il campo `esame`: non ho verificato su `esame.json` se corrispondono a tracce di Starace.
- `ev-plebiscito-ovinio` unisce due fatti (plebiscito e censura di Appio Claudio, 312–304 a.C.): lasciato com'è.

## Difetti visti in file non miei

- `studio/letture-src/testi/romano-iuris.txt`, p. 98: «separati da circa 25 anni di età, cioè da una generazione», in contrasto con le date (oltre trent'anni); stessa pagina: «di lui si parla nel capitolo 7» (per lo studente è l'unità 8, «Il responso»).
- Stesso testo, p. 107: «paragrafo 4 del capitolo quinto» e «paragrafo 5 del capitolo quinto» (per lo studente il capitolo quinto è l'unità 6; la bonorum possessio non è trattata lì).
- Nessuna unità dell'app ricostruisce l'«itinerario della bonorum possessio» a cui u06-l8 rimanda (compare solo come esempio nelle unità 8, 9, 13 e 15).

## Chiusura

`validate-content` su `u06.json`: 0 errori, 0 avvisi. Nessun id tolto o cambiato: gli 8 id di lezione e i 122 di domanda elencati in `id-prima.json` ci sono tutti, come le 64 voci e i 15 eventi di partenza; nessuna domanda ha cambiato tipo o lezione; `ordine`, `concetti`, `relazioni` e `mappa` sono identici a prima.
