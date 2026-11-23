# Originali rigenerati dopo la rilettura dei testi IURIS (17 novembre 2026)

Documenti: `costituzionale-iuris-v1`, `privato-iuris-v1`, `romano-iuris-v1`, `filosofia-al-iuris-v1`,
`filosofia-ssg-iuris-v1`, `filosofia-mz-iuris-v1`. Testi `letture-src/testi/*.txt` **non toccati** (nessun ritocco
servito). Edizione invariata (1). Non lanciati: `sync-content`, `npm run build`, `check:build`.

## Comandi (da `studio/`, node predefinito arm64)

1. Istantanea dello stato pubblicato prima (scratchpad: `public/letture`, `letture-src`, cataloghi, fixture).
2. `originali-catalogo.json`: `sha256` dei sei testi aggiornato (solo quelle 6 righe).
3. `rm -rf letture-src/<doc>/` per i sei, poi
   `/usr/bin/python3 scripts/extract-letture.py --solo <doc>` (×6 nello stesso comando). L'ordine dei documenti in
   `letture-src/catalogo.json` ed `estrazione-verifica.json` è stato riportato a quello di prima (evita diff inutili).
4. `node scripts/sezioni-letture.mjs --scrivi --solo <doc>` (×6).
5. Confini ricalcolati con uno script dello scratchpad: allineamento monotono, pagina per pagina, dei blocchi vecchi
   (pubblicati) con quelli nuovi (somiglianza del testo); per ogni sezione il blocco nuovo che corrisponde al
   **primo blocco pubblicato prima**; riporti e `avanti` ricostruiti da lì. Risultato: identici a prima tranne 5 voci
   (sotto), corrette a mano in `confini-sezioni.json`.
6. `revisioni.json` (sotto), `node scripts/sposta-blocchi.mjs --scrivi` (1.756 blocchi spostati), `node scripts/sync-letture.mjs`.
7. Le 12 tabelle di allineamento dei documenti sostituiti (`allinea-originali.mjs`, stessi comandi dei resoconti:
   Martines; Bin-Pitruzzella `--per-lezione`; Pennacchio; integrazioni Romano `--stesse-lezioni --soglia 40`; Torrente;
   Barberis; Schauer `--scostamento 56`; SSG lezioni; SSG Incampo `--scostamento 192`; Incampo; Moro `--scostamento 100`;
   Cotta `--scostamento 131`), con `--report` sugli stessi resoconti in `piani/fase-*/allineamento-*.md`.
8. `scripts/genera-segni-campione.mjs`, poi la fixture tenuta sugli stessi tre documenti di prima (romano, privato,
   filosofia A-L), con lo **stress invariato** (segni salvati sul testo vecchio).

## Misure per documento (prima → dopo, testo pubblicato)

| Documento | Pagine | Sezioni | Blocchi | Titoli | Capoversi | Blocchi d'elenco | Tabelle | Parole |
|---|---|---|---|---|---|---|---|---|
| costituzionale | 267 | 113 | 4.469 → 4.463 | 1.297 | 2.670 → 2.665 | 496 → 495 | 6 | 145.541 → 144.950 |
| romano | 235 | 98 | 3.186 → 3.180 | 730 | 1.684 → 1.679 | 770 → 769 | 2 | 100.504 → 101.163 |
| privato | 238 | 98 | 4.170 → 4.167 | 934 | 2.302 → 2.299 | 932 | 2 | 154.825 → 155.495 |
| filosofia M-Z | 132 | 58 | 1.213 | 259 | 820 | 134 | 0 | 48.913 → 48.833 |
| filosofia SSG | 221 | 77 | 2.329 → 2.327 | 653 | 1.537 → 1.535 | 139 | 0 | 84.347 → 84.250 |
| filosofia A-L | 161 | 63 | 1.984 → 1.998 | 464 | 1.200 → 1.203 | 319 → 330 | 1 | 73.365 → 73.705 |

Titoli = righe `#` del testo (invariate per numero in tutti e sei). Misure di `check-estrazione-letture` dopo:
costituzionale 2.665 capoversi + 1.410 voci (mediana 39), romano 1.679 + 1.445 (34), privato 2.299 + 1.461 (47),
M-Z 816 + 341 (44), SSG 1.535 + 353 (45), A-L 1.203 + 810 (36). Nessuna soglia di `check-estrazione-letture` cambiata.

Blocchi con id slittato (pagine con numero di capoversi diverso): costituzionale 110 in 8 pagine (16, 30, 46, 47, 55,
103, 163, 184), romano 23 in 5 (12, 54, 66, 155, 170), privato 36 in 6 (54, 165, 167, 170, 172, 228), SSG 10 in 2
(24, 25), A-L 52 in 10 (32, 43, 90, 91, 119, 127, 148, 149, 155, 156), M-Z nessuno.

## Sezioni

