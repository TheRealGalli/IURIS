# La barra di qualità per le materie degli anni 2–5

Analisi del 15 dicembre 2026, in sola lettura, sulle sette materie del 1° anno come sono oggi in `main`.
Serve a chi stanotte scrive da zero una materia nuova: dice **com'è fatta una materia finita**, **quanto misura**,
**che aspetto hanno i pezzi migliori**, **quali regole sono costate una fase di revisione** e **quali controlli passare**.
Il formato dei file resta in [`studio/CONTENUTI.md`](../../../studio/CONTENUTI.md): qui c'è solo ciò che lì non basta.

Indicazione di Carlo: nelle materie nuove le domande possono essere **un po' meno numerose** (nel 1° anno molte non
sono essenziali, tanto che il 40–49% è stato poi «messo da parte»), ma **mai più banali né più corte**.

Misure: script `misure.py` (non in git, nella cartella temporanea della sessione), sul corso generato
(`studio/public/content/<slug>/corso.json`, sync del 14 dicembre) e sui `uNN.json`; parole contate con `\w+`, link tolti.

---

## 1. Com'è fatta una materia finita

Cartella `<Materia>/05 - Contenuti/` (in git). Lo slug è il nome della cartella in minuscolo con i trattini.

| File | Obbligatorio | Che cos'è | Regole oltre a CONTENUTI.md |
|---|---|---|---|
| `materia.json` | sì | `nome`, `breve`, `docente` (facoltativo), `manuale`, `fonte` {`file`, `descrizione`, `pagine`} oppure `fonti` [...], `colore` | Colore diverso da tutte le altre materie e dalle «in arrivo». `fonte.pagine` = numero di pagine del testo a cui si riferiscono tutte le `pagine` delle unità. Nessun nome di chi ha solo caricato/scaricato il file. |
| `uNN.json` | sì (almeno una: da lì la materia entra nell'app) | Un'unità per capitolo o blocco (8–14 pagine): `id`, `ordine`, `titolo`, `capitolo`, `pagine`, `abstract`, `note`, `noteRedazione`, `lezioni`, `concetti`, `relazioni`, `eventi`, `mappa`, `domande` | Tutte le sezioni sotto. `noteRedazione` c'è nel 100% delle unità del 1° anno (fonti e pagine usate, correzioni, aggiornamenti normativi con la fonte, dubbi). `note` solo se utile a chi studia, altrimenti `null`. |
| `programma.json` | sì, di fatto | `essenziali`, `facoltative`, `vociSecondarie`, `dateSecondarie` (liste di id) | Decide che cosa entra nel ripasso e con quale grado. Le domande con `esame` non vanno mai tra le facoltative. Ogni voce di una lezione resta coperta da una domanda del ripasso, salvo le voci secondarie. |
| `glossario.json` | sì se ci sono persone/opere | `[{ concetto, domanda?, premessa?, definizione?+motivo }]` | `premessa` per ogni persona («Giurista italiano (1909–2004), …») e per le voci la cui definizione non dice subito che cosa sono. |
| `schede-inverse.json` | sì | `[{ concetto, definizione }]`, 30–500 caratteri, senza il termine né i suoi alias | 1° anno: 37–64% delle voci. Solo termini tecnici con definizione riconoscibile; mai per persone generiche. |
| `oltre-NN.json` | sì | Approfondimenti «Oltre gli appunti»: `voci` [{ `id`, `oltre` (80–250 parole), `daSapere` (2–5 righe), `fonti` [{titolo,url}], `collegamenti`, `togli`, `rettifica` }] e `nuovi` | 1° anno: 52–72% delle voci, mediana 118–198 parole. Completa la definizione, non la ripete; solo fatti da manuale; `fonti` solo se davvero consultate. Più file per blocchi di voci (uno per subagente). |
| `esame.json` | se esistono tracce del docente | `fonti` [{`id`, `docente`, `corsi`, `file`}], `tracce` [{`id` `esame-<fonte>-NN`, `fonte`, `testo`, `lezioni`, `concetti`}] | Testo **come nel PDF**. Ogni traccia: lezioni e voci esistenti + almeno una `aperta` con `"esame": ["<fonte>"]` in una delle sue lezioni. |
| `norme.json` (+ `norme/*.json`) | se la materia ha un atto di riferimento | Testo dell'atto: `gruppi` di `articoli` (`n`, `tema`, `commi`, `modificato`/`abrogato`), o `libri` per gli atti lunghi | Costituzionale: Costituzione (157 articoli); Privato: Codice civile intero in 7 file, allineato a Normattiva (`norme-aggiornamenti.json`, `scripts/codice-normattiva.py`). Per c.p., c.p.c., c.p.p. ecc. lo schema è quello del Codice civile; le lezioni citano «art. N <sigla>». Testo solo da fonte ufficiale, mai a memoria. |
| `quadro.json` | facoltativo | Schemi d'insieme (`rete`, `piramide`, `fasce`) | 1° anno: 0–9 schemi (Privato 8, SSG 9, Costituzionale 4; Storia e Fil. M-Z nessuno). Da fare dopo, non stanotte. |
| `migrazione.json` | no per una materia nuova | Tabelle vecchio id → nuovo id | Serve solo quando si cambiano id già pubblicati. |
| `alias.json`, `concetti-extra.json` | no | Rinominazioni di id (Romano) e voci canoniche fuori unità (Filosofia A-L) | Rimedi a doppioni nati lavorando in parallelo: meglio evitarli con l'elenco degli id (vedi § 4, «Id»). |
| `sorgenti/` | no | Sorgenti compatti per `piani/strumenti/unita.py` | Se si usano, dopo l'integrazione fa fede il JSON. |

Dentro l'unità (campi in CONTENUTI.md; qui le attese reali):

- **Lezione**: 2–6 pagine (mediana 3), `sintesi` con 5–7 titoletti `###`, **tabella** per le distinzioni (73–100% delle
  lezioni ne ha una), grassetti, esempi, `[[id|testo]]` alla prima menzione; `puntiChiave` 7–9; `memoria` 5–7 voci
  (articoli, date, formule); `concetti` (5–15 id); `minuti` 30–35.
- **Concetto**: `breve` di una riga (mediana ~100 caratteri, massimo 180), `definizione` di 60–115 parole che sta in
  piedi da sola (che cos'è, disciplina/articoli, perché conta, da che cosa si distingue), `pagine`, `alias`.
  Ogni voce è citata in almeno una lezione e ha almeno una domanda.
- **Relazioni**: ≥ 2 per voce, **tutte con `etichetta`** (100% nel 1° anno), frase vera «da etichetta a», tipo
  specifico, una per coppia.
- **Eventi**: solo date certe; titolo = il fatto e il suo oggetto («Codice dell'amministrazione digitale», non
  «d.lgs. 82/2005»); descrizione 27–37 parole che dice che cosa è cambiato; `concetti`; `minore: true` per le date di
  contorno. Id `ev-<id della voce>`.
- **Mappa**: albero di 5 livelli, 60–90 nodi per unità (mediana), un nodo = una voce, `nota` breve con la regola.
- **Domande**: § 2 e § 3.

Fuori dalla cartella (li fa il coordinatore, non chi scrive le unità): `studio/src/data/corsi.ts`, `.gitignore`
(tre righe), Originali (`studio/letture-src/`, `originali-catalogo.json`), `cronologia-gruppi.json`, attese dei
`check-*.mjs`, `README.md`. Nel 1° anno la `fonte` di tutte le materie tranne Privato è un **Testo IURIS** scritto da
noi (`studio/letture-src/testi/*-iuris.txt`, controllato con `piani/strumenti/controlla-iuris.py`): se per le materie
nuove si fa lo stesso, le `pagine` delle unità sono quelle del testo IURIS e le unità si scrivono dopo di esso.

---

## 2. Le misure del 1° anno (calcolate il 15 dicembre 2026)

### Struttura e sintesi

| | Costituz. | Privato | Romano | Fil. A-L | Fil. M-Z | Fil. SSG | Storia it. |
|---|---|---|---|---|---|---|---|
| Unità | 28 | 27 | 16 | 14 | 16 | 20 | 24 |
| Lezioni | 116 | 98 | 103 | 63 | 58 | 77 | 69 |
| Pagine di fonte | 267 | 238 | 235 | 161 | 132 | 221 | 171 |
| Parole del testo di fonte (IURIS) | 144.267 | 153.747 | 108.329 | 73.177 | 48.757 | 83.689 | 94.443 |
| Lezioni per unità | 4,1 | 3,6 | 6,4 | 4,5 | 3,6 | 3,9 | 2,9 |
| Pagine per lezione (mediana) | 3 | 3 | 3 | 3 | 3 | 3 | 2 |
| Parole di sintesi, totale | 93.698 | 108.606 | 88.284 | 60.338 | 53.782 | 69.827 | 39.883 |
| Sintesi per pagina di fonte | 351 | 456 | 376 | 375 | 407 | 316 | 233 |
| Sintesi / parole della fonte | 0,65 | 0,71 | 0,81 | 0,82 | 1,10 | 0,83 | 0,42 |
| Sintesi per lezione, mediana | 784 | 1.046 | 858 | 957 | 926 | 868 | 580 |
| … 10° / 90° percentile | 562 / 1.051 | 625 / 1.577 | 441 / 1.200 | 715 / 1.159 | 724 / 1.122 | 612 / 1.251 | 442 / 684 |
| Collegamenti `[[…]]` ogni 100 parole | 2,60 | 1,74 | 2,43 | 2,01 | 1,89 | 2,12 | 3,01 |
| Titoletti `###` per lezione | 5,3 | 6,1 | 5,9 | 6,3 | 4,8 | 7,1 | 5,1 |
| Lezioni con almeno una tabella | 90% | 99% | 79% | 73% | 100% | 99% | 97% |
| `puntiChiave` / `memoria` (mediana) | 7 / 6 | 7 / 7 | 7 / 7 | 8 / 7 | 9 / 6 | 8 / 5 | 7 / 6 |
| Unità con `note` «Da sapere» | 54% | 67% | 31% | 64% | 100% | 100% | 100% |
| Unità con `noteRedazione` | 100% | 100% | 100% | 100% | 100% | 100% | 100% |
| Nodi della mappa per unità (mediana) | 68 | 76 | 94 | 74 | 40 | 60 | 68 |

Storia del diritto italiano è l'ultima materia scritta e la più corta (pagine IURIS dense, 550 parole, lezioni di due
pagine): è il **minimo** del 1° anno, non il modello. Il modello per il diritto positivo è **Diritto privato**.

### Glossario, collegamenti, approfondimenti, cronologia

| | Costituz. | Privato | Romano | Fil. A-L | Fil. M-Z | Fil. SSG | Storia it. |
|---|---|---|---|---|---|---|---|
| Voci | 706 | 524 | 591 | 474 | 373 | 402 | 808 |
| Voci per lezione | 6,1 | 5,3 | 5,7 | 7,5 | 6,4 | 5,2 | 11,7 |
| Voci per pagina | 2,6 | 2,2 | 2,5 | 2,9 | 2,8 | 1,8 | 4,7 |
| Definizione, mediana (parole) | 96 | 114 | 67 | 63 | 90 | 82 | 80 |
| Definizione, 10° percentile | 79 | 94 | 49 | 44 | 74 | 66 | 65 |
| Definizioni sotto 40 parole | 0% | 0% | 0% | 2% | 0% | 0% | 0% |
| Relazioni | 1.796 | 1.126 | 1.570 | 1.039 | 870 | 958 | 1.613 |
| Relazioni per voce | 2,54 | 2,15 | 2,66 | 2,19 | 2,33 | 2,38 | 2,00 |
| Relazioni con etichetta | 100% | 100% | 100% | 100% | 100% | 100% | 100% |
| Voci con «oltre» | 60% | 52% | 59% | 57% | 69% | 56% | 72% |
| «Oltre», mediana (parole) | 118 | 198 | 145 | 141 | 135 | 164 | 126 |
| Voci con scheda inversa | 48% | 64% | 46% | 42% | 37% | 42% | 39% |
| Voci secondarie (`programma.json`) | 160 | 119 | 151 | 104 | 79 | 108 | 187 |
| Voci con almeno una domanda | 100% | 99% | 98% | 98% | 99% | 97% | 100% |
| Voci citate in una lezione | 100% | 100% | 100% | 99% | 100% | 100% | 100% |
| Eventi pubblicati (nei file) | 253 (308) | 179 (245) | 178 (237) | 63 (78) | 96 (101) | 76 (80) | 365 (400) |
| Eventi pubblicati per unità | 9,0 | 6,6 | 11,1 | 4,5 | 6,0 | 3,8 | 15,2 |
| Descrizione dell'evento, mediana | 29 | 36 | 31 | 36 | 34 | 37 | 27 |
| Tracce d'esame (docenti) | 30 (Torre) | 61 (Lobuono, Pennasilico) | 39 (Starace) | 21 (Incampo, Cotta) | — | — | 56 (Mastroberti) |
| Domande con `esame` | 31 | 62 | 43 | 21 | 0 | 0 | 63 |
| Norme | Costituzione, 157 art. | Codice civile, 3.187 art. | — | — | — | — | — |
| Schemi del Quadro | 4 | 8 | 1 | 6 | 0 | 9 | 0 |

Tipi di voce: nel diritto positivo dominano `istituto` e `concetto` (Privato: 339 istituti, 156 concetti, nessuna
persona; Costituzionale: 311 concetti, 126 istituti, 83 organi, 74 procedure, 52 fonti, 34 norme).

### Domande

| | Costituz. | Privato | Romano | Fil. A-L | Fil. M-Z | Fil. SSG | Storia it. |
|---|---|---|---|---|---|---|---|
| Domande scritte | 2.675 | 1.995 | 1.706 | 1.061 | 1.126 | 1.421 | 1.321 |
| … messe da parte (`facoltative`) | 1.306 (49%) | 821 (41%) | 543 (32%) | 336 (32%) | 441 (39%) | 529 (37%) | 502 (38%) |
| **Nel ripasso** | 1.369 | 1.174 | 1.163 | 725 | 685 | 892 | 819 |
| … di cui essenziali | 471 | 398 | 400 | 240 | 256 | 321 | 250 |
| Scritte per lezione (media) | 23,1 | 20,4 | 16,6 | 16,8 | 19,4 | 18,5 | 19,1 |
| **Nel ripasso per lezione** (media / min) | 11,8 / 10 | 12,0 / 11 | 11,3 / 10 | 11,5 / 10 | 11,8 / 11 | 11,6 / 9 | 11,9 / 9 |
| Essenziali per lezione | 4,1 | 4,1 | 3,9 | 3,8 | 4,4 | 4,2 | 3,6 |
| Con `pagine` / con `concetti` | 100% / 99% | 100% / 100% | 100% / 99% | 100% / 98% | 100% / 100% | 100% / 93% | 100% / 100% |
| Vero/falso falsi | 51% | 54% | 52% | 50% | 51% | 51% | 52% |
| Multiple con la giusta più lunga | 12% | 16% | 15% | 20% | 15% | 23% | 9% |
| Livello base / medio / avanzato | 33/51/16 | 31/56/13 | 33/51/16 | 31/49/20 | 28/53/18 | 24/64/12 | 29/63/8 |

Per tipo, **per lezione** (scritte → rimaste nel ripasso):

| Tipo | Costituz. | Privato | Romano | Fil. A-L | Fil. M-Z | Fil. SSG | Storia it. |
|---|---|---|---|---|---|---|---|
| flashcard | 8,7 → 6,9 | 5,0 → 4,7 | 6,2 → 5,9 | 6,6 → 6,1 | 6,7 → 6,1 | 6,0 → 5,3 | 6,9 → 5,9 |
| multipla | 4,6 → 1,4 | 5,9 → 3,3 | 3,8 → 1,7 | 3,5 → 2,1 | 4,0 → 2,1 | 4,8 → 2,2 | 4,2 → 1,5 |
| verofalso | 4,6 → 1,7 | 4,4 → 1,7 | 3,2 → 1,9 | 3,1 → 1,6 | 3,6 → 1,4 | 3,9 → 2,2 | 3,7 → 1,9 |
| completa | 2,0 → 0,1 | 2,1 → 0,1 | 1,7 → 0,3 | 1,6 → 0,3 | 2,0 → 0,2 | 1,7 → 0,2 | 1,8 → 0,4 |
| aperta | 1,9 → 1,5 | 2,2 → 2,1 | 1,0 → 1,0 | 1,1 → 1,1 | 1,9 → 1,6 | 1,3 → 1,2 | 1,5 → 1,4 |
| ordina | 0,5 → 0,1 | 0,3 → 0,0 | 0,4 → 0,3 | 0,5 → 0,1 | 0,5 → 0,1 | 0,3 → 0,2 | 0,5 → 0,3 |
| abbina | 0,8 → 0,2 | 0,4 → 0,1 | 0,3 → 0,2 | 0,4 → 0,2 | 0,6 → 0,3 | 0,3 → 0,3 | 0,6 → 0,4 |

Lettura: lo sfoltimento ha tenuto quasi tutte le **flashcard e le aperte** (ragionano sul concetto) e ha messo da
parte due terzi di **multiple e vero/falso** e quasi tutte le **completa** (dettagli, lacune ovvie). È lì che si può
scrivere meno senza perdere nulla.

Lunghezze mediane, in parole, delle domande **nel ripasso** (cioè dopo le rassegne «domande 2» e «risposte»):

| | Costituz. | Privato | Romano | Fil. A-L | Fil. M-Z | Fil. SSG | Storia it. |
|---|---|---|---|---|---|---|---|
| Flashcard: domanda | 17 | 15 | 18 | 19 | 19 | 19 | 19 |
| Flashcard: risposta (10° percentile) | 48 (34) | 55 (39) | 48 (37) | 52 (40) | 51 (37) | 52 (39) | 46 (33) |
| Multipla: domanda | 18 | 22 | 18 | 18 | 18 | 19 | 19 |
| Multipla: ogni opzione | 8 | 8 | 8 | 12 | 10 | 8 | 7 |
| Multipla: spiegazione | 46 | 42 | 40 | 48 | 41 | 41 | 40 |
| Vero/falso: affermazione | 18 | 20 | 20 | 19 | 21 | 20 | 20 |
| Vero/falso: spiegazione | 36 | 35 | 35 | 36 | 34 | 38 | 32 |
| Completa: testo / spiegazione | 34 / 36 | 26 / 29 | 32 / 36 | 32 / 37 | 34 / 32 | 24 / 30 | 29 / 29 |
| Aperta: domanda | 19 | 19 | 21 | 23 | 20 | 22 | 22 |
| Aperta: traccia (10° percentile) | 166 (141) | 207 (166) | 145 (123) | 163 (142) | 142 (120) | 143 (115) | 142 (120) |
| Aperta: punti / parole per punto | 5 / 12 | 5 / 13 | 5 / 13 | 5 / 12 | 5 / 13 | 5 / 11 | 5 / 13 |
| Ordina: consegna / elementi | 18 / 5 | 24 / 5 | 20 / 5 | 22 / 5 | 20 / 4 | 21 / 4 | 19 / 6 |
| Abbina: consegna / coppie | 18 / 5 | 18 / 5 | 16 / 5 | 19 / 5 | 18 / 5 | 18 / 5 | 15 / 5 |

Le facoltative sono un po' più corte (risposta di flashcard 35–45 parole): la barra si prende dal ripasso.

### La barra per le materie nuove

Riferimento: Diritto privato e Costituzionale per il diritto positivo; Romano per le materie storiche.

| Misura | Barra (minimo per materia) | 1° anno |
|---|---|---|
| Lezione | 2–6 pagine, tutte le pagine coperte senza buchi | mediana 3 |
| Sintesi per lezione | mediana ≥ 850 parole; nessuna sotto 550 | 784–1.046 (Storia 580) |
| Sintesi rispetto alla fonte | ≥ 0,65 delle parole della fonte; ≥ 350 parole per pagina «normale» (500–600 parole) | 0,65–0,83; 316–456 |
| Struttura della sintesi | ≥ 4 titoletti `###`; tabella in ≥ 80% delle lezioni; articoli citati «art. N sigla» | 4,8–7,1; 73–100% |
| Collegamenti nella sintesi | ≥ 2 ogni 100 parole (prima menzione di ogni voce nella lezione) | 1,74–3,01 |
| `puntiChiave` / `memoria` | 6–9 / 5–8 per lezione | 7–9 / 5–7 |
| Voci | 5–7 per lezione (2–3 per pagina); 100% citate in una lezione e con una domanda | 5,2–7,5 |
| Definizione | mediana ≥ 80 parole (diritto positivo ≥ 90); nessuna sotto 40; `breve` ≤ 140 caratteri | 63–114; 0–2% |
| Relazioni | ≥ 2,2 per voce, 100% con etichetta, `collegato` solo come ultima risorsa | 2,0–2,66 |
| «Oltre» | ≥ 55% delle voci, 100–200 parole, `daSapere` 2–5 righe | 52–72%, 118–198 |
| Schede inverse | ≥ 40% delle voci (≥ 50% nel diritto positivo) | 37–64% |
| Eventi | ogni data che conta (codici, riforme, sentenze guida, trattati): 5–9 per unità nel diritto positivo; descrizione ≥ 25 parole | 3,8–15,2; 27–37 |
| Mappa | 5 livelli, 50–90 nodi, ogni voce importante raggiungibile | 40–94 |
| Tracce d'esame | 100% collegate a lezione, voci e una `aperta` con `esame` | 100% |
| `noteRedazione` | in ogni unità | 100% |

**Domande: meno, non più povere.** Nel 1° anno si sono scritte 17–23 domande per lezione per tenerne 11–12 nel
ripasso. Proposta per le materie nuove: **scrivere 13–15 domande per lezione, tutte da ripasso**
(circa il 25–30% in meno del 1° anno), senza riempitivi da mettere poi da parte.

| Tipo | Per lezione (nuove) | Minimo del validatore | Lunghezza minima da rispettare |
|---|---|---|---|
| flashcard | 5–6 | 4 | domanda 12–35 parole; risposta **mediana ≥ 48, mai sotto 30**, con il perché o la conseguenza |
| multipla | 2–3 | 2 | 4 opzioni della stessa categoria e lunghezza (± 30%), 6–12 parole l'una; spiegazione ≥ 35 parole |
| verofalso | 2–3 | 2 | affermazione 15–25 parole; spiegazione ≥ 30 parole; metà vere |
| completa | 1 | 1 | frase di 25–35 parole, lacuna su un termine tecnico; spiegazione ≥ 25 parole |
| aperta | 2 (1 dove la lezione è breve), più una per ogni traccia d'esame | 1 | domanda in stile orale 15–25 parole; traccia **mediana ≥ 160, mai sotto 120**; 4–6 punti di 10–14 parole con `chiavi` |
| ordina / abbina | per unità: 1–2 `ordina` e 2 `abbina` | 1 e 1 | consegna ≥ 12 parole che dice che cosa e in quale ambito; 4–7 elementi, 4–6 coppie |
| **Totale** | **13–15 per lezione** (mai sotto 12) | 10 | |

- `programma.json` fin dall'inizio: **4–5 `essenziali` per lezione** (definizione e struttura degli istituti, distinzioni
  classiche, evoluzioni, le domande delle tracce); `facoltative` al massimo 2–3 per lezione (citazioni testuali, numeri
  di articolo fini a se stessi, dati bibliografici); nel ripasso restano **≥ 11 domande per lezione**, come nel 1° anno.
