# Diritto privato · riscrittura degli approfondimenti oltre-40 … oltre-52

Subagente `privato-oltre` (17 novembre 2026), con quattro fork per lotti di tre file (40–42, 43–45, 46–48, 49–51); `oltre-52`
scritto direttamente. Motivo: l'audit (`audit-privato.md`) giudicava queste 156 schede corrette ma astratte.

## Che cosa è stato fatto

| File | Riscritte | Parole (min–max) dopo; prima 102–117 |
|---|---|---|
| oltre-40 … oltre-51 | 12 per file | 174–222 |
| oltre-52 | 12 | 194–226 (le tabelle contano anche i segni `|`) |
| **Totale** | **156 / 156** | |

Ogni scheda ha ora un caso tipico o un esempio numerico, la regola con l'articolo e l'effetto pratico, la distinzione
dall'istituto vicino e l'errore frequente; in alcune c'è l'origine storica o una sentenza delle Sezioni unite / della Corte
costituzionale verificata in rete. Riscritti anche `daSapere` (2–4 righe concrete) e il titolo della fonte «Codice civile,
artt. …» con gli articoli effettivamente citati (URL della GU invariato). Ogni articolo del c.c. è stato riscontrato sul
Codice dell'app (`norme/`), non modificato. Collegamenti `[[id]]` solo a voci esistenti. Id invariati; `collegamenti` e
`togli` non toccati; unità `uNN.json` non toccate; `torrente-dispense.txt` non usato.

Validazione `validate-content.mjs`: **0 errori, 0 avvisi** su tutti i 13 file.

## Tre esempi prima/dopo

- **frutti** (oltre-42). Prima: «I frutti naturali derivano direttamente dalla cosa e, prima della separazione, ne fanno
  parte; quelli civili… maturano giorno per giorno.» Dopo: «Un appartamento affittato a 900 euro al mese viene venduto
  con effetto dal 10 settembre. I frutti civili si acquistano giorno per giorno (art. 821, terzo comma): i primi 9 giorni
  spettano al venditore (270 euro), i restanti 21 al compratore (630 euro)…»
- **decadenza** (oltre-43). Prima: «La decadenza concentra l'attenzione sul compimento tempestivo di uno specifico atto.
  Non basta applicare automaticamente le regole della prescrizione…» Dopo: «L'esempio più frequente è la garanzia per vizi
  nella vendita: il compratore deve denunziare il vizio entro otto giorni dalla scoperta (art. 1495 c.c.). Chi scopre il
  3 marzo che la lavatrice perde acqua e scrive il 20 marzo ha perso la garanzia…»
- **rappresentazione-successoria** (oltre-52). Prima: «La rappresentazione permette ai discendenti indicati dalla legge
  di subentrare nel luogo e grado dell'ascendente… La ripartizione avviene per stirpi…» Dopo: esempio con 120.000 euro,
  due figli di cui uno premorto con due figli: 60.000 a Carla, 30.000 a Dario e a Elena (art. 469), contro i 40.000 a
  testa della divisione per capi; distinzione dalla trasmissione dell'art. 479 (la moglie del chiamato morto dopo il
  *de cuius* partecipa, nella rappresentazione no).

## Sentenze e norme citate, con verifica