Tutte le 507 sezioni hanno **stesso id, stessa lezione, stesse pagine `da`–`a`** e cominciano con lo stesso blocco
(stesso titolo o capoverso) di prima. Voci cambiate in `confini-sezioni.json` (solo id slittati, stesso inizio):
- costituzionale u02-l8 riporta `p016-b001…b009` (prima …b010): apre ancora «### Fonti separate dalla legge» (ora `p016-b010`);
- u05-l4 `p046-b001…b005` (prima …b006): apre «### Il popolo» (`p046-b006`);
- u06-l3 `p055-b001…b017` (prima …b018): apre «### Gli atti giuridici» (`p055-b018`);
- u20-l1 `p184-b001…b013` (prima …b012): apre «### Sezione II: la Corte arbitro delle competenze» (`p184-b014`);
- privato, `avanti` di u20-l4: `p167-b014, p167-b015, p168-…` (prima `p167-b015, p167-b016, …`): u20-l5 apre ancora
  «### L'eccezione di inadempimento» (`p167-b014`).

Inizi con testo ritoccato dalla rilettura (stesso blocco, stesso punto):
- costituzionale u21-l2: «### Sezione I. L'eguaglianza sostanziale» → «### L'eguaglianza sostanziale»;
- costituzionale u03-l7: il capoverso d'apertura non comincia più con «**Nel percorso A-L.**» («Dopo Lisbona i trattati…»);
- privato u16-l1: «### Parte sui contratti in generale» → «### La disciplina generale dei contratti»;
- M-Z u10-l3: «### Il carattere generale delle norme» → «### 2.3 Il carattere generale delle norme».

Nel catalogo cambiano anche i `primo` delle 5 sezioni sopra e alcuni **titoli di sezione** (costituzionale 7, privato
14): vengono dai titoli delle lezioni in `public/content/*/corso.json`, aggiornati dal coordinatore con `sync-content`,
non da questo lavoro. Il titolo romano p. 34 («I cinque modi di agire») e privato p. 127 non spostano confini.
`DIVISIONI` di privato (`u26-l4` da `p228-b014`): l'id non è slittato (slittano solo i blocchi dopo b019), invariata.

`revisioni.json`: costituzionale `p047-b021` tolta (la frase «Considerare il popolo come titolare di interessi
generali» ora è completa nella stessa pagina, blocco `p047-b020`, e resta capoverso: i titoli pubblicati restano
1.297 = righe `#`); A-L `p148-b017` → `p148-b018` (stessa base). Le altre 7 revisioni `senzaRegole` hanno lo stesso id
e la stessa base.

## Segni degli studenti: scelta e prova

**Scelta: edizione invariata (1), nessuna modifica all'app.** Motivi:
- `ritrovaAncora` con edizione diversa salta solo la verifica per posizione e cerca comunque la citazione nel blocco con
  lo stesso id: aumentare l'edizione non ritrova nessun segno in più; servirebbe solo con una tabella di
  rinumerazione nell'app (codice nuovo, da collaudare) per i circa 230 blocchi slittati, che non vale il rischio: le
  prove mostrano che quei segni si ritrovano comunque (sotto).
- Il meccanismo esistente non perde nulla: il lettore cerca la citazione (esatta, poi «elastica») nel blocco; se non la
  trova il segno è «da verificare» (avviso «Vedi i segni», resta salvato con la citazione); la mappa la cerca in tutta
  la sezione (anche il tratto più lungo di almeno 6 parole) e, se non c'è, la mette in coda «da ricollocare».

Prova (`scratchpad/tool/segni-prima.mjs` e `misura-segni.mjs`): segni generati sul testo **pubblicato prima** con le
regole di `genera-segni-campione.mjs` (frase centrale, voci) e, a parte, un segno su ogni blocco intero; proiettati sul
testo nuovo come fanno lettore e mappa.

| Documento | Frasi: nel lettore | + mappa | da verificare | Blocchi interi: nel lettore | + mappa | da verificare |
|---|---|---|---|---|---|---|
| costituzionale | 3.344/3.508 (95,3%) | 99,4% | 22 | 3.769/4.333 (87,0%) | 99,7% | 14 |
| romano | 2.442/2.545 (96,0%) | 98,9% | 29 | 2.849/3.037 (93,8%) | 99,5% | 14 |
| privato | 3.250/3.345 (97,2%) | 99,5% | 18 | 3.815/3.976 (96,0%) | 99,8% | 9 |
| filosofia M-Z | 1.018/1.049 (97,0%) | 99,4% | 6 | 1.102/1.187 (92,8%) | 99,9% | 1 |
| filosofia SSG | 1.774/1.839 (96,5%) | 99,4% | 11 | 2.106/2.261 (93,1%) | 99,9% | 3 |
| filosofia A-L | 1.557/1.616 (96,3%) | 99,8% | 3 | 1.806/1.921 (94,0%) | 99,9% | 1 |

