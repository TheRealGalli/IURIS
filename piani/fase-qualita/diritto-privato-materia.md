# Diritto Privato — revisione di materia (1 dicembre 2026)

Revisore di materia, dopo i tredici revisori delle unità (`diritto-privato-g01…g13.md`). Toccati solo file `uNN.json`
(23 su 27: tutti tranne u10, u12, u15, u17). Validazione: **0 errori** su tutti i 27 file, avvisi invariati.
Id di `id-prima.json`: **tutti presenti** (98 lezioni, 1.733 domande, 523 voci, 202 eventi). Nessuna domanda ha
cambiato tipo o lezione. Nessun evento, domanda, voce o lezione cancellati.

## Numeri

| | |
|---|---|
| rimandi tra unità controllati | 5 con numero o «lezione successiva», tutti giusti: **0 da correggere** |
| eventi riletti | 244 copie (208 id), ora 245 (209 id) |
| eventi corretti (titolo o descrizione) | 50 copie, 39 id |
| eventi aggiunti | 1 (`ev-proclamazione-carta-di-nizza`, u04) |
| id di eventi nuovi di oggi rinominati | 2 (vedi «Progressi salvati») |
| domande riscritte perché doppie tra unità | 5 |
| domande corrette nel merito | 1 (`u02-q021`, Roma I) |
| date cambiate | nessuna: tutte le date fino a metà 2026 ricontrollate, nessuna sbagliata |

## Progressi salvati: le schede «Ordina» della cronologia

L'app costruisce da sola, per ogni unità, schede «Ordina» il cui id contiene gli id degli eventi
(`cronologia-ordine-uNN-ev-a--ev-b…`, `studio/src/lib/domande-eventi.ts`): un evento per anno, in ordine di id, a gruppi
di cinque. Ogni evento nuovo può quindi cambiare l'id di una scheda già studiata. Ho confrontato gli id generati da
`HEAD` con quelli di adesso:

- **u05 e u08: riparati.** I due eventi aggiunti oggi dai revisori prendevano il posto di un evento dello stesso anno.
  Li ho rinominati (non erano ancora pubblicati, non sono in `id-prima.json`):
  `ev-acquisti-enti-1997` → `ev-legge-127-1997-acquisti-enti`; `ev-acquisizione-sanante-2011` →
  `ev-testo-unico-espropri-art-42-bis`. Gli id delle due schede sono tornati quelli di `HEAD`. I resoconti g02 e g04
  citano ancora i nomi vecchi.
- **u04: il mio evento nuovo non sposta nulla** (id scelto apposta, spiegato in `noteRedazione`).
- **u07 e u12: restano cambiati** dagli eventi nuovi dei revisori (`ev-sentenza-149-1995`,
  `ev-prescrizione-assicurazione-2008`, `ev-dl-132-2014-interessi-giudiziali`), che non si possono né togliere né
  escludere dai file di contenuto. Si perdono i progressi di **due schede**:
  - `cronologia-ordine-u07-ev-sentenza-334-1996--ev-cad--ev-misure-coercitive-2009--ev-sentenza-7-2026`
    → ora `…u07-ev-sentenza-149-1995--ev-sentenza-334-1996--ev-cad--ev-prescrizione-assicurazione-2008--ev-misure-coercitive-2009`
  - `cronologia-ordine-u12-ev-legge-usura--ev-dl-70-2011-usura--ev-interesse-legale-2026`
    → ora `…u12-ev-legge-usura--ev-dl-70-2011-usura--ev-dl-132-2014-interessi-giudiziali--ev-interesse-legale-2026`

  Proposta per il coordinatore (codice in `studio/`, non mio): una riga di alias vecchio → nuovo in
  `src/lib/migrazione.ts`, oppure un id della scheda che non dipenda dall'elenco degli eventi.
