# Norme degli anni 2–5: resoconto della Fase 1 (scarico e controllo)

15 dicembre 2026. Testo vigente a oggi di 33 atti (7.347 articoli) in `Norme/<id>/`, nel formato di `norme.json`
dell'app più i campi `id`, `titolo`, `sigla`, `citazioni`, `fonte` (con `urn` o `cellar`), `vigenzaAl`. Codice civile e
Costituzione non toccati. Nessun file esistente di `studio/` modificato; niente sync, build, commit.

## Strumenti (nuovi)

- `studio/scripts/norme-normattiva.py`: catalogo dei 30 atti italiani e scarico da Normattiva (indice, atto intero
  esportato, poi articolo per articolo solo per quelli che l'esportazione tronca; pagine conservate in
  `Norme/<id>/fonte/`, quindi si riprende senza riscaricare; `--solo-scrivi` rigenera dai file salvati). Corretti i
  difetti della bozza: etichette («2 bis», «416 bis.1», «60 bis.4-bis», «79 octiesdecies», «69 vicies semel»), rubriche
  nel primo comma o attaccate al testo, articolo segnato abrogato solo se lo è tutto (non per un comma), gruppi «Libro ›
  Titolo › Capo › Sezione › §» ricostruiti (anche «CAPO ABROGATO…» → «(abrogato dal …)»), sessione con cookie, l. 76/2016
  divisa per commi (`unita: "comma"`), tipi di articolo 0/1/2, segni redazionali `((…))`, note di aggiornamento, formule
  finali e firme tolte, avvisi in maiuscolo resi come «(Comma abrogato dal d.lgs. …)». Codici grandi divisi in `libri`.
- `studio/scripts/norme-ue.py`: TUE, TFUE e Carta dal Cellar dell'Ufficio pubblicazioni (versioni consolidate GU C 202
  del 7.6.2016), `ex` per le corrispondenze «(ex articolo …)». EUR-Lex risponde con una verifica anti-robot (202 +
  `x-amzn-waf-action`): non è stata aggirata, si usa il Cellar che serve lo stesso testo.
- `studio/scripts/check-norme.mjs` (a mano): attesi/scritti, vuoti, rubriche nel testo, abrogati coerenti, etichette
  uniche e ben formate, segni o HTML rimasti, citazioni uniche tra gli atti e diverse da c.c./Cost., 20 controlli su
  articoli modificati di recente, `--rete N` per rileggere N articoli a caso per atto sulla pagina ufficiale.

Rete: circa 2.400 richieste in tutto, una alla volta con pausa di 0,8 s, user-agent generico; nessun blocco da
Normattiva né dal Cellar.

## Atti scaricati

