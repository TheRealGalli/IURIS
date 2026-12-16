# Diritto dei mercati agroalimentari · stadio a (piano)

Cartella `Diritto dei Mercati Agroalimentari`, slug `diritto-dei-mercati-agroalimentari`, 3° anno LMG A-L e M-Z (Irene Canfora, II semestre, 9 CFU).

## Che cosa è stato fatto

- **Testo della fonte.** Il PDF del riassunto (63 pp., 2021) ha legature rotte in modo variabile: il testo estratto era
  inservibile. Ho rifatto tutto con l'OCR di `piani/strumenti/ocr.m` (Vision, ottimo risultato), poi ho tolto le
  intestazioni Docsity con codice utente ed email (anche le varianti storpiate dall'OCR), i numeri di pagina e il rumore
  (simboli di freccia letti come «É», «&», «®», «@»; virgolette «‹…>» → «…»; «Ol» → «OI»), e ho riunito le righe.
  Testo pulito con la numerazione stampata 1-61: `00 - Appunti e fonti/testo/riassunto-mercati-agroalimentari.txt`.
- **Ossatura** `lavoro/fonte.txt`, 68 pagine, circa 29.300 parole (misura del cancello):
  - pp. 1-61 = pp. 3-63 del PDF (copertina e pagina vuota escluse). Ai confini dei capitoli ho spostato qualche riga
    tra pagine contigue perché ogni capitolo cominci a inizio pagina (18 spostamenti automatici più 5 a mano).
  - pp. 62-68 = capitolo «L'imprenditore agricolo» del riassunto del Buttaro, lo stesso testo (già ripulito) che
    Diritto commerciale 1 usa alle sue pp. 46-53. Aggiunto in coda perché il riassunto non tratta l'impresa agricola,
    che quattro tracce dei non frequentanti chiedono (impresa agricola, art. 2135 c.c. vecchio e nuovo, connessione,
    ciclo biologico, multifunzionalità).
  - `extra.txt` = copia di `fonte.txt` (nessuna altra fonte). `riservato.txt`: email e codice utente Docsity.
- **Tracce**: PDF copiato in `domande-esame/Canfora, domande d'esame.pdf` e testo in `domande-esame/canfora-tracce.txt`.
- `05 - Contenuti/materia.json` con nome, breve, docente, manuale ufficiale, colore #6b8e23.

## Numeri

| | |
|---|---|
| Pagine IURIS | 68 |
| Unità / lezioni | 10 / 27 |
| Blocchi | 5 (g1 6.081, g2 7.013, g3 5.751, g4 6.155, g5 4.296 parole) |
| Voci | 162 (6 con `riuso` del 1° anno; 25 con lo stesso id e nome di altre materie nuove) |
| Tracce | 34 (19 frequentanti + 15 non frequentanti), tutte con lezione; 0 `senzaFonte` |
| Aggiornamenti | 12 (11 verificati, 1 `verificato: false`) |

Blocchi: g1 = u01-u02 (pp. 1-15); g2 = u03-u05 (pp. 16-31); g3 = u06-u07 (pp. 32-44); g4 = u08-u09 (pp. 45-61);
g5 = u10 (pp. 62-68). Cinque blocchi come chiesto dal coordinatore: g3 e g5 restano sotto l'obiettivo di 6.000 parole
(dentro il limite rigido di 4.000); con quattro blocchi si sarebbe stati tutti nell'obiettivo.

## Cancello

`node piani/strumenti/cancello.mjs "Diritto dei Mercati Agroalimentari" --stadio piano` → **VERDE**, 0 errori, 2 avvisi
(g3 5.751 e g5 4.296 parole, sotto l'obiettivo: scelta voluta, vedi sopra).

## Tracce e copertura

- Tutte le tracce dei frequentanti cadono nella fonte, tranne il **«Caso della Lituania»**: identificato come
  CGUE, 13 novembre 2019, C-2/18, *Lietuvos Respublikos Seimo narių grupė* (art. 148, par. 4, reg. (UE) n. 1308/2013,
  latte crudo e pratiche sleali). Estremi confermati sul sito della Corte; il contenuto viene da un commento accademico
  (il testo su curia/EUR-Lex non era leggibile da qui). Tutto in agg-09, lezione u05-l1, voce `sentenza-lituania`.
- **«Sentenza Indivia»** = CGUE, Grande Sezione, 14 novembre 2017, C-671/15, APVE (agg-11); è nella fonte (pp. 6-7).
- **Sherman Act / antitrust nordamericano** (due tracce dei non frequentanti): non nella fonte; integrazione da fonte
  ufficiale FTC (agg-10), lezione u01-l2, voce `sherman-act`.
- Impresa agricola, art. 2135 c.c., attività connesse, ciclo biologico, multifunzionalità: unità 10 (pagine del Buttaro).

## Aggiornamenti (dicembre 2026)

agg-01 PAC 2023-2027 (regg. 2021/2115, 2116, 2117) · agg-02 riforma 2026 dei contratti scritti nell'OCM (numero non
trovato, `verificato: false`) · agg-03 e agg-04 d.lgs. n. 198/2021 al posto dell'art. 62 d.l. n. 1/2012 (testo letto in
Gazzetta Ufficiale: artt. 3, 4, 10, 12) · agg-05 art. 14 l. n. 283/1962 (Normattiva) · agg-06 reg. (UE) 2024/1143 al posto
del reg. n. 1151/2012 · agg-07 biologico reg. (UE) 2018/848 dal 2022 · agg-08 imprenditore agricolo e CCII (stessa
verifica di Diritto commerciale 1) · agg-09 Lituania · agg-10 Sherman Act · agg-11 Indivia · agg-12 accordo UE-Mercosur
(firmato il 17 gennaio 2026, applicazione provvisoria dal 1° maggio 2026, parere della Corte pendente).

Non applicabili perché la fonte non ne parla: controlli ufficiali (reg. (UE) 2017/625), novel food, nuove tecniche
genomiche, origine in etichetta. Se la chiusura vuole approfondimenti «oltre», vanno verificati lì.

## Errori della fonte segnalati agli scrittori (note dei blocchi)

«Riforme della PAC del XII sec.»; «Reg. CEE 1184/2006» e «Reg. CEE 1308/2013»; «Organizzazioni Internazionali OI» per le
interprofessionali; «Reg. 519/2019» per il reg. 2019/515; sigle invertite delle direttive (104/2014, 1535/2015, 83/2011,
633/2019); «Cassis de Djion»; «Reg. CE 510/96» per il reg. (CE) n. 510/2006; libretto sanitario attribuito al d.l. n. 42/2021.

## Che cosa manca

Niente per lo stadio a. Gli scrittori partono dai blocchi g1-g5.
