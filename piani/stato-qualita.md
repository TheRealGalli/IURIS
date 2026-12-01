# Stato e qualità dei contenuti

## Aggiornamento al 1 dicembre 2026 (revisione di qualità: rimandi, quiz, cronologia)

Revisione di tutte e sette le materie con 85 subagenti: 78 revisori di unità (rimandi interni, ogni domanda una per
una, eventi, chiarezza) e 7 revisori di materia (cronologia intera, rimandi e coerenza tra unità). Istruzioni in
[`fase-qualita/brief.md`](fase-qualita/brief.md), resoconti in `fase-qualita/<materia>-gNN.md` e `<materia>-materia.md`
(con doppioni di eventi, eventi marginali e dubbi aperti).

| Materia | Domande (prima → dopo) | Eventi nuovi |
|---|---|---|
| Diritto costituzionale | 2.567 → 2.675 | 30 |
| Diritto privato | 1.733 → 1.995 | 7 |
| Diritto romano | 1.644 → 1.706 | 17 |
| Filosofia A-L | 1.026 → 1.061 | 9 |
| Filosofia M-Z | 1.090 → 1.126 | 5 |
| Filosofia SSG | 1.367 → 1.420 | 6 |
| Storia del diritto italiano | 1.197 → 1.321 | 29 |

- **Progressi degli studenti**: nessun id di lezione, domanda, voce o evento tolto o cambiato, nessuna domanda ha
  cambiato tipo o lezione (elenco di prima in `fase-qualita/id-prima.json`). Le domande sbagliate sono corrette sul posto.
- **Rimandi**: i testi rimandano alle unità con il numero che vede lo studente (`ordine`) e il titolo; in Romano
  l'età regia non dice più «capitolo II» per l'unità 3.
- **Schede «Ordina» della cronologia**: il loro id contiene gli id degli eventi, quindi un evento nuovo le spostava.
  Ora i gruppi pubblicati sono fissati in `studio/src/lib/cronologia-gruppi.json` (`scripts/gruppi-cronologia.mjs`,
  nel `prebuild`; `--controlla` in `check:build`): le 193 schede di prima hanno lo stesso id.
- Le schede «Quando si colloca…?» non mostrano più l'anno contenuto nel titolo dell'evento.
- Originali di Romano e approfondimenti: «Gai. 4.12» scritto per esteso («Gaio, *Istituzioni* 4.12»).
- **Secondo passaggio (stesso giorno)**: doppioni ed eventi marginali della cronologia tolti dalla linea del tempo
  senza cancellarli, con i campi nuovi `doppioneDi` e `minore` (il sync non li pubblica; vedi `CONTENUTI.md` e
  `fase-qualita/brief-cronologia.md`). Nascosti: costituzionale 22, privato 31, romano 22, filosofia A-L 11, M-Z 2,
  SSG 4, storia del diritto italiano 15. In Romano le copie di u05/u06 di `ev-lex-valeria-de-provocatione` e di u06 di
  `ev-appio-claudio-cieco` (mai pubblicate: vinceva u03) hanno ora id propri. Costituzionale: tracce torre-13 e
  torre-19 collegate alla lezione giusta, undici domande «procedimenti» riscritte sul posto.
- Aperto: alcuni eventi marginali restano visibili perché la loro scheda «Ordina» scenderebbe sotto tre eventi
  (elenchi nei resoconti degli agenti); d.lgs. 211/2026 e 176/2026 di privato da confermare su Normattiva.

---

## Aggiornamento al 23 novembre 2026 (terzo giro: privato, età regia, pulizia dei glossari)

| Materia | Unità / lezioni | Voci | Definizione mediana (parole) | Relazioni per voce | Collegamenti ogni 100 parole di sintesi | Approfondimenti | Domande (min per lezione) | Eventi | Sintesi: parole per pagina | Mediana per lezione |
|---|---|---|---|---|---|---|---|---|---|---|
| Diritto romano | 16 / 103 | 590 | 69 | 2,49 | 2,37 | 58% | 1.644 (14) | 182 | 364 | 889 |
| Filosofia A-L | 14 / 63 | 474 | 64 | 2,08 | 1,98 | 56% | 1.026 (14) | 65 | 382 | 982 |
| Filosofia M-Z | 16 / 58 | 373 | 96 | 2,16 | 1,84 | 68% | 1.090 (16) | 93 | 420 | 960 |
| Filosofia SSG | 20 / 77 | 402 | 85 | 2,06 | 2,07 | 56% | 1.367 (13 solo in u17) | 74 | 324 | 892 |
| Diritto costituzionale | 28 / 116 | 706 | 98 | 2,33 | 2,51 | 60% | 2.567 (14) | 245 | 360 | 790 |
| Diritto privato | 27 / 98 | 523 | 114 | 2,00 | 1,75 | 52% | 1.733 (16) | 202 | **459 (erano 380)** | **1.040 (era 896)** |