Segni del backup di prova (stress, veri segni salvati prima): romano 275 nel lettore + 10 nella mappa = 285/287,
2 «da ricollocare»; A-L 175 + 3 = 178/184 (come prima), 6 «da ricollocare» (erano già tali). I segni «da verificare»
sono frasi riscritte nel contenuto (es. Romano p. 43, *in iure cessio*; p. 184, l'Anonimo del *De rebus bellicis*): restano
salvati con la citazione, nessuno sparisce. Segni finiti su un blocco diverso dall'atteso: 9 su circa 25.000, tutti sulla
stessa frase (capoverso diviso in due o titolo uguale), nessuno su testo diverso.

Tabelle di allineamento (frasi sicure prima → dopo): Martines 4.011 → 4.021 (96,1%), Bin-Pitruzzella 710 → 722 (17,8%),
Pennacchio 3.319 → 3.315 (97,1%), integrazioni Romano 410 (95,1%), Torrente 5.102 → 5.101 (97,1%), Barberis 798
(99,1%), Schauer 950 (97,0%), SSG lezioni 3.490 → 3.495 (94,5%), SSG Incampo 818 (98,7%), Incampo 2.138 → 2.137
(98,3%), Moro 576 (99,5%), Cotta 712 → 711 (97,9%). `fonteNuovo` = nuovo sha in tutte e 12.

## File toccati

- `studio/src/lib/originali-catalogo.json` (6 sha), `studio/src/lib/letture-catalogo.json` (rigenerato).
- `studio/letture-src/catalogo.json`, `estrazione-verifica.json`, `confini-sezioni.json` (5 voci), `revisioni.json`
  (2 voci), `letture-src/<doc>/*.md` dei sei documenti.
- `studio/public/letture/<doc>/` dei sei documenti (sezioni e 12 tabelle `allineamento-*.json`).
- `piani/fase-{costituzionale,romano,privato,filosofie}/allineamento-*.md` (12 resoconti rigenerati).
- `studio/scripts/fixtures/segni-campione.json` (campione rigenerato: romano 2.540, privato 3.341, A-L 1.630; stress invariato).
- `studio/scripts/check-mappa-corpus.mjs`: soglia stress Romano 287 → 285, con commento (le due frasi segnate sono state
  corrette nel contenuto; i segni restano in coda «da ricollocare»). Non è un difetto dell'estrazione.

## Controlli (tutti verdi)

`npm run check:letture` (estrazione, confini 507 sezioni, letture 20 scenari, ordine segni, mappa geometrica, mappa
sul corpus 11 controlli, selezione), `check-originali` (17 scenari), `check-segni-migrati` (12 controlli, 96 casi),
`check-review-plan` (38 scenari), `npx tsc --noEmit -p .`.

## Secondo giro: tre correzioni di fatto (M-Z e SSG)

Richieste dal coordinatore e fatte dentro i capoversi esistenti, sia nel testo unico sia nei blocchi di lavoro
`piani/fase-revisione/lavoro/filosofia-mz-057-132.txt` e `filosofia-ssg-001-074.txt`, che restano uguali al testo unico:
- M-Z p. 71 (`p071-b004`), *MacPherson v. Buick*: «uno pneumatico si ruppe» → «una ruota, con i raggi di legno
  difettosi, cedette». Nella pagina non c'erano altre menzioni.
- M-Z p. 83 (`p083-b009`), *Griswold* (1965): la legge vietava l'«uso», non l'«acquisto», dei contraccettivi.
- SSG p. 35 (`p035-b011`), caso di Nordhausen: la delazione è di un impiegato giudiziario, Puttfarken, che dopo la guerra
  il tribunale di Nordhausen condannò all'ergastolo. Tra parentesi: la moglie che denuncia il marito è il caso di
  Bamberg del 1949, discusso da Hart e Fuller (come in `u04.json`). Cercando con grep, l'errore non compare in altre
  pagine del testo SSG.

Procedura rifatta solo per `filosofia-mz-iuris-v1` (sha `184f7e79…`) e `filosofia-ssg-iuris-v1` (sha `3fde2283…`):
sha nel catalogo, estrazione `--solo`, sezioni `--scrivi --solo`, `sposta-blocchi`, `sync-letture`, poi le 4 tabelle di
allineamento (Barberis, Schauer, SSG lezioni, SSG Incampo, con le stesse percentuali di sopra).
Blocchi, id, sezioni e pagine sono identici al primo giro. Cambia solo il testo dei tre blocchi indicati.
`confini-sezioni.json` e `revisioni.json` restano invariati, perché le basi delle revisioni `senzaRegole` sono su altre
pagine. Tutti i controlli sono di nuovo verdi: `check:letture`, `check-originali`, `check-segni-migrati`,
`check-review-plan` e `tsc`.

## Problemi aperti

- Nel **lettore** un segno su un capoverso riscritto non è evidenziato (fino al 13% dei segni su capoversi interi di
  costituzionale): è «da verificare» con la citazione e nella mappa compare al suo posto (99,5%). Se si vuole, si può
  aggiungere al lettore il recupero già usato dalla mappa (`ritrovaNellaSezione`); non l'ho fatto (cambia il comportamento
  dell'app, va collaudato nel browser).
- La fixture dei segni di prova copre solo romano, privato e A-L (come prima); costituzionale, M-Z e SSG sono misurati
  solo in questa prova.
- Non provato nel browser.

## Terzo giro (23 novembre 2026, subagente `originali-2`): età regia di Romano, Alexy, campione dei collegamenti

### 1. Romano: pp. 236–250 (unità 16, età regia)

Testo: `piani/fase-revisione/romano-pagine-236-250.txt` aggiunto in coda a `letture-src/testi/romano-iuris.txt`
(235 → 250 pagine). Nelle pagine vecchie corrette solo le frasi di `romano-integrazione.md`, dentro i capoversi
(stesso numero di blocchi): p. 7 `p007-b008` (pretore urbano all'inizio riservato ai patrizi, primo plebeo nel 337 a.C.;
comizi centuriati «secondo una ricostruzione discussa»), p. 14 `p014-b009` (cavalieri patrizi e plebei, non il ceto
equestre), p. 15 `p015-b002` (tribù con nomi gentilizi, 21 nel 495 a.C.), p. 84 `p084-b007` (pretore urbano come a p. 7
e, per coerenza, anche qui «secondo una ricostruzione discussa» sui comizi centuriati: è la stessa frase di p. 7 nel
riepilogo delle *Leges Liciniae Sextiae*). Su richiesta del revisore (`audit-romano.md`) anche p. 28 `p028-b009`: «**legge Petilia**» → «***lex Poetelia Papiria***» (326 a.C.; unica occorrenza), con l'etichetta del glossario dei testi aggiornata da «legge Petilia» a «lex Poetelia Papiria» / «lex Poetelia». Nelle pagine nuove cinque ritocchi di forma, riportati anche nel file di
`piani/` (che resta identico al testo unico; la copia in `in-attesa/romano-eta-regia.txt` non è aggiornata): «Servio» da
solo → «Servio Tullio» (4 volte, pp. 237, 243, 245: altrimenti il glossario lo collegava a Servio Sulpicio Rufo) e «re
sabino Tito Tazio», «Sabino di Cures», «il sabino Tito Tazio» → «Tito Tazio, re dei Sabini», «Originario di Cures, in
Sabina» (altrimenti «Sabino» collegava Masurio Sabino).

Comandi (da `studio/`): sha nel catalogo (`pagine` 250, sha `2e5044d9…`); `rm -rf letture-src/romano-iuris-v1`;
`/usr/bin/python3 scripts/extract-letture.py --solo romano-iuris-v1`; ordine dei documenti in `letture-src/catalogo.json`
ed `estrazione-verifica.json` riportato a quello di prima; `node scripts/sezioni-letture.mjs --scrivi --solo romano-iuris-v1`;
`node scripts/sposta-blocchi.mjs --scrivi`; `node scripts/sync-letture.mjs`; le due tabelle di allineamento
(`allinea-originali.mjs romano-pennacchio-2021-22-v1 romano-iuris-v1` e `romano-manuale-integrazioni-v1 romano-iuris-v1
--stesse-lezioni --soglia 40`, con `--report` sui resoconti di `piani/fase-romano/`).

Esito: i blocchi delle pp. 1–235 hanno gli stessi id (3.180, nessuno slittato) e cambia il testo solo dei 5 blocchi
corretti; le **98 sezioni** di prima hanno stesso id, lezione, `da`–`a` e gli stessi blocchi, uno per uno.
`confini-sezioni.json` e `revisioni.json` invariati. Cinque sezioni nuove in coda, una per lezione, ciascuna dall'inizio
della sua prima pagina: `u16-l1` pp. 236–238 (35 blocchi), `u16-l2` 239–241 (39), `u16-l3` 242–244 (45), `u16-l4` 245–247
(42), `u16-l5` 248–250 (34). Nel Percorso l'unità è la seconda, negli Originali viene in fondo (l'ordine segue le pagine).