- Livelli: circa 30% base, 50–55% medio, 15–20% avanzato.
- Per unità: vero/falso falsi tra il 40 e il 60%; la risposta giusta delle multiple è la più lunga in non più del 40%
  dei casi (1° anno: 9–23%) e varia posizione.
- Ogni domanda ha `lezione`, `pagine`, `concetti`.

---

## 3. Esempi da usare come modello

Tutti da **Diritto privato, unità 7** (`Diritto Privato/05 - Contenuti/u07.json`, lezione `u07-l1` «Prescrizione e
decadenza», pp. 42–45, 1.569 parole di sintesi). Leggerla per intero prima di scrivere; per una materia storica il
modello è `Diritto Romano /05 - Contenuti/u03.json`, per un'unità scritta da zero `Filosofia del Diritto MZ/05 - Contenuti/u01.json`.

### 3.1 Una lezione

Inizio della sintesi:

```markdown
### La prescrizione: nozione, fondamento, inderogabilità
La [[prescrizione]] estintiva è la perdita di un diritto causata dall'**inerzia del titolare**, che non lo esercita
per il tempo fissato dalla legge (art. 2934 c.c.) o, per i [[diritti-reali|diritti reali]] minori, non ne fa uso
(artt. 954, 970, 1014 e 1073 c.c.). Il fondamento è la **certezza dei rapporti**: se un diritto resta a lungo
inattivo, gli altri credono ragionevolmente che non esista più o che il titolare vi abbia rinunciato, e l'ordinamento
protegge questo affidamento.

Le regole sono di **ordine pubblico**:
- è **nullo** ogni patto che modifichi la disciplina legale, allungando o accorciando i termini (art. 2936 c.c.);
- non si può **rinunciare** alla prescrizione **prima che sia compiuta** (art. 2937 c.c.): altrimenti il contraente
  più forte inserirebbe la rinuncia in ogni modulo e la prescrizione non opererebbe mai.
```

