# Diritto internazionale · chiusura (d2)

Esito del cancello `--stadio chiusura`: **VERDE**, 0 errori, 83 avvisi.

## d1 (controllo)
Nove `oltre-NN.json` presenti e validi: «oltre» sul 67% delle voci, relazioni con gli «oltre» 2,48 per voce;
schede inverse sul 68% delle voci (228/333).

## Che cosa ho fatto
- **Testo IURIS unito** `lavoro/testo-iuris/internazionale-iuris.txt` = g1…g9 (158 pagine, 62.936 parole, rapporto 0,95;
  `controlla-iuris --rigoroso`: 0 pagine con errori). Usato `g9.txt` (versione verificata); i file `g9a…g9k.txt`
  sono bozze di scrittura per pagina, più vecchie, lasciate lì ma non usate.
- **programma.json**: unione dei parziali; tolti 9 essenziali in eccesso (lezioni con 6 → 5, mai domande d'esame);
  `u03-q002` tolta dalle facoltative perché unica domanda su `diritto-internazionale-pattizio`. 286 essenziali,
  68 facoltative, 37 voci secondarie.
- **glossario.json** (23 premesse; chiuse con il punto: i parziali finivano con la virgola), **schede-inverse.json**
  (228), **esame.json** (2 fonti: Castellaneta per A-L, Leandro per M-Z; 44 tracce, tutte con domanda aperta d'esame;
  le 10 `senzaFonte` restano fuori, già nei dubbi del piano).
- **Relazioni**: tolte 5 coppie ripetute tra unità (u03, u13 ×3, u17); aggiunte in u01/u02 le 10 relazioni di
  `g1-collegamenti-differiti.json` non ancora applicate; un «collegato» di u13 diventato `contrasta`.
- **Domande**: nuova flashcard `u15-q056` sulla connessione tra cause (voce senza domande); u10: due distrattori
  allungati (la giusta era la più lunga in 5 multiple su 10).
- **Eventi**: tolti 6 doppioni (stesso fatto in due unità) unendo i concetti nell'evento tenuto:
  Carta ONU 1945 (tenuto u05), parere Bernadotte 1949 (tenuto u08), Convenzioni di Ginevra 1949 (tenuto u07),
  OMC 1995 (tenuto u13), l. n. 218/1995 (tenuto u14), reg. (UE) 2019/1111 (tenuto u15). Aggiunti 5 eventi per gli anni
  citati senza evento: codice civile 16 marzo 1942 (u14), entrata in vigore CEDU 3 settembre 1953 (u06), sentenza Bier
  30 novembre 1976 (u15), adesione della Croazia 1 luglio 2013 (u06, minore), Accordo di Parigi 12 dicembre 2015 (u08, minore).

## Numeri finali per unità
| unità | lezioni | voci | relazioni | eventi | domande |
|---|---|---|---|---|---|
| u01 | 3 | 23 | 55 | 6 | 43 |
| u02 | 3 | 15 | 38 | 7 | 43 |
| u03 | 4 | 23 | 49 | 8 | 59 |
| u04 | 4 | 22 | 44 | 9 | 62 |
| u05 | 2 | 13 | 31 | 8 | 30 |
| u06 | 4 | 22 | 52 | 17 | 58 |
| u07 | 3 | 19 | 43 | 9 | 46 |
| u08 | 5 | 29 | 56 | 11 | 72 |
| u09 | 4 | 23 | 49 | 12 | 56 |
| u10 | 4 | 22 | 50 | 11 | 58 |
| u11 | 5 | 26 | 54 | 4 | 71 |
| u12 | 2 | 11 | 26 | 9 | 31 |
| u13 | 4 | 22 | 50 | 7 | 55 |
| u14 | 2 | 12 | 32 | 8 | 32 |
| u15 | 4 | 21 | 46 | 9 | 56 |
| u16 | 3 | 16 | 34 | 5 | 45 |
| u17 | 3 | 14 | 28 | 5 | 42 |
| **totale** | 59 | 333 | 737 | 145 | 859 |

Misure del cancello: sintesi mediana 1.037 parole (min 618), 2,55 link/100 parole, tabelle 95%; definizioni mediana
102 parole; 2,21 relazioni per voce (2,48 con gli «oltre»); 14,6 domande per lezione; tracce 44/44.
`misure-materia.py` non gira finché il coordinatore non fa il sync (cerca `public/content/<slug>/corso.json`).

## Avvisi lasciati
- u07-l2 e u11-l5 di una pagina sola (struttura del piano).
- u01 al 25% e u13 al 24% di relazioni «collegato» (soglia di avviso).
- u17: mappa di 34 nodi (unità breve).
- `norme-secondarie` ha lo stesso id di una voce di Filosofia del diritto con altro significato (norme secondarie di
  Hart/Incampo): segnalato nei dubbi, id del piano non cambiato.
- `onu`: nome «ONU» (dal piano) diverso da «Organizzazione delle Nazioni Unite» di Storia del diritto italiano.
- `consoli` vicino a `console` di Diritto romano (cose diverse: va bene).
- ~70 avvisi «nodo con un solo figlio» nelle mappe.

## Dubbi aperti
Vedi `piani/fase-anni/dubbi/diritto-internazionale.md` (sezione «chiusura»).