Controllo = `check-norme.mjs` senza errori **e** campione di 10 articoli per atto riletto sulla pagina ufficiale
(`--rete 10`): 330/330 uguali (dopo la correzione dell'unico diverso, d.P.R. 600 art. 60). Data: vigenza al 2026-12-15.

| id | sigla | citazioni riconosciute (prime) | articoli (abrogati) | controllo |
|---|---|---|---|---|
| `statuto-lavoratori` | St. lav. | St. lav., Stat. lav., Statuto dei lavoratori, l. 300/1970 | 41 (2) | ok |
| `l-604-1966` | l. 604/1966 | l. 604/1966, l. n. 604 del 1966… | 14 (0) | ok |
| `dlgs-23-2015` | d.lgs. 23/2015 | d.lgs. 23/2015, decreto sulle tutele crescenti | 12 (0) | ok |
| `dlgs-81-2015` | d.lgs. 81/2015 | d.lgs. 81/2015, codice dei contratti di lavoro | 66 (4) | ok |
| `l-146-1990` | l. 146/1990 | l. 146/1990… | 23 (1) | ok |
| `l-218-1995` | l. 218/1995 | l. 218/1995, legge di diritto internazionale privato | 80 (1) | ok |
| `accordo-villa-madama` | Accordo 1984 | Accordo di Villa Madama, Accordo del 1984, l. 121/1985 | 15 (0; 14 art. + Protocollo) | ok |
| `tue` | TUE | TUE, Trattato UE, Trattato sull'Unione europea | 55 (0) | ok (Cellar) |
| `tfue` | TFUE | TFUE, Trattato FUE, Trattato sul funzionamento… | 358 (0) | ok (Cellar) |
| `carta-ue` | CDFUE | CDFUE, Carta di Nizza, Carta dei diritti fondamentali… | 54 (0) | ok (Cellar) |
| `l-241-1990` | l. 241/1990 | l. 241/1990, legge sul procedimento amministrativo | 51 (1) | ok |
| `cpa` | c.p.a. | c.p.a., cod. proc. amm., d.lgs. 104/2010 | 139 (0) | ok |
| `statuto-contribuente` | l. 212/2000 | l. 212/2000, Statuto del contribuente | 37 (0) | ok |
| `dlgs-546-1992` | d.lgs. 546/1992 | d.lgs. 546/1992… | 94 (4) | ok |
| `tu-giustizia-tributaria` | TU giust. trib. | TU giustizia tributaria, d.lgs. 175/2024 | 141 (1) | ok |
| `l-87-1953` | l. 87/1953 | l. 87/1953… | 53 (11) | ok |
| `l-898-1970` | l. 898/1970 | l. 898/1970, legge sul divorzio, l. div. | 18 (4) | ok |
| `l-184-1983` | l. 184/1983 | l. 184/1983, legge sull'adozione | 92 (3) | ok |
| `l-76-2016` | l. 76/2016 | l. 76/2016, legge Cirinnà, legge sulle unioni civili | 69 commi | ok |
| `codice-penale` | c.p. | c.p., cod. pen., codice penale, r.d. 1398/1930 | 1.001 (104) | ok |
| `codice-procedura-civile` | c.p.c. | c.p.c., cod. proc. civ., r.d. 1443/1940 | 1.056 (128) | ok |
| `disp-att-cpc` | disp. att. c.p.c. | disp. att. c.p.c., r.d. 1368/1941 | 307 (34) | ok |
| `codice-procedura-penale` | c.p.p. | c.p.p., cod. proc. pen., d.P.R. 447/1988 | 907 (40) | ok |
| `codice-crisi` | CCII | CCII, codice della crisi d'impresa e dell'insolvenza, d.lgs. 14/2019 | 415 (7) | ok |
| `dlgs-165-2001` | d.lgs. 165/2001 | TUPI, testo unico del pubblico impiego | 106 (8) | ok |
| `codice-contratti-pubblici` | d.lgs. 36/2023 | codice dei contratti pubblici, codice degli appalti | 233 (1) | ok (allegati esclusi) |
| `tuir` | TUIR | TUIR, t.u.i.r., d.P.R. 917/1986 | 235 (31) | ok |
| `dpr-600-1973` | d.P.R. 600/1973 | d.P.R. 600/1973, decreto sull'accertamento | 107 (23) | ok |
| `dpr-633-1972` | d.P.R. 633/1972 | d.P.R. 633/1972, decreto IVA | 172 (21) | ok |
| `ordinamento-giudiziario` | ord. giud. | ordinamento giudiziario, r.d. 12/1941 | 324 (208) | ok (tabelle escluse) |
| `tuf` | TUF | TUF, d.lgs. 58/1998 | 574 (86) | ok |
| `tub` | TUB | TUB, d.lgs. 385/1993 | 388 (18) | ok |
| `dlgs-231-2001` | d.lgs. 231/2001 | d.lgs. 231/2001 (responsabilità degli enti) | 110 (5) | ok (in più, utile a penale/commerciale) |

L'elenco completo delle citazioni di ogni atto è nel campo `citazioni` del suo `norme.json` (tutte le forme: «l. n.
300/1970», «l. 20 maggio 1970, n. 300», «legge n. 300 del 1970»…). Aggiornamenti recenti verificati nel testo: art. 323
c.p. abrogato (l. 114/2024), 314-bis e 346-bis nuova formula, c.p.c. riforma Cartabia (163, 171-bis, 183, 281-decies,
473-bis), c.p.p. 129-bis e 344-bis, St. lav. art. 18, l. 241 art. 21-octies, TU giust. trib. art. 131.

## Vigenza dei testi unici tributari (da sapere prima di usarli nelle lezioni)

- **Giustizia tributaria**: il TU d.lgs. 175/2024 si applica dal **1° gennaio 2027** (art. 131) e da quella data
  abroga d.lgs. 545 e 546/1992 (art. 130). Oggi vale ancora il d.lgs. 546/1992: scaricati **tutti e due**.
