# Notte del 15–16 dicembre 2026: stato del coordinatore

File di ripresa per il coordinatore (Fable): se il contesto viene riassunto, si riparte da qui.

## Istruzioni di Carlo (via libera dato il 15 dicembre, sera)

- Lavorare tutta la notte senza fermarsi; i dubbi grossi si lasciano per la mattina (`piani/fase-anni/dubbi/`).
- Partire dal 2° anno, poi 3°, 4°, 5°, opzionali; stessa qualità del 1° anno (domande un po' meno numerose, mai più
  corte o banali); testo IURIS per ogni materia; codici e leggi presi online (Normattiva).
- Subagenti solo **Opus e Sonnet a impegno medio**: Opus imposta e verifica, Sonnet scrive. Fable solo il coordinatore.
- Interfaccia: restano le tre classi; dentro, le materie divise per anno e opzionali. Trascinamento, «nel mio piano»,
  «già dato» si decidono la mattina.
- Niente commit né push finché Carlo non lo chiede (AGENTS.md). `studio/src/views/Percorso.tsx` non si tocca.

## Che cosa è già fatto

- Analisi (15 resoconti) in `piani/fase-anni/analisi/`; mappa in `piani/fase-anni/mappa.md`.
- App pronta per gli anni (`piani/fase-anni/infrastruttura.md`): tabella `studio/src/data/catalogo-materie.json` con
  le 28 materie nuove come `in-arrivo`; build e check:build verdi prima dell'aggiunta delle righe (dopo: solo
  `check-corsi` rilanciato, verde).
- Brief e cancello: `piani/fase-anni/brief*.md`, `piani/strumenti/cancello.mjs`.

## Come gira una materia

Script: `~/.claude/projects/-Users-carlogalli-Desktop-IURIS/14b1e5b5-7a6b-42d3-a397-e8fad38e03ca/workflows/scripts/iuris-materia-wf_131f0264-53e.js`
(Workflow con `scriptPath` e `args` = slug, cartella, nome, breve, colore, anno, paralleli, scheda). Stadi: piano
(Opus) → primo blocco di prova → gli altri blocchi in parallelo (scrittura Sonnet → verifica Opus → «oltre» Sonnet) →
chiusura (Opus). Ogni agente lascia il resoconto in `piani/fase-anni/resoconti/` e lo stato in
`<Materia>/00 - Appunti e fonti/lavoro/stato.json`.

Al massimo 4 materie aperte insieme (≈ 20 agenti). Quando una finisce: controllare il risultato (cancello
`--stadio chiusura`, lettura a campione), promuoverla (`stato: "pronta"` nella tabella, `node scripts/sync-content.mjs
--solo <slug>` da `studio/`), poi lanciare la successiva.

## Materie in corso (piani pronti alle 02:10; 62 blocchi, 101 unità, 287 lezioni)

Copia dello script anche in `piani/fase-anni/iuris-materia.workflow.js`. Opzioni aggiunte: `blocchi` (salta il piano),
`senzaChiusura`, `soloChiusura`, `canarino: false`, `consigli`.

| Materia | Blocchi | Run | Stato |
|---|---|---|---|
| Diritto Internazionale | g1–g9 (17 unità) | wf_131f0264-53e (intera, con chiusura) | in corso |
| Diritto Ecclesiastico | g1–g8 (17 unità) | wf_f26bc66d-b92 (intera, con chiusura) | in corso |
| Diritto del Lavoro, parte A | g1–g14 | wf_ac02a355-82a (senza chiusura) | in corso dalle 02:20 |
| Diritto Commerciale 1, parte A | g1–g10 | wf_a5135e21-8c4 (senza chiusura) | in corso dalle 02:20 |
| Diritto del Lavoro, parte B | g15–g27 (u26–u43) | da lanciare quando si liberano posti | — |
| Diritto Commerciale 1, parte B | g11–g18 (u14–u24) | da lanciare quando si liberano posti | — |

Parti B: stessi `args` della parte A ma con `blocchi` = i blocchi della parte B (id, unita, pagine da
`lavoro/piano.json`), `canarino: false`, `senzaChiusura: true` e `consigli` = le avvertenze del verificatore di g1
(campo `consigli` nel risultato della parte A o nel resoconto `…-verifica-g1.md`). Quando A e B sono finite: una run
con `soloChiusura: true` (e `blocchi` = uno qualsiasi, non viene usato).