Che cosa la rende buona:
- ogni regola ha il suo **articolo** e il suo **perché** (la *ratio*: «altrimenti il contraente più forte…»);
- **esempi concreti** («un mese dal 31 gennaio scade il 28 febbraio»), non solo enunciati;
- link alla prima menzione, grassetto solo sui termini che si chiedono, elenchi per le regole parallele, tabella per
  il confronto prescrizione/decadenza più avanti nella lezione;
- i **rimandi** usano numero d'unità e titolo («unità 11, *Il possesso e l'usucapione*»), mai l'id del file;
- gli **aggiornamenti** sono dentro il testo (sospensione tra parti dell'unione civile, l. 76/2016) e spiegati in
  `noteRedazione` con la fonte («p. 43: per l'assicurazione la dispensa indica un anno; dal d.l. 134/2008 … l'art.
  2952 c.c. prevede due anni…»); dove le fonti divergono lo dice («sul pagamento fatto ignorando la prescrizione le
  fonti divergono: …»);
- `puntiChiave`: frasi da dire all'orale («Sospensione: il tempo già trascorso si conserva; interruzione: ricomincia
  da capo.»); `memoria`: `{ "voce": "art. 2946 c.c.", "dettaglio": "prescrizione ordinaria di dieci anni" }`.

`note` dell'unità, quando serve (da privato, unità 13): «Delegazione, espromissione e accollo si distinguono per chi
prende l'iniziativa e con chi si accorda il terzo; in tutte il vecchio debitore resta obbligato, salvo liberazione
espressa del creditore.» Una confusione tipica, detta in una frase: niente pagine, niente refusi, niente «gli appunti».