| Romano | Prima | Dopo |
|---|---|---|
| Pagine | 235 | 250 |
| Sezioni | 98 | 103 |
| Blocchi | 3.180 | 3.375 |
| Titoli / capoversi / voci d'elenco | 730 / 1.679 / 1.445 | 791 / 1.767 / 1.582 |
| Parole (estrazione) | 101.163 | 108.297 |
| Collegamenti al glossario (ogni 100 parole) | 3.996 (4,16) | 4.424 (4,30) |
| Allineamento Pennacchio / integrazioni (frasi sicure) | 3.315 / 410 | 3.313 / 410 |

Totali: 1.254 → **1.269** pagine, 507 → **512** sezioni, 17.348 → 17.543 blocchi; copertura delle lezioni 515
(`check-estrazione-letture` le conta dal catalogo).

Conteggi cambiati nei controlli:
- `scripts/check-estrazione-letture.mjs`: pagine totali 1254 → 1269 (con commento).
- `scripts/check-originali.mjs`: Romano 235 → 250 pagine, commento sulle pp. 236–250.
- `check-build`, `check-review-plan`, `check-corsi`, `check-mappa-corpus`: nessun numero di Romano (unità, lezioni o
  pagine) scritto nel codice, quindi nessun cambio; la soglia stress di `check-mappa-corpus` (285) resta valida (275 + 10).
