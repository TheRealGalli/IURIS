# Diritto commerciale 1 — chiusura (d2)

Data: 15 dicembre 2026. Esito del cancello `--stadio chiusura`: **VERDE** (0 errori, 136 avvisi).

## Stato dei blocchi

g1–g18: verifica verde e «oltre» verde per tutti (d1 già fatta: 18 file `oltre-NN.json`, 18 `gN-schede-inverse.json`).
Gli esiti «rosso» di scrittura di g2 e g4 in `stato.json` sono superati dalle rispettive verifiche verdi.

## Che cosa ho fatto

- **Testo IURIS unito**: `lavoro/testo-iuris/commerciale-1-iuris.txt` (g1…g18 in ordine), pagine 1–217 tutte presenti
  una volta; `controlla-iuris --rigoroso`: 0 pagine con errori, 118.024 parole su 129.629 della fonte (0,91).
  La p. 102 (fine di g9) termina con una riga di tabella, non con un punto: accettato dal controllo.
- **programma.json**: unione dei 18 parziali (347 essenziali, 108 facoltative, 48 voci secondarie, 52 date
  secondarie). Tolte dalle facoltative 7 domande (u08-q045, u11-q020, u12-q002, u13-q044, u18-q037, u19-q036,
  u21-q014) perché erano le sole a coprire 9 voci (emancipazione, inabilitazione, trasferimento d'azienda e rapporti
  di lavoro, nome di dominio, industrialità dell'invenzione, lettera di credito, consumatore, recesso del consumatore,
  titoli rappresentativi di merci). Nessuna domanda d'esame tra le facoltative.
- **glossario.json**: 35 premesse (30 dai parziali; aggiunte le premesse delle 5 opere: Code de commerce, codice
  albertino, codici di commercio 1865 e 1882, codice civile 1942). Tutte le 5 persone hanno la premessa.
- **schede-inverse.json**: 273 schede, una per voce (68% delle voci).
- **esame.json**: fonte `dirienzo` (Massimo Di Rienzo, `uniba-lmg-1-mz`), 25 tracce su 25, ognuna con la sua aperta
  d'esame (validatore: `senzaDomanda: 0`).
- **Voce mancante**: `commissione-europea` (piano: g11, u15-l1, riuso da Diritto costituzionale) era citata, in
  mappa e in relazioni ma non definita: definita in u15 dal punto di vista antitrust (pp. 123–129).
- **Relazioni doppie tra unità** (una per coppia): tolte 8 relazioni (u03: 3, u08: 3, u15: 1, u16: 1), tenute
  quelle dell'unità che definisce le voci.
- **Eventi**: tolto `ev-impresa-sociale-2017` (u05), doppione di `ev-impresa-sociale` (u09, a cui ho aggiunto il
  concetto scopo-di-lucro); aggiunto `ev-trattato-ceca-1951` (u15, minore).
- **Nomi e tipi**: `consumatore` tipo `istituto` come in Diritto privato; `consob` con il nome di Diritto commerciale 2
  («Commissione nazionale per le società e la borsa (Consob)»); `codice-napoleone` resta «Codice di Napoleone» come
  nel piano (gli altri nomi in alias).
- `materia.json`: `fonte.pagine` = 217, colore #0e7490; nessun `norme.json`.

## Misure finali (cancello)

24 unità, 69 lezioni, 399 voci, 857 relazioni nelle unità (2,15 per voce), con gli «oltre» 2,41; «oltre» 66% delle
voci; schede inverse 68%; 1.023 domande (14,8 per lezione); 136 eventi; sintesi mediana 1.227 parole (minima 569),
2,31 collegamenti ogni 100 parole, tabelle 100%; definizioni mediana 104 parole; mappe 1.322 nodi (55% con voce).
`misure-materia.py` non si può lanciare: richiede `studio/public/content/<slug>/corso.json`, che nasce solo dal sync
del coordinatore.

## Avvisi lasciati

- Anni «citati due volte senza evento» (43): quasi tutti numeri di articoli del c.c. (artt. 1153, 1526, 1712, 1917,
  1939…); i pochi anni veri (2008, 2026) indicano fatti diversi tra loro.
- Voci nuove non nel piano (22: consob, ius-variandi, arbitro-bancario-finanziario, voci assicurative di u20, voci
  privatistiche di u19 e u22): già controllate dagli scrittori e dalle verifiche, con gli id del 1° anno dove esistono.
- Pagine IURIS < 0,7 della fonte (99, 150, 154, 158), u01-l2 1,4 collegamenti/100 parole, u09-l1 17 voci, u22-l3 di una
  pagina, u01 mappa con 45% di nodi con voce, u10 con 1 evento, nodi di mappa con un solo figlio: dei blocchi già
  verificati, lasciati.