### 3.2 Una voce di glossario con «oltre», scheda inversa, relazioni

```jsonc
{ "id": "prescrizione", "nome": "Prescrizione", "tipo": "istituto", "alias": ["prescrizione estintiva"],
  "breve": "Estinzione di un diritto perché il titolare non lo esercita per il tempo stabilito dalla legge.",
  "definizione": "Istituto per cui un diritto si estingue quando il titolare non lo esercita, o non ne usa, per il tempo determinato dalla legge (art. 2934 c.c.): è detta **estintiva** per distinguerla dall'usucapione (prescrizione acquisitiva). Il fondamento è la **certezza dei rapporti**: […] È di ordine pubblico: le parti non possono rinunciarvi in anticipo né modificarne i termini (art. 2936 c.c.), ma possono rinunciarvi dopo che è compiuta. Decorre da quando il diritto può essere fatto valere; il termine ordinario è di **dieci anni** (art. 2946 c.c.), con molte prescrizioni brevi. Sono imprescrittibili i diritti indisponibili, la proprietà, la petizione di eredità e l'azione di nullità.",
  "pagine": [42, 43] }
```

`oltre-10.json` (152 parole): non ripete la definizione, aggiunge ciò che un docente chiede in più.

```jsonc
{ "id": "prescrizione",
  "oltre": "La prescrizione non premia il debitore: serve alla **certezza dei rapporti**. […]\n\nTre regole che agli esami si confondono. Il termine decorre dal giorno in cui il diritto **può essere fatto valere** (art. 2935 c.c.) […]. Il giudice **non può rilevarla d'ufficio**: deve eccepirla la parte (art. 2938 c.c.). E chi paga un debito prescritto **non può farsi restituire** quanto ha pagato (art. 2940 c.c.) […]. La decadenza segue regole opposte: non si sospende né si interrompe, e nelle materie indisponibili è rilevata d'ufficio.",
  "daSapere": ["Art. 2935 c.c.: decorre da quando il diritto può essere fatto valere",
               "Non rilevabile d'ufficio (art. 2938 c.c.)",
               "Pagamento del debito prescritto: irripetibile (art. 2940 c.c.)"] }
```

