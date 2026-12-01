# Revisione di qualità — Diritto romano, revisione di materia

1 dicembre 2026. Guardata la materia nel suo insieme dopo i dodici revisori di unità (resoconti `diritto-romano-g01` … `g12`).
File toccati: `u01`, `u02`, `u03`, `u04`, `u05`, `u06`, `u07`, `u09`, `u11`, `u12`, `u13`, `u15`, `u16` (solo `uNN.json`).
Non toccati: `u08`, `u10`, `u14`, glossario, oltre, schede inverse, esame, materia, `ordine`, `studio/`.

## Numeri

| Voce | Numero |
|---|---|
| Eventi corretti o allineati | 50 |
| Eventi aggiunti | 4 |
| Rimandi corretti | 3 |
| Domande riscritte (stesso id, stesso tipo) | 3 |
| Dati allineati tra unità nei testi | 5 gruppi (vedi sotto) |
| Eventi in cronologia dopo il sync | 199 unici (237 nei file; 38 sono copie con lo stesso id) |

## 1. Cronologia

Come funziona il sync (`sync-content.mjs`): quando lo stesso id di evento compare in più unità, **vince la prima unità in
ordine di file** (u01, u02, …) e delle altre si sommano solo i `concetti`. Per questo ho allineato anno, data e titolo di
tutte le copie e ho curato la descrizione della copia che vince.

### Stesso id, dati discordanti → allineati
| Evento | Prima | Ora (in tutte le copie) |
|---|---|---|
| `ev-lex-aebutia` (u01, u05) | −130 «130 a.C. circa» / −150 «II sec. a.C. circa» | −130, «130 a.C. circa», titolo «Lex Aebutia» |
| `ev-tripertita` (u01, u02, u06) | tre titoli; in u06 «III–II sec. a.C.» approssimato | «Tripertita di Sesto Elio», «198 a.C. (anno del consolato)» |
| `ev-institutiones-di-gaio` (u03, u06) | anno 150 / 160 | 160, «II sec. d.C. (età antonina, verso il 160)» |
| `ev-codex-theodosianus` (u01, u11, u13) | 438 / 438 / 429–438 | 438, «15 febbraio 438 d.C. (in vigore dal 1° gennaio 439)» |
| `ev-codex` (u11, u13) | 90–400 / 100–399, due titoli | 90–400, «Il codex sostituisce il rotolo» |
| `ev-collatio-fragmenta-epitome` (u01, u11) | 350 / 318–400, due titoli | 318–400, «Collatio, Fragmenta Vaticana, Epitome Ulpiani» |
| `ev-edictum-perpetuum` (u05, u07) | due titoli e due date | «Edictum perpetuum di Salvio Giuliano», «età adrianea (verso il 130 d.C.)» |
| `ev-principato-augusteo` (u01, u05, u08) | «27 a.C.» / titolo diverso in u05 | «Instaurazione del Principato augusteo», «gennaio 27 a.C.» |
| `ev-distruzione-xii-tavole` (u01, u02) | «Probabile distruzione…» / «Distruzione…» | titolo prudente, «390 a.C. (data tradizionale)» |
| `ev-triade-giuristi`, `ev-leges-liciniae-sextiae`, `ev-morte-di-cesare`, `ev-noctes-atticae`, `ev-dominato` | titoli, `annoFine` o `data` diversi tra le copie | uguali |

### Stesso id per due fatti diversi (non risolvibile senza cambiare id: da decidere)
- **`ev-lex-valeria-de-provocatione`**: in u03 è la legge del **509 a.C.**, in u05 e u06 quella del **300 a.C.** Nel sync
  vince u03 (509); la legge del 300 resta comunque in cronologia con l'id `ev-lex-valeria-del-300` (u03). Proposta: dare
  alle copie di u05 e u06 l'id `ev-lex-valeria-del-300` (gli id degli eventi vanno cambiati solo dal coordinatore).
