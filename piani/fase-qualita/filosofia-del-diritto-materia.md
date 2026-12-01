# Revisione di qualità — Filosofia del Diritto, revisione di materia (1 dicembre 2026)

Sguardo d'insieme sulle 14 unità dopo il lavoro dei gruppi g01–g09. File toccati: `u01`–`u10`, `u12`, `u13`, `u14`
(`u11` invariato). Nessun altro file modificato. Gli id restano quelli di prima: i progressi salvati non sono toccati.

## Numeri

| Voce | Numero |
|---|---|
| Eventi letti in ordine di anno | 76 (ora 78 nei file, 74 fatti distinti nella linea del tempo) |
| Eventi corretti nella sostanza (titolo, descrizione, tipo, data) | 26 |
| Eventi con la sola `data` uniformata (tolto «d.C.» dagli anni) | 58 |
| Eventi aggiunti | 2 (`ev-lezioni-baresi-il-diritto` in u09, `ev-lezioni-baresi-lo-stato` in u10) |
| Rimandi e «capitolo» ambigui corretti | 10 |
| Domande doppie tra unità riscritte (stesso id, stesso tipo, stessa lezione) | 5 |
| Consegne o testi di domande ritoccati | 5 |
| Domande aggiunte | 0 |

## 1. Cronologia

**Formato delle date.** Nella materia convivevano «1977 d.C.», «4 marzo 1848 d.C.» e «26 agosto 1789». Ora gli anni e
le date complete sono senza «d.C.» (come in Filosofia M-Z e in Costituzionale); l'era resta solo nei secoli
(«XVI–XVII sec. d.C.», «XIX sec. d.C.»; «Quattrocento» è diventato «XV sec. d.C.»).

**Titoli.** Lo stile prevalente è «Autore, Titolo»: allineati gli eventi che dicevano «Titolo di Autore»
(`ev-fenomenologia-dello-spirito`, `ev-dottrina-pura-del-diritto-seconda-edizione`, `ev-hart-the-concept-of-law` in u08;
`ev-dottrina-pura-del-diritto`, `ev-humanisme-integral`, `ev-significato-stato-contemporaneo` in u09). Altri titoli resi
parlanti: «Dichiarazione dei diritti dell'uomo e del cittadino» (era «…dei droits de l'homme»), «Decreto luogotenenziale
sull'Assemblea costituente», «Responsabilità degli enti (d.lgs. 231/2001)», «Legge tedesca sulla sicurezza aerea
(Luftsicherheitsgesetz)», «Guerra in Iraq»; i tre eventi sul crocifisso cominciano tutti con «Crocifisso:».

**Descrizioni** che non dicevano perché il fatto conta: riscritte per Julie (1761), Irti (1979), lex mercatoria (1982),
Principi Unidroit (1994), TAR Veneto/Consiglio di Stato (2005–2006), Lautsi (2009 e 2011), «Esprit» (1932),
Capograssi (1942), Conte (1977, toglieva senso fuori dall'unità: «da cui parte il capitolo»).

**Tipi.** `ev-crimini-contro-l-umanita` (Statuto di Norimberga) da `giurisprudenza` a `legge` (dubbio di g01: è un
atto normativo); `ev-tractatus-de-contractibus` da `giurisprudenza` a `opera` (trattati di dottrina).

**Date.** Rilette tutte; nessuna sbagliata. Precisata `ev-sussidiarieta`: 18 ottobre 2001 (legge cost. n. 3).
`ev-e-vietato-vietare` resta «maggio 1968» (lo slogan è del Maggio francese: dubbio di g04 chiuso).

**Eventi aggiunti.** Le unità di Moro non avevano la data dei corsi (u10 e u11 non avevano eventi). Gli anni non sono
negli appunti: vengono dal titolo del volume (A. Moro, *Lezioni di filosofia del diritto tenute presso l'Università di
Bari. Il Diritto 1944-1945. Lo Stato 1946-1947*, Cacucci 1978), verificato in rete. Annotato in `noteRedazione`.

### Doppioni di eventi

| Fatto | Dove | Stato |
|---|---|---|
| Riforma del diritto di famiglia, 19 maggio 1975 | u01 `ev-potesta-maritale` e u03 (oggi g02 aveva creato `ev-riforma-diritto-di-famiglia`) | Nella linea del tempo sarebbero uscite due voci con lo stesso titolo e la stessa data. L'evento di u03 ha ora lo stesso id di u01 (`ev-potesta-maritale`): il sync li unisce e somma le voci collegate. L'id sostituito era nato oggi, non era in `id-prima.json` né pubblicato. La descrizione di u01 (quella che si vede) copre anche l'uso che ne fa l'unità 3. |
| Kant, *Per la pace perpetua*, 1795 | u07 e u14, stesso id `ev-zum-ewigen-frieden` | Titolo e data uguali; si vede la descrizione di u07. Coerenti. |
| Kelsen, *Dottrina pura del diritto* (1ª ed.), 1934 | u07 e u09, stesso id | Titolo ora uguale; si vede la descrizione di u07. |
| Hart, *The Concept of Law*, 1961 | u01 e u08, stesso id | Titolo ora uguale; si vede la descrizione di u01. |
| Decreto n. 11 del 1941 / sentenza del 1968 / Alexy 1992 | u01, tre eventi | Fatti diversi ma un solo argomento: vedi sotto, tra i marginali. |

### Eventi marginali (non cancellati): proposta

Sono date che il testo cita di passaggio e che nella linea del tempo affollano senza servire all'esame. Proposta:
un campo facoltativo `rilievo: "minore"` (o simile) che la Cronologia mostri solo con un filtro «tutte le date»;
in alternativa lasciarli come sono.

- `ev-alexy-concetto-e-validita` (1992): ripete il contenuto di `ev-bverfg-nullita-decreto-11` (1968).
- `ev-vorstudien-geiger` (1947), `ev-signs-language-and-behavior` (1946), `ev-was-duerfen-wir-hoffen` (1986),
  `ev-principia-mathematica` (1910–1913), `ev-maritain-uomo-e-stato` (1951), `ev-ricerche-logiche` (1900–1901),
  `ev-scienza-della-logica` (1812–1816): opere citate per un solo esempio.
- `ev-kalinowski-probleme-de-la-verite` (1967): quasi un doppione di `ev-kalinowski-introduction` (1965).
- `ev-vaticanae-lucubrationes` (1609–1610) e `ev-tractatus-de-contractibus` (XVI–XVII sec.): stesso punto, gli
  *accidentalia contractus*.
- `ev-scambi-muti-africa-occidentale`, `ev-inflazione-di-weimar`, `ev-dodecafonia`, `ev-crisi-finanziaria-2007`,
  `ev-eta-industriale`, `ev-julie-nouvelle-heloise`, `ev-e-vietato-vietare`: esempi, non date della materia.

Restano senza evento, per scelta: le regole d'ingaggio italiane del 2004 (atto classificato, data solo da fonti
secondarie), Hermite 1873, La Salette 1846, il bosone di Higgs 2012, la riforma del falso in bilancio del 2015.