- `INDICE.md`: «15 unità … 235 pagine» → «16 unità … 250 pagine … età regia alle pp. 236–250». `README.md` non cita i numeri.
- Fixture dei segni non rigenerata: gli id non sono cambiati (campione Romano 2.538/2.540 al loro posto, 2 ritrovati
  nella sezione: i blocchi corretti a p. 7 e p. 84).

Glossario dei testi `letture-src/glossario-diritto-romano.json`: 522 → 560 voci (38 nuove per u16, tutte con almeno
un'occorrenza): i sette re (Romolo, Numa Pompilio e «Numa», Tullo Ostilio, Anco Marcio, Tarquinio Prisco, Tarquinio il
Superbo), Lucio Giunio Bruto, Menenio Agrippa, Dionigi di Alicarnasso, Varrone, Fabio Pittore, annalisti, *Lapis niger*;
tribù gentilizie / romulee, curie, *rex*, *rex sacrorum* (tolta da `ordini-sacerdotali`, ora ha la voce sua), *auspicia* /
auspici, *interregnum* / *interrex*, *inauguratio*, *patres* / *patres conscripti*, ordinamento centuriato / riforma serviana,
*census* / censo, classi di censo / *classis*, centuria / centurie, *iuniores* / *seniores*, *capite censi* / *proletarii*,
esercito oplitico / falange oplitica, centuria *praerogativa*, tribù territoriali / urbane / rustiche, cacciata dei re,
conflitto degli ordini, secessione, *lex sacrata*, *ius auxilii* / *auxilium*, edili della plebe, tribuni militari con
potestà consolare, *ager publicus*. Escluse di proposito: «re» (79 occorrenze, anche *de re*, re barbari, re egizio),
«curia» (la *Curia Hostilia*, l'edificio), «classi», «Tarquinio» da solo, «Publilio Volerone» (è la persona, non la legge).

### 2. Filosofia M-Z: Alexy

`filosofia-mz-iuris.txt` p. 54 (`p054-b013`): *Teoria dei diritti fondamentali* (1986) → (**1985**). Unica occorrenza.
Rigenerato `filosofia-mz-iuris-v1` con la stessa procedura (sha `6be71169…`): 1.213 blocchi e 58 sezioni identici,
cambia solo quel blocco; tabelle Barberis (798, 99,1%) e Schauer (950, 97,0%) rigenerate.
**Da correggere nei contenuti** (non toccati): in `Filosofia del Diritto MZ/05 - Contenuti/u06.json` la voce di
bibliografia «Alexy, 1986» (riga 280, *Teoria dei diritti fondamentali*) dice ancora 1986.

### 3. Campione dei collegamenti: costituzionale e privato

Letti per ciascuna materia 85 capoversi, il più denso di 85 sezioni diverse (534 collegamenti in costituzionale, 480 in
privato), più l'elenco completo delle coppie etichetta → voce (1.137 e 565) con il contesto di quelle dubbie.
Quasi tutto corretto. Tolte o spostate le etichette che sbagliavano:

Costituzionale (`glossario-diritto-costituzionale.json`):
- «Concordato» → Patti lateranensi: 4 volte su 7 era il participio («indirizzo concordato»): tolta;
- «primus inter pares» → Presidente della Corte costituzionale: l'unica occorrenza è il Presidente del Consiglio: tolta;
- «suffragio ristretto» → Suffragio universale e «enti non territoriali» → Ente territoriale (il contrario): tolte;
- «funzioni organizzative» → Organizzazione del gruppo sociale: era il Presidente della Camera (p. 81): tolta
  (resta «funzione organizzativa», giusta a p. 3);
- «provvedimenti provvisori» → Fermo di polizia: a p. 129 sono i decreti-legge (art. 77): sostituita da «fermo di polizia»;
- «rapporti tra Stato e Chiesa»: da Questione romana a Principio concordatario;
- aggiunta «sanzioni disciplinari a carico dei parlamentari» (prima finiva sulla voce generica Sanzione).

Privato (`glossario-diritto-privato.json`):
- «Buona fede» → Buona fede possessoria: in circa 20 capoversi era la buona fede oggettiva (artt. 1337, 1366, 1375,
  1460, art. 33 cod. cons.): tolta; restano «buona fede del possessore», «possesso di buona fede» e aggiunte «possessore
  di buona fede», «possesso in buona fede»;
- «ordine pubblico» → Ordine pubblico internazionale: in 10 casi su 12 era l'ordine pubblico interno (artt. 5, 1343,
  1354 c.c.): sostituita da «ordine pubblico internazionale»;
- «agenzia» (6 volte l'Agenzia delle entrate), «Mediazione» (la mediazione civile del d.lgs. 28/2010 e la «mediazione
  politica»), «Invenzioni» (le invenzioni industriali, non il ritrovamento dell'art. 927), «Prescrizioni» (prescrizioni
  urbanistiche): tolte.