- **`ev-appio-claudio-cieco`**: in u03 è la **censura del 312 a.C.**, in u06 i **consolati del 307 e 296 a.C.** Vince u03;
  i consolati spariscono dalla cronologia (l'aneddoto di Gneo Flavio è coperto da `ev-gneo-flavio`, 304 a.C.). Proposta:
  nuovo id per la copia di u06 (`ev-consolati-appio-claudio`) oppure lasciarla cadere.
Ho annotato entrambe le cose in `noteRedazione` di u03, u05 e u06.

### Doppioni veri con id diversi (lasciati, resi coerenti)
| Fatto | Eventi | Stato |
|---|---|---|
| Lex Canuleia, 445 a.C. | `ev-canuleio` (u02, discorso in Livio) · `ev-lex-canuleia` (u03) | coerenti; il primo ora cita la legge. Proposta: tenerli (punti di vista diversi) |
| Fine delle legis actiones, 17 a.C. | `ev-lex-iulia-iudiciorum-privatorum` (u05) · `ev-abolizione-legis-actiones` (u07) | stessa data e sostanza. Proposta: unire sotto il primo id |
| Institutiones di Fiorentino | `ev-institutiones-fiorentino` (u09) · `ev-florentino` (u15) | erano «Fiorentino» 161 e «Florentino» 170: ora stesso nome e 161–180. Proposta: unire |
| Codice Ermogeniano | `ev-codici-gregoriano-ermogeniano` (291; 293–294) · `ev-codex-hermogenianus` (u13, 294) | coerenti. Proposta: togliere il secondo dalla cronologia |
| Scuole del I sec. d.C. | `ev-scuola-sabiniana` (u06) · `ev-scuole-giuridiche` (u09) | coerenti, stesso anno 1. Proposta: unire sotto il secondo |
| Appio Claudio censore, 312 a.C. | `ev-appio-claudio-cieco` (u03) · `ev-plebiscito-ovinio` (u06, 312–304) | coerenti. Si possono tenere |
| Pomponio, metà II sec. d.C. | `ev-enchiridion` (u06) · `ev-catalogo-di-pomponio` (u07) | il catalogo è nell'Enchiridion. Si possono tenere |
| Gaio | `ev-institutiones-di-gaio` (160) · `ev-catalogo-di-gaio` (u07, 160) | il catalogo è nelle Institutiones. Si possono tenere |
| Augusto, 27 a.C. | `ev-principato-augusteo` · `ev-eta-augustea` (27 a.C.–14 d.C.) · `ev-ius-respondendi` · `ev-labeone-xii-tavole` · `ev-responsa-augusto-adriano` | cinque voci nello stesso anno: vedi «eventi marginali» |

### Date corrette o precisate
- `ev-lex-aquilia` (u07): era all'anno −300 («III sec. a.C.»), mentre la descrizione dice 286 a.C. circa → anno −286, sempre approssimato.
- `ev-lex-aebutia` (u05): −150 → −130 (come u01 e la voce).
- `ev-florentino` (u15): 170 → 161–180 («non prima di Marco Aurelio», come u09).
- `ev-codex-theodosianus` (u13): 429 → 438 (il progetto del 429 ha il suo evento in u11).
- `ev-guerre-puniche` (u05): seconda guerra «218–201» → «218–202», come in tutta l'unità 3.

### Titoli e descrizioni
- Titoli resi omogenei: nomi latini delle leggi («Lex Poetelia Papiria», «Lex Aemilia sulla censura», «Lex Publilia
  Voleronis» al posto di «Proposta di Publilio Volerone»), opere nella forma «Opera di Autore» («De senectute di
  Cicerone», «Enchiridion di Pomponio», «Noctes Atticae di Aulo Gellio»), «Tempio di Cerere e influenza greca» (era
  «Templi romani con artisti greci»).
- Descrizioni riscritte perché dicano che cosa è successo e perché conta: in u03 tempio di Cerere, Caronda, lex Canuleia,
  prime traduzioni, Fabio Pittore, Ennio; in u11 Notitia Dignitatum e Consultatio; in u13 Bologna, Glossatori,
  Commentatori, Umanesimo, giusnaturalismo, Scuola storica (prima erano frammenti: «Ratio naturalis e diritti
  inalienabili; accanto, il giusrazionalismo»); in u16 lapis niger (con la scoperta del 1899) e Publilio Volerone.

### Eventi aggiunti (date certe, id nuovi)
| Id | Unità | Data | Perché |
|---|---|---|---|
| `ev-scoperta-institutiones-di-gaio` | u01 | 1816 | Niebuhr a Verona: citata sei volte nei testi (u01, u08), senza evento |
| `ev-fondazione-di-costantinopoli` | u11 | 11 maggio 330 d.C. | la capitale in cui nascono Teodosiano e compilazione; data già nella voce `costantino` |
| `ev-giustiniano-imperatore` | u12 | 1° agosto 527 d.C. | inizio del regno (527–565), citato in u11 e u12; c'era solo la morte |
| `ev-codici-civili-italiani` | u13 | 1942 (1865 nella descrizione) | date citate tre volte in u13 come termine di confronto con il codice tardoantico |

Non aggiunta la **Tetrarchia (293 d.C.)**: nei testi non c'è la data, e il governo di Diocleziano ha già il suo evento.

### Eventi marginali che affollano la cronologia (non cancellati: proposte)
- **u03, Vicino Oriente e contesto culturale**: `ev-legislazione-mesopotamica`, `ev-testi-ittiti-egizi`, `ev-leggi-di-caronda`,
  `ev-prime-traduzioni-latine`, `ev-fabio-pittore`, `ev-ennio`. Proposta: tenere solo Hammurabi, Lipit-Ištar e Gortina; gli
  altri sono cornice e non date d'esame.
- **u16, numero delle tribù e dei tribuni**: `ev-ventuno-tribu` (495), `ev-venticinque-tribu` (387), `ev-dieci-tribuni` (457),
  con `ev-trentacinque-tribu` (u02, 241). Proposta: un solo evento «Le tribù territoriali da 21 a 35 (495–241 a.C.)».
- **u02**: `ev-spedizione-di-serse` (480 a.C., serve solo a datare Polibio), `ev-ius-civile-forme-autonome`,
  `ev-giurisprudenza-editto-pretorio`, `ev-storie-di-polibio` (periodo 220–168 che si sovrappone alla guerra annibalica).
  Proposta: togliere dalla cronologia Serse e i due «decenni centrali / metà del secolo».
- **u05**: `ev-de-senectute` (44 a.C.; nello stesso anno ci sono già De officiis, Topica e morte di Cesare).
- **u06**: `ev-ermagora-di-temno`.
- **u09**: `ev-masurio-sabino` («Vita di…»), `ev-ius-respondendi-sabino`, `ev-senatoconsulto-neroniano`: tre eventi per
  datare Sabino. Proposta: uno solo («Masurio Sabino e lo ius respondendi»).
- **Anno 27 a.C.**: sei voci (Principato, Principato augusteo, Principato di Augusto, ius respondendi, Labeone, Responsa
  da Labeone a Celso). Proposta: spostare `ev-labeone-xii-tavole` e `ev-responsa-augusto-adriano` a date proprie o
  toglierli dalla linea del tempo.
- **Sette re**: sette eventi «Regno di…» più fondazione ed età regia. Vanno bene per l'unità 2, ma nella cronologia
  generale occupano molto: si potrebbero mostrare solo nella cronologia dell'unità.

## 2. Rimandi tra unità

Ricontrollati con uno script tutti i «unità N», «capitolo…», «cap.», «lezione N», «§», «precedente/successiva» e gli id
di file nei testi che lo studente legge: i revisori di unità avevano già corretto quasi tutto e i numeri coincidono con
la tabella reale. Restavano:
- `u06` (unità 7), sintesi l1: «Il capitolo sesto si apre…» → «L'unità si apre…»; abstract: «È il capitolo centrale…» → «È l'unità centrale…».
- `u02` (unità 3), sintesi l1: «Tutto il capitolo segue questa idea» → «Tutta l'unità…».
Restano, perché parlano in modo esplicito del manuale: «capitolo decimo del manuale di Bretone» (u10), «capitolo quinto
del manuale» (u06-l8), i «§ N» dei paragrafi del manuale, e il campo `capitolo` delle unità («Capitolo secondo» per
l'unità 3, ecc.), che l'app non mostra accanto al numero dell'unità.

## 3. Coerenza

- **Compilazione giustinianea**: u01 e u11 dicevano «529–534», u12 e u13 «528–534». Uniformato a **528–534** (la Haec quae
  necessario è del 13 febbraio 528; così anche p. 223 degli appunti) in sintesi, punti chiave, memoria, mappa, voce e
  quattro domande di u01 (q061, q066, q068, q070: risposte e ordine invariati) e in u11-l10.
- **Lex Aebutia**: voce `repubblica-tarda` e punto chiave di u01 dicevano «fine II a.C.», il resto «130 a.C. circa» → allineati.
- **Fiorentino / Florentino**: stesso giurista con due nomi (u09 e u15). In u15 ora è «Fiorentino» nei testi (13 punti),
  con «Florentino» e «Florentinus» come alias della voce (id `florentino` invariato).
- **Seconda guerra punica**: 218–202 ovunque.
- **Capitale d'Oriente sotto Diocleziano** (dubbio di g11): u11-l2 diceva «Impero d'Oriente (capitale Costantinopoli)»
  parlando della Tetrarchia; ora «…Costantinopoli, ma solo dal 330 d.C., con Costantino».
- Controllati e trovati coerenti: consolati di Sesto Elio (198), Quinto Mucio (95) e Servio (51); morte di Quinto Mucio
  (82); lex Hortensia (287, ora −287 in tutte le copie); plebiscito Ogulnio (300; pontefici da 4 a 8); 39 libri di
  Pomponio; legge delle citazioni (426, Valentiniano III); Papiniano (prefetto dal 205, ucciso nel 212).

**Domande quasi identiche in unità diverse** (confronto automatico dei testi, stesso tipo): riscritte tre.
- `u15-q072` (flashcard) = `u03-q139` («differenza tra adgnatio e cognatio») → ora chiede il «filo comune» della lezione
  u15-l3 (natura e verità come limite e criterio).
- `u05-q085` (vero/falso) ≈ `u03-q118` (chi pronuncia la formula nella mancipatio) → ora sull'emptio venditio (niente
  testimoni, scambio successivo all'accordo).
- `u05-q123` (flashcard) ≈ `u06-q103` (editto «fragile e persistente») → ora su tralaticietà e alluvionalità.
Lasciate, perché chiedono cose diverse: `u02-q047` / `u08-q084` (completa sulla lex Hortensia, lacune diverse),
`u01-q015` / `u07-q006` (Cicerone fonte atecnica), `u09-q052` / `u15-q073` (Ulpiano, filosofia vera).

## 4. Dubbi dei revisori di unità

Risolti:
- g01, g02: `ev-lex-hortensia` è −287 in u02, u03, u08; `ev-lex-aebutia` di u05 e `ev-distruzione-xii-tavole` di u02 allineati.
- g04, g10, g12: eventi con lo stesso id e dati diversi (Noctes Atticae, Topica, Gaio, Teodosiano, codex, compilazione) allineati.
- g06: le aperte `u06-q058`, `q072`, `q116` non hanno il campo `esame` a ragione: nessuna traccia di Starace riguarda le
  lezioni u06-l4, l5, l8. Tutte le 39 tracce di `esame.json` hanno almeno un'aperta con `esame` nella lezione giusta.
- g07: `ev-edictum-perpetuum` ed `ev-lex-iulia-iudiciorum-privatorum` (17 a.C.) ora coincidono tra u05 e u07.
- g10: Fiorentino/Florentino. g11: capitale d'Oriente. g12: voce `compilazione-giustinianea` di u01.

Restano aperti (servono il manuale di Bretone o una scelta di Carlo):
- Gerarchia sacerdotale (u04): ordine degli appunti diverso da quello di Festo.
- Obvagulatio «per tre giorni», condictio «entro 30 giorni», catene «non più di 15 libbre» (u03).
- Edili curuli con littori (u05).
- Quinquaginta decisiones «529–530» (u12; la dottrina dice di solito 530–531).
- Consultatio «poco prima della metà del V sec.», palinsesto dei Fragmenta Vaticana «scrittura del VII sec.»,
  Teodosiano «da Costantino (dal 306)» (u11).
- `u09-q071` sta nella lezione 2 ma riguarda un punto della lezione 3 (non si può spostare).
- Polibio «III–II secolo a.C.» (u02): visse quasi tutto nel II secolo.
- `ev-tripertita`: il 198 a.C. è l'anno del consolato, non una data certa dell'opera (ora detto nella `data`).

## Difetti in file che non potevo toccare

- `studio/letture-src/testi/romano-iuris.txt` (Originali): p. 98 «circa 25 anni di età» tra Quinto Mucio e Servio e «capitolo 7»;
  p. 107 «paragrafo 4/5 del capitolo quinto» (già segnalati da g06). Se il testo dice «529–534» per la compilazione a p. 9,
  ora differisce dall'unità 1.
- Glossario: manca una voce per la città di Costantinopoli (esiste solo `scuola-di-costantinopoli`), per `condictio indebiti`,
  `adoptio`, `postliminium`; la voce `disputatio` non cita la discussione del responso.
- Nessuna unità ricostruisce l'«itinerario della bonorum possessio» a cui rimanda u06-l8.
- `esame.json`: nessun difetto trovato.

## Chiusura

- `validate-content.mjs` su tutti e 16 i file: **0 errori** (un solo avviso, già presente: u09, pp. 153–154 senza lezione).
- Controllo con script contro `id-prima.json` (chiave «Diritto Romano »): **103 lezioni, 1.644 domande, 594 voci, 182 eventi
  tutti presenti**; rispetto ai file lasciati dai revisori di unità nessun id tolto, nessuna domanda con `tipo` o
  `lezione` cambiati, `ordine` invariato. Id nuovi: i quattro eventi sopra.
- Formato dei file invariato (rientro di 2 spazi; u04 e u05 senza riga finale, come prima). Correzioni annotate in
  `noteRedazione` di ogni unità toccata. Nessun `sync`, `build`, git.