## 2. Rimandi tra unità

Ricerca su tutti i testi per lo studente (escluso `noteRedazione`) di «unità N», «capitolo», «cap.», «lezione N», id
di file. I rimandi numerati messi dai gruppi sono giusti rispetto alla tabella (u04→3, 5, 6; u06→5; u07→5, 6;
u12→13; u13→12; u14→13 e 7). Non c'è nessun id di file nei testi. Corretto ciò che restava:

- «il capitolo» usato per dire «questa unità»: u03 (sintesi di `u03-l1`, consegne di `u03-q074` e `u03-q076`),
  u04 (`u04-q011`, `u04-q042`, `u04-q050`, descrizione di `ev-aspetti-della-semantica-del-linguaggio-deontico`),
  u06 (abstract), u02 (voce `stato-di-diritto`).
- u05, `u05-l2`: il re del *Piccolo Principe* ora rimanda all'unità 1 (*Filosofia e diritto*), dove compare la prima
  volta (dubbio di g03).
- u14, abstract: «del riassunto di Cotta» → «del libro di Cotta».

Lasciati: «Capitolo I … IX» nei titoletti di u12 e u13 (numeri romani, capitoli del libro di Cotta, dichiarati
nell'intestazione dell'unità; in u14 g09 li ha già resi «(Cotta, cap. X)»); «capitolo «Diritto e logica»» in
`u04-q001` e «il capitolo su diritto e parola» in `u03-q078` (titoli del manuale); `ius-publicum` in u07.

## 3. Coerenza

- **Date e nomi** confrontati tra unità (Kelsen 1934/1960, Hart 1961, Fuller 1964, Kant 1785/1788/1795/1797,
  riforma del 1975, Norimberga 1945, Lautsi, *Luftsicherheitsgesetz*, Statuto Albertino, Lessius, Stuckart e Globke):
  nessuna discordanza. Le 58 voci definite in più unità non hanno date in conflitto.
