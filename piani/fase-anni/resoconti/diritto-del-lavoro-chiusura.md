# Diritto del lavoro · chiusura (d2) · dicembre 2026

## Stato di partenza
Tutti i 27 blocchi con scrittura, verifica e «oltre» verdi in `lavoro/stato.json` (g10, g16, g27 hanno lo stadio di
scrittura registrato rosso, ma la verifica successiva è verde: nessun intervento). La parte d1 (oltre-01…27, schede
inverse parziali) era fatta per tutti i blocchi: controllata dal cancello (approfondimenti 68% delle voci, 2,6
relazioni per voce con gli «oltre»).

## Che cosa ho fatto
1. **Testo IURIS unito** `lavoro/testo-iuris/lavoro-iuris.txt`: g1…g27, pp. 1–316 tutte presenti, in ordine, una volta;
   ogni blocco si apre su un titolo e chiude con un punto. `controlla-iuris --rigoroso`: 0 pagine con errori,
   181.069 parole su 194.028 della fonte (0,93).
2. **programma.json** (unione dei parziali): 542 essenziali, 218 facoltative (nessuna traccia
   d'esame tra le facoltative), 95 voci secondarie, 110 date secondarie; tolto `ev-dlgs-626-1994`, citato dal
   parziale di g11 ma mai scritto (il d.lgs. n. 626/1994 compare solo come atto sostituito dal d.lgs. n. 81/2008).
3. **glossario.json**: 79 premesse (persone e opere; 18 premesse senza punto finale corrette).
   **schede-inverse.json**: 367 schede (68% delle voci), nessun doppione.
4. **esame.json**: fonti Barbieri (A-L) e Voza (M-Z), 70 tracce del piano, ciascuna con la sua aperta `esame`.
5. **Relazioni doppie tra unità** (26 coppie, quasi tutte tra le due metà g1–g14 e g15–g27): tenuta una relazione per
   coppia (la più precisa o con il verso giusto), tolte le altre in u04, u05, u11, u13, u20, u23, u24, u30, u32, u33,
   u34, u36, u37, u40, u43.
6. **Voce senza domanda**: `sciopero-alla-rovescia` (u43) → nuova flashcard u43-q031 (nel ripasso).
7. **Eventi** (nota 4 del coordinatore): 19 gruppi di doppioni uniti con `doppioneDi` (id invariati, concetti passati
   all'evento tenuto): legge sindacale 1926; codice civile 1942; Costituzione 1948; sentenza n. 106/1962 (due date:
   decisione 11 e deposito 19 dicembre); Statuto 1970 (tre eventi); l. n. 285/1977; l. n. 863/1984 (part-time e CFL);
   San Valentino 1984; l. n. 421/1992; Protocollo Amato 1992; Pacchetto Treu 1997 (tre eventi); d.lgs. n. 165/2001;
   d.lgs. n. 276/2003; riforma Brunetta 2009; legge Fornero 2012 (tre eventi); d.lgs. n. 81/2015 (cinque eventi);
   d.lgs. n. 151/2015; decreto dignità 2018; d.l. n. 19/2024. `ev-legge-247-2007` era scritto due volte con lo stesso
   id (u01 e u39): tolta la copia di u01, concetti uniti in quella di u39. Eventi in cronologia: 277 (36 minori), 25
   doppioni fuori dalla linea del tempo.
8. **Note del coordinatore**
   - (1) Congedo parentale 14 anni e malattia del figlio 10 giorni: riletti tutte le unità, gli «oltre», le schede, il
     glossario e il testo IURIS; l'unico residuo era il nodo di mappa «Dodici anni» in u05 → «Quattordici anni del
     figlio» (nota «dal 1° gennaio 2026 (prima dodici)»). Il limite di 12 anni per il rifiuto del lavoro notturno
     (genitore affidatario unico) e i 13 anni della priorità nel part-time sono norme diverse e restano.
   - (2) Distacco (art. 30 d.lgs. n. 276/2003): la trattazione completa resta a p. 50 (u08-l3). La p. 51 del testo IURIS
     (g5) si apre ora con un rimando e tiene solo ciò che è nuovo (distacco fuori dall'impresa, sanzione del correttivo
     2004, distacco europeo); tolta la frase ripetuta sui gruppi. In u09-l1 la sezione «Dal distacco alla
     somministrazione» è riscritta: rimando all'unità 8, *Appalti, lavoro a domicilio, gruppi e distacco*, poi solo le
     due precisazioni e il distacco europeo (prima ripeteva nozione e garanzie).
   - (3) u25: l'indennità «due mensilità per anno» era già corretta (dopo Corte cost. n. 194/2018 il giudice la
     determina tra 6 e 36 mensilità); controllati tutti i file: le «due mensilità per anno» restano solo come testo
     originario del 2015 in u24 e nell'oltre-13, sempre detto superato.
   - (5) Due metà: nessun id definito due volte, nessuna voce fuori piano, nomi e tipi uguali ovunque; rimandi «unità N,
     *Titolo*» controllati tutti (corretto u30 → unità 6, *Parità, pari opportunità e lavoro dei minori*; aggiunto il
     titolo in oltre-12 e u36); rito Fornero, limiti del contratto a termine (12/24 mesi, 4 proroghe) e art. 8 d.l. n.
     138/2011 coerenti in tutte le unità; l'evento di u19 citato dal programma di g11 non esisteva (punto 2).
   - (6) Confini delle lezioni: `piano.json` allineato alle unità scritte (34 lezioni: u01, u05, u06, u07, u08, u09,
     u14, u16, u17, u20, u24, u32, u33, u36, u37, u39, u42), pagine e titoli.
   - (7) pp. 108–109: resta nei dubbi per Carlo (sezione «chiusura»).

## Cancello finale (`--stadio chiusura`)
VERDE, 0 errori, 217 avvisi. Misure: 43 unità, 113 lezioni, 538 voci (definizione mediana 109 parole), 1.230
relazioni nelle unità (2,29 per voce; 2,6 con gli «oltre»), 1.649 domande (14,6 per lezione), 70/70 tracce, sintesi
mediana 1.220 parole (min 719), 2,36 collegamenti ogni 100 parole, tabelle nel 99% delle lezioni, oltre 68%, schede
inverse 68%. `misure-materia.py` non gira prima del sync (legge `studio/public/content`): lo lancia il coordinatore.

## Avvisi lasciati
- 5 lezioni di una sola pagina (u01-l3, u05-l3, u08-l3, u09-l2, u16-l2): confini scelti dagli scrittori, accettati.
- u34-l1/l2/l3, u35-l3/l4 con 20–29 voci: lezioni dense di istituti sindacali (titolo III St. lav.), non spezzate.
- u31-l4 1,3 collegamenti/100 parole; u30-l2 4 flashcard; u02 e u15 con 2 eventi; 4 mappe sotto il 55% di nodi con voce.
- «Anni senza evento»: sono numeri d'articolo (1182, 1726 c.c.…) o date di contorno (1939, 1971, 1988, 2027).
- 197 avvisi di `controlla-mappe-materia` (nodi con un solo figlio) e uno di id: `codice-della-crisi` esiste come
  `codice-della-crisi-d-impresa` in Diritto commerciale 1 (non rinominato: l'id è nel piano e in più unità; da
  unificare eventualmente in integrazione).

## Dubbi aperti aggiunti
pp. 108–109 (art. 7 St. lav. ricostruito); art. 33 d.lgs. n. 151/2001 a 14 anni; data del d.l. di San Valentino;
distacco transnazionale (solidarietà). Il file dei dubbi conta in tutto circa 300 righe, in gran parte già chiuse dai
verificatori.
