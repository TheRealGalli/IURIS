# Economia politica · chiusura (d2)

Stato di partenza: g1–g5 con verifica verde e «oltre» verde (oltre-01…05, schede inverse parziali di tutti i blocchi): d1 controllata, non rifatta.

## Che cosa ho fatto
- **Testo IURIS unito**: `lavoro/testo-iuris/economia-iuris.txt` = g1…g5 concatenati; pagine 1–110 tutte, una volta, in ordine. `controlla-iuris --rigoroso`: 0 pagine con errori, 35.274 parole (fonte 34.594, rapporto 1,02). Le pagine molto più lunghe della fonte (65, 77, 82, 92, 98, 101) sono pagine di soli grafici descritti a parole.
- **Relazioni doppie**: tolte da u01 quattro relazioni già presenti, con verso ed etichetta migliori, nelle unità che definiscono le voci (u06, u07): legge-della-domanda–bene-di-giffen, legge-dell-utilita-marginale-decrescente–utilita-marginale, utilita-marginale–utilita, consumatore-razionale–utilita.
- **glossario.json**: unione dei g*-glossario (16 elementi): premesse per tutte le 10 persone e per l'opera (teoria-generale-keynes); aggiunto il punto finale a sei premesse di g4.
- **schede-inverse.json**: unione, 159 schede, nessun doppione (70% delle voci).
- **programma.json**: unione senza doppioni: 186 essenziali, 60 facoltative, 24 voci secondarie, 12 date secondarie. Tolte dalle facoltative u02-q023, u06-q002, u12-q006: erano le sole domande di domanda-perfettamente-rigida, bisogni-economici, george-akerlof.
- **esame.json**: non scritto: il piano non ha tracce né fonti d'esame (nessuna traccia disponibile, già nei dubbi del piano).
- **Eventi**: nessun doppione tra unità (28 eventi). Aggiunti in u15 due eventi minori (in `dateSecondarie`) per gli anni citati due volte nelle sintesi, con i fatti verificati in `agg-` del piano: `ev-valutazione-strategia-bce-2025` (30 giugno 2025) e `ev-rialzo-tassi-bce-2026` (17 giugno 2026).
- **materia.json**: `fonte.pagine` = 110, colore #4d7c0f unico, niente norme.json.

## Numeri finali
| Unità | Lezioni | Voci | Domande | Eventi |
|---|---|---|---|---|
| u01 | 2 | 15 | 31 | 1 |
| u02 | 3 | 22 | 45 | 0 |
| u03 | 3 | 19 | 43 | 1 |
| u04 | 4 | 16 | 55 | 0 |
| u05 | 2 | 7 | 32 | 0 |
| u06 | 2 | 18 | 32 | 2 |
| u07 | 3 | 12 | 47 | 3 |
| u08 | 3 | 12 | 42 | 1 |
| u09 | 2 | 15 | 29 | 1 |
| u10 | 2 | 8 | 28 | 0 |
| u11 | 2 | 12 | 31 | 5 |
| u12 | 3 | 21 | 52 | 3 |
| u13 | 2 | 12 | 36 | 1 |
| u14 | 2 | 12 | 37 | 2 |
| u15 | 3 | 26 | 60 | 8 |
| **Totale** | **38** | **227** | **600** | **28** |

Misure (cancello): sintesi mediana 887 parole (min 600), 2,56 link ogni 100 parole, tabelle 100%; definizioni mediana 97 parole; relazioni 2,20 per voce nelle unità, 2,45 con gli «oltre»; «oltre» 65% delle voci; schede inverse 70%; 15,8 domande per lezione. `misure-materia.py` non gira prima del sync (legge `public/content/<slug>/corso.json`): le misure a confronto le fa il coordinatore dopo la promozione.

## Cancello
`--stadio chiusura`: VERDE, 0 errori, 85 avvisi.

## Avvisi lasciati
- Eventi per unità sotto 5: materia teorica, le date certe sono poche (opere e premi); anni «1000, 1500, 2000» sono cifre degli esempi numerici, non anni.
- Mappe di u13–u15 sotto 50 nodi e u14 al 44% di nodi con voce; 66 nodi con un solo figlio: struttura accettata dalla verifica dei blocchi.
- u14-l2, u15-l2, u15-l3 con 19–22 domande (sopra 15): domande di calcolo aggiunte nella verifica; u12-l1 e u13-l1 a 1,4 link ogni 100 parole.

## Dubbi aperti
Quelli già nel file dei dubbi (programma 2026/27 non pubblicato e AD-AS/economia aperta non coperti; nessuna traccia d'esame; decisione BCE del 17 dicembre 2026 da ricontrollare; Leontief 1905/1906; date delle opere di g4). Da segnalare al coordinatore: in `lavoro/testo-iuris/` c'è una cartella `piani/…` con una copia del resoconto di scrittura g3, lasciata lì da uno scrittore (fuori da 05 - Contenuti, innocua).