Nessuna definizione sotto le 40 parole in nessuna materia. Originali: 6 testi, 1.269 pagine, 512 sezioni. Domande
verificate dai controlli automatici: 13.490. Dettagli nell'ultima sezione di
[`consegne-prossimi-passi.md`](consegne-prossimi-passi.md). Collaudo fatto con il Chrome di sistema (WebKit non provato).

---

## Aggiornamento al 17 novembre 2026 (revisione generale)

Rilettura integrale dei sei Originali e approfondimento delle unità di Filosofia SSG e Filosofia M-Z, che erano le
materie più povere. Lavoro fatto da un coordinatore con subagenti, in quattro passaggi: rilettura pagina per pagina
contro le fonti (22 blocchi, 1.254 pagine), riscrittura delle unità (8 gruppi), riporto degli errori di fatto nei
due sensi con verifica in rete dei dubbi (7 subagenti), verifica indipendente delle unità riscritte (4 revisori).
Istruzioni e resoconti in [`fase-revisione/`](fase-revisione/).

Misure sul corso generato (stesso metodo della tabella del 12 novembre):

| Materia | Voci | Definizione mediana (parole) | Sotto 40 parole | Relazioni per voce | Collegamenti ogni 100 parole di sintesi | Approfondimenti | Domande (min per lezione) | Eventi | Sintesi: parole per pagina di fonte | Sintesi: mediana per lezione |
|---|---|---|---|---|---|---|---|---|---|---|
| Diritto romano | 553 | 64 | 2% | 2,52 | 2,37 | 57% | 1.560 (14) | 164 | 368 | 878 |
| Filosofia A-L | 483 | 60 | 11% | 2,04 | 2,00 | 50% | 1.030 (14) | 44 | 382 | 982 |
| Filosofia M-Z | 374 (erano 332) | 96 | 0% | 2,17 | 1,87 | 67% | 1.090 (16; erano 947) | 83 (erano 53) | **418 (erano 285)** | **953 (era 630)** |
| Filosofia SSG | 412 (erano 379) | 84 (era 64) | 0% (era 12%) | 1,98 | 2,09 | 55% | 1.369 (13 solo in u17; erano 1.204) | 50 | **321 (erano circa 200)** | **889 (era 568)** |
| Diritto costituzionale | 706 | 97 | 0% | 2,33 | 2,51 | 53% | 2.567 (14) | 245 | 360 | 791 |
| Diritto privato | 506 | 113 | 0% | 2,03 | 2,03 | 52% | 1.467 (14) | 70 | 380 | 896 |

- Filosofia M-Z: 1,87 collegamenti ogni 100 parole (obiettivo 2): le sintesi sono cresciute del 47% e ogni voce è
  collegata una volta per lezione; non restano voci non collegate da aggiungere con lo strumento
  `piani/strumenti/collega-voci.py`.
- Filosofia SSG: 1,98 relazioni per voce (obiettivo 2,0) dopo le 33 voci nuove; u17 (fuori programma) resta con 13
  domande per lezione e una lezione corta su otto pagine quasi vuote della sbobinatura.
- Originali: stessi 6 documenti, 1.254 pagine, 507 sezioni con stessi id e stesso inizio. Circa 900 correzioni nei
  testi (esattezza, fedeltà, chiarezza, lingua, forma); tolta da costituzionale l'etichetta «Nel percorso A-L.» (318
  capoversi). Segni degli studenti: edizione invariata, su circa 37.000 segni di prova se ne ritrova il 98,9–99,9%, i
  restanti finiscono «da verificare» ([`fase-revisione/originali-rigenerati.md`](fase-revisione/originali-rigenerati.md)).
- Punti lasciati con formulazione prudente perché non verificabili: elencati in fondo a
  [`consegne-prossimi-passi.md`](consegne-prossimi-passi.md).

---

## Aggiornamento al 12 novembre 2026 (piano finale, fasi 0–5)

Misure sul corso generato (`studio/public/content/*/corso.json`, parole contate con `\w+`; «relazioni per voce» =
archi della mappa / voci). Tutte le materie delle tre classi raggiungono le misure obiettivo del piano finale; le
eccezioni sono spiegate sotto la tabella. Resoconti per area in [`fase-finale/`](fase-finale/).