Scheda inversa (non contiene «prescrizione» né l'alias): «Estinzione del diritto per il mancato esercizio da parte
del titolare durante il periodo stabilito dalla legge.»

Relazioni, ognuna una frase vera: `interruzione-della-prescrizione —fa ripartire da capo la→ prescrizione`;
`decadenza —si distingue dalla→ prescrizione` (`contrasta`); `prescrizione —lascia del debito solo un'→ obbligazione-naturale`.

Evento: `{ "id": "ev-cad", "anno": 2005, "data": "7 marzo 2005", "titolo": "Codice dell'amministrazione digitale",
"descrizione": "Il d.lgs. 82/2005 disciplina il documento informatico e le firme elettroniche: il documento con firma
digitale, qualificata o avanzata ha l'efficacia probatoria della scrittura privata (art. 2702 c.c.).", "tipo":
"codificazione", "concetti": ["scrittura-privata", "prova-legale"], "pagine": [48, 48] }`.

Nodo di mappa: `{ "testo": "Sospensione", "nota": "inerzia giustificata: il tempo trascorso si somma (artt. 2941–2942)",
"concetto": "sospensione-della-prescrizione" }` — un nodo, una voce, la regola nella nota.

### 3.3 Una domanda per tipo

**Flashcard** (`u07-q001`, essenziale): chiede due cose legate (che cos'è + fondamento) e la risposta le copre entrambe.

> D: «Che cos'è la prescrizione estintiva nel diritto civile e su quale fondamento si regge?»
> R: «È la perdita di un diritto per l'inerzia del titolare, che non lo esercita (o, per i diritti reali minori, non
> ne fa uso) per il tempo fissato dalla legge (art. 2934 c.c.). Il fondamento è la certezza dei rapporti: un diritto a
> lungo inattivo fa credere agli altri che non esista più o che il titolare vi abbia rinunciato, e l'ordinamento
> protegge questo affidamento.»

**Multipla** (`u07-q005`): la domanda si capisce da sola (definisce la decadenza in mezza riga), le quattro opzioni
sono dello stesso genere e della stessa lunghezza, la spiegazione dice anche perché l'ultima è sbagliata.

> D: «A differenza della prescrizione, quale regola vale per la decadenza, cioè la perdita di un diritto per non aver
> compiuto un atto entro un termine perentorio?»
> Opzioni: «Si interrompe con una lettera di diffida» · «Si sospende tra coniugi, come la prescrizione» ·
> **«Di regola non si sospende né si interrompe»** · «Può essere stabilita soltanto dalla legge»
> Spiegazione: «Art. 2964 c.c.: alla decadenza non si applicano l'interruzione né, salvo diversa disposizione, la
> sospensione; conta solo il mancato compimento dell'atto entro il termine perentorio. Il termine può essere fissato
> anche dal giudice o dal contratto.»

**Vero/falso** (`u07-q007`, essenziale): falso per una ragione istruttiva, senza «sempre/mai» a fare da indizio.

> «Le parti possono accordarsi in anticipo per rinunciare alla prescrizione o per allungarne i termini.» — Falso.
> «La disciplina della prescrizione è di ordine pubblico: è nullo ogni patto che ne modifichi i termini (art. 2936
> c.c.) e non si può rinunciare prima che sia compiuta (art. 2937 c.c.). La rinuncia è ammessa solo dopo.»

**Completa** (`u07-q019`): la frase determina la lacuna; la spiegazione aggiunge l'effetto.

> «Quando il debitore non paga una somma di denaro, l'espropriazione forzata comincia con il {{pignoramento}}, che
> vincola il bene, e si conclude con la vendita giudiziale e la distribuzione del ricavato ai {{creditori}}.»
> Spiegazione: «Art. 2910 c.c.: i beni del debitore sono venduti dall'autorità giudiziaria per pagare i creditori con
> il ricavato. Il pignoramento apre la procedura e vincola il bene: gli atti di disposizione successivi non hanno
> effetto verso i creditori (art. 2913 c.c.).»
> (La seconda lacuna, «creditori», è del genere «ovvio» che la rassegna ha criticato: meglio una sola lacuna tecnica.)

**Ordina** (`u01-q031`): la consegna dice che cosa e in che verso; la spiegazione motiva ogni gradino.

> «Metti in ordine le fonti del diritto italiano secondo la gerarchia, dalla più alta alla più bassa.» → Costituzione
> e leggi costituzionali · Regolamenti dell'Unione europea · Legge ordinaria e atti con forza di legge · Regolamenti
> del Governo · Consuetudine. (Nelle `ordina` cronologiche le voci hanno la forma «Nome (data)».)

**Abbina** (`u03-q022`): l'ambito è nella consegna, nessuna coppia ha due soluzioni.

> «Situazioni giuridiche soggettive: abbina ogni situazione passiva alla situazione attiva (o all'interesse) a cui
> corrisponde.» → Dovere di astensione ↔ diritto assoluto · Obbligo ↔ diritto di credito · Soggezione ↔ diritto
> potestativo · Onere ↔ interesse dello stesso soggetto.

### 3.4 Una traccia d'esame collegata

`esame.json`:

```json
{ "id": "esame-lobuono-13", "fonte": "lobuono", "testo": "Prescrizione e decadenza",
  "lezioni": ["u07-l1"], "concetti": ["prescrizione", "decadenza"] }
```

La domanda aperta che la copre (`u07-q010`, `"esame": ["lobuono", "pennasilico"]`: vale anche per la traccia
`esame-pennasilico-12` «La prescrizione»):

> D: «Metta a confronto prescrizione e decadenza: nozione, fondamento, fonte dei termini, sospensione e interruzione,
> modi per evitarle.»
> Traccia (284 parole, tre capoversi: che cosa hanno in comune · la prescrizione · la decadenza), con gli
> articoli e i termini: «… Il termine **ordinario** è di **dieci anni** (art. 2946); … È di **ordine pubblico**:
> nullo il patto che modifica i termini (art. 2936), vietata la rinuncia preventiva (art. 2937) … La **decadenza**
> impone di compiere un atto entro un **termine perentorio**, fissato dalla legge, dal giudice o dal contratto … Impedita
> la decadenza, il diritto resta soggetto alla prescrizione (art. 2967).»
> Punti (6), ciascuno una frase verificabile con le sue chiavi:
> `{ "testo": "La prescrizione è di ordine pubblico: nulli i patti sui termini, vietata la rinuncia preventiva", "chiavi": ["2936", "2937", "rinunci"] }`

Il testo della traccia resta quello del PDF («Prescrizione e decadenza»); la `domanda` della scheda è in stile orale,
con il verbo e l'elenco di ciò che ci si aspetta. La sintesi della lezione deve bastare per rispondere.

---

## 4. Checklist per chi scrive (regole imparate nelle fasi di revisione)

**Fedeltà e fatti**
- [ ] Mai inventare. Ogni fatto sta nella fonte o è certissimo e da manuale; un dubbio va in `noteRedazione` e nel
      resoconto, non nel testo. Nessuna citazione tra «» che non sia letterale; nessuna sentenza, data o numero di
      legge «a memoria».
- [ ] Errori della fonte (date, nomi, articoli): corretti nella sintesi e annotati in `noteRedazione` («p. 23: …»).
- [ ] **Aggiornamenti normativi verificati**: se la fonte descrive una disciplina superata, la sintesi dice com'è oggi;
      `note` lo dice in breve («Aggiornato: …»); `noteRedazione` dice che cosa è cambiato, quando e con quale atto.
      Verifica su Normattiva, Gazzetta, sito della Corte: la fase «dubbi» ha corretto 444 punti su 780 controllati,
      soprattutto soglie, competenze, date e numeri di sentenze scritti a memoria. Dove le fonti divergono: le due
      letture nel testo o in `noteRedazione`, con la fonte.
- [ ] Testi di legge (norme.json, citazioni di articoli) solo da fonte ufficiale.

**Sintesi**
- [ ] Deve bastare per ripetere senza riaprire il libro: tutto ciò che può essere chiesto c'è, con ragionamento,
      *ratio* ed esempi; non telegrafica. Lunghezze della barra (§ 2).
- [ ] `###` per ogni tema, tabelle per le distinzioni, grassetto sui termini chiave, latino e lingue straniere in
      corsivo con traduzione alla prima occorrenza.
- [ ] `[[id|testo]]` alla prima menzione di ogni voce nella lezione, verso la voce giusta.
- [ ] Articoli nella forma «art. 1321 c.c.», «artt. 13, 14 e 15 Cost.», «artt. 92–94»: diventano collegamenti da soli.
- [ ] Rimandi interni con numero d'unità visibile (`ordine`) e titolo; mai `u07`, `u07-l2`, «capitolo N», «come visto».
- [ ] Niente «il prof», «a lezione», «gli appunti dicono», nomi di chi ha scritto o scaricato gli appunti. Nelle
      materie d'autore: «Per X…», mai «il testo», «il corso».
- [ ] **Secoli sempre con l'era**: «XIX secolo d.C.» (ovunque: sintesi, voci, domande, eventi). `check-domande` lo pretende.

**Voci, relazioni, mappa, eventi**
- [ ] Id: kebab-case dal nome italiano canonico, senza accenti né articoli; persone `nome-cognome`; latino resta latino.
      **Prima di creare un id, cercarlo** (ID CANONICI di CONTENUTI.md, elenco degli id esistenti del coordinatore,
      altre unità della materia): stesso concetto = stesso id, concetti diversi = id diversi (casi reali: `podesta`
      comunale e fascista, `bill-of-rights` inglese e americano). Stesso `nome` e `tipo` in tutte le unità.
- [ ] Alias che non coincidano con il nome di un'altra voce.
- [ ] Definizione ≥ 60 parole che comincia dicendo che cos'è la voce (mai «Citato…», «Negli appunti…»); persone con
      `premessa` in `glossario.json`.
- [ ] Ogni voce in `concetti` di almeno una lezione e con almeno una domanda.
- [ ] Relazioni: etichetta sempre (verbo breve), frase vera nel verso giusto, tipo specifico, una per coppia.
- [ ] Mappa: un nodo una cosa, una voce un nodo; l'etichetta parla della voce che apre; etichette ≤ 45 caratteri.
- [ ] Eventi: solo date certe, `anno` intero, `data` leggibile; titolo = fatto e oggetto; descrizione = che cosa è
      successo e perché conta; uno per fatto (niente doppioni tra unità: `ev-<id della voce>`); le date di contorno
      con `minore: true`. Ogni anno che torna più volte nella sintesi ha il suo evento.

**Domande** (le 13 regole di `piani/fase-domande-2/analisi-contenuti.md`, § 5)
- [ ] Prova: «se la leggo tra un mese, in mezzo a domande di altre materie, so di che cosa si parla e che risposta si
      vuole?». Dentro la domanda: ordinamento e periodo se non è l'Italia di oggi, l'autore se è una tesi, il nome
      pieno dell'istituto, il verbo che dice il compito (che cos'è, perché, come cambia, che differenza c'è).
- [ ] Nessun rimando al materiale («negli appunti», «nel capitolo», «il testo dice», «come visto», «a lezione»),
      nessun numero di pagina nel testo.
- [ ] Un caso si racconta, non si nomina. Un'etichetta del manuale si spiega in mezza frase.
- [ ] Non regalare la risposta: il termine chiesto non sta nella domanda; la lacuna non si legge altrove.
- [ ] **Risposta completa**: copre ogni parte della domanda (quando, per quali casi, come), dà il dato chiave e il
      perché; mai «No.» secco. Spiegazioni di multipla/VF/completa: perché la giusta è giusta e dov'è l'errore delle
      altre; mai solo «Art. 2910 c.c.».
- [ ] Multipla: 4 opzioni, stessa categoria, stessa lunghezza, distrattori = errori tipici (l'istituto vicino), mai
      «tutte le precedenti»; la giusta non è la più lunga né sempre nella stessa posizione.
- [ ] Vero/falso: metà veri; errore in un punto preciso (soggetto, effetto, termine), non in un «mai/sempre».
- [ ] Completa: lacuna su un termine tecnico, una sola soluzione; sinonimi veri come `{{a|b}}`; l'era fuori dalla lacuna.
- [ ] Aperta: stile orale con verbo e ambito («Mi parli di…», «Confronti…»); traccia 120–250 parole; punti = frasi
      brevi verificabili, non etichette di due parole; `chiavi` minuscole (radici, numeri d'articolo).
- [ ] Ordina/abbina: consegna con oggetto e ambito; sequenza univoca; cronologiche come «Nome (data)».
- [ ] Niente dettagli come oggetto della domanda (numeri di libro o frammento, chi presiedeva, soglie minori); niente
      doppioni nella stessa lezione; non due domande in una, salvo che la seconda sia il perché.
- [ ] Ogni traccia del docente → una `aperta` con `esame` nella lezione giusta, e sintesi che basta per l'orale.
- [ ] Ogni risposta verificabile nelle `pagine` indicate.

**Note, lingua, dati personali**
- [ ] `note` = «Da sapere» per chi studia: 1–2 frasi (aggiornamento, confusione frequente, nomi e date da ricordare);
      niente link, pagine, refusi, messaggi per chi sviluppa; altrimenti `null`.
- [ ] `noteRedazione` = tutto il resto (non si vede nell'app): fonti e pagine, correzioni, aggiornamenti con la
      norma, dubbi. Stringa o lista: una forma sola per materia.
- [ ] Italiano pulito, frasi complete, niente frecce né stile da appunti; tutto in italiano (termini stranieri tradotti).
- [ ] Mai email o nomi di chi ha caricato o scaricato un file; i PDF con quei dati non si pubblicano e non si citano.
      Chi ha scritto il materiale (autore, docente) si cita se è noto; il docente in `esame.json` con nome e cognome,
      senza «prof.».
- [ ] Fonti web negli «oltre» solo se davvero aperte e lette.

**Id e lavoro in parallelo**
- [ ] Una volta pubblicati, gli id di unità, lezioni, domande, voci ed eventi **non cambiano più** (i progressi di chi
      studia dipendono da loro): sceglierli bene adesso. Domande `uNN-q001…` progressive, lezioni `uNN-l1…`.
- [ ] Ogni subagente tocca solo i suoi file; niente `sync`, `build`, git, `corsi.ts`, server: li fa il coordinatore.
      File di servizio fuori da `05 - Contenuti/` (in `piani/fase-anni/…`).
- [ ] JSON valido; `validate-content` a zero errori su ogni file prima di consegnare; resoconto con numeri, tracce
      coperte, id riusati, errori corretti nella fonte, dubbi aperti.

---

## 5. Controlli automatici e ordine in cui farli girare

Node: `export PATH=/opt/homebrew/bin:$PATH` (arm64). Python: `/usr/bin/python3`.

**Chi scrive (per ogni file, prima di consegnare)**

1. `node studio/scripts/validate-content.mjs "<Materia>/05 - Contenuti/uNN.json"` → **0 errori**. Errori: struttura,
   id duplicati o non kebab-case, tipi non validi, id citati e non definiti, campi mancanti per tipo di domanda.
   Avvisi da portare a zero in una materia nuova: sintesi corta (< 140 parole per pagina), lezione oltre 7 pagine,
   pagine non coperte, meno di 3 `puntiChiave`, poche domande (minimi 4 FL, 2 MU, 2 VF, 1 CO, 1 AP per lezione),
   nessun `ordina`/`abbina`, mappa con meno di 3 livelli, etichette lunghe. Gli avvisi su id definiti da un altro
   gruppo si elencano nel resoconto.
2. Stesso comando su `oltre-NN.json` (id esistenti, 40–320 parole, collegamenti con etichetta, URL validi) e su
   `esame.json` (fonti, corsi, lezioni e voci esistenti; **errore** se una traccia non ha la sua `aperta`).
3. Se si scrive un testo IURIS: `/usr/bin/python3 piani/strumenti/controlla-iuris.py "<file>" --fonte=…` (sequenze
   copiate, anni e articoli della fonte assenti).
4. Facoltativo: `piani/strumenti/unita.py` per generare il JSON da un sorgente compatto; `pagine.py` per leggere un
   intervallo di pagine della fonte.

Il validatore **non** misura la barra del § 2 (lunghezza di risposte e definizioni, collegamenti, equilibrio dei
vero/falso): va controllata con uno script di misure come quello di questa analisi, per unità, prima di accettare il lavoro.

**Coordinatore (a materia integrata)**

5. Id uniformi tra i gruppi: stesso concetto con id diversi, stesso id per concetti diversi, eventi doppi, `nome` e
   `tipo` coerenti (è stato il grosso dell'integrazione di Storia del diritto italiano: `piani/fase-italiano/integrazione.md`).
6. `cd studio && node scripts/sync-content.mjs`: statistiche, id citati e non definiti (`mancanti` deve essere 0),
   controllo di `schede-inverse.json` (30–500 caratteri, niente termine o alias nel testo, niente doppioni),
   `glossario.json`, `programma.json` (id inesistenti, domande d'esame tra le facoltative → si ferma), tracce senza domanda.
7. `/usr/bin/python3 piani/strumenti/collega-voci.py "<Materia>"` (senza `--scrivi` dice quanti collegamenti
   mancano nelle sintesi; con `--scrivi` li aggiunge).
8. Rassegne di `piani/strumenti/` usate come **verifica** (leggono `corso.json`, quindi dopo il sync; le liste
   `MATERIE` dentro `rassegna-domande-2.mjs` e `rassegna-risposte.mjs` elencano solo le sette materie del 1° anno e
   vanno estese per `lotti` e `applica`):
   - `rassegna-risposte.mjs mostra "<Cartella>" uNN` e `rassegna-domande-2.mjs mostra …`: stampano sintesi e domande
     con i difetti trovati a macchina (rimandi al materiale, secolo senza era, giusta più lunga di 1,3 volte, domanda
     che chiede più cose, risposta o spiegazione corta); in `verifica`: multiple con la giusta più lunga ≤ 40%,
     vero/falso falsi tra 40 e 60%, aperte con 3–6 punti e traccia ≥ 60 parole, 4 opzioni, 4–7 elementi, 4–6 coppie;
   - `rassegna-domande.mjs mostra|verifica|unisci <slug> uNN`: scelta di facoltative, voci e date secondarie →
     `programma.json`;
   - `rassegna-mappe.mjs mostra|cerca|verifica "<Cartella>" uNN`: un nodo una voce, etichette, verso e tipo delle relazioni.
9. `node scripts/check-domande.mjs` (in `npm run check:review`): era dopo i secoli in ogni campo, `ordina` senza date
   nude, schede di glossario («Chi era…?» solo per le persone, risposta che dice che cos'è la voce, ≥ 40 caratteri),
   completamenti la cui soluzione è accettata, spiegazione dei vero/falso coerente, tracce d'esame complete, errori
   già corretti che ricompaiono.
10. `corsi.ts`, `.gitignore`, attese di `check-corsi.mjs`, `check-review-plan.mjs`, `check-estrazione-letture.mjs`,
    `check-originali.mjs`; `node scripts/gruppi-cronologia.mjs` (fissa i gruppi delle schede «Ordina» della cronologia:
    `cronologia-gruppi.json` va committato con i contenuti).
11. `npm run build` e `npm run check:build` (tour, build, grafo, cronologia, review, originali, backup, letture,
    responsive su 11 dispositivi, mappa, navigazione, cerca). Prove nel browser solo sulla porta 7101.
12. Dopo il primo commit della materia: `node piani/strumenti/controlla-id.mjs` a ogni modifica successiva (nessun id,
    tipo o lezione cambiato rispetto a `HEAD`). `raccogli-dubbi.mjs` raccoglie i dubbi dei resoconti per il giro di
    verifica dei fatti.
