# Inglese giuridico · chiusura (d2)

Esito: **cancello VERDE** (`--stadio chiusura`: 0 errori, 43 avvisi), 15 dicembre 2026.

## Che cosa ho fatto
- d1 (oltre-01…04, schede inverse g1–g4) già fatta: solo controllata dal cancello (oltre 68% delle voci, relazioni con gli oltre 2,27 per voce).
- **Testo IURIS unito** `lavoro/testo-iuris/inglese-giuridico-iuris.txt`: g1+g2+g3+g4, pagine 1–62 tutte, una volta, in ordine; 28.891 parole su 31.110 della fonte (0,93); `controlla-iuris --rigoroso`: 0 pagine con errori (avviso: pp. 31, 40, 41 sotto 0,7× la fonte).
- **Relazioni doppie tra unità** (9 coppie): tolte le copie in u01 (advice-and-consent→united-states-senate, tenuta quella di u05), u02 (human-rights-act-1998→cedu, tenuta quella di u06), u08 (solicitor/barrister, precedente-giudiziale/case-law, legalese/legal-english, case-law/common-law, case-law/statute), u10 (ratio-decidendi/precedente-giudiziale, hierarchy-of-the-courts/stare-decisis). Relazioni 477 → 468.
- **programma.json**: unione dei 4 parziali (132 essenziali, 44 facoltative, 14 voci secondarie, 20 date secondarie). Tolte dalle facoltative u04-q018, u05-q001, u11-q002, uniche domande su corte-suprema-degli-stati-uniti, fifteenth-amendment, high-court, court-of-appeal.
- **glossario.json**: 25 premesse (unione dei parziali); le 12 premesse di g3 erano senza punto e brevi: completate (date controllate: Schuman 9 maggio 1950, Costa/ENEL 15 luglio 1964, Frontini n. 183/1973, Rottmann 2 marzo 2010, DUDU 10 dicembre 1948, Maastricht 7 febbraio 1992, Lisbona in vigore 1 dicembre 2009, referendum 5 giugno 1975).
- **schede-inverse.json**: 157 schede (67% delle voci), nessun doppione.
- **esame.json**: fonte `rizzi` (Paola Francesca Rizzi, corsi LMG A-L e M-Z), 12 tracce; fuori le 2 `senzaFonte` (Conditions/Warranties, Strict liability), già nei dubbi.
- u08 `federal-law-and-state-law`: la definizione ora comincia dicendo che cos'è.
- **Eventi** u07: aggiunti Trattato di Parigi (18 aprile 1951), Maastricht in vigore (1 novembre 1993, minore), allargamenti 1995/2007/2013 (minori) e 2004, sentenza Miller (24 gennaio 2017). Nessun doppione di eventi tra unità.

## Numeri finali
| Unità | lezioni | voci | domande | eventi | relazioni |
|---|---|---|---|---|---|
| u01 | 2 | 21 | 31 | 4 | 42 |
| u02 | 4 | 33 | 61 | 10 | 61 |
| u03 | 2 | 16 | 33 | 5 | 39 |
| u04 | 2 | 19 | 30 | 9 | 40 |
| u05 | 2 | 18 | 30 | 8 | 38 |
| u06 | 2 | 18 | 31 | 8 | 34 |
| u07 | 3 | 34 | 41 | 19 | 72 |
| u08 | 2 | 15 | 30 | 1 | 30 |
| u09 | 3 | 23 | 45 | 2 | 49 |
| u10 | 2 | 18 | 29 | 3 | 32 |
| u11 | 2 | 18 | 29 | 6 | 31 |
| **Tot.** | 26 | 233 | 390 | 75 | 468 |

Sintesi mediana 961 parole (min 676), 2,58 collegamenti ogni 100 parole, tabelle 100%; definizioni mediana 98 parole; tracce 12/12 con domanda aperta d'esame. `misure-materia.py` non si può lanciare prima del sync (manca `public/content/inglese-giuridico/corso.json`).

## Avvisi lasciati
- Lezioni di una pagina (u01-l2, u02-l3, u09-l2) e lezioni con 17–18 voci (u04-l1, u07-l2): struttura del piano.
- u08 (1 evento) e u09 (2): lessico e partizioni del diritto, poche date certe. Anno 2003 senza evento: il Criminal Justice Act 2003 ha già l'evento della sua entrata in vigore (2005).
- Voci nuove di u06 (sussidiarieta, margine-di-apprezzamento, test-di-proporzionalita), già nei resoconti di g3.
- Nomi diversi dal 1° anno per common-law, giuria, diritto-pubblico/privato ecc. (avvisi di controlla-mappe-materia), nodi di mappa con un solo figlio, u06 38% di nodi con voce, u08 27% «collegato».

## Dubbi aperti
36 righe nel file dei dubbi (dagli stadi precedenti), tra cui le due tracce senza fonte. Nessun dubbio nuovo dalla chiusura.
