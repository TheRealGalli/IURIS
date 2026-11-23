# Revisione di Diritto costituzionale u01–u14 (`costituzionale-5`)

23 novembre 2026. Perimetro: u01–u14, i loro approfondimenti, le relative etichette del glossario dei testi. Come chiesto da
Carlo, non ho rifatto i controlli già fatti (numeri di leggi e sentenze a macchina, residui, URL, schede inverse). Non ho
toccato `norme.json` né le unità u15–u28 (revisore `costituzionale-6`, `oltre-52.json`).

## Numeri

| Cosa | Risultato |
|---|---|
| Definizioni dei `concetti` rilette | 417 (u01–u14) |
| Approfondimenti delle stesse voci riletti | 224 |
| Errori di fatto o formule sbagliate corretti | 9 (4 definizioni, 4 approfondimenti, 1 scheda inversa) |
| Voci tolte dal glossario (pulizia) | 0 |
| Etichette tolte dal glossario dei testi | 9 |
| Approfondimenti nuovi (`oltre-51.json`) | 18 (137–176 parole, fonti ufficiali) |
| Validazione | 0 errori su u01–u14 e su tutti gli `oltre-*` (restano i 2 avvisi preesistenti di `oltre-30`); `schede-inverse.json` 0 errori; JSON valido |

## 1. Pulizia del glossario

Ho scorso tutte le 409 voci definite in u01–u14. **Nessuna è un esempio o cultura generale da togliere**: sono istituti,
organi, fonti, procedimenti e concetti di teoria generale che il docente può chiedere. Voci di confine tenute:
`max-weber` (definizione dello Stato e tipi di legittimazione), `montesquieu`, `ulpiano` e `otto-von-gierke` (se ne
discute il pensiero), `stati-esigui` (categoria del manuale, non esempio), `onu`, `mare-territoriale`,
`piattaforma-continentale` e `confini-dello-stato` (elementi del territorio), `terzo-settore`, `diritto-internazionale-privato`,
`cosa-giudicata`, `usurpatore-di-pubbliche-funzioni`, `banca-centrale-europea`.

Etichette tolte in `studio/letture-src/glossario-diritto-costituzionale.json` (collegamenti sbagliati o a esempi):

| Voce | Etichetta tolta | Motivo |
|---|---|---|
| `diritto-costituzionale` | «Diritti costituzionali» | i diritti non sono la disciplina (nel testo: «diritti costituzionali della persona») |
| `diritto-pubblico` | «Diritti pubblici» | concetto diverso (diritti pubblici soggettivi) |
| `vacatio-legis` | «ignorantia legis non excusat» | è la voce `ignoranza-della-legge`, che ha già «ignorantia legis» |
| `stati-esigui` | «Città del Vaticano», «San Marino», «Principato di Monaco» | esempi, non la voce |
| `risoluzione-parlamentare` | «Risoluzione» | collegava l'art. 11 («risoluzione delle controversie internazionali») |
| `cosa-giudicata` | «Giudicato» | collegava anche il verbo («sarà giudicato») e il «giudicato costituzionale»; restano le forme «sentenza passata in giudicato» |

## 2. Errori di fatto corretti

**Definizioni**
1. u08 `procedimento-elettorale`: il termine di 70 giorni dell'art. 61 era riferito al decreto di indizione; riguarda le elezioni.
2. u08 `collegio-uninominale`: il Rosatellum assegnava agli uninominali circa tre ottavi dei seggi, non «circa un terzo».
3. u02 `decreto-del-presidente-della-repubblica`: precisato che decreti legislativi e decreti-legge hanno dal 1988 una denominazione propria (non sono «d.P.R.»).
4. u03 `legge-europea`: «legge comunitaria annuale del 1989» → «introdotta nel 1989».

**Approfondimenti**
5. `oltre-21` ostruzionismo: l'«ostruzionismo di maggioranza» di Calamandrei (1953) era l'inerzia nell'attuare la Costituzione, non il far mancare il numero legale (ora coerente con la voce di u10).
6. `oltre-21` legge di autorizzazione alla ratifica: il testo lasciava intendere che i trattati europei fossero accordi in forma semplificata; sono stati ratificati previa legge di autorizzazione (Lisbona: l. 130/2008).
7. `oltre-21` comitati interministeriali: residuo «indicato dal manuale» tolto.
8. `oltre-a31` sentenza Granital: la tesi «la legge successiva contrastante va dichiarata incostituzionale» è della sentenza 232/1975, non di Frontini (183/1973), che riconosce la diretta applicabilità e fissa i controlimiti.

**Schede inverse**
9. `dottrina-pura-del-diritto`: «norme intese come comandi» contraddiceva la voce di u01 (Kelsen respinge l'imperativismo); ora «giudizi di dover essere, non comandi di una volontà».

## 3. Dubbi su u03 (da `audit-costituzionale-4`)

`legge-delegazione-europea`: l'alias «legge europea», che coincideva con la voce `legge-europea`, era già stato tolto
(alias attuali: «legge comunitaria», «legge comunitaria annuale»). La definizione distingue correttamente le due leggi
della l. 234/2012. Nessuna modifica ulteriore. Sullo stesso elenco: `dottrina-pura-del-diritto` (u01) sistemata (punto 9);
`sottosegretari-di-stato`/`viceministri` (u14) lasciati com'erano: le schede sono corrette, la sovrapposizione è nella cosa.

## 4. Approfondimenti nuovi (`oltre-51.json`)

Le 16 voci centrali di u01–u14 nell'elenco di `audit-costituzionale.md` più due vicine: stato-istituzione,
interferenze-funzionali, legge-atipica, iniziativa-legislativa, commissione-deliberante, vacatio-legis,
limiti-alla-revisione-costituzionale, inchieste-parlamentari, regolarita-referendum, tutela-delle-minoranze,
gruppi-parlamentari, ineleggibilita, incompatibilita, incandidabilita, verifica-dei-poteri, premio-di-maggioranza,
sistema-proporzionale, sistema-maggioritario. Solo fatti da manuale; fonti: Costituzione (Quirinale), schede delle
sentenze sul sito della Corte (1146/1988, 364/1988, 68/1978, 1/2014, 35/2017, 236/2015, 276/2016), Normattiva (l. 352/1970).
Ho tolto in fase di stesura due affermazioni che non potevo verificare con sicurezza (soglia di abitanti del d.l. 138/2011;
articolo della l. 400/1988 sull'entrata in vigore dei decreti-legge).

## Giudizio

Le definizioni di u01–u14 sono in buono stato: corrette, chiare, fedeli al testo; gli errori trovati sono imprecisioni,
non invenzioni. Gli approfondimenti più recenti (`oltre-13`, `oltre-20`) sono corretti ma spesso astratti e ripetitivi
(«occorre distinguere…»): non li ho riscritti, ma sarebbero il prossimo miglioramento utile.

## Dubbi rimasti

- u03, sintesi della lezione sul diritto internazionale: in coda c'è un paragrafo che ripete la tabella sul rinvio fisso/mobile (fuori perimetro: solo definizioni).
- `gruppi-parlamentari` (u10): soglia di 14 deputati «dalla XX legislatura» presa dal controllo precedente, non riverificata.
- Voci di u01–u14 ancora senza approfondimento: 167, quasi tutte secondarie (tipi di atto, figure di teoria generale).
- `oltre-51.json` è nuovo: il coordinatore verifichi che sync e controlli lo leggano.