- `codice-della-crisi-d-impresa` qui, `codice-della-crisi` in Diritto del lavoro (materia nuova): nel file dei dubbi.

## Unità

| unità | lezioni | voci | relazioni | eventi | domande | nodi mappa |
|---|---|---|---|---|---|---|
| u01 Le origini del diritto commerciale | 3 | 16 | 32 | 5 | 43 | 56 |
| u02 L'età degli Stati nazionali | 2 | 12 | 27 | 8 | 29 | 42 |
| u03 Le codificazioni e il codice civile del 1942 | 4 | 18 | 34 | 13 | 55 | 56 |
| u04 La fattispecie impresa: l'attività economica | 3 | 14 | 29 | 4 | 44 | 79 |
| u05 Organizzazione, professionalità e lucro | 2 | 12 | 26 | 4 | 31 | 51 |
| u06 L'imprenditore agricolo | 2 | 10 | 20 | 6 | 29 | 55 |
| u07 Imprenditore commerciale, piccolo imprenditore e impresa familiare | 3 | 16 | 32 | 9 | 44 | 51 |
| u08 Imputazione dell'impresa e capacità | 3 | 16 | 33 | 5 | 45 | 56 |
| u09 Registro delle imprese e scritture contabili | 3 | 16 | 34 | 9 | 45 | 61 |
| u10 Gli ausiliari dell'imprenditore | 2 | 8 | 22 | 1 | 30 | 50 |
| u11 L'azienda | 2 | 10 | 21 | 3 | 30 | 41 |
| u12 I segni distintivi | 4 | 27 | 58 | 8 | 55 | 47 |
| u13 Opere dell'ingegno e invenzioni industriali | 4 | 28 | 57 | 9 | 59 | 56 |
| u14 Concorrenza e concorrenza sleale | 3 | 16 | 34 | 6 | 48 | 62 |
| u15 Il diritto antitrust | 3 | 19 | 40 | 10 | 50 | 58 |
| u16 Distribuzione, subfornitura, mandato e agenzia | 3 | 18 | 44 | 6 | 46 | 73 |
| u17 Banche e contratti bancari: depositi e apertura di credito | 2 | 14 | 24 | 6 | 33 | 45 |
| u18 Anticipazione, sconto, conto corrente e garanzie bancarie | 3 | 12 | 29 | 5 | 48 | 51 |
| u19 Servizi bancari, leasing, factoring e pagamenti | 4 | 26 | 55 | 8 | 60 | 57 |
| u20 Il contratto di assicurazione | 3 | 29 | 61 | 7 | 43 | 53 |
| u21 I titoli di credito in generale | 3 | 20 | 45 | 5 | 44 | 56 |
| u22 La cambiale: struttura e obbligazioni | 3 | 17 | 37 | 3 | 43 | 52 |
| u23 La cambiale: pagamento, azioni e protesto | 2 | 10 | 27 | 5 | 28 | 51 |
| u24 L'assegno bancario e l'assegno circolare | 3 | 15 | 36 | 6 | 41 | 63 |

Tracce:

- esame-dirienzo-01 | u06-l1 | u06-q012
- esame-dirienzo-02 | u06-l2 | u06-q027
- esame-dirienzo-03 | u08-l1 | u08-q013
- esame-dirienzo-04 | u09-l1 | u09-q013
- esame-dirienzo-05 | u10-l1 | u10-q013
- esame-dirienzo-06 | u11-l1 | u11-q013
- esame-dirienzo-07 | u11-l2 | u11-q027
- esame-dirienzo-08 | u12-l1 | u12-q013
- esame-dirienzo-09 | u12-l3 | u12-q039
- esame-dirienzo-10 | u12-l2 | u12-q025
- esame-dirienzo-11 | u13-l1 | 
- esame-dirienzo-12 | u13-l3 | u13-q042
- esame-dirienzo-13 | u15-l1 | u15-q015
- esame-dirienzo-14 | u14-l1 | u14-q013
- esame-dirienzo-15 | u01-l3 | u01-q042
- esame-dirienzo-16 | u16-l1 | u16-q013
- esame-dirienzo-17 | u16-l2 | u16-q028
- esame-dirienzo-18 | u17-l1 | u17-q014
- esame-dirienzo-19 | u17-l2 | u17-q029
- esame-dirienzo-20 | u19-l2 | u19-q027
- esame-dirienzo-21 | u21-l1 | u21-q012
- esame-dirienzo-22 | u21-l2 | u21-q027
- esame-dirienzo-23 | u22-l1 | u22-q012
- esame-dirienzo-24 | u24-l1 | u24-q011
- esame-dirienzo-25 | u24-l3 | u24-q037