- u19 ha una scheda «Ordina» in più (prima non ne aveva): nessuna perdita.
- I titoli che ho cambiato non spostano nessun gruppo (verificato con lo stesso calcolo dell'app). Le altre materie
  hanno lo stesso rischio: conviene rifare il confronto dopo ogni revisione.

## Che cosa ho cambiato

### 1. Cronologia
- **Eventi con lo stesso id in più unità** (29 id). Il sync mostra solo la **prima** copia (unità, pagine e
  descrizione della prima unità che lo definisce; i `concetti` si sommano). Ho quindi messo nella prima copia la
  descrizione più completa e allineato le altre: `ev-riforma-filiazione`, `ev-negoziazione-assistita`,
  `ev-riforma-cartabia` (titolo unico «Riforma Cartabia del processo civile»; aggiunte le autorizzazioni presso il
  giudice tutelare, che è il motivo per cui l'unità 4 la cita), `ev-cass-su-500-1999` (titolo unico),
  `ev-legge-semplificazioni-2025` (titolo senza numero e anno in testa), `ev-testo-unico-bancario`, `ev-tuf`,
  `ev-condono-edilizio-1985`, `ev-subfornitura-1998`, `ev-codice-del-consumo`, `ev-legge-locazioni-abitative`,
  `ev-legge-franchising`, `ev-codice-della-crisi`, `ev-lisbona-in-vigore`, `ev-antiriciclaggio-2007` (titolo unico e
  soglia di 1.000 euro per gli assegni).
- **Titoli delle sentenze**: 21 titoli portati alla forma già usata dalla maggioranza, «oggetto (Corte cost. N/AAAA)» o
  «(Cass. S.U. N/AAAA)», al posto di «Sentenza 167/1999 sul…», «Sezioni Unite n. … sulla…», «Corte cost. 242/2019: …».
  Con questa forma la scheda «Ordina» mostra solo l'oggetto. Non ho aggiunto il riferimento ai sei titoli di u24 che
  non lo avevano (vedi il difetto sulla scheda «Quando si colloca…»).
- **Descrizioni** che non dicevano chi decide o perché il fatto conta: `ev-sentenza-79-2022`, `ev-sentenza-5-2024`,
  `ev-sentenza-181-2011`, `ev-direttiva-2019-771`, `ev-pacchetti-turistici-2018`, `ev-trattato-di-maastricht`;
  titolo di `ev-code-napoleon`.
- **Evento nuovo**: `ev-proclamazione-carta-di-nizza` (7 dicembre 2000, u04, p. 25). Nella tabella di u04-l4 era
  l'unica delle quattro carte dei diritti senza evento.
- **Grandi date mancanti**: nessun'altra. Tutti gli anni citati almeno due volte nelle lezioni hanno un evento, e
  tutti gli atti citati in più unità sono in cronologia.

### 2. Rimandi
Cercati «unità N», «capitolo», «cap.», «lezione N / successiva / precedente», id di file, «come visto», «si vedrà» in
tutti i testi per lo studente. Restano cinque rimandi, tutti corretti: u07-l1 → unità 11; u20-l2 → unità 17;
«lezione successiva» in u11-l1, u13-l3, u22-l1 (porta davvero alla lezione dopo). Nessun id di file nei testi.

### 3. Coerenza
- **Roma I** (dubbio di g01, risolto): in mancanza di scelta non vale subito il «collegamento più stretto» (regola
  della Convenzione di Roma), ma i criteri fissi dell'art. 4 reg. (CE) 593/2008. Corrette la sintesi di u02-l3 e
  `u02-q021`.
- **Domande doppie tra unità**, riscritte sul posto (stesso id, tipo, lezione):
  - `u11-q069` (identica a `u08-q001`) → classificazione dei diritti su cosa altrui ed elasticità;
  - `u11-q065` (stesso caso di `u08-q036`) → azione di restituzione e rivendicazione;
  - `u19-q080` (stesso caso di `u17-q048`) → scherzo non riconoscibile;
  - `u20-q058` (stesso caso di `u17-q035`) → convalida mentre dura la violenza;
  - `u14-q004` (stessa domanda di `u19-q071`) → rapporto tra penale e risarcimento.
- Numeri di leggi e anni, termini, soglie e quote confrontati tra le unità (assenza e morte presunta, recesso,
  garanzia di conformità, vizi, usura, prescrizioni, lesione, quote ereditarie, età): **nessuna discordanza**.
  Unica differenza: u08 elenca quattro caratteri dei diritti reali, lo schema di ripasso di u11-l3 ne aggiunge un
  quinto (patrimonialità); non è una contraddizione, lasciato.

### 4. Dubbi dei revisori risolti
- g02, pagine di `ev-cooperative-sociali-1991` ed `ev-legge-delega-terzo-settore`: giuste (p. 31 del testo IURIS).
- g10, conversione della mezzadria «entro quattro anni» (l. 203/1982): è nel testo IURIS, p. 199.
- g12, alimenti e lavoro «inadatto alla condizione sociale»: è nel testo IURIS, p. 222.
- g13, `ev-regolamento-successioni`: il tema è nel testo (p. 14) e nell'unità 2, dove l'evento compare.
- g02/g12, titolo di `ev-riforma-cartabia` e di `ev-legge-semplificazioni-2025`: uniformati.
- g01, g03, g07, g08, g09, «quale copia vince nel sync»: la prima; allineate come detto sopra.

## Doppioni di eventi

**Stesso id in più unità** (restano, ora coerenti; in cronologia se ne vede uno):
`ev-codice-civile-1865` (u01, u19) · `ev-soppressione-ordinamento-corporativo` (u01, u16) · `ev-lisbona-in-vigore`
(u01, u04) · `ev-codice-della-crisi` (u01, u18) · `ev-riforma-diritto-di-famiglia` (u02, u09, u25, u26) ·
`ev-riforma-filiazione` (u02, u25, u26) · `ev-negoziazione-assistita` (u02, u25) · `ev-riforma-cartabia` (u02, u04,
u25) · `ev-regolamento-successioni` (u02, u26) · `ev-mediazione-civile-2010` (u02, u11) · `ev-cass-su-500-1999` (u03,
u24) · `ev-legge-semplificazioni-2025` (u04, u26, u27) · `ev-testo-unico-bancario`, `ev-tuf` (u06, u22) ·
`ev-legge-urbanistica`, `ev-condono-edilizio-1985`, `ev-testo-unico-edilizia`, `ev-cass-su-8230-2019` (u08, u21) ·
`ev-codice-turismo` (u10, u21) · `ev-legge-usura` (u12, u20) · `ev-antiriciclaggio-2007` (u13, u23) ·
`ev-legge-gelli-bianco` (u14, u24) · `ev-subfornitura-1998` (u14, u22) · `ev-liquidazione-giudiziale` (u14, u17, u20) ·
`ev-codice-del-consumo` (u16, u20, u21) · `ev-legge-locazioni-abitative` (u17, u22) ·
`ev-trascrizione-preliminare-1997` (u18, u27) · `ev-legge-franchising` (u21, u22) · `ev-soppressione-preture` (u25, u26).

Conseguenza da decidere: l'evento finisce sotto la prima unità, che spesso non è quella in cui lo si studia. Con il
filtro per unità la riforma del diritto di famiglia, la riforma della filiazione, la negoziazione assistita e la
Cartabia stanno sotto l'unità 2 e non sotto la 25; il Codice del consumo sotto la 16 e non la 21; la Gelli-Bianco
sotto la 14 e non la 24; TUB e TUF sotto la 6 e non la 22. Proposta: nel sync tenere l'elenco di tutte le unità che
definiscono l'evento e usarlo nel filtro.

**Id diversi, fatto molto vicino** (lasciati; le descrizioni si distinguono):
- `ev-trattato-di-lisbona` (firma, 2007) / `ev-lisbona-in-vigore` (2009);
- `ev-codice-della-crisi` (decreto, 2019) / `ev-liquidazione-giudiziale` (entrata in vigore, 2022);
- `ev-riforma-filiazione` (2012) / `ev-dlgs-filiazione-2013`;
- `ev-gdpr` (2018) / `ev-dlgs-101-2018` / `ev-codice-privacy` (2003);
- `ev-mediazione-civile-2010` / `ev-decreto-del-fare-2013`;
- `ev-antiriciclaggio-2007` / `ev-soglia-contante-2023` / `ev-libretti-al-portatore`;
- `ev-direttiva-prodotti-2024` / `ev-dlgs-211-2026`; `ev-cass-8827-2003` / `ev-sentenza-233-2003`;
- in u21 cinque coppie direttiva + decreto di attuazione (85/577 e d.lgs. 50/1992; 93/13 in u16 e l. 52/1996;
  1999/44 e d.lgs. 24/2002; 2011/83 e d.lgs. 21/2014; 2019/771 e d.lgs. 170/2021). Proposta: in cronologia basta
  l'atto italiano, con la direttiva nella descrizione.

## Eventi marginali, con proposta

Non cancellati. Proposta comune: un campo che li tenga fuori dalla linea del tempo e dai quiz (oggi non esiste).

| Evento | Unità | Perché è marginale |
|---|---|---|
| `ev-regolamento-contabilita-1924` | u06 | la sintesi non ne parla più |
| `ev-riforma-bilancio-stato-1997`, `ev-tuel` | u06 | contabilità pubblica, non diritto privato |
| `ev-legge-pma` | u25 | nessuna lezione tratta la procreazione assistita |
| `ev-legge-gelli-bianco` (copia di u14) | u14 | la sintesi di u14 non la cita; il suo posto è l'unità 24 |
| `ev-legge-95-2006` | u04 | cambio di una parola nell'art. 415 c.c. |
| `ev-legge-210-1992`, `ev-cittadinanza-2009`, `ev-dlgs-101-2018` | u04 | dettagli; il 2018 ha già il GDPR |
| `ev-trattato-di-amsterdam`, `ev-trattato-di-nizza`, `ev-costituzione-per-l-europa` | u01 | tappe europee che non cambiano il diritto privato; bastano Roma, Maastricht, Lisbona |
| `ev-nazionalizzazione-elettrica` | u08 | esempio dell'art. 43 Cost. |
| `ev-codice-procedura-penale-1988` | u15 | serve solo per l'ipoteca legale dello Stato |
| `ev-soppressione-preture` | u25, u26 | organizzazione giudiziaria |
| `ev-ruolo-mediatori-1989`, `ev-soppressione-ruolo-mediatori`, `ev-vendita-diretta-2005`, `ev-locazioni-brevi-2017`, `ev-libretti-al-portatore`, `ev-codice-contratti-pubblici-2023` | u22 | il 2005 e il 2017 di u22 sono affollati da norme di contorno |
| `ev-commercio-elettronico-2003`, `ev-legge-386-1990` | u21, u23 | richiami di passaggio |

## Difetti in file che non potevo toccare

- **`studio/src/lib/domande-eventi.ts`**: la scheda «Quando si colloca «…»?» mostra il titolo intero. Se il titolo
  finisce con «(Corte cost. 131/2022)» o contiene «legge 219/2012», l'anno è già nella domanda. Basta usare
  `separaData` / `titoloSenzaAnno`, come fa la scheda «Ordina». Riguarda tutte le materie.
- **`studio/src/lib/domande-eventi.ts` / `migrazione.ts`**: id delle schede «Ordina» legato all'elenco degli eventi
  (sopra).
- **`sync-content.mjs`**: evento condiviso assegnato solo alla prima unità (sopra).
- **`glossario.json`**: mancano le voci **buona fede oggettiva / correttezza** e **ordine pubblico** (interno); per
  questo alcune sintesi puntano a `buona-fede-possessoria` (segnalato da g02, g03, g07, g08, g09, g12). Manca anche
  una voce per il franchising: l'evento è legato solo ad `autonomia-contrattuale` e `forma-ad-substantiam`.
- **`esame.json`**: nessuna traccia porta a u12, u22, u23; `esame-lobuono-28` non è collegata a u24-l2 (g05, g10, g11).
- **Codice dell'app (`libro-iv.json`)**: art. 1284 c.c. in versione storica (g05).
- **Voce `trasporto` e testo IURIS p. 187**: manca la responsabilità del vettore per le cose del passeggero (art. 1681
  c.c.) (g10).
- `ev-legge-cittadinanza-1912`: tolto l'anno, il titolo coincide con quello di `ev-legge-cittadinanza` (1992) e una
  delle due resta fuori dalla scheda «Ordina». Non ho cambiato il titolo per non spostare gli id delle schede.

## Dubbi aperti

- **Norme successive a metà 2026, non verificabili da me**: d.lgs. 211/2026 (prodotti difettosi, u24), d.lgs. 176/2026
  (riparazione, u21). Da confermare su Normattiva.
- **Norme del 2025–2026 lasciate come nelle note precedenti**: l. 182/2025 (termini di assenza e morte presunta; se il
  limite dei «nove anni dalla maggiore età» dell'art. 58 c.c. sia rimasto), d.lgs. 209/2025, d.lgs. 212/2025,
  Corte cost. 7/2026.
- Date di Cass. 3022/1974 (22 ottobre) e 829/1983 (29 gennaio): prese dalla dispensa, non riscontrate altrove.
- u08-l3: espropriazione tra gli acquisti a titolo derivativo (segue il testo; la giurisprudenza prevalente dice
  originario). u22-l4: restituzione nel gioco vietato (segue il testo; l'art. 1933 c.c. non distingue).
- Domande nella lezione sbagliata, non spostabili: `u03-q030`; `u20-q041`, `q047`, `q069`, `q070`.
- `u13-q060` e `u13-q064`: due aperte quasi uguali, legate a due tracce di Lobuono; lasciate.
- `tipo` degli eventi: le convenzioni di diritto uniforme (Roma 1980, Aja 1985 e 1993, Washington 1973) sono `legge`,
  le carte dei diritti e i trattati `politica`. Coerente dentro ciascun gruppo, lasciato.
- `ev-codice-della-crisi` ha tra i `concetti` `codice-civile` (g07): in u01 serve per i codici di settore, lasciato.

Validazione a zero errori su tutti i file; nessun id tolto.