## Coda (nell'ordine)

2° anno: Inglese Giuridico (appunti Dicosola + «English for Law»; tracce Rizzi; decidere lingua: spiegazioni in
italiano con termini, definizioni e frasi modello in inglese) · Economia Politica (appunti Porcelli; grafici da
descrivere; nessuna traccia).
3° anno: Diritto dell Unione Europea (appunti Damato 224 pp = «RIASSUNTO 223 PAGINE», tracce Damato) · Diritto Penale 1
(Marinucci 119 pp, tracce Bottalico; aggiornare Cartabia, tenuità, messa alla prova) · Diritto Commerciale 2 (ossatura
«CAMPOBASSO FINALE» 253 pp della cartella 2° anno, che ha società e Codice della crisi; confronto Campobasso vol. 2
della cartella 3° anno; tracce Chionna) · Diritto Tributario (Tesauro + singoli tributi + IVA; Uricchio confronto;
tributario digitale solo M-Z; tracce Selicato; riforma 2023–2026) · Diritto Amministrativo 1 (Casetta 232 pp, molto
datato, nessuna traccia) · Diritto dei Mercati Agroalimentari (63 pp, tracce Canfora).
4° anno: Costituzionale Comparato · Civile 1 · Processuale Penale 1 (serve OCR della sbobina, ~12 minuti) ·
Processuale Civile 1 (ossatura Balena vol. II della cartella 5° anno) · Penale 2 · Abilità informatiche (riga già in
tabella, cartella «Abilita Informatiche per Giuristi»).
5° anno: Sociologia · Processuale Penale 2 · Processuale Civile 2 · Civile 2. Opzionali: Ordinamento Giudiziario ·
Canonico · Famiglia · Agrario · Criminologia · Penale del Lavoro. Diritto Amministrativo 2 resta in arrivo (nessun
appunto).

## Lavori paralleli del coordinatore

