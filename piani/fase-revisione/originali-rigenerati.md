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
