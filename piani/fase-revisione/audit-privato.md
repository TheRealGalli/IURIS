# Ultimo controllo · Diritto privato: glossario e approfondimenti

Revisore: `privato` (17 novembre 2026). Cartella: `Diritto Privato/05 - Contenuti/`. Il campo `eventi` delle unità non è stato
toccato; nelle unità solo modifiche puntuali a `breve`, `definizione`, `alias` e `relazioni`. Codice civile (`norme*`) non
modificato. Non è stato usato `torrente-dispense.txt`.

**Nota sul metodo.** I sotto-revisori previsti non sono partiti (limite di agenti contemporanei raggiunto); il lavoro è stato
fatto da un solo revisore, con uno script che per ogni frase con un articolo citato mostra accanto la rubrica dell'articolo
nel Codice dell'app (preleggi distinte dal Libro I). Così sono state lette **1.052 frasi con citazioni**: tutte le definizioni
delle 27 unità e tutti i 268 approfondimenti. Il contenuto preciso dei commi è stato riscontrato sul testo vigente per i casi
non ovvi (termini, quote, età, soglie).

## Numeri

| Voce | Numero |
|---|---|
| Voci del glossario (concetti) controllate | 510 definizioni (506 voci) |
| Definizioni o `breve` corretti | 37 (6 `breve` troncati, 27 frasi redazionali, 4 definizioni doppie sotto 40 parole riscritte) |
| Alias tolti (coincidevano con un'altra voce) | 1 (`diritto di ritenzione` in `frutti-e-spese-del-possessore`) |
| Approfondimenti controllati | 268 (25 file `oltre-*`), più 432 collegamenti di `oltre-30` e `oltre-60` |
| Approfondimenti corretti | 3 (`oltre-10`: 2; `oltre-44`: 1) |
| Approfondimenti nuovi | 5 in `oltre-62.json` (assenza, par condicio, transazione, anatocismo, minore età): 273 voci su 506 (54%) |
| URL tolti | 1 (`def.finanze.it`, non verificabile: certificato non valido) |
| URL verificati | GU Codice civile (anteprima), GU d.lgs. 176/2026, MIMIT recesso, AGCM clausole vessatorie; URN Normattiva controllati nel formato e negli estremi |
| Relazioni | 2 tolte o riscritte perché assurde (u11), 2 etichette rese leggibili (u13, u16), 14 aggiunte (9 in u25, 5 in u27) |
| Schede inverse | 333 controllate: nessuna contiene il termine o un alias, lunghezze nei limiti, numeri esatti |
| Quadro | 7 schemi: articoli e tabelle delle quote (legittima e successione legittima) esatti |

Validazione (`validate-content.mjs`): 0 errori su tutti i file toccati (u01, u02, u03, u07, u11–u17, u20–u22, u25, u27,
oltre-10, oltre-27, oltre-44, oltre-62). In u11 restano i 2 avvisi di lunghezza già noti.

## Errori trovati e corretti

| File | Voce | Prima → dopo | Fonte |
|---|---|---|---|
| u13, u14 (3), u15 (2) | `remissione-del-debito`, `danno-da-inadempimento`, `responsabilita-patrimoniale`, `par-condicio-creditorum`, `grado-ipotecario`, `azione-revocatoria` | `breve` troncato a «(art.» o «secondo l’art.» → completato con il numero (1236, 1223, 2740, 2741, 2852–2854, 2901 c.c.) | Codice |
| u03 | `successione` | frase visibile «Gli appunti indicano erroneamente…» → spiegazione corretta (l'erede succede a titolo universale, il legatario a titolo particolare) | art. 588 c.c. |
| u01–u25 | 20 voci | frasi redazionali visibili («Gli appunti…», «Esempio degli appunti», «la dispensa», «Secondo la fonte») riscritte senza riferimenti alla fonte; in u21 e u25 i rinvii alla dispensa sostituiti dalla norma che ha cambiato la regola (d.lgs. 21/2014, l. 149/2001, l. 219/2012, art. 274 c.c.) | — |
| u17, u22, u25 (2) | `forma-ad-substantiam`, `transazione`, `responsabilita-genitoriale`, `parentela` | seconde definizioni della stessa voce di 21–28 parole, generiche → 70–100 parole con articoli (1350, 1352, 1965–1969, 316, 320, 337-ter, 74–77 c.c.) | Codice |
| oltre-10 | `responsabilita-precontrattuale` | «Cass. 14188/2016 l'ha qualificata…» detto come regola → precisato che è della prima sezione e che il dibattito non è chiuso (coerente con il riporto) | riporto-privato |
| oltre-10 | `presupposizione` | «balcone… poi rinviato (1903)» → finestra, incoronazione rinviata nel 1902, caso *Krell v. Henry* deciso nel 1903 | — |
| oltre-44 | `specificazione` | «se però il suo valore supera…» (ambiguo: sembrava il valore della cosa) → «il valore della materia» | art. 940 c.c. |
| oltre-27 | `azione-di-riduzione` | tolta la fonte `def.finanze.it` (non raggiungibile); resta la GU. La l. 182/2025, art. 44 è confermata (artt. 561–563 vigenti dal 18 dicembre 2025) | Codice dell'app; fonti di settore |
| u11 | relazioni | «spoglio è vietata l'autotutela» → «è una forma vietata di»; tolto «interruzione dell'usucapione non decorre durante la detenzione» (frase senza senso) | — |

Verificati senza errori, tra gli altri: tutte le sentenze di `oltre-10` (Cass. 20106/2009; 2129/1975; 3769/1985; S.U. 9148/2008,
15781/2005, 577/2008, 13533/2001, 24675/2017, 19597/2020, 26242–26243/2014, 28314/2019, 4628/2015, 500/1999, 16601/2017,
576 e 581/2008, 26972/2008, 18287/2018, 18725/2017; Cass. 10490/2006, 11504/2017, 1625/2015, 8827–8828/2003; Corte cost.
184/1986, 233/2003, 348–349/2007, 138/2010; Corte EDU Scordino 2006, Pye 2007, Oliari 2015); leggi e date di `oltre-61`
(l. 898/1970 e referendum 1974, l. 55/2015, d.lgs. 149/2022, r.d. 1669 e 1736/1933, d.lgs. 231/2007, l. 124/2017, l. 55/2006,
l. 184/1983 e 149/2001, GDPR, d.lgs. 196/2003 e 101/2018, d.lgs. 72/2016, d.l. 59/2016); riforma 2025 di assenza e morte
presunta (l. 182/2025, art. 38) e delle donazioni (art. 44); d.lgs. 176/2026 (GU n. 233 del 7 ottobre 2026, direttiva
2024/1799).

## Giudizio

- **Articoli del Codice**: buona tenuta. Su oltre mille citazioni non ho trovato un numero di articolo sbagliato nelle definizioni
  e negli approfondimenti; gli errori erano di forma (brevi troncati, frasi redazionali) più che di diritto.
- **`oltre-10`** è il file migliore: concreto, con casi e sentenze, tutte verificate.
- **`oltre-40`…`oltre-52`** (156 schede) sono corrette ma spesso **astratte e ripetitive**: molte frasi del tipo «occorre
  distinguere…», «il caso va ricostruito…» dicono poco a uno studente del primo anno. Non ho trovato errori di diritto, ma
  andrebbero riscritte con esempi concreti; non l'ho fatto per tutte (lavoro ampio, da pianificare).
- Le etichette delle relazioni di u21–u24 sono descrizioni in maiuscolo («Ruoli definiti dallo scopo dell'atto») e non si
  leggono come frasi «DA etichetta A»: non sono sbagliate, ma vanno uniformate.

## Dubbi e segnalazioni

- **Voci centrali ancora senza approfondimento** (233): tra le più collegate `negozio-unilaterale`, `modi-di-acquisto-della-proprieta`,
  `azioni-petitorie`, `diritti-reali-di-godimento`, `danno-da-inadempimento`, `pubblicita`, `espropriazione-forzata`,
  `diritti-reali-di-garanzia`, `vendita-obbligatoria`, `giudice-tutelare`.
- Voci definite due volte con testi diversi (`forma-ad-substantiam` u06/u17, `transazione` u02/u22, `responsabilita-genitoriale`
  e `parentela` u04/u25): il sync le unisce; ora entrambe le versioni sono complete, ma conviene tenerne una sola.
- Corte cost. 79/2022 (`oltre-26`): il sito della Corte blocca le letture automatiche; la sentenza (parentela dell'adottato in casi
  particolari) è nota e l'URL segue il formato ufficiale, lasciato.
- Restano aperti i dubbi già elencati in `riporto-privato.md` (direttiva 2024/2853, cittadinanza, subfornitura, canone agrario).