| Materia | Classi | Voci | Definizione mediana (parole) | Sotto 40 parole | Relazioni per voce | Collegamenti ogni 100 parole di sintesi | Approfondimenti | Schede inverse | Domande per lezione (min) | Voci con domande | Tracce d'esame | Eventi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Diritto romano | tutte | 553 | 64 | 2% | 2,52 | 2,46 | 57% | 18% | 14 | 100% | 39 (Starace) | 166 |
| Filosofia LMG | A-L | 483 | 60 | 12% | 2,03 | 2,07 | 50% | 42% | 14 | 99% | 21 (Incampo, Cotta) | 44 |
| Filosofia M-Z | M-Z | 332 | 95 | 0% | 2,21 | 2,34 | 71% | 42% | 14 | 100% | — (nessun elenco) | 53 |
| Filosofia SSG | SSG | 379 | 64 | 12% | 2,03 | 2,44 | 55% | 44% | 10 (solo u17, fuori programma) | 100% | — (nessun elenco) | 47 |
| Diritto costituzionale | A-L | 280 | 111 | 0% | 2,03 | 2,11 | 51% | 64% | 14 | 100% | 30 (Torre) | 82 |
| Diritto costituzionale Martines | M-Z, SSG | 623 | 88 | 0% | 2,41 | 2,66 | 59% | 37% | 14 | 100% | — (nessun elenco) | 219 |
| Diritto privato | tutte | 506 | 113 | 0% | 2,02 | 2,72 | 53% | 66% | 14 | 100% | 61 (Lobuono, Pennasilico) | 70 |

- Filosofia LMG e SSG: il 12% di definizioni sotto 40 parole riguarda voci minori; la mediana è nell'obiettivo.
- Filosofia SSG, u17: fuori programma per il docente, domande al minimo del validatore.
- Tracce d'esame: mancano gli elenchi per Martines (M-Z e SSG), Filosofia M-Z e Siniscalchi. Pennasilico: il PDF
  è tagliato dopo «I diritti di credito» (22 tracce).
- Originali: 12 documenti, 1.500 pagine; Martines dal PDF, Filosofia M-Z solo testo (Barberis e Schauer).
- Verifica dei fatti scritti a memoria: [`fase-finale/verifica-fatti.md`](fase-finale/verifica-fatti.md).

### Leggibilità degli Originali: verifica del 12 novembre 2026

Le misure della tabella sopra riguardano completezza e collegamenti, non l'impaginazione degli Originali.
La segnalazione di Carlo su Costituzionale M-Z/SSG ha individuato un difetto rimasto fuori da quelle misure:
Martines era suddiviso in 111 lezioni, ma aveva ancora 277 capoversi oltre 200 parole.