Errori rimasti, segnalati e non corretti (etichetta giusta quasi sempre; toglierla perderebbe molti collegamenti giusti,
o il collegamento viene dagli alias delle voci, che sono contenuti delle materie):
- costituzionale: «capo dello Stato» generico nelle forme di governo (pp. 50–52, 4 su 70); «Corte dei conti europea»,
  «Comitato delle regioni» e il Parlamento europeo di p. 25 finiscono sulle voci italiane; alias automatico «entrata in
  vigore» → *vacatio legis*;
- privato: «pubblicità» commerciale a p. 172 (2 su 20), «alimenti e bevande» a p. 174, «decadenza dal beneficio del
  termine» (p. 117) → Decadenza, «autonomia privata» → Negozio giuridico (non c'è una voce propria);
- romano: «Gaio» collega anche i prenomi (Gaio Cornelio p. 75, Gaio Papirio p. 85, Gaio Calvisio p. 141, Gaio Elio
  Gallo p. 229, Gaio Licinio p. 249): 7 su 110.

Misure dopo (collegamenti ogni 100 parole, capoversi senza collegamenti): costituzionale 3,78 → 3,77, 25,5% → 25,6%;
privato 3,20 → 3,13, 28,3% → 28,7%.

### Controlli

Da `studio/`, tutti verdi: `node scripts/sync-letture.mjs` (6 documenti, 1.269 pagine, 17.543 blocchi),
`npm run check:letture`, `node scripts/check-originali.mjs` (17 scenari), `node scripts/check-segni-migrati.mjs`
(12 controlli, 96 casi), `node scripts/check-corsi.mjs` (8 controlli), `node scripts/check-review-plan.mjs` (39 scenari),
`npx tsc --noEmit -p .`. Non lanciati: `npm run build`, `check:build`. Non provato nel browser.

File toccati: `studio/letture-src/testi/romano-iuris.txt`, `filosofia-mz-iuris.txt`; `studio/src/lib/originali-catalogo.json`
(2 sha, pagine di Romano), `letture-catalogo.json` (rigenerato); `studio/letture-src/catalogo.json`,
`estrazione-verifica.json`, `romano-iuris-v1/*.md`, `filosofia-mz-iuris-v1/*.md`; i tre glossari dei testi;
`studio/public/letture/` (tutti i documenti per i collegamenti, 5 sezioni nuove, 4 tabelle di allineamento);
i 4 resoconti di allineamento in `piani/fase-romano/` e `piani/fase-filosofie/`; `check-estrazione-letture.mjs`,
`check-originali.mjs`; `INDICE.md`; `piani/fase-revisione/romano-pagine-236-250.txt` (i cinque ritocchi).

## Quarto giro (23 novembre 2026, `originali-2`): Diritto privato, correzioni di fatto e pp. 208–210

Correzioni dei revisori delle unità (`privato-a`…`privato-e.md`), verificate sul Codice dell'app
(`norme/`: artt. 1147, 2034, 2645-bis) o in rete (l. 203/1982, artt. 34 e 45, su Brocardi), fatte dentro i capoversi:
- p. 50: le sentenze 149/1995 (giuramento del testimone, art. 251 c.p.c.) e 334/1996 (ammonizione e giuramento della
  parte, art. 238 c.p.c.);
- pp. 79 e 81–82: mala fede e possesso vale titolo con la **colpa grave** (art. 1147, comma 2);
- p. 89: «schema 20» diventa «tavola 21»;
- p. 97: la proporzionalità è un requisito aggiunto da dottrina e giurisprudenza, non scritto nell'art. 2034;
- p. 105: espromissione, «si accolla» diventa «si obbliga a pagare»;
- p. 132: la Cass. 14188/2016 riguarda le trattative con una pubblica amministrazione;
- p. 142: il preliminare «va trascritto» (la legge dice «devono essere trascritti»: è un onere);
- p. 197 e p. 199: la contraddizione è risolta con l'art. 34. I contratti non convertiti durano sei anni (dieci in alcuni
  casi) dalla fine dell'annata agraria successiva. Il divieto dell'art. 45 (non per la soccida) è confermato;
- p. 198: tolto «se la qualifica viene meno … si scioglie come per grave inadempimento», che non ha trovato riscontro.
  Ora la frase è prudente.

Le pp. 208–210 sono state ampliate dal subagente `privato-illecito`: 20/17/10 blocchi sono diventati 33/22/30.
Procedura:
- sha `2c075eab…`, poi estrazione `--solo`, `sezioni-letture --scrivi --solo privato-iuris-v1`;
- in `confini-sezioni.json` è cambiata una sola voce: `avanti` di u24-l2, prima `p209-b011…b017`, ora
  `p209-b014…b022`;
- poi `sposta-blocchi`, `sync-content`, `sync-letture` e la tabella Torrente (5.101 → 5.099 frasi sicure, 97,1%).

Lo sha è stato ricontrollato dopo l'avviso del coordinatore: coincide con il file attuale.

Esito delle sezioni:
- le 98 sezioni hanno stesso id, lezione e `da`–`a`, e ognuna comincia con lo stesso blocco (stesso testo) di prima;
- cambiano solo i blocchi di u24-l1 (20 → 33), u24-l2 (10 → 13) e u24-l3 (17 → 39). u24-l3 apre ancora con
  «### Responsabilità contrattuale ed extracontrattuale», ora `p209-b014`;