- u07, voce `zum-ewigen-frieden`: tolto «Il testo la data 1796» (ora: prima edizione 1795, seconda ampliata 1796,
  come nell'evento).
- u03: «proposizione 201» delle *Ricerche filosofiche* → «§ 201» (tre punti), come già nella memoria della lezione
  e in u05. Tolte dai testi per lo studente le note sui refusi degli appunti («Austen», «¬OP»).
- **Domande quasi identiche in unità diverse**, riscritte su un altro punto della loro lezione:
  - `u14-q015` (completa) = `u12-q030` → ora la *Grundnorm* presupposta al vertice della piramide di Kelsen;
  - `u14-q003` (flashcard) = `u12-q020` → ora su che cosa si reggono regola giuridica e regola delinquenziale;
  - `u07-q056` (flashcard) = `u05-q040` → ora che cosa Incampo ricava dalla falsa promessa sulla giustizia;
  - `u13-q004` (flashcard) = `u12-q005` → ora perché l'esistenza non realizza sempre la coesistenza;
  - `u06-q049` (multipla) = `u01-q039` → ora perché *lex posterior* non è una norma necessaria (corretta: indice 2).
- Coppie simili lasciate perché di tipo diverso o su esempi diversi: `u03-q042`/`u04-q017` (thetiche e rhetiche),
  `u01-q031`/`u06-q046` (art. 80 c.c. e art. 70 Cost.), le consegne generiche degli `abbina`.

## 4. Dubbi dei gruppi

Chiusi: tipo dello Statuto di Norimberga (g01); data di «È vietato vietare» (g04); rimando per il Piccolo Principe
(g03); coerenza degli eventi con lo stesso id (g08, g09); «1796» per la *Pace perpetua*; anni delle lezioni baresi
(g06, g07); formato «d.C.» (g04, g09). Controllato il timore di g07: in u09 nessun collegamento usa
`universalizzabilita` per l'«universalità» di Moro.

Ancora aperti:

- **Hobbes o Bergson (u13, lezione 1; g08).** Bergson riprende davvero le due formule nelle *Due fonti della morale
  e della religione* (cap. IV), nel senso usato qui (concittadini e stranieri), quindi è probabile che Cotta citi
  Bergson e che il PDF degli appunti non sbagli. Non sono riuscito ad aprire il testo in rete per citarlo: la sintesi
  resta com'è (l'attribuzione a Hobbes è comunque vera). Se confermato: «formule di Hobbes, riprese da Bergson» in
  sintesi, memoria, voce `homo-homini-lupus` e in `ev-de-cive`.
- `u06-q096`: la frase «Incampo e Cotta obiettano…» senza appoggio alle pp. 62–63 (g04). Non verificata.
- u03: la «tabula rasa» attribuita a Platone (g02) e, in u12/u14, i tre linguaggi attribuiti ad Austin: seguono gli
  appunti, non toccati.
- u08: «(il testo scrive 1964)» resta nella sintesi e nella memoria di `u08-l2`: avverte di un errore del manuale.
- Le date del giorno aggiunte da g06 (1789, 2007, 2009, 2011) e da g05 (1999, 2003) sono giuste per quanto so;
  non riverificate in rete una per una.
- Lezioni baresi: gli appunti non dicono da quale edizione vengono; ho assunto il volume Cacucci (1944–45 e 1946–47).
  Esiste anche un corso su «Lo Stato» del 1942–43 (Cedam 1943).

## Difetti in file che non potevo toccare (o di struttura)

- `natura-della-cosa` e `natur-der-sache`: due voci per lo stesso concetto (u01/u02 e `oltre-*.json`); da unire.
- `riconoscimento`: definita in u03 e in u07 con due sensi diversi (dell'Altro / delle norme); il sync le fonde.
- Voci definite in più unità con `nome` o `tipo` diversi (vince la prima unità): `grundnorm`, `grundwert`,
  `norma-primaria` («(di condotta)» / «(Kelsen)»), `norme-secondarie`, `autorita`, `enunciazione-thetica` e
  `-rhetica`, `con-esserci`, `relazionalita`; `tipo` diverso per `norma-di-chiusura`, `lex-posterior-derogat-priori`,
  `sanzione`, `diritto-soggettivo`.
- `glossario.json` / `schede-inverse.json`: se riportano «audietur et altera pars», «Austen» o «proposizione 201»,
  vanno allineati (non aperti).
- `validate-content.mjs` non controlla ancora la forma «Nome (data)» delle `ordina` cronologiche (g05).
- Filosofia SSG usa ancora «d.C.» in 67 date su 79: se si vuole una sola convenzione, va tolta anche lì.
- u13: il «Da ricordare» sulle formule di Hobbes sta nella lezione 2, l'argomento nella lezione 1 (g08).

## Chiusura

- `validate-content.mjs` su tutti i 14 file: **0 errori, 0 avvisi**.
- Tutti gli id di `id-prima.json` («Filosofia del Diritto»: 63 lezioni, 1026 domande, 458 voci, 65 eventi) esistono
  ancora; nessuna domanda ha cambiato `tipo` o `lezione`. Id nuovi: `ev-lezioni-baresi-il-diritto`,
  `ev-lezioni-baresi-lo-stato`. Id nato oggi e sostituito prima della pubblicazione: `ev-riforma-diritto-di-famiglia`
  (u03) → `ev-potesta-maritale`.
- Formato dei file invariato (rientro di 2 spazi); sintesi invariate nella lunghezza. Le correzioni sono annotate in
  coda a `noteRedazione` di ogni unità toccata. Niente sync, build o git.

Fonti consultate in rete per gli anni delle lezioni baresi: scheda dell'editore Cacucci e saggi che citano il volume
(federalismi.it, Nomos).