Corretta l'impaginazione in 442 blocchi, con tutte le parole della fonte conservate: 342 titoli distinti,
1.826 capoversi e voci d'elenco, mediana 73 parole (prima 229), 95° percentile 105 (prima 502), massimo 199
(prima 557). Nessun capoverso sopra 200 parole. Identificativi, sezioni e pagine invariati; 1.513 prove di
recupero dei segni precedenti superate. Il controllo di estrazione verifica anche questa qualità del testo reso.
Dettagli e collaudo in [`consegne-prossimi-passi.md`](consegne-prossimi-passi.md#rifinitura-degli-originali-martines-per-m-z-e-ssg-12-novembre-2026).

Questa correzione riguarda Martines. Le precedenti percentuali non equivalgono a una verifica editoriale
integrale di ogni pagina degli altri Originali.

---

## Stato all'11 novembre 2026 (punto di partenza)

Resoconto pensato come punto di partenza per il prossimo giro (nuovi PDF con le domande dei docenti, lavoro con Fable).
Le percentuali «rispetto a Diritto romano» in `consegne-prossimi-passi.md` sono **solo numeriche**: misurano quanto
materiale c'è, non quanto è fedele agli appunti. Qui invece si guarda la **qualità rispetto agli appunti**.

## Che cosa vuol dire «completo» per una materia

1. Le lezioni coprono tutte le pagine degli appunti e bastano per ripetere senza riaprirli.
2. Ogni domanda è legata a una lezione e alle pagine degli appunti da cui nasce.
3. Ogni data importante citata negli appunti è un evento della cronologia.
4. Ogni voce del glossario ha una definizione ricca (non due righe) e, per le voci importanti, un approfondimento.
5. Nel testo (Percorso e Originali) i termini del glossario sono collegati e mostrano la scheda al passaggio del mouse.
6. Le voci sono collegate tra loro nella mappa.

## Misure rispetto agli appunti

| Materia | Pagine appunti | Parole di sintesi per pagina | Domande per pagina | Domande con lezione e pagine | Voci con domande | Voci in una lezione | Definizione mediana (parole) | Definizioni sotto 40 parole |
|---|---|---|---|---|---|---|---|---|
| Diritto romano | 223 | 378 | 6,6 | 91% | 95% | 100% | 65 | 8% |
| Filosofia LMG | 161 | 368 | 6,0 | 100% | 90% | 98% | 68 | 3% |
| Diritto costituzionale | 172 | 216 | 4,4 | 100% | 100% | 100% | 40 | 45% |
| Filosofia SSG | 224 | 186 | 4,6 | 100% | 62% | 65% | 63 | 6% |
| Diritto privato | 238 | 186 | 6,0 | 100% | 100% | 100% | 36 | 70% |

**Cronologia rispetto agli appunti** (anni citati almeno due volte nel testo degli Originali, esclusi numeri di articoli):

| Materia | Anni citati | Con un evento | Anni senza evento |
|---|---|---|---|
| Filosofia LMG | 12 | 83% | 1964, 2006 |
| Diritto costituzionale | 40 | 52% | 1882, 1912, 1918, 1944, 1950, 1951, 1967, 1971, 1972, 1986, 1989, 1991, 1994, 1995, 1997, 2002, 2003, 2005, 2007 |
| Filosofia SSG | 1 | 100% | — |
| Diritto privato | 12 | 83% | 1997, 2007 |

Diritto romano usa soprattutto date avanti Cristo e secoli: ha 166 eventi e la misura per anno non si applica.
Per privato quindi 63 eventi sono adeguati: quasi tutte le date degli appunti sono coperte.

## Valutazione per materia

- **Diritto romano** — riferimento. Unico punto: il 9% delle domande non ha pagine collegate.
- **Filosofia LMG** — vicina al riferimento: sintesi ricche, definizioni lunghe, quasi tutte le date coperte.
  Il 10% delle voci non ha domande.
- **Diritto costituzionale** — domande e lezioni complete, ma **glossario stretto** (metà delle definizioni sotto le
  40 parole), **sintesi più brevi** (216 parole per pagina contro 378 di Romano) e **19 date degli appunti senza
  evento** (riforme elettorali, CEDU, trattati europei, riforme costituzionali). È la materia con più margine.
- **Filosofia SSG** — sintesi brevi perché la fonte è una sbobina, ma definizioni buone. **Un terzo delle voci
  (le 87 aggiunte nel passo 5) non è citato in nessuna lezione e non ha domande**: esistono nel glossario e nella
  mappa, ma il Percorso e il ripasso non le usano.
- **Diritto privato** — domande, lezioni e date complete. È il caso che hai notato: **glossario molto stretto**
  (70% delle definizioni sotto le 40 parole, mediana 36). Metà delle voci ha l'approfondimento «oltre», che però è
  separato dalla definizione degli appunti. Sintesi brevi (186 parole per pagina).

## Uniformità dell'app (sistemato oggi)

- **Anteprima del glossario negli Originali.** Era spenta in tutte le materie: il clic sulla parola apriva la pagina
  del glossario, perché il testo si carica dopo e il gestore non si agganciava. Ora, con il mouse, passando sopra una
  parola collegata compare la scheda (come nel Percorso); il clic apre la stessa scheda. Dito e Apple Pencil
  restano al tocco, e durante la selezione per i segni l'anteprima non si apre.
- **Termini collegati nel Percorso.** Costituzionale aveva 0,8 collegamenti ogni 100 parole contro 1,9 di Romano:
  passando sopra molti termini non compariva nulla. Applicata a tutte le materie la stessa regola: in ogni lezione
  si collega la prima occorrenza di ogni voce del glossario (nomi composti o termini tecnici, esclusa una lista di
  parole comuni come «assenza», «interessi», «potere»). Aggiunti 1.895 collegamenti nelle sintesi:

  | Materia | Collegamenti ogni 100 parole, prima | Dopo |
  |---|---|---|
  | Diritto romano | 1,9 | 2,4 |
  | Filosofia LMG | 1,4 | 2,0 |
  | Diritto costituzionale | 0,8 | 1,5 |
  | Filosofia SSG | 1,2 | 2,2 |
  | Diritto privato | 1,1 | 2,1 |

  Costituzionale resta più bassa perché ha meno voci (278) e definizioni più povere: crescerà con il punto 1 sotto.

## Che cosa fare dopo (in ordine di utilità per lo studio)

1. **Arricchire le definizioni di privato e costituzionale** riprendendo gli appunti: portare la mediana da 36–40 a
   circa 60 parole, senza copiare gli approfondimenti.
2. **Legare alle lezioni le 87 voci nuove di Filosofia SSG** (campo `concetti` delle lezioni giuste) e scrivere per
   ciascuna almeno una domanda.
3. **Eventi di costituzionale**: aggiungere le 19 date degli appunti ancora senza evento.
4. **Domande dei docenti** (nuovi PDF): segnarle come tali e collegarle a lezione e pagine, come le altre.
5. Sintesi di costituzionale, privato e SSG: allungarle dove una pagina di appunti ha meno di 150 parole di sintesi.
