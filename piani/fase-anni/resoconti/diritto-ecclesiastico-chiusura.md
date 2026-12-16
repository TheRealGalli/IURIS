# Diritto ecclesiastico · chiusura (d2)

## Fatto
- d1 controllato: tutti gli otto blocchi hanno `oltre` verde in `stato.json` (oltre-01…08 presenti; manca solo il resoconto «oltre» di g8, il lavoro c'è).
- Testo IURIS unito: `lavoro/testo-iuris/ecclesiastico-iuris.txt` = g1…g8, pagine 1–116 tutte, in ordine; 51.462 parole su 54.459 della fonte (0,94). `controlla-iuris --rigoroso`: 0 pagine con errori; restano avvisi di lunghezza sulle pp. 7, 10, 31, 61, 66, 98 (0,69–0,80). Confini tra blocchi: ogni blocco apre su un titolo, ogni blocco chiude con un punto.
- `programma.json`: unione dei parziali, 225 essenziali, 89 facoltative, 24 voci secondarie, 35 date secondarie. Tolte dalle facoltative le domande d'esame e u01-q006 (Cavour) e u04-q024 (discriminazione religiosa nel lavoro), uniche domande di quelle due voci.
- `glossario.json`: 22 elementi (unione dei parziali) + premessa per il Codice di diritto canonico del 1983 (opera senza premessa). Tutte le persone (Cavour, Craxi, Casaroli) hanno la premessa.
- `schede-inverse.json`: 167 schede, 68% delle voci.
- `esame.json`: fonti Ventrella (A-L, M-Z) e Lo Giacco (M-Z); 63 tracce (le 3 Dammacco/«senzaFonte» restano fuori, sono nei dubbi). Ogni traccia ha la sua `aperta` con `esame`.
- Relazioni ripetute tra unità (6 coppie): tolte le copie in u05 (Trattato lateranense → Legge delle Guarentigie e → SCV; immunità → immobili extraterritoriali; ULSA → rapporto di lavoro e → ricorso) e in u06 (l. n. 222/1985 → ente ecclesiastico); restano quelle di u01, u02, u14, u15.
- Eventi: aggiunti in u01 due eventi `minore` (17 marzo 1861, proclamazione del Regno d'Italia; 16 novembre 1919, elezioni con il rientro dei cattolici), anche in `dateSecondarie`.

## Numeri finali
17 unità, 46 lezioni (sintesi mediana 1.024 parole, minima 673, 2,38 collegamenti ogni 100 parole, tabelle 98%), 246 voci (definizione mediana 103 parole), 537 relazioni nelle unità (2,18 per voce; 2,6 con gli «oltre»), 700 domande (15,2 per lezione), 134 eventi, «oltre» 65% delle voci, schede inverse 68%, tracce 63/63.
`misure-materia.py` non si può lanciare prima del sync (cerca `studio/public/content/diritto-ecclesiastico/corso.json`): lo farà il coordinatore.

## Cancello
`--stadio chiusura`: VERDE, 0 errori, 110 avvisi.

## Avvisi lasciati
- Nomi diversi dal 1° anno per `principio-di-uguaglianza` e `legge-delle-guarentigie`: le materie del 1° anno sono già discordi tra loro; il piano impone la forma di Costituzionale (cambiarla rende il cancello rosso). Nel file dei dubbi.
- `laicita-dello-stato` esiste in Filosofia come `laicita`: id diverso già fissato dal piano.
- Anni senza evento: 1000 (sono importi in euro), 1926 (circolare sul crocifisso, data incompleta), 1934 (morte di Ruffini; t.u. comunale), 2002 (sent. n. 327/2002 e direttiva ministeriale senza data verificata), 2025 (accordo del 31 luglio 2025 su Santa Maria di Galeria, l. n. 140/2025): date non verificate in rete, nessun evento scritto a memoria.
- u16 con 2 eventi e mappa di 38 nodi; mappe di u03, u04, u08, u14 con 38–44% di nodi con voce; ~90 avvisi «nodo con un solo figlio»; u04-l3 di una pagina e 3 titoletti; u16-l2 3 titoletti; u05 26% di relazioni «collegato». Tutti avvisi di forma, non bloccanti, lasciati per non rimaneggiare unità già verificate.

## Dubbi aperti
Restano quelli del file `piani/fase-anni/dubbi/diritto-ecclesiastico.md` (programma 2026/27, Chizzoniti 2025, SSG, tracce Dammacco, numeri di sentenze non verificati) più la riga della chiusura.