- u25-l1 apre ancora con «### Capitolo 56», `p211-b001`.

Misure del documento:
- blocchi 4.167 → 4.205;
- titoli 934 → 945, tabelle 2 → 4, capoversi 2.299 → 2.323, voci d'elenco 1.461 → 1.464;
- parole 157.501;
- nessun capoverso sopra le 200 parole. Le soglie di `check-estrazione-letture` non cambiano.
- In tutto 17.581 blocchi.

Il campione dei segni di privato è stato rigenerato in `scripts/fixtures/segni-campione.json` (3.341 → 3.371). Il
motivo: 4 segni del campione vecchio cadevano su frasi corrette apposta, alle pp. 50, 89 e 97. Romano, A-L e i segni di
stress non sono stati toccati. C'è un commento in `check-mappa-corpus.mjs`.

Controlli, tutti verdi:
- `npm run check:letture`;
- `check-originali` (17);
- `check-segni-migrati` (12 controlli, 96 casi);
- `check-corsi` (8);
- `npm run check:review` (ripasso 39, statistiche 7, domande 13.490), lanciato con il preload del Chrome di sistema;
- `npx tsc --noEmit -p .`.

## Quinto giro (23 novembre 2026, `originali-ordine`): Romano negli Originali nell'ordine del Percorso

Richiesta di Carlo: l'età regia (`u16`, seconda unità del Percorso) negli Originali stava in fondo, alle pp. 236–250.
Ora si legge dopo l'unità 1 e prima dell'unità 2, come nel Percorso.

### Soluzione

Due ordini distinti, nessun dato rinumerato:
- **ordine delle pagine** (struttura della fonte): resta in `letture-src/catalogo.json`, usato da `sezioni-letture`,
  `sposta-blocchi`, dal calcolo di `primo` in `sync-letture`, dalle tabelle di allineamento;
- **ordine di lettura** (= Percorso): `sync-letture` pubblica `src/lib/letture-catalogo.json` con le sezioni nell'ordine
  delle lezioni del Percorso (unità per `ordine`, poi lezioni; una sezione senza lezione resta dopo la precedente nelle
  pagine). L'app legge solo questo: indice delle sezioni, precedente/successiva, «Prosegui», contatore «n / N» su
  telefono, ordine della mappa personale (`letture-hooks.ts` scorre già `doc.sezioni`).

Scelta perché è la più piccola e robusta: cambia un solo file pubblicato (l'ordine dell'array `sezioni` di Romano nel
catalogo); i file delle sezioni in `public/letture/`, le pagine 1–250, gli id `pNNN-bNNN`, `da`/`a`, `primo`, i campi
`pagine` dei contenuti, le tabelle di allineamento e il formato dei dati degli studenti restano identici (verificato:
stesso insieme di sezioni, campo per campo; tabella Pennacchio rigenerata identica byte per byte). Gli altri cinque
testi hanno già ordine di lettura = ordine delle pagine: il loro catalogo non cambia.

**Anche u14 e u15** (pp. 224–235, integrazioni del manuale) si spostano: nel Percorso sono dopo l'unità 10 (`ordine` 12 e
13), prima di u11–u13, e la regola «come nel Percorso» vale per tutto il testo. Ordine di Romano negli Originali:
u01, u16, u02 … u10, u14, u15, u11, u12, u13.

Punti del codice che assumevano «ordine delle sezioni = ordine delle pagine», corretti:
- `src/lib/ordine-sezioni.ts` (nuovo, senza dipendenze): `sezioniPerPagine`, `rangoPagine` (posizione di lettura di una
  pagina), `sezioniFuoriPagina` (sezioni fuori dalla sequenza più lunga di pagine crescenti: u14, u15, u16);
- `ordine-segni.ts`: il primo criterio è il rango di lettura della pagina (parametro facoltativo; senza, il numero di
  pagina come prima): nel pannello Segni del lettore un segno a p. 236 viene dopo p. 9 e prima di p. 10;
- `letture-client.ts` `sezionePerPagina`: i candidati di una pagina condivisa si ordinano per pagina e `primo`, non per
  posizione nel catalogo (vecchi rimandi `pagina=N` e `bloccoInAltraSezione`);
- `scripts/lib/originale-versione.mjs`: blocchi nell'ordine delle pagine, così `allinea-originali` dà le stesse tabelle.

Invariati perché già giusti: Lezione → Originale (cerca la sezione per lezione), Originale → Lezione, mappa personale
(ordine del catalogo), `migrazione-segni` (tabelle per file, non per indice), visita guidata (prima sezione = u01-l1).

### Come si vedono le pagine