- **Norme**: un agente Opus scarica le raccolte in `Norme/<id>/` (fase 1). Quando finisce: fase 2 (integrazione
  nell'app: sync, `collegaArticoli` guidata da un registro, rotta `/norme/<id>/<n>`, controllo), ora che
  l'infrastruttura è chiusa. Poi aggiungere `Norme/` alle eccezioni di `.gitignore` se serve.
- **Originali**: per ogni materia chiusa, pubblicazione del testo IURIS (catalogo, `extract-letture.py --solo`,
  `sezioni-letture.mjs --scrivi --solo`, `sync-letture.mjs`, confini, riga in `studio/scripts/attese-originali.json`,
  `originali: true` nella tabella). Una materia alla volta, mai due insieme.
- **Controllo finale**: `cd studio && npm run build && npm run check:build`; aggiornare README, INDICE,
  `piani/stato-qualita.md`; resoconto per Carlo con dubbi raccolti (`node piani/strumenti/raccogli-dubbi.mjs --fase-anni`).

## Dubbi per la mattina (oltre ai file in `dubbi/`)

1. Docenti discordanti tra catalogo e sito: Penale 2 A-L (Bottalico / Mormando), Processuale civile 1 M-Z (Reali /
   Damiani), Abilità informatiche (Lopez / Buonamassa), Ecclesiastico M-Z (corso unico Ventrella nel 2026/27?).
2. PDF fuori dai tre corsi: Organizzazione del lavoro, Saggi di storia del diritto commerciale (corso «già d'Impresa»).
3. Diritto agrario: il file si chiama «agrario dell'UE» ma testo (Germanò) e docente (Genovese) sono di Diritto agrario.
4. Diritto di famiglia: appunti dal Torrente, testo ufficiale Sesta. Criminologia: quale dei due manuali.
5. Diritto amministrativo 2: solo tracce, nessun appunto. Civile 2: parte speciale di 4 pagine per 12 tracce.
6. Nome dell'autrice di alcuni riassunti e sbobine: citarla o no (per ora mai).
7. Commit e push: tutto il lavoro della notte è nel checkout, non committato.
8. Stima: tutto il programma vale circa 2,8 milioni di parole di testo IURIS; in una notte non entra.

## Aggiornamento delle 02:35

Velocità misurata sui primi blocchi: scrittura ≈ 20 minuti, verifica ≈ 10, «oltre» ≈ 8: un blocco (≈ 2 unità) si
chiude in 35–40 minuti. Le verifiche sono vere (controlli in rete, correzioni puntuali: vedi
`resoconti/diritto-internazionale-verifica-g1.md`).

Piani in preparazione (run con `soloPiano: true`; il risultato è in `<Materia>/00 - Appunti e fonti/lavoro/piano.json`):
Inglese Giuridico (wf_b279acf1-c02), Economia Politica (wf_aa394cb8-cce), Diritto dell Unione Europea
(wf_19c2181f-866), Diritto Penale 1 (wf_4aa35229-700). Quando si liberano posti: prima le parti B di Lavoro e
Commerciale 1, poi queste quattro (run con `blocchi` presi dal piano; per una materia intera senza parti basta non
mettere `senzaChiusura`).

Norme: fase 1 fatta (33 atti in `Norme/`, resoconto `resoconti/norme.md`); fase 2 (integrazione nell'app) in corso
dallo stesso agente.

## Aggiornamento delle 02:55

In corso (tutte con cancello verde sul primo blocco):

| Materia | Run | Note |
|---|---|---|
| Diritto Internazionale (g1–g9) | wf_131f0264-53e | intera, con chiusura |
| Diritto Ecclesiastico (g1–g8) | wf_f26bc66d-b92 | intera, con chiusura |
| Diritto del Lavoro A (g1–g14) | wf_ac02a355-82a | senza chiusura |
| Diritto del Lavoro B (g15–g27) | wf_0374d9ce-39a | senza chiusura, lanciata alle 02:50 |
| Diritto Commerciale 1 A (g1–g10) | wf_a5135e21-8c4 | senza chiusura |
| Economia Politica (g1–g5) | wf_0ec167d9-386 | intera, con chiusura (15 unità, 38 lezioni) |
| Inglese Giuridico (g1–g4) | wf_30134d5f-0da | intera, con chiusura (11 unità, 26 lezioni) |

Da lanciare appena una run finisce, in quest'ordine: Commerciale 1 B (g11–g18, `canarino: false`, `senzaChiusura`),
chiusura di Lavoro e di Commerciale 1 (`soloChiusura: true`) quando A e B sono finite, Diritto Penale 1 (piano pronto:
12 blocchi, 15 unità, 39 lezioni; `blocchi` da `lavoro/piano.json`), Diritto dell Unione Europea (piano in corso,
wf_19c2181f-866). I consigli dei verificatori del primo blocco si rileggono dai `journal.jsonl` delle run
(campo `consigli` della riga JSON finale dello stadio verifica).

Altri lavori: subagente Opus sulla barra delle materie (check:navigazione rosso a 720 px con 35 materie in tabella;
resoconto atteso in `resoconti/barra-materie.md`); OCR della sbobina scansionata di procedura penale 1 in sottofondo
(uscita in `_fonti-anni/testo/4-anno/sbobina-proc-penale-azione.txt`).

Dubbio nuovo per la mattina (Penale 1): la dispensa copre i capitoli I–V, IX, XIII–XV del Marinucci-Dolcini; fatto,
antigiuridicità e colpevolezza ci sono solo come quadro (unità 7) e mancano le misure di prevenzione, che M-Z e SSG
hanno in programma. Le 26 tracce di Bottalico (A-L) sono tutte coperte.

## Aggiornamento delle 03:05

- Barra delle materie corretta (resoconto `resoconti/barra-materie.md`): titoletto unico «MATERIE · PRIMO ANNO», due file
  di riquadri che scorrono, icone per area; `check:navigazione` verde. `check:build` è passato in tre tratti, non in
  un'unica esecuzione: va rilanciato intero a macchina scarica (con 30 agenti il Mac, 8 core e 8 GB, arriva a carico
  alto e i controlli Playwright vanno in timeout). Resta aperto: sul telefono una materia «in arrivo» non mostra il nome.
- Norme Fase 2 fatta (resoconto `resoconti/norme.md`).
- Piano di Diritto dell Unione Europea pronto: 21 blocchi, 36 unità, 85 lezioni, 24 tracce (SSG: unità 1–28, da confermare).
- Il server di sviluppo sulla 7101 è acceso (avviato dal subagente della barra).

## Aggiornamento delle 03:12

- Lanciata Commerciale 1 B (g11–g18): wf_d4a8a20a-ff8, senza chiusura.
- OCR della sbobina di procedura penale 1 fatto (171 pagine, 71 mila parole, in `_fonti-anni/testo/4-anno/sbobina-proc-penale-azione.txt`).
- Piani del resto del 3° anno in preparazione (`soloPiano`): Diritto Commerciale 2 (wf_bfbffdc0-5b0), Diritto Tributario
  (wf_cf97759b-f8b), Diritto Amministrativo 1 (wf_faccbb69-836), Diritto dei Mercati Agroalimentari (wf_29694254-667).
- In coda con il piano pronto: Diritto Penale 1 (12 blocchi), Diritto dell Unione Europea (21 blocchi).
- Piano di Diritto Commerciale 2 pronto alle 03:26: 26 blocchi, 31 unità, 86 lezioni, 28 tracce Chionna. In coda dopo Unione europea. Args di lancio: `/usr/bin/python3 piani/fase-anni/args-materia.py "<Cartella>" [da a]`.
- Piano di Diritto dei Mercati Agroalimentari pronto: 5 blocchi, 10 unità, 27 lezioni, 34 tracce Canfora (testo rifatto con OCR; pp. 62–68 = impresa agricola dal Buttaro).

## Aggiornamento delle 03:35

Run in corso: Internazionale wf_131f0264-53e · Ecclesiastico wf_f26bc66d-b92 · Lavoro A wf_ac02a355-82a · Lavoro B
wf_0374d9ce-39a · Commerciale 1 B wf_d4a8a20a-ff8 (la A, wf_a5135e21-8c4, è finita: 10 blocchi verdi) · Economia
wf_0ec167d9-386 · Inglese wf_30134d5f-0da · Penale 1 wf_b71b61dc-6ef (intera, lanciata alle 03:22) · Unione europea
wf_a1ee89ed-d22 (intera, 03:33) · Mercati agroalimentari wf_42c371cc-94e (intera, 03:33) · piani di Tributario
(wf_cf97759b-f8b) e Amministrativo 1 (wf_faccbb69-836).

Da fare quando finiscono: chiusura di Commerciale 1 (`soloChiusura`) dopo la parte B; chiusura di Lavoro dopo A e B;
Commerciale 2 (piano pronto, 26 blocchi: conviene in due parti A g1–g13 / B g14–g26 + chiusura); Tributario e
Amministrativo 1 appena i piani sono pronti. Poi il 4° anno (mappa.md).
Integrazione (promozione + Originali): un solo agente Opus «integratore», una materia alla volta, da lanciare alla
prima chiusura.
- Piano di Diritto Amministrativo 1 pronto: 17 blocchi, 26 unità, 66 lezioni, 36 aggiornamenti, nessuna traccia. I capp. IX–XI del Casetta (giustizia amministrativa, in extra.txt pp. 1001–1078) possono fare da fonte per Diritto Amministrativo 2 insieme alle 41 tracce di Meale: da valutare dopo il 3° anno.
- Piano di Diritto Tributario pronto: 24 blocchi, 45 unità, 108 lezioni, 283 pagine, 59 tracce Selicato; u40–u45 (digitale) solo M-Z; elenco SSG provvisorio.

## Aggiornamento delle 03:40 — tutto il 3° anno è partito

Tutti i piani di 2° e 3° anno sono pronti e le materie sono in scrittura. Run aggiunte alle 03:38 (ognuna comincia
con un solo blocco di prova):

| Materia | Blocchi | Run |
|---|---|---|
| Diritto Commerciale 2, parte A | g1–g13 | wf_457969b7-e2e (senza chiusura) |
| Diritto Tributario, parte A | g1–g12 | wf_e9b6f492-f76 (senza chiusura) |
| Diritto Amministrativo 1 | g1–g17 | wf_31d0264c-5f7 (intera, con chiusura) |

Da lanciare quando il blocco di prova è verificato e ci sono posti: Commerciale 2 B (g14–g26), Tributario B (g13–g24),
entrambe con `canarino: false`, `senzaChiusura: true` e i consigli del verificatore di g1; poi le chiusure.
Istruzioni per l'integrazione di una materia chiusa: `piani/fase-anni/brief-integrazione.md`.
Totale del 3° anno: 105 blocchi (UE 21, Penale 1 12, Commerciale 2 26, Tributario 24, Amministrativo 1 17, Agroalimentari 5).

## Aggiornamento delle 03:48 — prime due materie chiuse

- **Economia Politica CHIUSA** (wf_0ec167d9-386): 15 unità, 38 lezioni, 227 voci, 600 domande, 28 eventi, «oltre» 65%,
  schede inverse 70%, 2,45 relazioni per voce, 110 pagine IURIS; cancello di chiusura verde. In integrazione
  (agente Opus «integratore», brief `brief-integrazione.md`).
- **Diritto Ecclesiastico CHIUSA** (wf_f26bc66d-b92): 17 unità, 46 lezioni, 246 voci, 700 domande, 134 eventi, «oltre»
  65%, schede inverse 68%, 2,6 relazioni per voce, tracce 63/63, 116 pagine IURIS; cancello verde; 118 righe di dubbi.
  Da passare all'integratore dopo Economia.
- Da ricontrollare a campione, per tutte le materie: i fatti del 2025–2026 che gli agenti dichiarano «verificati in
  rete» (es. Ecclesiastico: Legge fondamentale vaticana 31/7/2026, intesa con gli ortodossi romeni l. n. 126/2026).
  Idea: a fine materia un agente Opus rilegge tutte le frasi datate 2025–2026 e le riscontra su fonti ufficiali.
- Piani del 4° anno in preparazione (`soloPiano`): Costituzionale Comparato wf_2926dfa1-db8 · Civile 1 wf_87b2d1bd-d36 ·
  Processuale Penale 1 wf_2966a8c1-f1f · Processuale Civile 1 wf_327be25d-bb9 · Penale 2 wf_2c366609-e19 ·
  Abilità Informatiche wf_41e75934-f46.

## Aggiornamento delle 03:52 — Internazionale chiusa, stadio d3

- **Diritto Internazionale CHIUSA** (wf_131f0264-53e): 17 unità, 59 lezioni, 333 voci, 859 domande, 145 eventi, «oltre»
  67%, schede inverse 68%, 2,48 relazioni per voce, tracce 44/44 (10 tracce senza fonte escluse: Roma I, art. 17,
  parte speciale di Leandro), 158 pagine IURIS; cancello verde.
- Nuovo **stadio d3 «riscontro»** (`brief-riscontro.md`): un agente Opus per materia chiusa riscontra su fonti ufficiali
  i fatti dal 2024 in poi e riduce il file dei dubbi a «Per Carlo (da decidere)» + aperti + chiusi. In corso per
  Ecclesiastico e Internazionale (agenti a parte); Economia è già in integrazione senza questo passaggio (pochi fatti
  recenti: se avanza tempo, farlo dopo). Lo script del workflow ora lo fa da solo dopo la chiusura (opzione
  `senzaRiscontro` per saltarlo): vale per le run lanciate DOPO le 03:52; per le materie già in corso con chiusura
  propria (Inglese, Penale 1, Unione europea, Agroalimentari, Amministrativo 1) va lanciato a mano a fine run.
- Ordine per l'integratore: Economia (in corso) → Ecclesiastico e Internazionale appena il riscontro è finito.

## Aggiornamento delle 04:05

- Riscontro di **Diritto Internazionale** fatto (`resoconti/diritto-internazionale-riscontro.md`): 27 fatti recenti, 23
  confermati, 3 corretti, 1 reso prudente; file dei dubbi da 152 a 61 righe (5 decisioni per Carlo). Pronta per
  l'integratore (dopo Economia).
- Lanciata **Commerciale 2 B** (g14–g26): wf_d4f530c4-95a, senza chiusura.
- Piano di **Diritto Penale 2** pronto: 6 blocchi, 17 unità, 37 lezioni, 79 pagine, 32 tracce Bottalico (manca la parte
  speciale M-Z). In coda per la scrittura (4° anno).
- Riscontro di **Diritto Ecclesiastico** fatto (`resoconti/diritto-ecclesiastico-riscontro.md`): 14 fatti recenti, 12
  confermati (Legge fondamentale vaticana 31 luglio 2026, l. n. 126/2026, d.P.C.M. 10 agosto 2023 sono veri), 1
  corretto (Assemblee di Dio: l. n. 125/2026), più correzioni minori; 30 articoli controllati sulle raccolte; file dei
  dubbi da 169 a 61 righe (6 decisioni per Carlo). Pronta per l'integratore (dopo Economia e Internazionale).

## Aggiornamento delle 04:05 — Economia nell'app

- **Economia Politica è nell'app** (`stato: "pronta"`, `originali: true`; resoconto
  `resoconti/economia-politica-integrazione.md`): build e controlli senza browser pesante passati; prova nel browser
  fatta (PC e telefono). L'integratore ha reso guidati dai dati i controlli che avevano elenchi a mano
  (`check-estrazione-letture`, `check-mappa-personale`) e corretto nell'app: a capo singolo = capoverso nuovo
  (`src/lib/md.ts`), eventi «periodo» senza `annoFine`, etichetta «Prima del <anno>» in cronologia, formule con «<» e
  «>» nella ricerca. `cronologia-gruppi.json` ha gruppi nuovi: va committato con i contenuti.
  Difetti aperti: formule che vanno a capo sul segno; il Percorso dice «pagine di appunti» anche per il testo IURIS
  (`Percorso.tsx` non si tocca: da vedere con Carlo).
- L'integratore (stesso agente) ora fa **Diritto Internazionale** e poi **Diritto Ecclesiastico**.
- Avvertenze dal collaudo aggiunte in `brief.md` § 5 (capoversi con riga vuota, periodi con `annoFine`, formule,
  correzioni dappertutto, sentenze, norme, ricerche in rete): valgono per gli agenti che partono da ora.
- **Lavoro parte A finita** (wf_ac02a355-82a): 14 blocchi verdi. Manca la parte B (wf_0374d9ce-39a), poi la chiusura.
- Piano di **Abilità informatiche** pronto (2 blocchi, 8 unità, 17 lezioni, 24 pagine, 61 quiz; docente da confermare:
  Lopez o Buonamassa) e scrittura lanciata: wf_d2bdfc4a-6e8 (intera, con chiusura e riscontro).
- Scrittura di **Diritto Penale 2** lanciata (6 blocchi, intera, con chiusura e riscontro): wf_c0ab1a59-0dc.

## Aggiornamento delle 04:06 — Inglese chiusa

- **Inglese Giuridico CHIUSA** (wf_30134d5f-0da): 11 unità, 26 lezioni, 233 voci, 390 domande, 75 eventi, «oltre» 68%,
  schede inverse 67%, 2,27 relazioni per voce, tracce 12/12 (due senza fonte nei dubbi), 62 pagine IURIS; cancello verde.
  Riscontro (d3) in corso con un agente a parte (a3e4e33563ac0f9f3); poi integratore.
- Lanciata **Tributario B** (g13–g24): wf_bf90ca8d-5bd, senza chiusura.
- Piano di **Diritto Costituzionale Comparato** arrivato (11 blocchi, 22 unità): scrittura da lanciare alla notifica.
- In corso adesso: Lavoro B, Commerciale 1 B, Penale 1, Unione europea, Agroalimentari, Commerciale 2 A e B,
  Tributario A e B, Amministrativo 1, Abilità informatiche, Penale 2; piani di Civile 1, Proc. penale 1, Proc. civile 1.
- Scrittura di **Costituzionale Comparato** lanciata in due metà senza chiusura: A g1–g6 wf_cfc3f3d2-708 (con blocco di
  prova), B g7–g12 wf_38515a7e-548. Piano: 12 blocchi, 22 unità, 50 lezioni, 368 voci (139 riusate dal 1° anno), 17
  tracce Calamo Specchia, 27 aggiornamenti (10 da verificare), u19–u22 fuori dal programma ufficiale. Poi chiusura
  (`soloChiusura`) a mano.

## Aggiornamento delle 04:15 — piani di 5° anno e opzionali lanciati

- Piani arrivati: **Diritto Civile 1** (10 blocchi, 21 unità, 51 lezioni, 143 pagine, 26 tracce Robles; a Civile 2
  restano i capp. 5, 9, 11, 13, 14 del Gallo) e **Processuale Penale 1** (15 blocchi, 31 unità, 72 lezioni, 199 pagine,
  24 tracce Colamussi; confine con la 2 a p. 200 dello Scalfati; parti speciali non coperte).
- Piani lanciati (`soloPiano`, un agente Opus ciascuno): Sociologia del Diritto wf_72453183-eca, Ordinamento
  Giudiziario wf_75744bac-149, Diritto Canonico wf_d1513e1f-d29, Diritto di Famiglia wf_97c1fc60-20d, Diritto Agrario
  wf_1760b2be-cfe, Criminologia wf_3f0ff479-9ac, Penale del Lavoro wf_467d37ec-a12, Diritto Civile 2 wf_f254f377-cbc,
  Processuale Penale 2 wf_ffbbfa88-b43. Ancora in corso il piano di Processuale Civile 1 (wf_327be25d-bb9); da
  lanciare dopo quello: piano di Processuale Civile 2. Senza appunti: Amministrativo 2 (valutare i capp. IX–XI del
  Casetta in `Diritto Amministrativo 1/…/lavoro/extra.txt`), Istituzioni di diritto romano, Lingua inglese (SSG).
- Carico del Mac alle 04:09: 5,0; memoria libera 61%: nessun problema con ~60 agenti attivi.
- Scritture del 4° anno lanciate (tutte senza chiusura: poi `soloChiusura` a mano):
  **Civile 1** A g1–g5 wf_d6e8b966-42e, B g6–g10 wf_7e5f4327-42d;
  **Processuale Penale 1** A g1–g8 wf_f6206543-f0d, B g9–g15 wf_73cbe5e5-4c9;
  **Processuale Civile 1** A g1–g11 wf_a202e67f-312; B g12–g21 DA LANCIARE (blocchi: g12 u22 132–141, g13 u23–u24
  142–153, g14 u25–u26 154–164, g15 u27–u28 165–176, g16 u29–u30 177–188, g17 u31–u32 189–202, g18 u33–u34 203–214,
  g19 u35 215–222, g20 u36–u37 223–232, g21 u38–u39 233–244) con `canarino: false` e i consigli del verificatore di g1.
- Piano di **Processuale Civile 1**: 21 blocchi, 39 unità, 95 lezioni, 244 pagine, 60 tracce Dalfino; ossatura mista
  (Luiso vol. I per i principi, Balena vol. II per cognizione e impugnazioni); il programma M-Z esclude le impugnazioni.
- Piano di **Processuale Civile 2** lanciato: wf_2836a9fd-e8e.
- Riscontro di **Inglese Giuridico** fatto (`resoconti/inglese-giuridico-riscontro.md`): 24 fatti, nessuno sbagliato, 1
  reso prudente, 1 precisato; tre correzioni d'inglese; dubbi da 51 a 40 righe (7 decisioni per Carlo). In coda
  all'integratore dopo Internazionale ed Ecclesiastico (messaggio già mandato).

## Aggiornamento delle 04:14 — chiusura di Commerciale 1 lanciata

- **Commerciale 1 parte B finita** (wf_d4a8a20a-ff8): 8 blocchi verdi, 24 agenti, 0 errori. Tutti i 18 blocchi sono
  verdi. **Chiusura lanciata** (`soloChiusura`, poi riscontro automatico): wf_559cf59e-4c7.
- Lavoro parte B (wf_0374d9ce-39a): 26 blocchi verificati su 27 alle 04:11; alla notifica lanciare la chiusura con
  `soloChiusura: true` (args: `args-materia.py "Diritto del Lavoro"` + `"soloChiusura": true`).
- **Lavoro parte B finita** (wf_0374d9ce-39a): 13 blocchi verdi, 39 agenti, 0 errori. Tutti i 27 blocchi sono verdi.
  **Chiusura lanciata** (`soloChiusura` con `notaChiusura`: congedi 2026, art. 30 doppio, indennità in u25, eventi
  doppi, due metà parallele; poi riscontro automatico): wf_b85c9282-f1c.
- Nuova opzione dello script: `notaChiusura` (testo del coordinatore aggiunto al prompt della chiusura).
- Piano di **Diritto di Famiglia** pronto (4 blocchi, 7 unità, 26 lezioni, 59 pagine, 21 tracce Costantino; il manuale
  d'esame Sesta non c'è: ossatura = riassunto del Torrente + l. n. 76/2016) e scrittura lanciata, intera con chiusura
  e riscontro: wf_ed0e3439-2fc.

## Aggiornamento delle 04:23 — Amministrativo 2 si può fare; opzionali in scrittura

- **Diritto Amministrativo 2**: il programma di Meale indica il Casetta «dal cap. IX alla fine», che abbiamo
  (`Diritto Amministrativo 1/…/lavoro/extra.txt` pp. 1001–1078, 62 mila parole, fermo al 2012–2014) con le 41 tracce di
  Meale e la raccolta `Norme/cpa`: piano lanciato, wf_9649510b-84e. Da dire a Carlo (la mappa la dava «senza appunti»).
- Piano di **Ordinamento Giudiziario** pronto (12 blocchi, 17 unità, 48 lezioni, 148 pagine, 14 tracce Deluca, 25
  aggiornamenti) e scrittura lanciata in due metà senza chiusura: A g1–g6 wf_163dab62-545, B g7–g12 wf_7a15f776-aef.
- Piano di **Diritto Agrario** pronto (3 blocchi, 7 unità, 18 lezioni, 47 pagine, 12 tracce Genovese; Germanò più
  l'impresa agricola dal Buttaro) e scrittura lanciata intera: wf_1d1daa31-10f.
- Piano di **Processuale Penale 2** pronto (21 blocchi, 26 unità, 70 lezioni, 253 pagine, 7 macro-tracce Colamussi;
  minorile, giudice di pace ed esecuzione costruiti sulle norme; enti fuori programma A-L). Scrittura: A g1–g11
  wf_308841bf-ea1 (senza chiusura); **B g12–g21 DA LANCIARE** quando si liberano posti (blocchi: g12 u17 140–150, g13
  u18 151–163, g14 u19 164–172, g15 u20 173–184, g16 u21 185–199, g17 u22 200–210, g18 u23 211–221, g19 u24 222–232,
  g20 u25 233–240, g21 u26 241–253), `canarino: false`, `senzaChiusura: true`.
- Piano di **Sociologia del Diritto** pronto (9 blocchi, 15 unità, 36 lezioni, 119 pagine, nessuna traccia; manca la
  parte speciale B1 di Pupolizio) e scrittura lanciata intera: wf_67817b41-f59.
- Piano di **Diritto Canonico** pronto (5 blocchi, 13 unità, 31 lezioni, 71 pagine, 9 tracce Ventrella) e scrittura
  lanciata intera: wf_c79990c7-3dd.

## Aggiornamento delle 04:25 — Commerciale 1 chiusa e riscontrata

- **Diritto Commerciale 1 CHIUSA** (wf_559cf59e-4c7, chiusura + riscontro in 11 minuti): 24 unità, 69 lezioni, 399
  voci, 1.023 domande, 136 eventi, «oltre» 66%, schede inverse 68%, 2,41 relazioni per voce, tracce 25/25 (solo Di
  Rienzo, M-Z), 217 pagine IURIS; cancello verde ricontrollato da me. Riscontro: 15 fatti recenti, 12 confermati, 1
  corretto (capo del TUB), 1 reso prudente (decorrenza del d.lgs. n. 212/2025 sul credito ai consumatori: attende le
  disposizioni della Banca d'Italia). Dubbi: 54 righe, 6 decisioni per Carlo (tracce solo M-Z; SSG porta anche vendita,
  appalto, trasporto… assenti dall'ossatura). In coda all'integratore (quarta, messaggio mandato).
- Piano di **Processuale Civile 2** pronto (12 blocchi, 19 unità, 49 lezioni, 153 pagine, nessuna traccia, 37
  aggiornamenti) e scrittura lanciata intera: wf_11b051db-629.
- Coda dell'integratore: Internazionale → Ecclesiastico → Inglese → Commerciale 1 → (Lavoro quando chiude).
- Piano di **Diritto Penale del Lavoro** pronto (6 blocchi, 11 unità, 24 lezioni, 59 pagine, nessuna traccia; u11
  sull'art. 603-bis c.p. costruita sulle norme) e scrittura lanciata intera: wf_c33ac9b7-e36.
- Piano di **Criminologia** pronto (6 blocchi, 12 unità, 27 lezioni, 77 pagine, nessuna traccia; fonti diverse dai
  testi in programma Aleo e Pasculli: perimetro da confermare) e scrittura lanciata intera: wf_0a673ce3-99e.
- Restano in pianificazione: Diritto Civile 2 (wf_f254f377-cbc), Diritto Amministrativo 2 (wf_9649510b-84e).
- Piano di **Diritto Civile 2** pronto (8 blocchi, 15 unità, 38 lezioni, 97 pagine, 32 tracce Robles; la parte
  speciale sul prestito vitalizio ipotecario si regge su 4 pagine più le norme vigenti: quattro tracce hanno base solo
  normativa, nei dubbi) e scrittura lanciata intera: wf_60c3ebce-88f.
- Lavoro: cancello di chiusura già verde alle 04:26; il riscontro è in corso nella stessa run (wf_b85c9282-f1c).