- **TUIR, d.P.R. 600/1973, d.P.R. 633/1972**: i nuovi testi unici (imposte sui redditi, IVA, sanzioni, riscossione…)
  sono stati pubblicati ma la loro applicazione è rinviata al 1° gennaio 2027 (d.l. 200/2025, conv. l. 26/2026). Fino al
  31 dicembre 2026 valgono i testi storici, che sono quelli scaricati. Fonti (stampa specializzata, non ancora verificate
  sugli articoli di Normattiva): fiscoetasse.com (rassegne 3262 e 3582), italiaoggi.it («Il testo unico IVA approda in
  Gazzetta»), money.it (guida agli otto decreti). Da gennaio 2027 vanno aggiunti i nuovi TU accanto ai vecchi.

## Problemi aperti

1. **Senza rubrica per natura**: TUE e TFUE (i trattati non ne hanno), l. 76/2016 (commi), e leggi antiche senza
   rubriche ufficiali (l. 604/1966, l. 146/1990, l. 184/1983, l. 87/1953, l. 898/1970, Accordo 1984). Non è un errore;
   l'app deve mostrare «Art. N» senza titolo.
2. **Commi numerati nel testo** (leggi recenti: «1. …», «1-bis. …»): segnalato da `commiNumerati: true`; la vista
   delle norme oggi usa `<ol>` e numererebbe due volte (Fase 2, punto 9). Voci d'elenco «1°», «b-bis)», «—» da riconoscere.