Il numero resta quello della fonte e del Percorso (la lezione u16-l1 dice pp. 236–238 anche nel Percorso): nessuna
numerazione inventata. Nell'intestazione delle sezioni lette fuori dall'ordine delle pagine (u14, u15, u16) il lettore
aggiunge «(pagine aggiunte in fondo al testo)», con un suggerimento al passaggio del mouse: «qui le leggi al loro posto,
nell'ordine delle lezioni del Percorso». I segnalini «p. 236» nel testo, «Pagina 236» nel pannello Segni e «pp. 236–238»
nella mappa restano come sono: coincidono con il campo `pagine` dei contenuti.

### Controlli aggiunti o adattati (senza allentarli)

- `check-estrazione-letture`: contiguità delle pagine verificata nell'ordine delle pagine; **nuovo**: per ogni testo
  le sezioni del catalogo seguono l'ordine delle lezioni del Percorso; Romano ha esattamente la sequenza di unità
  u01, u16, u02…u10, u14, u15, u11…u13, `u01-l5 → u16-l1…l5 → u02-l1`, l'età regia con pp. 236–250, «pagine aggiunte»
  solo su u14–u16 e su nessuna sezione degli altri testi;
- `check-confini-letture`: confini e voci di `confini-sezioni.json` nell'ordine delle pagine; il controllo «finisce
  annunciando un elenco» ora vale anche per le sezioni seguite da un'altra nell'ordine di lettura (u16-l5 → u02-l1);
- `check-ordine-segni`: **nuovo** scenario sul catalogo reale di Romano (segni a pp. 1, 9, 236, 240 dal PDF, 250, 10,
  224, 176, 223 → u01, u16, u02, u14, u11, u13) e ordine delle lezioni nella mappa (u01 → u16 → u02);
- `check-originali`: **nuovo** scenario con i moduli reali del lettore: precedente/successiva intorno all'età regia e
  a u14–u15, `sezionePerPagina` per pp. 9, 10, 235, 236, 244, 250, pagina condivisa con il catalogo rovesciato,
  collegamento dalla lezione u16-l1, rango di lettura delle pagine;
- `check-mappa-personale` (browser): in Romano le lezioni della mappa cominciano con u01, u16, u02.

### Esito

Da `studio/`, tutti verdi: `npx tsc --noEmit -p .`, `npm run build`, `npm run check:letture` (tutti e sette gli script;
campioni dei segni invariati, Romano 2.538/2.540 + 2 ritrovati), `node scripts/check-originali.mjs` (18 scenari),
`node scripts/check-segni-migrati.mjs` (12 controlli, 96 casi), `npm run check:mappa` (956 controlli, 4 configurazioni),
`npm run check:backup`; i controlli che aprono un browser sono stati lanciati con il preload del Chrome di sistema.
`allinea-originali romano-pennacchio-2021-22-v1 romano-iuris-v1` dà la stessa tabella di prima, nessuna differenza in git.

Prova nel browser (build, Chrome, PC 1366×860, Romano A-L):
- l'indice comincia con u01-l1…l5, u16-l1…l5, u02-l1;
- «successiva» porta da u01-l5 a u16-l1 (intestazione «pp. 236–238 (pagine aggiunte in fondo al testo)») e da u16-l5
  a u02-l1; «precedente» riporta da u02-l1 a u16-l5;
- sottolineature fatte col mouse in u02-l1, u16-l1 e u01-l5: nel pannello Segni compaiono come «Pagina 9 | Pagina 236 |
  Pagina 10»; nella mappa personale le lezioni sono in ordine u01-l5, u16-l1, u02-l1;
- dalla lezione u16-l1 il collegamento apre `sezione=u16-l1`;
- nessun errore nella pagina.

File toccati: `studio/scripts/sync-letture.mjs`, `studio/src/lib/letture-catalogo.json` (rigenerato: cambia solo
l'ordine delle sezioni di Romano), `studio/src/lib/ordine-sezioni.ts` (nuovo), `ordine-segni.ts`, `letture-client.ts`
(`sezionePerPagina`), `studio/src/views/LettoreTesto.tsx` (rango dei segni, indicazione delle pagine);
`studio/scripts/lib/ordine-sezioni.mjs` (nuovo), `scripts/lib/originale-versione.mjs`; i controlli `check-estrazione-letture`,
`check-confini-letture`, `check-ordine-segni`, `check-originali`, `check-mappa-personale`; `AGENTS.md` (Originali, passo 6),
`INDICE.md`.

### Limiti

- Lo spostamento di u14–u15 dopo l'unità 10 non era stato chiesto esplicitamente: segue la regola «come nel Percorso».
  Se Carlo li vuole in fondo, va cambiato il loro `ordine` nei contenuti, non il codice.
- Il numero di pagina non segue la lettura (p. 9, poi p. 236, poi p. 10): è voluto, perché è la chiave dei segni e del
  campo `pagine`. L'intestazione lo spiega.
- Nella mappa personale e nel pannello Segni non c'è un'indicazione propria per le pagine aggiunte: si vede solo «p. 236».
- La ricerca generale del subagente `cerca` non è stata guardata: se ordina le sezioni per pagina, va allineata.
- Provato nel browser solo su PC con Chrome; telefono e iPad sono coperti da `check-mappa-personale`, non a mano.
