# Fase «anni 2–5 e opzionali» — analisi per l'orchestrazione (15 dicembre 2026)

Analisi in sola lettura di `AGENTS.md`, `piani/` (consegne, storia-diritto-italiano, costituzionale-unica, fase-finale,
fase-italiano, fase-costituzionale, fase-privato, fase-revisione, fase-qualita, fase-sfoltimento, fase-mappe,
fase-domande-2, fase-risposte, fase-dubbi), della storia git (148 commit, 6 novembre – 14 dicembre) e dei 103 PDF in
`/Users/carlogalli/Desktop/pdf /`. Serve al coordinatore che stanotte, con fino a 20 subagenti, costruisce le materie
nuove. Tutti i numeri sulle materie nuove sono **stime** (parole calcolate dal testo già estratto in
`_fonti-anni/testo/`, o da 5 pagine campione per PDF): valgono ± 20%. La divisione dei PDF per materia è mia e
provvisoria (sezione 5): va confermata dal piano di ogni materia.

Sintesi in tre righe:
- scrivere una materia è costato circa **0,7 subagenti per unità**; correggerla dopo è costato **5–6 subagenti per
  unità** (sei rassegne generali tra l'1 e il 14 dicembre). Le regole di quelle rassegne vanno nel brief dal primo giorno;
- le fonti nuove valgono circa **2,6 milioni di parole di ossatura** (5.200 pagine; più 2.900 pagine di fonti
  alternative o doppie): quasi **quattro volte tutto il 1° anno** (706.000 parole di testo IURIS, 7 materie);
- in una notte, con 20 subagenti, è realistico chiudere **60–90 unità**, cioè 3–4 materie del 2° anno, non 30 materie.
  Conviene chiudere poche materie per intero piuttosto che aprirne molte.

---

## 1. Che cosa è costata davvero una materia del 1° anno

### 1.1 Misure di oggi (dai file in `05 - Contenuti/` e da `studio/letture-src/testi/`)

| Materia | Fonti | Testo IURIS | Unità | Lezioni | Domande | Voci | Eventi | Schede inverse | Tracce |
|---|---|---|---|---|---|---|---|---|---|
| Storia del diritto italiano | 5 PDF, 325 pp, 155.000 parole | 171 pp, 94.400 parole | 24 | 69 | 1.321 (1.197 alla nascita) | 926 (807) | 400 (371) | 314 | 56 |
| Diritto costituzionale (unica) | Martines 267 pp + Bin-Pitruzzella 258 pp | 267 pp, 144.300 parole | 28 | 116 | 2.675 | 724 | 308 | 339 | 30 |
| Diritto privato | dispensa 238 pp (+ 239 pp di confronto) | 238 pp, 153.700 parole | 27 | 98 | 1.995 | 528 | 245 | 333 | 61 |
| Filosofia M-Z | Barberis 56 pp + Schauer 76 pp | 132 pp, 48.800 parole | 16 | 58 | 1.126 | 389 | 101 | 138 | nessuna |
| Diritto romano | appunti 235 pp + 15 nostre | 250 pp, 108.300 parole | 16 | 103 | 1.706 | 816 | 237 | 272 | 39 |
| Filosofia A-L | 3 testi | 73.200 parole | 14 | 63 | 1.061 | 535 | 78 | 201 | 21 |
| Filosofia SSG | sbobinature | 83.700 parole | 20 | 77 | 1.421 | 409 | 80 | 168 | nessuna |

Rapporti utili per le stime (media delle sette materie): una lezione ogni **1.400 parole** di testo IURIS; un'unità ogni
3,5 lezioni; **17–20 domande** per lezione; sintesi pari al 45–85% delle parole del testo (Storia è la più bassa, 44%:
è la prossima candidata a «sembrare meno studiata»); un'unità finita pesa circa 160 KB di JSON.

### 1.2 Materia per materia: fasi, subagenti, passaggi successivi

**Storia del diritto italiano** (30 novembre, mezza giornata: è il modello più pulito). Piano approvato, poi:
1 subagente per il testo pulito (legature, tabulazioni); **9 gruppi di scrittura** (g1–g9), ciascuno con 17–22 pagine
IURIS (6.500–8.000 parole di fonte base più le pagine da integrare di altre due fonti), che producono circa 10.000 parole
di testo IURIS e 2–3 unità (6–9 lezioni, circa 125 domande); 1 integratore (id, pagine di confine, `esame.json`,
glossario); 2 per gli approfondimenti (oltre-a/b); 2 per le schede inverse; 1 per gli Originali; 2 verificatori di
fedeltà (A: u01–u12, B: il resto). Totale **17–18 subagenti per 24 unità**. Che cosa è stato rifatto:
- l'integratore ha rinominato **15 id doppi** (stesso concetto con id diversi tra gruppi), separato 2 id usati per due
  cose diverse, unito 7 eventi doppi, tolto una ventina di alias in conflitto;
- due **pagine di confine** (92 e 109) erano trattate da due gruppi: lezioni fuse, 9 domande spostate, 2 tolte;
- le unità «riservate» e non usate hanno lasciato buchi nei nomi dei file (mancano u06, u15, u21, u22, u26, u30);
- i verificatori hanno trovato una trentina di errori di fatto ereditati dagli appunti (patriarcati, *magister
  equitum*, Enrico IV «imperatore» nel 1077, notte di Natale dell'800…);
- le correzioni sono state fatte nei JSON e i sorgenti compatti dei gruppi sono rimasti vecchi (non rigenerabili);
- poi, come le altre materie, è passata per le sei rassegne di dicembre (sotto).

**Diritto costituzionale Martines** (notte 11–12 novembre, dentro il «Piano finale»). 267 pagine, **4 blocchi** (A pp.
2–64, B, C, D), 28 unità e 111 lezioni; ogni blocco ha richiesto più sessioni («già fatti nelle sessioni precedenti»).
Poi una rifinitura: **18 id citati e mai definiti** (15 definiti, 3 tolti), eventi con lo stesso fatto e id diversi,
doppioni negli `oltre`. Originali dal PDF. **Buttato il giorno dopo**: la materia è confluita nella costituzionale unica
e l'Originale da PDF è stato sostituito dal testo IURIS.

**Diritto costituzionale unico** (12 novembre mattina). **11 gruppi** (g01–g11), ognuno 19–27 pagine IURIS e 2–4 unità,
più mappa di migrazione degli id A-L (`migrazione.json`: 50 lezioni e 795 domande con id nuovo). Poi: rilettura
integrale del testo (17 novembre, 5 blocchi), rilettura voce per voce interrotta e ripresa tre volte
(`audit-costituzionale*.md`, sei file), 417 residui redazionali visibili («Nel percorso A-L.» in 318 capoversi) da
togliere, 16 gruppi nella revisione di qualità, poi le rassegne di dicembre. È la materia con più domande (2.675)
perché ne ha ereditate due volte.

**Filosofia M-Z** (stessa notte del Piano finale). **2 subagenti** (Barberis: 6 unità, 31 lezioni, 533 domande; Schauer:
10 unità), più Originali solo testo. Cinque giorni dopo (17 novembre) Carlo: «sembra meno studiata». Misura: 285 parole
di sintesi per pagina contro le 382 di Filosofia A-L. **Sintesi riscritte** (37.600 → 55.300 parole), 308 domande e 75
voci nuove tra M-Z e SSG, poi una verifica indipendente che ha trovato errori **introdotti dalla riscrittura** (esempio
di Fuller attribuito a Hart, titoli italiani inventati, una citazione inventata). Due subagenti per 132 pagine erano
troppo pochi: 66 pagine a testa.

**Diritto privato** (10 novembre, scritto in «giri» in circa quattro ore: u01, u02–u03, u04–u07, u08–u11, u12–u27). È la
materia rifatta più volte, almeno **dodici passaggi**:
1. Originali dal PDF, riquadri decifrati, Codice civile riallineato a Normattiva (stessa sera);
2. domande portate a 14 per lezione (erano sotto soglia);
3. 333 schede inverse; 4. «precisa e rifinisce» le unità 12–27 (stile diverso dalle prime);
5. approfondimenti a 250; 6. definizioni (70% sotto le 40 parole) e confronto con la seconda dispensa (Fase 2);
7. testo IURIS in **11 gruppi** (p01–p11, circa 22 pagine ciascuno, «60–80 minuti» nel brief) per sostituire la
   dispensa del 2012 con il diritto vigente;
8. sintesi arricchite (+50% di parole) **aggiungendo in coda** alle sezioni esistenti;
9. rilettura integrale del testo e 156 approfondimenti riscritti (17 novembre);
10. **riscrittura di tutte le 27 unità** (23 novembre, 5 gruppi più uno sul fatto illecito): il passaggio 8 aveva
    lasciato «due versioni sovrapposte dello stesso testo» in molte lezioni; oltre trenta errori di fatto;
11. revisione di qualità (13 gruppi), cronologia da 70 a 197 eventi;
12. le rassegne di dicembre.

### 1.3 Le sei rassegne generali (1–14 dicembre): il costo vero

| Data | Rassegna | Subagenti | Perché è servita |
|---|---|---|---|
| 1 dic | Qualità: rimandi, quiz, cronologia | 85 (78 gruppi + 7 per materia) | rimandi a «capitolo II»/`u02` invece dell'unità che vede lo studente; quiz con risposta riconoscibile; eventi senza perché; 680 domande e 103 eventi nuovi |
| 4 dic | Sfoltimento (`programma.json`) | 145 (uno per unità) | troppe domande di contorno nel ripasso (titoli, anni di pubblicazione, numeri): messe da parte, 140 riscritte |
| 5 dic | Mappe | 145 × 2 (autore + rilettura) | nodi con più cose, voci non raggiungibili, archi senza verbo o al contrario |
| 5 dic | Domande 2 (autosufficienza, essenziali) | 145 + rilettura | circa 1.650 domande su 6.829 non si capivano fuori dalla lezione; nelle multiple la giusta era la più lunga nel 54–70% dei casi; vero/falso falsi nel 50–68% |
| 12 dic | Risposte | 145 | 504 risposte che non coprivano tutta la domanda |
| 14 dic | Dubbi | 144 | circa 720 dubbi lasciati dalle rassegne: **444 erano errori veri**, 323 confermati, 13 con doppia lettura; le correzioni nei file comuni sono rimaste a metà |

Sono circa 800–900 esecuzioni di subagente su 145 unità: **5–6 per unità**, contro 0,7 per scriverle.

### 1.4 Errori da non ripetere: vanno nel brief dal primo giorno

1. **Sintesi povere.** Obiettivo dichiarato: sintesi ≥ 60% delle parole del testo IURIS delle stesse pagine (di norma
   300–400 parole per pagina IURIS), mai sotto il 50%. Blocchi piccoli: mai più di 25 pagine di fonte per scrittore.
2. **Mai arricchire in coda.** Una sintesi si migliora riscrivendo la sezione, non aggiungendo capoversi (privato).
3. **Definizioni**: mediana ≥ 60 parole, nessuna sotto 40, autosufficienti (nozione, fonte o articolo, elemento che la
   distingue dall'istituto vicino). Niente voci che sono esempi o cultura generale («Cappuccetto Rosso»).
4. **Domande scritte subito con le 13 regole di autosufficienza** (`piani/fase-domande-2/analisi-contenuti.md`, § 5):
   dove e quando, secondo chi, nome pieno dell'istituto, verbo che dice il compito, il caso si racconta, non regalare
   la risposta; multiple con quattro opzioni della stessa lunghezza (± 30%) e la giusta non la più lunga; vero/falso
   circa metà veri; aperte in stile orale con `punti` verificabili; `ordina` con la data in fondo tra parentesi;
   nessun «secondo gli appunti/il testo/il corso»; secoli sempre con l'era.
5. **Risposte complete**: la risposta copre ogni parte della domanda (quando, per quali casi, come) e dice perché le
   altre opzioni sono sbagliate.
6. **`programma.json` dall'autore**: per ogni lezione 3–5 `essenziali`, le domande di contorno in `facoltative`, voci e
   date secondarie segnate; nel ripasso restano 10–12 domande per lezione. Le domande con `esame` mai da parte.
7. **Mappe**: un nodo una cosa, una voce un nodo; ogni relazione con etichetta (verbo), verso giusto, tipo specifico,
   una sola per coppia.
8. **Rimandi interni**: titolo dell'unità più numero `ordine`; mai `u02`, «capitolo II», «come visto».
9. **Id decisi prima di scrivere**: elenco degli id trasversali con l'unità proprietaria nel piano della materia;
   `grep` nell'elenco degli id esistenti prima di crearne uno; eventi `ev-<id della voce>`; alias mai uguali al nome di
   un'altra voce; pagine di confine assegnate a un solo blocco; unità numerate dal piano, niente «riservate».
10. **Mai inventare, soprattutto riscrivendo**: citazioni solo se sono nella fonte, titoli di opere come nella fonte,
    attribuzioni controllate; ciò che è scritto «a memoria» va nel registro dei dubbi. Verifica sempre fatta da chi
    non ha scritto.
11. **Aggiornamento normativo subito**, non dopo: il testo dice la regola vigente (dicembre 2026) con il riferimento;
    la vecchia regola in una frase. In privato questo ha richiesto un secondo testo intero.
12. **Niente tracce redazionali in ciò che vede lo studente** (etichette di provenienza, «gli appunti dicono», numeri
    di pagina, messaggi per chi sviluppa); `note` solo «Da sapere» di 1–2 frasi o `null`.
13. **Originale = testo IURIS scritto da noi, solo testo, da subito.** Niente PDF di terzi negli Originali (Martines
    è stato pubblicato e tolto in un giorno). Controllo delle 8 parole con `controlla-iuris.py`.
14. **Dati personali**: molti PDF nuovi sono di StuDocu (intestazioni «downloaded by», nome ed email): si tolgono
    all'estrazione e non si citano mai.
15. **Dopo la consegna il JSON è la verità**: i sorgenti compatti (`unita.py`) non si rigenerano più.
16. **Cronologia**: ogni anno citato due volte ha un evento; titolo che dice l'oggetto («Codice del consumo»),
    descrizione con che cosa è cambiato; lo stesso fatto una volta sola nella materia.
17. **Strumenti con elenchi fissi**: `rassegna-domande-2.mjs`, `rassegna-risposte.mjs`, `raccogli-dubbi.mjs` hanno
    l'elenco delle sette materie nel codice; `controlla-iuris.py` ha come predefinite le fonti di Martines; i controlli
    dell'app hanno conteggi attesi (documenti, pagine, materie). Vanno resi generici **prima** di cominciare.
18. **Lavori interrotti senza resoconto** (audit di costituzionale e romano, 17 novembre): ogni subagente scrive il
    resoconto man mano, non alla fine.

---

## 2. Catena di montaggio per una materia nuova

Regola generale dei blocchi: si ragiona in **parole di fonte**, non in pagine, perché le fonti nuove vanno da 170 a 800
parole per pagina. Uno scrittore riceve **6.000–8.000 parole di ossatura** (12–20 pagine dense, 20–25 pagine rade) più
le pagine corrispondenti delle fonti alternative, e produce circa 8.000 parole di testo IURIS e **2 unità** (5–6
lezioni, 90–110 domande). È poco meno dei gruppi di Storia (10.000 parole e 3 unità), perché il brief ora chiede di più.

Cartella di lavoro: le unità si scrivono in **`<Materia>/04 - In lavorazione/`** (il sync legge solo `05 - Contenuti/`
e `.gitignore` pubblica solo quella: una materia a metà non entra nell'app e non rompe il sync delle altre). Il
coordinatore la **promuove** copiandola in `05 - Contenuti/` quando supera lo stadio (h). `validate-content.mjs` accetta
un percorso qualsiasi e cerca gli id noti nella cartella del file, quindi funziona anche lì.

| Stadio | Chi | Ingressi | Uscite | Criteri di accettazione (da script) |
|---|---|---|---|---|
| **a. Testo pulito e indice** | 1 subagente per materia (Sonnet basta); 150–400 pagine | `_fonti-anni/testo/<anno>/*.txt`, PDF | `<Materia>/00 - Appunti e fonti/testo/<fonte>.txt` (`=== pagina N ===`), `indice.md` (capitoli → pagine, parole per pagina), `tracce.md` | pagine = pagine del PDF; nessun `@`, «downloaded», «StuDocu», nome di chi ha caricato; parole fuori dizionario < 1%; nessuna pagina vuota non dichiarata; PDF senza testo passati dall'OCR (`piani/strumenti/ocr.m`) |
| **b. Piano della materia** | 1 subagente (Opus), lo stesso di (a) se la materia è piccola | indice, tracce, `corsi` e programma del docente se noto, elenco degli id esistenti | `piani/fase-anni/<slug>/piano.json`: ossatura e fonti da integrare, pagine IURIS, unità (`id`, `ordine`, titolo, pagine), blocchi di scrittura, pagine di confine, **id trasversali con proprietario**, traccia → blocco, norme necessarie, punti da aggiornare 2023–2026, `materia.json` | ogni pagina di ossatura in un solo blocco; blocchi da 6.000–8.000 parole; unità da 6–14 pagine IURIS; ogni traccia assegnata a un blocco o segnata «senza fonte»; colore diverso da tutti; id nuovi non in conflitto con `id-esistenti.txt` |
| **c. Scrittura** | N scrittori in parallelo (Opus), uno per blocco | piano, testo delle sue pagine, brief | `testo-iuris/<blocco>.txt`; `04 - In lavorazione/uNN.json`; parziali `<blocco>-glossario.json`, `-programma.json`, `-dubbi.json`; resoconto | `controlla-iuris.py` 0 errori; `validate-content` 0 errori; per lezione ≥ 14 domande con i minimi per tipo; sintesi ≥ 60% del testo; definizioni mediana ≥ 60, minimo 40; ≥ 2 relazioni per voce, tutte con etichetta; ≥ 2 collegamenti ogni 100 parole; 100% delle voci in una lezione e con una domanda; vero/falso 40–60% veri; nelle multiple la giusta è la più lunga in meno del 35% dei casi; nessun rimando implicito, nessun secolo senza era (i controlli di `rassegna-domande-2.mjs`); una domanda `aperta` con `esame` per ogni traccia del blocco |
| **d. Glossario, approfondimenti, schede inverse, eventi** | 1 integratore per materia, poi 1 subagente ogni 4 blocchi per `oltre` e schede inverse | unità di tutti i blocchi, parziali | id uniformati, `glossario.json` (premessa per ogni persona e opera), `programma.json`, `oltre-NN.json`, `schede-inverse.json`, eventi senza doppioni | `sync` senza id citati e non definiti; nessun id per due concetti; nessun evento doppio; approfondimenti ≥ 50% delle voci, schede inverse ≈ 35%; `rassegna-mappe.mjs verifica` pulito; ogni anno citato due volte ha un evento |
| **e. `esame.json`** | lo stesso integratore | `tracce.md`, unità | `esame.json` (testo come nel PDF, `lezioni`, `concetti`) | `validateEsame` 0 errori; ogni traccia con lezione, voci e domanda aperta; tracce senza fonte elencate in `dubbi.md` |
| **f. Norme** | coordinatore, o 1 subagente per atto | elenco nel piano | per ora: citazioni nella forma che l'app collega («art. 2082 c.c.», «art. 41 Cost.»); atti nuovi solo da fonte ufficiale con uno script come `codice-normattiva.py` | nessun testo di legge scritto a memoria; ogni atto nuovo con `fonte.url` e data; se non si fa stanotte, riga in `dubbi.md` |
| **g. Testo IURIS e Originali** | 1 subagente per materia (Sonnet) dopo (d) | `testo-iuris/*.txt` uniti | `studio/letture-src/testi/<slug>-iuris.txt`; scheda da aggiungere al catalogo (la applica il coordinatore) | tutte le pagine presenti e in ordine; `controlla-iuris.py` 0 errori sul file unito; dopo l'estrazione `check-confini-letture` verde |
| **h. Verifica indipendente** | 1 verificatore ogni 4 blocchi, mai chi ha scritto; ricerche in rete | unità, testo IURIS, fonti, punti da aggiornare | correzioni sul posto annotate in `noteRedazione`; `<slug>/verifica-N.md`; dubbi in `-dubbi.json` | tutte le domande di almeno una lezione per unità lette; ogni norma, soglia, data e sentenza del 2023–2026 confrontata con una fonte istituzionale (Normattiva, Gazzetta Ufficiale, Corte costituzionale, EUR-Lex); `controlla-id` senza id persi; validazione di nuovo a 0 errori |
| **i. Integrazione** | solo il coordinatore | materia in `04 - In lavorazione/` che ha superato (h) | promozione in `05 - Contenuti/`, `.gitignore`, `corsi.ts`, controlli, Originali, `README.md`, `INDICE.md`, commit | `sync` senza avvisi per la materia; `npm run build`; controlli senza browser verdi; `check:build` completo a fine anno |

### Che cosa deve stare nel prompt di ogni stadio

Un solo brief comune, `piani/fase-anni/brief.md`, sul modello di `piani/fase-italiano/brief.md` (1.570 parole: è la
misura giusta), più una scheda di poche righe per blocco. Il brief contiene:
- che cosa leggere prima: `AGENTS.md` («Qualità dei contenuti», «Ambiente»), `studio/CONTENUTI.md`, un'unità finita
  come esempio (`Storia del Diritto Italiano/05 - Contenuti/u07.json`) e 3 pagine del suo testo IURIS;
- i file che può toccare (sezione 3) e il divieto di `sync`, `build`, git, `studio/`, porte;
- le regole della sezione 1.4 per esteso, con le 13 regole delle domande **incollate**, non citate;
- i comandi esatti: `/usr/bin/python3 piani/strumenti/pagine.py`, `controlla-iuris.py --fonte= --extra=`,
  `export PATH=/opt/homebrew/bin:$PATH; node studio/scripts/validate-content.mjs "<file>"`, `unita.py`;
- la data di riferimento del diritto vigente (dicembre 2026) e l'obbligo di segnalare ciò che non può verificare;
- il formato del resoconto e la **risposta finale di al massimo 100 parole** (il contesto del coordinatore è la
  risorsa più scarsa della notte);
- «scrivi il resoconto man mano» e «se finisci il contesto, chiudi l'unità in corso e dichiara che cosa manca».

La scheda del blocco contiene: materia, slug, blocco, pagine di ossatura, pagine da integrare delle altre fonti, pagine
IURIS, id e titoli delle unità, tracce d'esame del blocco, id trasversali già assegnati ad altri, punti da aggiornare.

Modelli usati finora: Opus per scrittura, integrazione e verifica; Sonnet per testo pulito, Originali e seconda lettura.

---

## 3. Proprietà dei file e regole di parallelismo

| File | Chi scrive | Note |
|---|---|---|
| `<Materia>/00 - Appunti e fonti/testo/*` | subagente (a) | poi sola lettura per tutti |
| `piani/fase-anni/<slug>/piano.json` | subagente (b); dopo l'approvazione solo il coordinatore | è il contratto tra i blocchi |
| `testo-iuris/<blocco>.txt`, `04 - In lavorazione/uNN.json` del blocco, `piani/fase-anni/<slug>/<blocco>.md`, `lavoro-<blocco>/`, `parziali/<blocco>-*.json` | lo scrittore del blocco, solo lui | i file di servizio mai in `05 - Contenuti/` |
| `glossario.json`, `programma.json`, `esame.json`, `schede-inverse.json`, `oltre-NN.json`, `materia.json` | l'integratore della materia (d, e); gli `oltre` hanno numeri riservati per subagente | gli scrittori propongono con i file parziali, come in `piani/fase-finale/martines-a-glossario.json` |
| unità durante la verifica (h) | il verificatore, una alla volta, dopo che lo scrittore ha chiuso | mai due subagenti sullo stesso `uNN.json` |
| `studio/**` (corsi, controlli, catalogo e testi degli Originali, `letture-src/`), `.gitignore`, `README.md`, `INDICE.md`, `AGENTS.md`, `piani/strumenti/` | **solo il coordinatore** | `Percorso.tsx` non si tocca e non va nei commit |
| `piani/fase-anni/stato.json`, `piani/fase-anni/dubbi.md` | **solo il coordinatore** | i subagenti scrivono `parziali/<blocco>-dubbi.json`; uno script li raccoglie (come `raccogli-dubbi.mjs`) |
| `05 - Contenuti/` delle sette materie del 1° anno | nessuno stanotte | id e progressi della classe |

Regole:
- **Massimo 3–4 materie aperte insieme.** Con 20 posti: prima ondata = stadi (a)+(b) per tutte le materie dell'anno
  (6–7 subagenti) mentre si preparano brief e strumenti; poi i posti vanno agli scrittori delle materie nell'ordine di
  priorità; un posto si libera → entra il prossimo blocco della stessa materia, poi i suoi stadi (d), (g), (h).
- **Sync, build, controlli, server**: solo il coordinatore, uno alla volta, mai mentre copia file in `05 - Contenuti/`.
  `sync-content` legge tutte le materie insieme e si ferma al primo errore: per questo le bozze stanno altrove.
- **Porta 7101** solo per il coordinatore (`.claude/launch.json`), una prova manuale per materia dopo la promozione
  (Percorso, una lezione, un quiz, Originali, cronologia, mappa). Mai la 7100.
- **Commit**: uno **per materia** dopo lo stadio (i), in italiano, senza `Percorso.tsx`; un commit a parte per gli
  strumenti resi generici all'inizio e uno di «chiusura dell'anno» (corsi, README, INDICE, `check:build` completo).
  `AGENTS.md` dice commit e push solo su richiesta di Carlo: se Carlo non ha autorizzato il push, si lasciano i commit
  locali e la prima riga di `dubbi.md` lo dice.
- **Se un controllo fallisce a notte fonda**: (1) leggere l'errore e capire di quale materia è; (2) se è di una materia
  nuova, rimetterla in quarantena (riportare `05 - Contenuti/` in `04 - In lavorazione/`, togliere lo slug da
  `corsi.ts` e dai controlli, rilanciare `sync` e controlli); stato `bloccata` con l'errore in `stato.json` e una riga
  in `dubbi.md`; le altre materie proseguono; (3) due tentativi di riparazione al massimo, con un subagente dedicato,
  poi si passa oltre; (4) se l'errore è nell'app o in un controllo comune, si corregge solo se la causa è chiara e
  locale, altrimenti si smette di promuovere materie e si continua a scrivere in bozza (il lavoro non si perde);
  (5) un controllo non si spegne e una soglia non si abbassa per far passare una materia.
- **Controlli con il browser**: i browser di Playwright non risultano installati (`~/Library/Caches/ms-playwright`
  non c'è). Prima di cominciare: `npx playwright install chromium webkit`, oppure decidere di usare il Chrome di
  sistema come il 23 novembre e scriverlo in `dubbi.md`. Con 30 materie in più `check:build` e l'indice di ricerca
  crescono molto: misurare la durata dopo la prima materia.

Da fare una volta sola, prima degli scrittori (coordinatore, «stadio 0»):
- rendere generici `controlla-iuris.py` (fonti solo da parametri), `rassegna-domande-2.mjs`, `rassegna-risposte.mjs`,
  `rassegna-mappe.mjs` (cartella qualsiasi, anche `04 - In lavorazione/`) e scrivere **`piani/strumenti/cancello.mjs
  "<Materia>" <stadio>`**, che lancia i criteri della tabella e stampa esito e misure in JSON;
- generare `piani/fase-anni/id-esistenti.txt` da tutte le materie (come `piani/fase-italiano/id-esistenti.txt`);
- decidere come entrano gli anni in `corsi.ts` (corsi nuovi «LMG · II anno» ecc., classi A-L e M-Z dove i docenti
  cambiano, opzionali) e i colori (`check-corsi` li vuole tutti diversi): è una scelta dell'app, non dei subagenti;
- decidere le norme: l'app collega oggi solo «c.c.» e «Cost.»; codice penale, di procedura civile e penale, TUE/TFUE
  e Statuto dei lavoratori richiedono un'estensione di `collegaArticoli` e i testi ufficiali. Proposta: stanotte no,
  riga in `dubbi.md`, citazioni già scritte nella forma giusta così il collegamento arriverà da solo.

---

## 4. Avanzamento, ripresa e dubbi

### `piani/fase-anni/stato.json` (lo scrive solo il coordinatore, dopo ogni evento)

```jsonc
{
  "aggiornato": "2026-12-16T02:14:00+01:00",
  "regole": "piani/fase-anni/brief.md",
  "prossimaAzione": "lanciare c per diritto-del-lavoro blocchi b07-b10; poi h per diritto-internazionale",
  "ondata": 5,
  "materie": {
    "diritto-internazionale": {
      "cartella": "Diritto Internazionale", "anno": 2, "priorita": 1,
      "stato": "in-corso",                 // da-fare | in-corso | promossa | integrata | bloccata
      "stadi": { "a": "fatto", "b": "fatto", "c": "in-corso", "d": "da-fare", "e": "da-fare",
                 "f": "rinviato", "g": "da-fare", "h": "da-fare", "i": "da-fare" },
      "blocchi": {
        "b01": { "pagine": [1, 18], "unita": ["u01", "u02"], "stato": "accettato",
                 "inizio": "2026-12-15T23:05", "fine": "2026-12-16T00:12", "tentativi": 1,
                 "misure": { "lezioni": 6, "domande": 104, "paroleTesto": 8120 } },
        "b02": { "pagine": [19, 37], "unita": ["u03", "u04"], "stato": "in-corso", "inizio": "2026-12-16T00:15" }
      },
      "misure": { "unita": 2, "lezioni": 6, "domande": 104 },
      "commit": null, "errore": null
    }
  }
}
```

- Stato di un blocco: `da-fare` → `in-corso` → `consegnato` (il subagente ha risposto) → `accettato` (il cancello è
  verde) oppure `respinto` (con il motivo; al secondo `respinto` il blocco va a un subagente nuovo, al terzo la
  materia diventa `bloccata`).
- **Ripresa dopo un'interruzione o un riassunto del contesto**: leggere `stato.json` e `brief.md`, niente altro. Per
  ogni blocco `in-corso` senza `fine`: se i suoi file esistono e il cancello passa → `accettato`; altrimenti si
  rilancia quel blocco (il subagente nuovo trova i file parziali e continua). I resoconti dei subagenti non servono
  per riprendere: servono la mattina.
- `inizio` e `fine` servono anche a **misurare la durata vera di un blocco**: finora non è mai stata registrata, ed è
  il dato che manca per stimare bene (sezione 5). Dopo la prima ondata, ricalcolare quante materie entrano nella notte.
- Il coordinatore tiene nel proprio contesto solo lo stato e le risposte brevi; i dettagli stanno nei file.

### `piani/fase-anni/dubbi.md` (registro per la mattina)

Lo compone il coordinatore dai file `parziali/<blocco>-dubbi.json` (`[{ "dove": "u03-l2", "tipo": "…", "testo": "…",
"provvisorio": "che cosa è stato scritto nel frattempo" }]`). In testa le **decisioni che spettano a Carlo**, poi una
sezione per materia. Tipi: `programma` (quali capitoli chiede davvero il docente, classe A-L o M-Z), `fonte` (pagine
illeggibili, fonti che si contraddicono, materia senza fonte), `traccia-senza-fonte`, `aggiornamento` (norma recente
non verificata su fonte ufficiale), `fatto`, `norme` (atto da pubblicare), `app`. Regola del 14 dicembre: su 720 dubbi
444 erano errori veri, quindi il dubbio di fatto **si verifica subito** nello stadio (h) e in `dubbi.md` resta solo
ciò che una ricerca non risolve; nel testo si usa intanto la formulazione prudente, che non afferma il fatto incerto.

---

## 5. Stima

### 5.1 Pagine e parole per anno (103 PDF, 8.126 pagine in tutto)

| Anno | PDF | Pagine totali | Ossatura: pagine | Ossatura: parole | Fonti alternative o doppie | Tracce d'esame |
|---|---|---|---|---|---|---|
| 2° | 36 | 2.426 | 1.495 | 696.000 | 899 pp | 91 pp (molte con risposte) |
| 3° | 17 | 1.678 | 1.432 | 900.000 | 239 pp | 7 pp |
| 4° | 21 | 2.046 | 1.380 | 638.000 | 657 pp | 10 pp |
| 5° | 17 | 1.414 | 467 | 200.000 | 945 pp (quasi tutte copie del 4°) | 2 pp |
| Opzionali | 12 | 562 | 433 | 213.000 | 124 pp | 5 pp |
| **Totale** | 103 | 8.126 | **5.207** | **2.650.000** | 2.864 pp | 115 pp |

Doppioni certi: nel 5° anno Gallo (216 pp) e Scalfati (418 pp) sono gli stessi file del 4°; tre riassunti di
processuale civile sono presenti due volte; la parte speciale di canonico (17 pp) è sia nel 2° anno sia tra le
opzionali. Senza testo (serve l'OCR): `Manuale breve diritto ecclesiastico` (183 pp, è il manuale: solo confronto),
`sbobina proc penale. Azione` (171 pp, 157 MB), `Domande commerciale 2 chionna` (1 p).

### 5.2 Materia per materia (testo IURIS scritto 1:1 sull'ossatura, come nel 1° anno)

Scrittori = parole IURIS / 8.000. Altri = piano, integratore, Originali, più un subagente per approfondimenti e uno di
verifica ogni 4 blocchi (per le materie sotto 30.000 parole bastano 3 subagenti in tutto).

| Anno | Materia (provvisoria) | Ossatura | Parole IURIS | Unità | Lezioni | Domande | Scrittori | Altri |
|---|---|---|---|---|---|---|---|---|
| 2 | Diritto internazionale (Conforti, DIP Carella, parte speciale; libro Castellaneta 225 pp) | 395 pp | 142.000 | 29 | 102 | 1.840 | 18 | 13 |
| 2 | Diritto del lavoro e sindacale (Mazzotta, Giugni) | 326 pp | 202.000 | 41 | 144 | 2.590 | 26 | 17 |
| 2 | Diritto commerciale I (Campobasso «finale», Buttaro) | 253 pp | 191.000 | 39 | 136 | 2.450 | 24 | 15 |
| 2 | Diritto ecclesiastico (sbobine, Vitali-Chizzoniti, Consorti, parti speciali) | 188 pp | 103.000 | 21 | 74 | 1.330 | 13 | 11 |
| 2 | Economia politica (Porcelli) | 116 pp | 37.000 | 8 | 27 | 490 | 5 | 7 |
| 2 | Inglese giuridico | 42 pp | 26.000 | 5 | 18 | 320 | 4 | 3 |
| 2 | «Organizzazione del lavoro» (risorse umane: materia da confermare) | 175 pp | 73.000 | 15 | 52 | 940 | 10 | 9 |
| 3 | Diritto commerciale II (Campobasso 2 e 3) | 436 pp | 253.000 | 52 | 181 | 3.260 | 32 | 19 |
| 3 | Diritto tributario (Tesauro, singoli tributi, IVA, digitale; Uricchio) | 358 pp | 253.000 | 52 | 181 | 3.260 | 32 | 19 |
| 3 | Diritto amministrativo I (Casetta) | 232 pp | 186.000 | 38 | 133 | 2.390 | 24 | 15 |
| 3 | Diritto dell'Unione europea (Damato, «Riassunto 223 pagine») | 224 pp | 132.000 | 27 | 95 | 1.710 | 17 | 13 |
| 3 | Diritto penale I (Marinucci) | 119 pp | 86.000 | 17 | 61 | 1.100 | 11 | 9 |
| 3 | Diritto dei mercati agroalimentari | 63 pp | 20.000 | 4 | 14 | 250 | 3 | 3 |
| 4 | Diritto processuale civile I (Luiso 1 e 2: tre riassunti, in parte sovrapposti) | 513 pp | 250.000–320.000 | 50–66 | 180–230 | 3.200–4.100 | 32–41 | 20–25 |
| 4 | Diritto processuale penale I (Scalfati; sbobine 25/26) | 418 pp | 119.000 | 24 | 85 | 1.530 | 15 | 11 |
| 4 | Diritto civile I (Gallo, il contratto; parte speciale) | 231 pp | 117.000 | 24 | 83 | 1.490 | 15 | 11 |
| 4 | Diritto costituzionale comparato (Di Giovine) | 119 pp | 81.000 | 17 | 58 | 1.040 | 11 | 9 |
| 4 | Diritto penale II (parte speciale) | 81 pp | 33.000 | 7 | 24 | 430 | 5 | 7 |
| 4 | Informatica giuridica | 18 pp | 12.000 | 2 | 8 | 140 | 2 | 3 |
| 4 | Diritto amministrativo II | **solo tracce, nessuna fonte** | — | — | — | — | — | — |
| 5 | Diritto processuale civile II (esecuzione, lavoro, vol. 2 seconda parte) | 255 pp | 133.000 | 27 | 95 | 1.710 | 17 | 13 |
| 5 | Sociologia del diritto (parte generale, carcere) | 200 pp | 68.000 | 14 | 49 | 880 | 9 | 9 |
| 5 | Diritto civile II (dispensa Pennasilico, prestito vitalizio; il resto è Gallo del 4°) | 12 pp | 6.000 | 1–2 | 4 | 70 | 1 | 3 |
| 5 | Diritto processuale penale II | **stessa fonte del 4° (Scalfati), solo tracce** | — | — | — | — | — | — |
| op | Ordinamento giudiziario (Dal Canto) | 148 pp | 70.000 | 14 | 50 | 900 | 9 | 9 |
| op | Criminologia | 84 pp | 57.000 | 12 | 41 | 740 | 8 | 7 |
| op | Diritto penale del lavoro | 55 pp | 32.000 | 7 | 23 | 410 | 5 | 7 |
| op | Diritto di famiglia (da Torrente) | 52 pp | 29.000 | 6 | 21 | 380 | 4 | 3 |
| op | Diritto canonico (Arroba Conde; parte speciale) | 54 pp | 24.000 | 5 | 17 | 310 | 4 | 3 |
| op | Diritto agrario dell'UE (Germanò) | 40 pp | 12.000 | 2 | 8 | 140 | 2 | 3 |
| | **Totale (28 materie con fonte)** | 5.207 pp | **≈ 2.800.000** | **≈ 575** | **≈ 2.000** | **≈ 36.000** | **≈ 365** | **≈ 270** |

Per anno: 2° ≈ 775.000 parole, 158 unità, 100 scrittori più 75; 3° ≈ 930.000, 190 unità, 119 più 78; 4° ≈ 680.000, 140
unità, 89 più 66; 5° ≈ 207.000, 42 unità, 27 più 25; opzionali ≈ 224.000, 46 unità, 32 più 32. In tutto circa **630
esecuzioni di subagente**.

### 5.3 Che cosa entra in una notte

Dati del passato: nella notte 11–12 novembre (circa 17 ore, una dozzina di subagenti in parallelo) sono nate Martines e
Filosofia M-Z (44 unità, 169 lezioni) insieme alle fasi 1 e 2 del Piano finale; il 30 novembre Storia (24 unità) in
mezza giornata con 17–18 subagenti. La durata di un blocco non è mai stata misurata (il brief di privato diceva 60–80
minuti per il solo testo di 22 pagine). Con 20 subagenti, 8–10 ore e blocchi da 60–90 minuti si ottengono 110–160
esecuzioni utili: **60–90 unità, 350.000–500.000 parole di testo IURIS**. Il 2° anno da solo ne chiede 775.000.

Quindi, al ritmo e con la qualità del 1° anno: stanotte **3–4 materie del 2° anno chiuse**; il 2° anno in due notti;
tutto il programma in **6–8 notti**. Leve per andare più veloce, da decidere prima di cominciare (in ordine di rischio):
1. rinviare a un secondo giro approfondimenti e schede inverse (file separati, nessun id cambia): circa −12%;
2. materie sotto 30.000 parole a un solo subagente più un verificatore;
3. per le fonti molto dense (Campobasso, Tesauro, Casetta, Luiso: 650–800 parole per pagina) un testo IURIS più
   asciutto, 0,7 volte l'ossatura: circa −25% su quelle materie, ma è un cambio di metodo rispetto al 1° anno
   («senza perdere nulla») e lo decide Carlo;
4. non partire con il 3° anno finché il 2° non ha `check:build` verde.

### 5.4 Ordine di priorità

Criteri: anno; fonte pulita (testo estraibile, un'ossatura chiara); tracce d'esame; dimensione (prima una materia media
per tarare i tempi).

**2° anno (stanotte)**
1. **Diritto internazionale**: dispensa Conforti pulita (123 pp), DIP e parte speciale brevi, tracce di Castellaneta e
   Leandro. Senza il libro di Castellaneta sono circa 70.000 parole e 14 unità: è la materia pilota. Il libro (225 pp;
   il nome del file dice «fare da 5 a 26») entra solo per la parte in programma: dubbio per Carlo.
2. **Diritto del lavoro e sindacale**: Mazzotta con indice, Giugni, e le tracce più ricche (Barbieri 28 pp e sindacale
   38 pp **con risposte**, elenchi A-L e M-Z). Grande: 26 blocchi.
3. **Diritto commerciale I**: Campobasso pulito, Buttaro come integrazione, tracce più 13 pagine di quiz d'esonero a
   risposta multipla (`DOMANDE ESATTE`: da usare come domande `multipla` con `esame`).
4. **Inglese giuridico**: piccola, con tracce; riempie i posti liberi (decidere se le domande sono in inglese).
5. **Diritto ecclesiastico**: cinque fonti alternative (sbobine con le date delle lezioni, due riassunti di Vitali-Chizzoniti,
   Consorti, dispensa per frequentanti 25/26), parti speciali, tracce A-L, M-Z e Ventrella: il piano (b) deve scegliere
   l'ossatura e forse servono due programmi per classe.
6. **Economia politica**: 116 pagine con poco testo (320 parole per pagina: grafici e formule), nessuna traccia; l'app
   non ha grafici. Per ultima, con dubbio aperto.
7. «Organizzazione del lavoro»: è gestione delle risorse umane, non diritto del lavoro: capire di quale insegnamento è.

**3° anno**: Diritto penale I (una sola dispensa pulita, con tracce di Bottalico) → Diritto dell'Unione europea
(Damato, con tracce) → Diritto amministrativo I (Casetta, senza tracce) → Diritto tributario (con tracce di Selicato;
quattro fonti da comporre, riforma fiscale 2023–2026 da verificare tutta) → Diritto commerciale II (con tracce di
Chionna da OCR; file pesanti) → Mercati agroalimentari.

**4° anno**: Diritto costituzionale comparato → Diritto civile I (Gallo, serve anche al 5°) → Diritto processuale
penale I (Scalfati; le sbobine 25/26 come integrazione, una va all'OCR) → Diritto processuale civile I (prima va
sciolta la sovrapposizione tra i tre riassunti di Luiso) → Diritto penale II → Informatica giuridica. Diritto
amministrativo II: solo tracce, in `dubbi.md`.

**5° anno**: Diritto processuale civile II → Sociologia del diritto → Diritto civile II e Diritto processuale penale
II come **estensioni** delle materie del 4° (stessa fonte: probabilmente una materia sola con due elenchi di tracce,
come Romano tra le classi; lo decide il piano).

**Opzionali**: Ordinamento giudiziario → Diritto di famiglia (riusa voci e articoli di Diritto privato) → Diritto
canonico → Criminologia → Diritto penale del lavoro → Diritto agrario dell'UE.

### 5.5 Punti da verificare in rete nello stadio (h), per materia

Elenco di dove guardare, non di fatti da copiare da qui: lavoro (licenziamenti e contratti a termine dopo le sentenze
della Corte costituzionale e i referendum del 2025, salario minimo, rappresentatività); commerciale (Codice della crisi
e correttivi fino al 2024, società e assemblee a distanza); internazionale e UE (trattati, regolamenti recenti, CEDU);
penale (abrogazioni e reati nuovi 2023–2026, riforma Cartabia e correttivi); processuale civile e penale (d.lgs.
149/2022 e 150/2022 e correttivi, giudice di pace, processo telematico); tributario (legge delega 111/2023 e decreti
attuativi, statuto del contribuente, testi unici); amministrativo (Codice dei contratti pubblici del 2023 e correttivo,
modifiche alla legge 241/1990); ordinamento giudiziario (riforme 2022–2026 e referendum del marzo 2026, già verificato
per costituzionale); ecclesiastico (intese recenti); famiglia (riforma del processo, tribunale per le persone).

---

## Dubbi grossi già visibili (da mettere in testa a `dubbi.md`)

1. Il volume: 2,8 milioni di parole non entrano in una notte. Scegliere tra «1:1 su più notti» e testo più asciutto.
2. Come si presentano gli anni nell'app (corsi nuovi, classi A-L e M-Z, opzionali) e i colori di 28 materie.
3. Norme: quali atti pubblicare (codice penale, codici di procedura, TUE/TFUE, Statuto dei lavoratori) e quando.
4. Programmi e docenti per classe del 2026/27: le tracce distinguono A-L e M-Z per lavoro ed ecclesiastico.
5. Materie senza fonte (Diritto amministrativo II) o con fonte condivisa (5° anno su Gallo e Scalfati).
6. Economia politica (grafici) e Inglese giuridico (lingua delle domande): servono scelte di formato.
7. Commit e push: `AGENTS.md` li vuole su richiesta di Carlo; stabilire prima se la notte può fare push su `main`
   (il sito pubblico si aggiorna a ogni push) o solo commit locali.
8. Browser di Playwright non installati: `check:build` completo non parte senza.