3. **Allegati e tabelle non scaricati** (c.p.a. «Indice generale», allegati del codice dei contratti, tabelle
   dell'ordinamento giudiziario, del d.P.R. 633 e del TU giust. trib.): non sono articoli; il c.p.a. è comunque completo
   (l'allegato 1 *è* il codice). Si possono aggiungere se un corso li chiede.
4. **Abrogazioni differite**: per alcuni commi Normattiva lascia il testo e aggiunge «COMMA ABROGATO DAL …» (es. d.P.R.
   600, art. 60, ultimo comma, d.lgs. 13/2024): resi come testo + «(Comma abrogato dal d.lgs. …)», come nella pagina
   ufficiale. Le note numeriche di Normattiva sulla decorrenza non sono riportate.
5. **Citazioni brevi ambigue** da usare solo dopo un numero d'articolo: «CCI», «S.L.», «o.g.», «l. div.», «l. dip».
   Nessuna coincide con altre o con «c.c.»/«Cost.» (controllato), ma nel testo libero vanno cercate solo come
   «art. N <sigla>».
6. **Dimensioni**: 9,8 MB di JSON in tutto (c.p.c. e c.p.p. circa 1,3 MB ciascuno, divisi in libri); in git vanno solo
   `norme.json` e `norme/`, non `fonte/` (44 MB di pagine scaricate, da tenere fuori: Fase 2, punto 1).
7. **Aggiornamento periodico**: rilanciare `norme-normattiva.py <id>` (rilegge l'indice, scarica di nuovo l'atto
   intero solo con `--rifai`) e `check-norme.mjs --rete`; `vigenzaAl` dice a che data è il testo.
8. Refusi della fonte lasciati come sono (es. Accordo 1984, art. 14, parentesi aperta «(la Santa Sede»).

## Fase 2 — fatta (15 dicembre 2026)

Decisioni del coordinatore applicate: c.c. e Costituzione restano dove sono (stessi indirizzi `/norme/N`, segni e
progressi invariati); le raccolte vivono in `Norme/<id>/` e una materia le dichiara nella sua riga di
`studio/src/data/catalogo-materie.json` (`"norme": [...]`, controllato da `controllaCatalogo`). Differenze dal piano
qui sotto: il campo sta nella tabella e non in `materia.json`; il registro non contiene c.c. e Cost. (restano gestiti
come prima, così nulla cambia per privato e costituzionale); niente `materie-corso.ts`.

| Pezzo | Dove |
|---|---|
| Riconoscimento delle citazioni (unico per app, sync e controlli) | `studio/src/lib/citazioni.ts`: forme del brief § 4, suffissi fino a «undevicies», «416-bis.1», intervalli «artt. 13-15», «art. 2, comma 1, lett. a), d.lgs. …», forme lunghe («del codice penale», «dello Statuto dei lavoratori»); per le leggi di un solo articolo (l. 76/2016) il comma è la voce |
| Registro e raccolte pubblicate | `studio/scripts/lib/atti.mjs`, `sync-content.mjs` → `src/lib/atti.json` (17 KB, nel bundle) e `public/content/_norme/<id>/` (9,6 MB, caricati solo quando servono, libro per libro per i codici) |
| Per materia | `corso.raccolte` (articoli citati, lezioni e domande per articolo) e `content/<slug>/raccolte/<id>.json` |
| Collegamenti | `letture-client.ts` (`collegaArticoli`, Originali, sintesi, voci; nelle domande solo la scheda, senza uscire dalla domanda), `ConceptPop.tsx` (scheda dell'articolo), clic → `/norme/<id>/<n>`, indietro torna al punto di partenza |
| Vista | `views/Norme.tsx`: etichette per scegliere la raccolta, indice delle parti, ricerca anche per «416 bis», commi già numerati non rinumerati, lettere «1°», «b-bis)», «—», «Comma N» per l. 76/2016, avviso di vigenza; `Lezione.tsx` (articoli della lezione per atto), `Allena.tsx` (`?art=<id>:<n>`) |
| Ricerca | `indice-cerca.mjs` → `content/cerca/_norme/<id>.json`, caricato solo per le materie che dichiarano la raccolta (ambito di Cerca) |
| Controllo | `check-norme.mjs --build` in `check:build`: registro allineato, raccolte pubblicate (public e dist), file per materia, 21 citazioni di prova (c.c. e Cost. esclusi) |
| Vigenza | TU giustizia tributaria (d.lgs. 175/2024): `inVigoreDal: 2027-01-01` e avviso in testa alla raccolta (verificato sull'art. 131 scaricato da Normattiva; art. 130 abroga d.lgs. 545 e 546/1992 da quella data); d.lgs. 546/1992 con avviso «si applica fino al 31 dicembre 2026». Gli altri TU tributari nuovi non sono scaricati: TUIR, d.P.R. 600 e 633 sono i testi oggi in vigore |

Raccolte dichiarate: lavoro, internazionale, ecclesiastico, UE, amministrativo 1 e 2, tributario, penale 1 e 2,
criminologia, penale del lavoro, processuale civile 1 e 2, processuale penale 1 e 2, commerciale 2, ordinamento
giudiziario, famiglia (tutte ancora «in-arrivo»: la sezione compare quando diventano «pronta») e diritto costituzionale
→ l. 87/1953 (compare come seconda etichetta accanto a «Costituzione», che resta com'era). Provato sulla porta 7101 con
righe di prova temporanee (privato con c.p., l. 898/1970 e l. 76/2016; filosofia con TFUE e Carta), poi tolte.

Per chi scrive le lezioni delle materie nuove: citare sempre con la sigla dopo il numero (vedi `AGENTS.md`, «Norme»);
il sync avvisa se una lezione cita un articolo che la raccolta non ha.

## Fase 2 — piano di partenza (per riferimento)

Principio: Codice civile e Costituzione restano dove sono, con gli stessi indirizzi (`/norme/N` della materia che li
ospita); progressi e segni non cambiano. Le raccolte nuove vivono in `Norme/<id>/` e si pubblicano in una «biblioteca»
condivisa `public/content/_norme/<id>/`.

| # | File | Modifica |
|---|---|---|
| 1 | `.gitignore` | `!/Norme/`, `/Norme/*/fonte/` (le pagine scaricate restano fuori da git; vanno in git solo `norme.json` e `norme/*.json`). |
| 2 | `studio/scripts/lib/atti.mjs` (nuovo) | registro unico: legge `Norme/*/norme.json` + c.c. (`Diritto Privato`) + Cost. (`Diritto Costituzionale`); per ogni atto `{id, nome, sigla, citazioni, articoli, numeri, dove, unita?, commiNumerati?}`; costruisce la regex delle citazioni (le forme più lunghe prima, «disp. att. c.p.c.» prima di «c.p.c.»), `SUFF` con tutti i suffissi (fino a `undevicies`) e la forma `N-bis.M`; usato da sync, indice di ricerca e controlli. |
| 3 | `studio/scripts/sync-content.mjs` | (a) `pubblicaNorme()`: copia ogni raccolta in `public/content/_norme/<id>/` (indice come per il c.c.: `indice` + `libri`, oppure `gruppi` interi per gli atti brevi) e scrive `src/lib/atti.json` (registro, senza testi); (b) nel ciclo di pulizia finale (righe ~557–560) **saltare le cartelle che cominciano con `_`**, altrimenti la biblioteca viene cancellata a ogni sync; (c) `citati()` per atto: un articolo si collega a una raccolta solo se citato con una delle sue `citazioni` (la regola «numero nudo = atto di casa» resta solo per la Costituzione in costituzionale); (d) `corso.normeAltre = [{id, nome, sigla, articoli, programma}]` per le raccolte dichiarate dalla materia (`materia.json` → `"norme": ["codice-penale", …]`, oppure la colonna equivalente di `src/data/catalogo-materie.json` se l'agente dell'app la preferisce); `lezioni`/`domande` per articolo come oggi. |
| 4 | `studio/src/lib/types.ts` | `Norme`: `id?`, `titolo?`, `citazioni?`, `vigenzaAl?`, `unita?: 'comma'`, `commiNumerati?`; `Articolo`: `nota?` (abrogazione), `ex?` (disposizione di provenienza, TU e trattati); `Corso.normeAltre?`. |
| 5 | `studio/src/lib/letture-client.ts` | `collegaArticoli` guidata da `atti.json`: dopo il numero cerca la prima citazione nota nei 48 caratteri seguenti e crea `a.ax` con `data-atto` (oltre a `data-materia` per c.c. e Cost.); `SUFFISSO`/`NUMERO` estesi (`416-bis.1`, `518-duodevicies`); via i limiti fissi 139 e 2969 (si controlla l'esistenza nel registro `numeri`); `ALTRO_ATTO` resta solo per ciò che il registro non conosce; «art. 1, comma 20, l. 76/2016» → voce `20` dell'atto `l-76-2016` (`unita: 'comma'`). |
| 6 | `studio/src/lib/materie-corso.ts` | `attiDelCorso` restituisce anche l'elenco del registro (`atti: [{id, dove, inCorso}]`); `costituzione` e `codice` restano come oggi per compatibilità con `__iurisAtti`. |
| 7 | `studio/src/lib/articoli.ts` | `caricaArticolo(idx, chiave, materia?, atto?)`: per un atto di biblioteca legge `content/_norme/<id>/norme.json` e il libro giusto (cache in memoria come oggi). |
| 8 | `studio/src/components/ConceptPop.tsx`, `studio/src/App.tsx` (gestore dei clic su `a.ax`, ~riga 139) | passano `data-atto`; il clic apre `/norme/<id>/<n>` **nella materia aperta** (nessun cambio di materia per gli atti di biblioteca; per c.c. e Cost. ospitati altrove resta il comportamento di oggi). |
| 9 | `studio/src/views/Norme.tsx`, `Norme.css` | rotta `/norme/<id>/<n>` accanto a `/norme/<n>` (raccolta di casa, invariata); fila di etichette per scegliere la raccolta; mostrare `nota` degli abrogati e `ex`; con `commiNumerati` (o comma che comincia con «1.», «1-bis.») elenco **senza** numerazione automatica (oggi `<ol>` numererebbe due volte); `norma-lettera` anche per «1°», «b-bis)», «—»; etichetta «Comma N» se `unita === 'comma'`; «Art. 416-bis.1». |
| 10 | `studio/src/App.tsx` (menu, `navDi`) | voce «Norme» anche quando la materia ha solo `normeAltre`; nome della voce = raccolta di casa se c'è, altrimenti «Norme». |
| 11 | `studio/src/views/Lezione.tsx`, `Allena.tsx`, `src/lib/norme.ts` | «Articoli della lezione» e allenamento per articolo raggruppati per atto (`?art=<id>:<n>`). |
| 12 | `studio/scripts/indice-cerca.mjs`, `check-cerca.mjs` | articoli delle raccolte dichiarate dalla materia nell'indice di ricerca, con indirizzo `/norme/<id>/<n>`. |
| 13 | `studio/scripts/check-norme.mjs` | modo `--build` (senza rete) da mettere in `check:build` (`package.json`): registro coerente, citazioni uniche, raccolte dichiarate esistenti, file pubblicati in `public/content/_norme/`, avviso per sigle usate nelle lezioni e non riconosciute. |
| 14 | `studio/scripts/validate-content.mjs` | campo `norme` di `materia.json` (id esistenti in `Norme/`). |
| 15 | `studio/CONTENUTI.md`, `AGENTS.md`, `README.md` | formato di `Norme/<id>/norme.json` (campi nuovi), come si dichiarano le raccolte, regole di citazione per chi scrive le lezioni (sempre la sigla dopo il numero, una forma per atto). |

Ordine consigliato: 2–3 e 5–8 (le citazioni funzionano subito, con la scheda al passaggio del mouse), poi 9–10 (vista
con più raccolte), poi 11–14. Poi `sync`, `build`, `check:build` del coordinatore.