| Pronuncia | Scheda | Verifica |
|---|---|---|
| Cass. S.U. 26 gennaio 1971, n. 174 (Meroni) | diritti-relativi | filodiritto.com (aggiunta come fonte) |
| Cass. 18 settembre 2009, n. 20106 (Renault, abuso del diritto) | analogia-iuris | già verificata nell'audit |
| Cass. S.U. 30 ottobre 2001, n. 13533 | onere-della-prova | già verificata nell'audit |
| Corte cost. 7/2026 (prescrizione tra conviventi) | sospensione-della-prescrizione | riporto-privato; scheda cortecostituzionale.it |
| Cass. S.U. 14 aprile 2021, n. 9839 | assemblea-condominiale | brocardi.it/massimario/73116.html e altre |
| Cass. S.U. 9 agosto 2010, n. 18477 | tabelle-millesimali | studiocataldi.it, ANCE |
| Cass. S.U. 1712/1995 | debito-di-valore | testo integrale letto |
| Cass. S.U. 19499/2008 | principio-nominalistico | massime e commenti concordi |
| Cass. S.U. 18128/2005 | clausola-penale | massime e commenti concordi |
| Cass. S.U. 898/2018 | forma-ad-substantiam | massime e commenti concordi |
| Cass. S.U. 14 gennaio 2009, n. 553 | caparra-confirmatoria | brocardi.it/massimario/5796.html |
| Cass. S.U. 29 settembre 2014, n. 20448 | comodato | brocardi.it/massimario/36808.html |
| Cass. S.U. 24675/2017 e 19597/2020 | mutuo | già verificate nell'audit |
| Cass. S.U. 5 dicembre 2023, n. 33954 | arricchimento-senza-causa | commento ecnews.it (PDF ufficiale 404; citata solo nel testo) |
| Cass. S.U. 13 ottobre 2009, n. 21658 | fondo-patrimoniale | brocardi.it/massimario/1107.html, altalex (aggiunta come fonte) |
| Cass. S.U. 15 giugno 2015, n. 12307 | testamento-olografo | commenti concordi (ecnews, studiocataldi, brocardi) |
| Corte cost. 131/2022 (cognome dei figli) | stato-di-figlio | massima su cortecostituzionale.it (aggiunta come fonte) |

Altre norme verificate: tasso legale 2026 = 1,6% (d.m. MEF 10 dicembre 2025; esempio in `interessi`); Codice del consumo
artt. 52, 133, 135, 135-bis su Brocardi (con le modifiche dei d.lgs. 170/2021, 26/2023, 176/2026); l. 182/2025 sulla
riduzione delle donazioni (artt. 561 e 563 vigenti nel Codice dell'app); art. 2929-bis c.c.; art. 69 disp. att. c.c. dopo
la l. 220/2012 (fonti secondarie concordi, Normattiva non aperta). In `invenzione` tolto il riferimento penale (art. 647
c.p. depenalizzato nel 2016).

## Dubbi

- **Tasso legale**: l'1,6% vale per il 2026 e va aggiornato a gennaio 2027 (`oltre-46`, `interessi`).
- **Leggi speciali citate come dati da manuale, senza riapertura su Normattiva**: l. 431/1998 (4+4, 3+2), l. 392/1978
  (6+6, prelazione), l. 39/1989 art. 6 (mediatori iscritti), l. 108/1996 (tasso soglia), artt. 53 e 59 c. cons.,
  d.m. 1444/1968 art. 9 (10 metri tra pareti finestrate), d.l. 220/2003 conv. l. 280/2003, Santi Romano 1918.
- **Giurisprudenza citata senza numero perché consolidata**: provvigione del mediatore dovuta già con il preliminare;
  nullità del patto di riscatto a scopo di garanzia; termine non essenziale per la sola formula «improrogabile»;
  dichiarazione di successione e voltura che non valgono accettazione tacita (`continuita-trascrizioni`). Da togliere se
  si vuole citare solo ciò che ha un numero.
- **Non citate perché non lette per intero**: Cass. S.U. 28 aprile 2026, n. 11513 (arricchimento e contratti con la P.A.);
  sviluppi 2026 dopo S.U. 41994/2021 (fideiussioni su schema ABI).
- **Caso Clément-Bayard** (1915) in `atti-emulativi`: classico di manuale, non riaperto in rete.
- `stato-di-figlio`: l'art. 262 nel Codice dell'app conserva la lettera precedente alla Corte cost. 131/2022 (cognome
  paterno); la scheda spiega l'effetto della sentenza.
- Alcune schede (con tabelle) superano di poco le 220 parole contando i segni di markup.
