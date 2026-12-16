# Mappe e collegamenti: come funzionano oggi e che cosa serve per gli anni 2–5

Analisi del 15 dicembre 2026, in sola lettura (nessuna modifica a contenuti e app). Misure prese su
`studio/public/content/*/corso.json` (ultimo sync) e sui file `uNN.json`. File di servizio accanto a questo:

- `voci-1-anno.tsv`: tutte le 3.413 voci del 1° anno (id, materie, tipo, nome, breve). Chi scrive una materia nuova
  lo interroga con `grep` prima di creare un id.
- Lo script di controllo dell'Appendice A (copia di lavoro in
  `/private/tmp/claude-501/s/439719576151/scratchpad/controlla-mappe-materia.mjs`; la cartella temporanea può
  sparire: il testo è qui sotto, va salvato in `piani/strumenti/controlla-mappe-materia.mjs`).

---

## 1. Come funzionano oggi

### 1.1 Voci (concetti) e id

- Ogni unità `uNN.json` ha `concetti` (voci del glossario): `id` kebab-case senza accenti né articoli
  (`^[a-z0-9]+(-[a-z0-9]+)*$`), `nome`, `tipo` (13 tipi: persona, magistratura, organo, gruppo, norma, fonte, opera,
  istituto, procedura, periodo, evento, concetto, luogo), `breve` (≤ 140–180 caratteri), `definizione`, `alias`, `pagine`.
- **Lo spazio degli id è la materia.** `sync-content.mjs` costruisce un `corso.json` per cartella; non esiste un
  glossario comune. Lo stesso id in due materie dà due voci indipendenti (definizione, progressi, carte di glossario
  `glossario-diretta-<id>` e `glossario-inversa-<id>` separate, perché i progressi sono salvati per slug di materia).
- **Unione dentro la materia**: se più unità definiscono lo stesso id, vince la prima (nome, tipo, breve, definizione);
  le altre aggiungono `alias`, `latino`, `pagine`, e la loro definizione diventa un «approfondimento» della voce
  (`approfondimenti: [{unita, titolo, testo}]`). Regola di `CONTENUTI.md`: si ridefinisce solo se l'unità aggiunge
  qualcosa, altrimenti basta citare l'id.
- File di contorno per materia: `alias.json` (`{"id-doppione": "id-canonico"}`, applicato a tutti i riferimenti: utile
  quando subagenti in parallelo creano due id per la stessa cosa), `concetti-extra.json` (voci citate che nessuna unità
  definisce), `oltre-*.json` (approfondimenti «oltre gli appunti», voci `nuovi`, collegamenti aggiunti/riscritti/tolti),
  `glossario.json` (`premessa`/`definizione`/`domanda`), `schede-inverse.json`, `programma.json` (`vociSecondarie`).
- **ID CANONICI** (`CONTENUTI.md`): tre elenchi (romano 136, filosofia 137, costituzionale 281). Il validatore li
  accetta come «noti» anche se l'unità non li definisce, così le unità scritte in parallelo non creano doppioni.
  Privato non ha un elenco: solo 25 delle sue 524 voci sono canoniche.

### 1.2 Collegamenti nel testo: `[[id]]` e `[[id|testo]]`

- Valgono in `sintesi`, `definizione`, `traccia` delle aperte, testo degli `oltre`. `renderMd` (`src/lib/md.ts`) li
  trasforma in `<a class="cx" data-c="id">` **solo se l'id esiste nella materia aperta**; altrimenti resta il testo
  semplice, senza avviso per chi studia.
- `ConceptPop.tsx`: al passaggio (mouse) o al clic mostra tipo, nome, `breve`, pallino di padronanza, «Apri la scheda»,
  «Sulla mappa». Cerca la voce in `idx.concettoById` della materia corrente.
- Ogni voce sa in quali lezioni compare (`concetti` della lezione + link nella sintesi).
- `piani/strumenti/collega-voci.py "<Materia>" [--scrivi]`: collega la prima occorrenza di ogni voce non ancora
  collegata in ciascuna sintesi (nomi composti o termini ≥ 9 lettere, cognomi delle persone; salta titoli, esempi,
  forme ambigue). Misura obiettivo: ≥ 2 link ogni 100 parole.

### 1.3 Relazioni tra voci

- `relazioni: [{ da, a, tipo, etichetta }]` nell'unità. 11 tipi: `parte-di`, `crea`, `supera`, `influenza`,
  `contrasta`, `evolve-in`, `testimonia`, `interpreta`, `causa`, `esempio-di`, `collegato`.
- **Verso e verbo**: «<nome di da> <etichetta> <nome di a>» deve essere una frase vera («Decemviri *redigono* XII
  Tavole»). L'app la mostra così nel pannello della voce e sull'arco. Etichetta ≤ 34 caratteri.
- Il sync unisce per chiave `da|a|tipo` (vince la prima unità), scarta le relazioni con un capo non definito, e applica
  gli `oltre` (che sostituiscono l'arco tra la stessa coppia). La rassegna di dicembre chiede **una sola relazione per
  coppia**, ma la controlla solo dentro l'unità: oggi restano 18–116 coppie ripetute tra unità diverse per materia.

### 1.4 Le quattro mappe

| Vista (Mappa →) | Dato | Layout |
|---|---|---|
| **Per unità** | `mappa` dell'unità (albero `NodoMappa`: `testo`, `nota`, `concetto`, `figli`) | nel browser: `d3-hierarchy` `tree()`, da sinistra a destra, colonne larghe quanto l'etichetta più lunga; oltre 24 nodi i rami dal 2° livello partono chiusi; il colore del nodo è la padronanza delle domande della voce e dei discendenti (`mappa-livelli.ts`) |
| **Tutti i collegamenti** | tutte le voci e relazioni della materia | **precalcolato nel sync** (`layoutGrafo`): partenza su un'ellisse in ordine di unità, `d3-force` (molla 220, una per coppia; carica −300; collisione) per 400 passi, poi `spaceGraphNodes` sposta ogni nodo (prima i più connessi) nel posto libero più vicino perché nomi e punti non si sovrappongano. Raggio = `5 + √grado·2,4`. Le frasi degli archi si posano al clic (`graph-labels.mjs`). `check-graph-layout` verifica che non ci siano sovrapposizioni |
| **Quadro** | `quadro.json` (schemi `rete`, `piramide`, `fasce`, scritti a mano) + Programma automatico (rami principali delle mappe) | coordinate nel file |
| **Personale** | segni fatti negli Originali | schede a fasce (`mappa-geometrica.ts`); i chip e le frecce vengono dalle voci del glossario nominate nei passaggi e dalle `relazioni` (priorità per tipo, i concetti onnipresenti sono scartati) |

Non esiste una mappa per lezione: l'unità è l'unità minima. La mappa personale dipende dalla qualità di voci,
`alias` e relazioni: una materia senza relazioni tipizzate ha una mappa personale senza frecce.

### 1.5 Checklist di qualità per chi scrive (regole emerse dalle rassegne)

Mappa dell'unità
- [ ] 3–5 livelli, 2–8 figli per nodo (oltre 8: raggruppa); mediana delle materie esistenti: 60–95 nodi per unità.
- [ ] Etichetta ≤ 48 caratteri, `nota` ≤ 95. Fa vedere la struttura logica, non ripete la sintesi.
- [ ] **Un nodo, una cosa**: un nodo con `concetto` non elenca più cose («A · B», «A / B», «A ↔ B», «A vs B»): due nodi,
      oppure un nodo-gruppo senza voce con i figli.
- [ ] **Una voce, un nodo**: la stessa voce non sta su due nodi della stessa mappa, né su padre e figlio.
- [ ] L'etichetta parla proprio della voce che apre (non «Partiti di massa» che apre «Partiti politici»).
- [ ] Tutte le voci definite nell'unità sono raggiungibili dalla mappa (oggi 98–100% in ogni materia).
- [ ] Circa il 60–65% dei nodi apre una voce (privato 35%: mappe più analitiche delle voci).

Collegamenti
- [ ] `etichetta` sempre presente, verbo breve (≤ 34), frase vera letta da `da` ad `a`; attenzione al genere e al numero
      dell'articolo («è una», «è uno dei», «si distingue dalla»).
- [ ] Verso giusto: specie → genere (`esempio-di`, `parte-di`), autore → opera (`crea`), nuovo → vecchio (`supera`),
      fonte → oggetto conosciuto (`testimonia`).
- [ ] Tipo specifico; `collegato` solo come ultima risorsa (avviso oltre il 25% dell'unità).
- [ ] Una sola relazione per coppia di voci **in tutta la materia** (non solo nell'unità).
- [ ] ≥ 2 relazioni per voce; nessuna voce isolata; nessun arco verso una voce non definita nella materia.
- [ ] Solo ciò che la sintesi dice o che ne discende; un nesso dubbio va in `noteRedazione`, non nella mappa.

Voci e link
- [ ] Ogni id citato (lezione, link, mappa, relazione, evento, domanda) è definito **nella stessa materia**.
- [ ] `[[id|testo]]` alla prima menzione in ogni lezione; ≥ 2 link ogni 100 parole di sintesi; mai link nei titoli.
- [ ] `alias` con le forme in cui la voce compare davvero (servono a `collega-voci.py`, alla ricerca e alla mappa personale).
- [ ] Persone con `premessa` in `glossario.json`; definizioni con mediana ≥ 60 parole.
- [ ] Id mai cambiati dopo la pubblicazione (progressi); un doppione si risolve con `alias.json`.

---

## 2. Collegamenti tra materie

### 2.1 Che cosa esiste oggi

| Meccanismo | Stato |
|---|---|
| Id condivisi | 348 id su 3.413 distinti compaiono in più materie (somma delle voci: 3.878). Sono **omonimie volute ma non collegate**: nessun codice le mette in relazione. 79 hanno nome diverso, 33 tipo diverso |
| `[[id]]` verso un'altra materia | Non esiste. Il link vale solo nella materia aperta |
| `ConceptPop` | Voci: solo materia corrente. **Articoli: anche tra materie** (`a.ax`, `caricaArticolo(idx, n, materia)` scarica il `corso.json` dell'altra materia) |
| Citazioni di articoli | `collegaArticoli` (`letture-client.ts`) + `attiDelCorso` (`materie-corso.ts`): «art. 3 Cost.» apre la Costituzione di `diritto-costituzionale`, «art. 1321 c.c.» il Codice civile di `diritto-privato`. Se la materia non è nel corso scelto ma è nel manifest, il clic mostra la scheda con il testo intero (`fuori`) senza navigare. Funziona già per gli anni 2–5 senza toccare nulla, purché la citazione porti la sigla |
| Altri atti (c.p., c.p.c., c.p.p., TFUE, l. 241/1990, Statuto dei lavoratori…) | Esclusi apposta (`ALTRO_ATTO`): restano testo |
| Rimandi a parole | «vedi unità 12 «Il contratto»» (regola di `AGENTS.md`: numero d'ordine e titolo, mai id del file). Verso un'altra materia oggi non ce ne sono |
| Ricerca | È già per tutte le materie del corso (`indice-cerca.mjs`): una voce con lo stesso nome si trova in entrambe |

### 2.2 Che cosa succede se una materia nuova usa un id del 1° anno

Caso: Diritto commerciale scrive `[[contratto]]`, una relazione `societa → contratto`, un nodo di mappa con
`"concetto": "obbligazione"`; Diritto penale cita `corte-costituzionale`.

1. **Id non canonico e non definito nella materia** (`contratto`, `obbligazione`: quasi tutto privato) → il validatore
   dà **errore** («id non definito né canonico») e il sync salta l'unità.
2. **Id canonico e non definito nella materia** (`corte-costituzionale`, `riserva-di-legge`, `kelsen`, `consuetudine`…:
   i 544 token degli elenchi) → il validatore **passa**, il sync avvisa soltanto («N concetti citati ma non definiti»,
   campo `mancanti`), e nell'app: il link diventa testo semplice, la relazione viene scartata, il nodo di mappa non si
   apre, la voce manca nel glossario. **Degrado silenzioso**: nessun controllo di `check:build` lo ferma.
3. Difetto collaterale del validatore: `canonicalIds()` prende **ogni parola tra apici inversi dopo il primo
   «## ID CANONICI»**, quindi anche nomi di campi del formato (`norma`, `fonti`, `concetto`, `nota`, `tipo`, `tema`,
   `titolo`, `testo`, `voci`, `elenco`, `file`, `esame`, `a`, `da`…: 54 token). Un `[[norma]]` o `[[fonti]]` non
   definito passa la validazione. Da sapere finché non si corregge (basta limitare la lettura alle righe degli elenchi).
4. **Id definito anche nella materia nuova** (stesso id, definizione propria) → tutto funziona, la voce è locale. È
   quello che fanno già le tre filosofie (116 id comuni tra A-L e SSG) e storia con romano (43).

### 2.3 Proposta minima per gli anni 2–5

**Stanotte (solo contenuti, nessuna modifica all'app):**

1. **Stesso istituto → stesso id del 1° anno, ridefinito nella materia.** Prima di creare una voce:
   `grep -i "<parola>" piani/fase-anni/analisi/voci-1-anno.tsv` (oppure
   `node piani/strumenti/rassegna-mappe.mjs cerca "Diritto Privato" <testo>`). Se l'istituto c'è, si usa quell'id e si
   scrive una definizione **dal punto di vista della materia nuova** (commerciale: `contratto` = che cosa cambia per i
   contratti d'impresa; penale: `riserva-di-legge` = riserva in materia penale, art. 25 Cost.), non una copia.
2. **Materia madre.** Quando il 1° anno ha due id per la stessa cosa, si prende quello della materia madre: istituti
   privatistici → id di Diritto privato; organi, fonti, diritti e principi → id di Diritto costituzionale; autori e
   teorie → id delle filosofie; codici storici e istituzioni preunitarie → id di Storia; istituti romani → romano.
   Doppioni già presenti da non moltiplicare: `diritto-salute` (cost.) / `diritto-alla-salute` (privato);
   `ordine-pubblico` (cost.) / `ordine-pubblico-internazionale` (privato, nome «Ordine pubblico»); `organo` (cost.) /
   `organo-dell-ente` (privato); `lacuna-normativa` (cost.) / `lacuna-del-diritto` (privato, fil. SSG) / `lacuna`
   (fil. A-L) / `lacune-dell-ordinamento` (storia, fil. SSG); `interpretazione-giuridica` (cost.) /
   `interpretazione-della-legge` (privato); `principio-di-uguaglianza` (nome «eguaglianza» in cost.).
3. **Voci di base richiamate ma non trattate** (la materia le presuppone): definirle una volta in
   `concetti-extra.json` della materia nuova con lo stesso id, `breve` e una definizione di 2–3 frasi che chiude con il
   rimando a parole («Si studia in Diritto privato, unità 14 «Il contratto in generale»»), e metterle in
   `programma.json → vociSecondarie` così le loro carte di glossario non pesano sul ripasso. Poche (10–30 per materia):
   solo quelle che servono davvero a link, mappe e relazioni.
4. **Rimandi tra materie a parole**, con nome della materia, numero d'ordine e titolo dell'unità (mai id di file),
   nella sintesi o nella definizione. Gli articoli sempre con la sigla: «art. 2082 c.c.», «art. 41 Cost.» (diventano
   da soli schede apribili anche se la materia madre non è nel corso scelto).
5. **Significato diverso → id diverso, mai un id del 1° anno riusato per un'altra cosa.** Convenzione: suffisso di
   ambito in fondo al nome italiano dell'istituto: `…-societaria`, `…-penale`, `…-amministrativo`, `…-ue`,
   `…-internazionale`, `…-tributaria`, `…-del-lavoro`, `…-processuale` (come già `imputabilita-civile`,
   `legittima-difesa-civile`, `regolamento-ue`, `direttiva-ue`, `sussidiarieta-ue`, `liberta-sindacale`).
6. **Niente `norme.json` nelle materie nuove per ora.** Sync e lettore conoscono due atti: la Costituzione (numeri
   1–139, materia senza `sigla: "c.c."`) e il Codice civile. Un `norme.json` con il Codice penale farebbe trattare
   «art. 52» come un articolo «di casa» alla maniera della Costituzione e toglierebbe a quella materia i rimandi a
   «art. 27 Cost.» (`altraCost` si attiva solo senza `norme` o con il Codice civile). Serve prima una modifica all'app.
7. **Subagenti in parallelo sulla stessa materia**: prima di partire, il coordinatore di materia scrive l'elenco degli
   id previsti (ripresi dal 1° anno + nuovi) e lo passa a tutti; i doppioni scoperti dopo si chiudono con `alias.json`.
   Aggiungere un elenco «ID CANONICI (<materia>)» in `CONTENUTI.md` è utile **solo** per gli id che la materia
   definisce davvero (vedi 2.2 punto 2: canonico ≠ definito).

**Dopo (piccola modifica all'app, resa possibile dalla disciplina sugli id):**

- Nel sync, un indice `public/content/voci-comuni.json`: per ogni id presente in più materie, `[slug, nome, breve]`.
- Nella scheda della voce (`Concetto.tsx`) e in `ConceptPop`: riga «Anche in: Diritto privato · Diritto costituzionale»
  per le materie del manifest (apre la voce dell'altra materia se è nel corso scelto, altrimenti la scheda breve,
  come già fanno gli articoli con `fuori`). Nessuna sintassi nuova nei contenuti: basta che gli id coincidano.
- Solo se servirà: `[[slug:id|testo]]` per un rimando esplicito a una voce che la materia non definisce.
- Correggere `canonicalIds()` e far fallire `check:build` se `mancanti` non è vuoto.

### 2.4 Rischi di collisione: quanti id e quali sono generici

- 3.413 id distinti; **763 sono di una sola parola** (22%), quasi tutti nomi comuni del diritto.
- Tra le materie del 1° anno: costituzionale ∩ storia 59, costituzionale ∩ privato 39, privato ∩ romano 13,
  filosofia A-L ∩ SSG 116. Con 20–25 materie nuove le omonimie cresceranno molto: per questo la regola è «stesso id
  solo se stesso istituto».
- **Id del 1° anno il cui significato è diverso da quello che una materia nuova intenderebbe** (non riusare; creare
  l'id con suffisso):

| Id esistente | Che cosa significa oggi (materia) | Che cosa vorrebbe dire nella materia nuova → id da usare |
|---|---|---|
| `azione` | diritto di agire in giudizio (privato) | azione di s.p.a. → `azione-societaria`; azione penale → `azione-penale` (cost. ha `obbligatorieta-azione-penale`); proc. civile può riusare `azione` |
| `quota` | quota di comunione (privato) | quota di s.r.l. → `quota-di-srl` |
| `invenzione` | ritrovamento di cosa smarrita (privato) | brevetto → `invenzione-industriale` |
| `commissione` | contratto di commissione (privato) | Commissione UE → `commissione-europea` (esiste); commissioni tributarie → `corte-di-giustizia-tributaria` |
| `mediazione` | contratto di mediazione (privato) | ADR → `mediazione-civile-e-commerciale` |
| `compromesso` | accordo arbitrale (privato) | va bene per proc. civile; mai per «preliminare» (`contratto-preliminare`) |
| `occupazione` | modo di acquisto della proprietà (privato) | lavoro → `occupazione-lavorativa`; amministrativo → `occupazione-acquisitiva`; internazionale → `occupazione-bellica` |
| `prescrizione`, `decadenza` | estinzione del diritto (privato) | penale → `prescrizione-del-reato`, `prescrizione-della-pena`; tributario → `decadenza-dell-accertamento` |
| `confessione` | prova civile (privato) | proc. penale → `confessione-dell-imputato`; ecclesiastico → `confessioni-religiose` (esiste in cost.) |
| `tutela`, `potesta` | tutela del minore, potestà (privato) | mai per «tutela giurisdizionale» (`tutela-giurisdizionale`, cost.) |
| `ratifica` | ratifica del falsus procurator (privato) | trattati → `ratifica-dei-trattati` |
| `recesso` | recesso dal contratto (privato) | UE → `recesso-dall-unione`; società → `recesso-del-socio`; lavoro → `licenziamento`, `dimissioni` |
| `rinvio` | rinvio nel diritto internazionale privato (privato) | UE → `rinvio-pregiudiziale-ue` (esiste); proc. → `rinvio-dell-udienza`, `giudizio-di-rinvio` |
| `successione` | subentro nei rapporti (privato) | internazionale → `successione-tra-stati` |
| `privilegio`, `regresso`, `opzione`, `onere`, `status`, `patrimonio`, `ente`, `interessi`, `solidarieta` | significato civilistico (privato) | riusare solo in quel senso (opzione su azioni → `diritto-di-opzione`; solidarietà costituzionale → `principio-solidaristico`) |
| `legittimazione` | idoneità a disporre (privato) / sostegno alle regole (cost.) | processo → `legittimazione-ad-agire` |
| `sussidiarieta` | orizzontale (privato) / verticale (cost.) | UE → `sussidiarieta-ue` (esiste); penale → `sussidiarieta-penale` |
| `regolamento` | regolamenti dell'esecutivo (cost.) | UE → `regolamento-ue` (esiste); condominio → `regolamento-di-condominio` (esiste) |
| `direttiva` | prescrizione «generale e debole» (filosofia A-L) | UE → `direttiva-ue` (esiste); amministrativo → `direttiva-amministrativa` |
| `parere`, `procedimento`, `ufficio`, `organo`, `autonomia`, `comune`, `provincia`, `sindaco` | nozioni di diritto pubblico (cost.) | amministrativo le riusa nello stesso senso; il procedimento della l. 241 → `procedimento-amministrativo` |
| `precedente` | prassi degli organi (cost.) | giudiziale → `precedente-giudiziale` (esiste in fil. M-Z) |
| `concordato` | accordo Stato–Santa Sede (storia) | crisi d'impresa → `concordato-preventivo`; tributario → `accertamento-con-adesione` |
| `confisca`, `tortura`, `giuria`, `demanio`, `prefetto`, `notaio`, `beneficio` | istituti storici (storia) | penale → `confisca-penale`; amministrativo → `beni-demaniali` (privato) |
| `illecito`, `sanzione`, `obbligo`, `divieto`, `permesso`, `regola`, `standard`, `dispositivo`, `comando` | categorie di teoria generale (filosofie) | penale → `reato`, `pena`; amministrativo → `sanzione-amministrativa`; processo → `dispositivo-della-sentenza` |
| `grazia`, `estradizione`, `arbitrato`, `espropriazione` | nozione costituzionale (cost.) | riusabili da penale, internazionale, proc. civile, amministrativo nello stesso senso |
| `senato`, `console`, `pretore`, `questore`, `prefetto`, `editto` | magistrature e organi romani o storici | organi di oggi → `questore-pubblica-sicurezza`, `agente-consolare`… |

- **Mancano nel 1° anno** (le definiscono le materie nuove, id suggeriti): `imprenditore`, `impresa`, `societa`
  (attenzione: nelle filosofie `societa` è la società civile → usare `societa-commerciale` e `contratto-di-societa`),
  `lavoro-subordinato`, `contratto-di-lavoro`, `reato`, `dolo`, `colpa`, `pena`, `provvedimento-amministrativo`,
  `tributo`, `imposta`, `giurisdizione-civile`, `competenza`, `trattato-internazionale`, `mercato-interno`.
  Esistono già e vanno ripresi: `azienda`, `titolo-di-credito`, `cambiale`, `assegno-bancario`, `impresa-familiare`,
  `statuto-dei-lavoratori`, `contratto-collettivo`, `diritto-sciopero`, `serrata`, `liberta-sindacale`,
  `atto-amministrativo`, `interesse-legittimo`, `capacita-contributiva`.

### 2.5 Convenzioni di nome (da imporre a tutti i subagenti)

1. Nome italiano canonico dell'istituto, singolare, senza articoli iniziali; latino e lingue straniere restano tali
   (`in-house-providing`, `ne-bis-in-idem`, `favor-rei`).
2. Persone: nome più noto, come già nel 1° anno (`kelsen`, `santi-romano`, `max-weber`, `cesare-beccaria`): controllare
   sempre il TSV, perché le filosofie non sono coerenti (`kelsen`, `hart`, `kant`, `marx` ma `karl-marx`, `max-weber`,
   `jurgen-habermas` nelle materie M-Z/SSG): si riprende l'id della materia in cui la persona ha più collegamenti.
3. Organi e corti con il nome intero se generico altrove: `corte-di-cassazione`, `corte-di-giustizia-ue`,
   `corte-europea-dei-diritti-dell-uomo`, `consiglio-di-stato`, `tar`, `csm` (già esistenti).
4. Norme e atti: `legge-241-1990`, `d-lgs-231-2001`, `codice-penale`, `codice-di-procedura-civile`, `tfue`, `tue`,
   `carta-diritti-ue` (esiste), `cedu` (esiste), `statuto-dei-lavoratori` (esiste), `codice-rocco` (storia: il codice
   del 1930 come fatto storico; penale usa `codice-penale`).
5. Sentenze: `sentenza-<nome>` come `sentenza-granital`, `sentenza-mancuso` (`sentenza-costa-enel`, `sentenza-franzese`).
6. Principi: `principio-di-…` (`principio-di-legalita` esiste in cost.: penale lo riusa e lo ridefinisce;
   `principio-di-offensivita`, `principio-di-tassativita`).
7. Suffisso di ambito solo quando serve a distinguere (2.3 punto 5); mai prefissi con il nome della materia.
8. Niente id di una sola parola per le voci nuove se la parola è comune nel linguaggio giuridico e l'istituto ha un
   nome più preciso (`concorso-di-persone`, non `concorso`; `delitto-tentato`, non `tentativo`).
9. Eventi: `ev-<id della voce>`; stessa data già presente in un'altra materia: stesso id d'evento, così un domani si
   possono unire le cronologie.

---

## 3. Misure attuali (la barra per le materie nuove)

Da `corso.json` dopo il sync (comprende i collegamenti aggiunti dagli `oltre`).

| Materia | Unità | Voci | Relazioni | Archi per voce | Voci isolate | `collegato` | Nodi di mappa | Nodi per unità (mediana; min–max) | Nodi con voce | Voci in mappa | Link ogni 100 parole | Link per lezione |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Diritto costituzionale | 28 | 706 | 1.796 | 2,54 | 3 | 43% | 1.972 | 68 (35–110) | 60% | 100% | 2,59 | 21,0 |
| Diritto privato | 27 | 524 | 1.126 | 2,15 | 0 | 44% | 2.321 | 76 (32–191) | 35% | 100% | 1,73 | 19,3 |
| Diritto romano | 16 | 591 | 1.570 | 2,66 | 4 | 31% | 1.639 | 95 (63–177) | 66% | 100% | 2,40 | 20,8 |
| Storia del diritto italiano | 24 | 808 | 1.613 | 2,00 | 4 | 23% | 1.684 | 72 (42–113) | 64% | 100% | 2,90 | 17,4 |
| Filosofia del diritto (A-L) | 14 | 474 | 1.039 | 2,19 | 2 | 36% | 1.065 | 74 (53–101) | 63% | 99% | 2,03 | 19,3 |
| Filosofia del diritto M-Z | 16 | 373 | 870 | 2,33 | 0 | 16% | 750 | 42 (32–86) | 65% | 100% | 1,83 | 17,5 |
| Filosofia del diritto SSG | 20 | 402 | 958 | 2,38 | 0 | 40% | 1.173 | 60 (40–81) | 67% | 100% | 2,09 | 19,2 |

In tutte: etichetta sul 100% delle relazioni, profondità delle mappe 5 (mediana e massimo), al più 8 figli per nodo,
0 id citati e non definiti. Nei soli file delle unità (prima degli `oltre`) gli archi per voce sono 1,5–2,1 e la
quota di `collegato` 13–31%: gli `oltre` aggiungono molti archi, spesso di tipo `collegato` con etichetta precisa
(«è uno dei», «si distingue dalla»).

Tipi di relazione più usati (dopo `collegato`):

| Materia | 1° | 2° | 3° | 4° | Etichette più frequenti |
|---|---|---|---|---|---|
| Costituzionale | contrasta 15% | parte-di 13% | esempio-di 11% | crea 6% | è uno dei, si distingue dalla, è una, è un tipo di |
| Privato | contrasta 21% | esempio-di 16% | parte-di 10% | causa 4% | è un, è uno dei, si distingue dalla, è un caso di, è una forma di |
| Romano | parte-di 14% | crea 11% | influenza 11% | interpreta 9%, testimonia 8% | è un esempio di, è una delle, rientra in, scrive i |
| Storia | crea 17% | contrasta 13% | parte-di 12% | influenza 9% | istituisce la, fonda la, emana le, ispira il, sostituisce il |
| Filosofia A-L | contrasta 13% | interpreta 13% | parte-di 11% | crea 7% | è una specie di, fonda la, è il maestro di |
| Filosofia M-Z | contrasta 17% | parte-di 16% | crea 14% | interpreta 13% | scrive, distingue, critica il, confluisce nella |
| Filosofia SSG | contrasta 12% | crea 10% | parte-di 10% | interpreta 9% | è un esempio di, scrive, si oppone al, teorizza il |

Voci più collegate (i centri della costellazione): costituzionale `corte-costituzionale` 51,
`presidente-della-repubblica` 38, `parlamento` 37, `regioni` 33, `legge-ordinaria` 30; privato `contratto` 26,
`proprieta` 20, `obbligazione` 18, `trascrizione` 16, `responsabilita-extracontrattuale` 16; storia `statuto-albertino`
32, `ius-commune` 31, `codice-napoleone` 24.

**Barra per una materia nuova** (positivo = dogmatico come privato/costituzionale): ≥ 2,0 relazioni per voce già nei
file delle unità; `collegato` ≤ 25% per unità; 0 voci isolate; 100% delle voci dell'unità nella mappa; 60–90 nodi per
unità, 5 livelli, ≤ 8 figli; 55–65% dei nodi con voce; ≥ 2 link ogni 100 parole e ≈ 20 per lezione; 20–30 voci per
unità; 0 «citati ma non definiti»; una relazione per coppia in tutta la materia. Per una materia positiva il mix
atteso è quello di privato e costituzionale: `contrasta` (istituti che si distinguono), `esempio-di`/`parte-di`
(specie–genere, elementi), `causa` (presupposto → effetto), `crea` (organo → atto), `supera` (riforma → disciplina
precedente).

Punti deboli noti del 1° anno, da non ripetere: coppie collegate due volte in unità diverse (privato 31,
costituzionale 75, storia 57, romano 116, filosofie 18–33); 27 etichette d'arco oltre i 34 caratteri (privato 7,
costituzionale 4, storia 14, SSG 2); in privato solo il 35% dei nodi apre una voce.

---

## 4. Voci del 1° anno che le materie nuove dovranno quasi certamente riusare

Id esatti; tra parentesi la materia madre quando non è quella del titolo. Elenco completo in `voci-1-anno.tsv`.

### 4.1 Da Diritto privato (`diritto-privato`)

**→ Diritto commerciale (I e II), mercati agroalimentari, crisi d'impresa**
`azienda`, `impresa-familiare`, `consumatore`, `professionista-del-consumo`, `contratto`, `autonomia-contrattuale`,
`condizioni-generali-di-contratto`, `clausole-vessatorie-consumo`, `pratiche-commerciali-scorrette`,
`ritardi-nelle-transazioni-commerciali`, `personalita-giuridica`, `autonomia-patrimoniale`, `patrimonio-separato`,
`associazione-riconosciuta`, `associazione-non-riconosciuta`, `fondazione`, `ente`, `organo-dell-ente`,
`registro-delle-persone-giuridiche`, `rappresentanza`, `procura`, `mandato`, `commissione`, `agenzia`, `mediazione`,
`appalto`, `trasporto`, `somministrazione`, `contratto-estimatorio`, `assicurazione`, `leasing-finanziario`, `factoring`,
`cartolarizzazione`, `titolo-di-credito`, `cambiale`, `girata-cambiaria`, `avallo`, `accettazione-cambiaria`,
`assegno-bancario`, `assegno-circolare`, `non-trasferibilita-assegno`, `provvista-e-valuta`, `conto-corrente-bancario`,
`apertura-di-credito`, `deposito-bancario`, `mutuo`, `anatocismo`, `usura`, `interessi`, `fideiussione`,
`garanzia-autonoma`, `pegno`, `pegno-non-possessorio`, `ipoteca`, `privilegio`, `par-condicio-creditorum`,
`responsabilita-patrimoniale`, `azione-revocatoria`, `azione-surrogatoria`, `cessione-dei-beni-ai-creditori`,
`cessione-del-credito`, `cessione-del-contratto`, `solidarieta`, `obbligazione`, `responsabilita-del-produttore`,
`beni-immateriali`, `trust`, `negozio-fiduciario`, `pubblicita`, `opzione`, `prelazione-contrattuale-e-legale`.

**→ Diritto civile I e II (contratto, interpretazione, parte speciale)**
`negozio-giuridico`, `elementi-del-negozio`, `requisiti-del-contratto`, `causa-del-contratto`, `oggetto-del-contratto`,
`proposta-e-accettazione`, `proposta-irrevocabile`, `revoca-della-proposta`, `responsabilita-precontrattuale`,
`interesse-negativo`, `contratto-preliminare`, `esecuzione-specifica-dell-obbligo-di-contrarre`, `forma-ad-substantiam`,
`forma-ad-probationem`, `forma-convenzionale`, `interpretazione-del-contratto`, `interpretazione-contro-il-predisponente`,
`interpretazione-sistematica-del-contratto`, `integrazione-del-contratto`, `principio-di-conservazione-del-contratto`,
`interpretazione-della-legge`, `analogia`, `ratio-legis`, `nullita`, `nullita-parziale`, `nullita-di-protezione`,
`conversione-del-contratto-nullo`, `annullabilita`, `convalida`, `vizi-del-consenso`, `errore-vizio`, `errore-ostativo`,
`dolo-determinante`, `dolo-incidente`, `violenza-morale`, `rescissione`, `risoluzione-per-inadempimento`,
`risoluzione-per-impossibilita`, `eccessiva-onerosita-sopravvenuta`, `presupposizione`, `diffida-ad-adempiere`,
`clausola-risolutiva-espressa`, `termine-essenziale`, `eccezione-di-inadempimento`, `clausola-penale`,
`caparra-confirmatoria`, `caparra-penitenziale`, `recesso`, `simulazione`, `condizione-contrattuale`,
`contratto-a-favore-di-terzo`, `contratto-per-persona-da-nominare`, `contratti-misti-e-collegati`,
`forza-vincolante-del-contratto`, `consenso-traslativo`, `compravendita`, `vendita-obbligatoria`,
`garanzia-per-vizi-vendita`, `evizione`, `aliud-pro-alio`, `locazione`, `donazione`, `transazione`, `adempimento`,
`inadempimento`, `responsabilita-da-inadempimento`, `danno-da-inadempimento`, `mora-del-debitore`,
`obbligazioni-di-mezzi-e-di-risultato`, `responsabilita-extracontrattuale`, `danno-ingiusto`, `danno-non-patrimoniale`,
`danno-biologico`, `nesso-causale-illecito`, `perdita-di-chance`, `reintegrazione-in-forma-specifica`,
`arricchimento-senza-causa`, `pagamento-dell-indebito`, `abuso-del-diritto`, `apparenza`, `ipoteca`,
`patto-commissorio`, `patto-marciano` (prestito vitalizio ipotecario), `trascrizione`.

**→ Diritto del lavoro e sindacale, processo del lavoro**
`contratto`, `norme-inderogabili`, `norme-derogabili`, `nullita-parziale`, `diritti-indisponibili`, `rinunzia`,
`transazione`, `prescrizione`, `decadenza`, `sospensione-della-prescrizione`, `recesso`, `appalto`, `somministrazione`,
`mandato`, `agenzia`, `impresa-familiare`, `azienda`,
`responsabilita-dei-preponenti`, `danno-biologico`, `danno-non-patrimoniale`, `privilegio`, `associazione-non-riconosciuta`
(sindacati); da costituzionale: `diritto-al-lavoro`, `principio-lavorista`, `liberta-sindacale`, `diritto-sciopero`,
`serrata`, `contratto-collettivo`, `statuto-dei-lavoratori`, `servizi-pubblici-essenziali`, `diritti-sociali`,
`uguaglianza-sostanziale`, `azioni-positive`, `divieto-di-discriminazione`, `cnel`.

**→ Diritto di famiglia e successioni (civile, parte speciale)**
`matrimonio`, `unione-civile`, `convivenza-di-fatto`, `separazione-personale`, `divorzio`, `assegno-divorzile`,
`comunione-legale`, `separazione-dei-beni`, `fondo-patrimoniale`, `responsabilita-genitoriale`, `affidamento-dei-figli`,
`stato-di-figlio`, `riconoscimento-del-figlio`, `adozione-del-minore`, `alimenti`, `mantenimento-familiare`,
`amministrazione-di-sostegno`, `successione-mortis-causa`, `successione-legittima`, `testamento`, `legittimari`,
`quota-di-legittima`, `azione-di-riduzione`, `collazione`, `accettazione-eredita`, `beneficio-d-inventario`, `legato`.

**→ Procedura civile (cognizione, esecuzione), dal lato sostanziale**
`azione`, `cosa-giudicata`, `onere-della-prova`, `presunzione`, `prova-legale`, `prova-testimoniale`, `confessione`,
`giuramento`, `atto-pubblico`, `scrittura-privata`, `data-certa`, `compromesso`, `processo-esecutivo`, `pignoramento`,
`espropriazione-forzata`, `sequestro-conservativo`, `azioni-possessorie`, `azione-di-rivendicazione`,
`trascrizione-domande-giudiziali`, `responsabilita-patrimoniale`, `prescrizione`, `interruzione-della-prescrizione`,
`legittimazione`, `diritto-potestativo`, `diritto-soggettivo`, `interesse-legittimo`, `capacita-di-agire`.

**→ Internazionale privato, UE**: `diritto-internazionale-privato`, `criterio-di-collegamento`, `lex-rei-sitae`,
`rinvio`, `ordine-pubblico-internazionale`, `condizione-di-reciprocita`, `cittadinanza`.

### 4.2 Da Diritto costituzionale (`diritto-costituzionale`)

**→ Diritto amministrativo I e II**
`pubblica-amministrazione`, `atto-amministrativo`, `procedimento`, `parere`, `organo`, `ufficio`, `rapporto-organico`,
`ente-pubblico`, `ente-territoriale`, `enti-locali`, `comune`, `provincia`, `citta-metropolitane`, `regioni`,
`autarchia`, `autonomia`, `decentramento-burocratico`, `decentramento-istituzionale`, `sussidiarieta`,
`differenziazione-e-adeguatezza`, `leale-collaborazione`, `potere-sostitutivo`, `buon-andamento-e-imparzialita`,
`principio-di-legalita`, `riserva-di-legge`, `separazione-politica-amministrazione`, `spoil-system`,
`concorso-pubblico`, `funzionario-pubblico`, `funzionario-di-fatto`, `alta-amministrazione`, `interesse-legittimo`,
`diritto-affievolito`, `diritti-pubblici-soggettivi`, `interessi-diffusi`, `interesse-collettivo`,
`vizi-di-legittimita`, `incompetenza`, `eccesso-di-potere`, `violazione-di-legge`, `vizi-di-merito`,
`controllo-di-legittimita`, `controllo-di-merito`, `annullamento`, `efficacia-atto`, `validita-atto`,
`perfezione-atto`, `atto-complesso`, `atto-collettivo`, `ricorsi-amministrativi`, `ricorso-gerarchico`,
`ricorso-straordinario-al-presidente-della-repubblica`, `giurisdizione-amministrativa`, `giurisdizione-esclusiva`,
`giurisdizione-di-merito`, `tar`, `consiglio-di-stato`, `corte-dei-conti`, `regolamento`, `regolamenti-governativi`,
`regolamenti-ministeriali`, `circolare-amministrativa`, `delegificazione`, `riforma-bassanini`, `beni-pubblici`,
`espropriazione`, `servizi-pubblici-essenziali`, `difensore-civico`, `agcom`, `garante-privacy`, `avvocatura-dello-stato`.

**→ Diritto penale I e II, procedura penale I e II, sociologia del carcere**
`principio-di-legalita`, `riserva-di-legge`, `riserva-assoluta`, `riserva-di-giurisdizione`, `irretroattivita`,
`responsabilita-penale-personale`, `funzione-rieducativa-della-pena`, `pena-di-morte`, `presunzione-di-non-colpevolezza`,
`liberta-personale`, `carcerazione-preventiva`, `fermo-di-polizia`, `misure-di-sicurezza`, `misure-di-prevenzione`,
`liberta-di-domicilio`, `liberta-di-corrispondenza`, `diritto-di-difesa`, `giusto-processo`, `giudice-naturale`,
`obbligatorieta-azione-penale`, `pubblico-ministero`, `magistratura`, `csm`, `corte-di-cassazione`, `corte-d-assise`,
`giudice-di-pace`, `giudici-speciali`, `tribunali-militari`, `nomofilachia`, `ricorso-in-cassazione`, `cosa-giudicata`,
`amnistia-e-indulto`, `grazia`, `estradizione`, `immunita-parlamentari`, `insindacabilita-parlamentare`,
`reati-ministeriali`, `reati-di-opinione`, `alto-tradimento`, `attentato-alla-costituzione`, `segreto-di-stato`,
`patrocinio-dei-non-abbienti`, `trattamento-sanitario-obbligatorio`, `ragionevolezza`, `questione-di-legittimita`,
`sentenza-additiva`, `sentenza-interpretativa`, `corte-europea-dei-diritti-dell-uomo`, `cedu`; da storia:
`codice-rocco`, `codice-zanardelli`, `scuola-classica`, `scuola-positiva`, `processo-inquisitorio`; dalle filosofie:
`cesare-beccaria`, `michel-foucault`, `panopticon`, `biopolitica`, `illecito`, `sanzione`.

**→ Diritto dell'Unione europea, internazionale (pubblico e privato)**
`unione-europea`, `trattati-ue`, `trattato-di-maastricht`, `trattato-di-amsterdam`, `trattato-di-nizza`,
`trattato-di-lisbona`, `carta-diritti-ue`, `consiglio-europeo`, `consiglio-ue`, `commissione-europea`,
`parlamento-europeo`, `corte-di-giustizia-ue`, `banca-centrale-europea`, `cittadinanza-europea`, `regolamento-ue`,
`direttiva-ue`, `decisione-ue`, `diretta-applicabilita`, `effetto-diretto-ue`, `primato-del-diritto-ue`,
`non-applicazione-diritto-ue`, `controlimiti`, `sentenza-granital`, `rinvio-pregiudiziale-ue`, `sussidiarieta-ue`,
`legge-europea`, `legge-delegazione-europea`, `governance-europea` (fil. SSG); internazionale: `comunita-internazionale`,
`diritto-internazionale-generale`, `diritto-internazionale-pattizio`, `consuetudine`, `opinio-iuris`,
`adattamento-automatico`, `ordine-di-esecuzione`, `legge-di-autorizzazione-alla-ratifica`, `rinvio-mobile`, `rinvio-fisso`,
`norma-interposta`, `principio-internazionalista`, `onu`, `corte-internazionale-di-giustizia`,
`dichiarazione-universale-dei-diritti-dell-uomo`, `cedu`, `corte-europea-dei-diritti-dell-uomo`, `sovranita`, `stato`,
`territorio`, `mare-territoriale`, `piattaforma-continentale`, `confini-dello-stato`, `immunita-territoriale`,
`extraterritorialita`, `diritto-di-asilo`, `estradizione`, `apolide`, `straniero`, `condizione-giuridica-dello-straniero`,
`stato-di-guerra`, `confederazione-di-stati`, `unione-di-stati`, `stati-esigui`; da storia: `societa-delle-nazioni`,
`diritto-internazionale`.

**→ Diritto costituzionale comparato**
`forma-di-stato`, `forma-di-governo`, `stato-liberale`, `stato-sociale`, `stato-democratico-pluralista`,
`stato-autoritario`, `stato-socialista`, `stato-federale`, `stato-regionale`, `stato-unitario`, `stato-composto`,
`governo-parlamentare`, `governo-presidenziale`, `governo-semipresidenziale`, `governo-direttoriale`,
`governo-assembleare`, `governo-di-gabinetto`, `coabitazione`, `monarchia-costituzionale`,
`razionalizzazione-del-parlamentarismo`, `separazione-dei-poteri`, `montesquieu`, `costituzione-rigida`,
`costituzione-flessibile`, `costituzione-ottriata`, `costituzione-consuetudinaria`, `potere-costituente`,
`revisione-costituzionale`, `giustizia-costituzionale`, `sistema-elettorale`, `sistema-maggioritario`,
`sistema-proporzionale`, `bipartitismo`, `sistema-dei-partiti`, `convenzioni-costituzionali`, `self-restraint`;
dalle filosofie M-Z: `common-law`, `precedente-giudiziale`, `overruling`, `distinguishing`, `equity`.

**→ Diritto ecclesiastico e canonico**
`liberta-religiosa`, `laicita`, `laicita-dello-stato`, `confessioni-religiose`, `intese-con-le-confessioni`,
`patti-lateranensi`, `accordo-di-villa-madama`, `principio-concordatario`, `questione-romana`,
`legge-delle-guarentigie`, `obiezione-di-coscienza`, `scuole-non-statali`, `liberta-di-insegnamento`,
`formazioni-sociali`, `divorzio`, `matrimonio` (privato); da storia: `concordato`, `diritto-canonico`,
`corpus-iuris-canonici`, `codice-di-diritto-canonico`, `giurisdizionalismo`, `graziano`, `decretali`.

**→ Diritto tributario, economia politica, finanza pubblica**
`capacita-contributiva`, `progressivita-tributaria`, `riserva-di-legge`, `riserva-relativa`, `principio-di-uguaglianza`,
`doveri-costituzionali`, `principio-solidaristico`, `irretroattivita`, `interpretazione-autentica`, `decreto-legge`,
`decreto-legislativo`, `legge-delega`, `testo-unico`, `circolare-amministrativa`, `legge-di-bilancio`,
`equilibrio-di-bilancio`, `copertura-finanziaria`, `federalismo-fiscale`, `autonomia-finanziaria`, `tributi-propri`,
`fondo-perequativo`, `corte-dei-conti`, `ufficio-parlamentare-di-bilancio`, `liberta-di-iniziativa-economica`,
`nazionalizzazione`, `funzione-sociale-della-proprieta`, `banca-centrale-europea`; da privato: `obbligazione`,
`solidarieta`, `prescrizione`, `decadenza`, `interessi`, `domicilio`, `residenza`, `abuso-del-diritto`.

**→ Tutte le materie positive (fonti e teoria generale)**
`fonti-del-diritto`, `gerarchia-delle-fonti` (privato), `criterio-gerarchico`, `criterio-cronologico`,
`criterio-di-specialita`, `criterio-di-competenza`, `abrogazione`, `legge-ordinaria`, `legge-costituzionale`,
`decreto-legge`, `decreto-legislativo`, `regolamento`, `consuetudine`, `norma-giuridica`, `disposizione`,
`interpretazione-giuridica`, `interpretazione-estensiva`, `interpretazione-conforme-a-costituzione`, `analogia`,
`diritto-vivente`, `corte-costituzionale`, `giudizio-incidentale`, `sentenza-di-accoglimento`, `costituzione-italiana`,
`diritti-inviolabili`, `principio-di-uguaglianza`, `tutela-giurisdizionale`, `diritto-soggettivo`, `capacita-giuridica`,
`persona-giuridica`, `certezza-del-diritto`.

### 4.3 Da Filosofia e Storia

**→ Sociologia del diritto, sociologia del carcere, organizzazione del lavoro**
`sociologia-del-diritto` (M-Z, SSG), `max-weber` (cost., M-Z, SSG), `emile-durkheim`, `eugen-ehrlich`, `diritto-vivente`,
`niklas-luhmann`, `sistema-autopoietico`, `talcott-parsons`, `funzionalismo`, `roscoe-pound`,
`giurisprudenza-sociologica`, `realismo-giuridico-americano`, `oliver-wendell-holmes`, `jurgen-habermas`, `karl-marx`
(M-Z, SSG; in A-L è `marx`), `michel-foucault`, `panopticon`, `biopolitica`, `dispositivo`, `normalizzazione`,
`governance`, `globalizzazione`, `pluralismo-giuridico`, `santi-romano`, `istituzionalismo` /
`teoria-istituzionalistica`, `legittimazione`, `potere`, `burocrazia` (storia), `fordismo` (SSG), `efficacia`, `sanzione`.

**→ Storia del diritto commerciale, diritto della navigazione**
`ius-mercatorum`, `lex-mercatoria` (fil. A-L), `mercanzia`, `corporazioni`, `commenda`, `compagnia`,
`lettera-di-cambio`, `assicurazione`, `code-de-commerce`, `codice-di-commercio-1882`, `codice-civile-1942`,
`codice-civile-1865`, `codice-napoleone`, `mercantilismo`, `supremo-magistrato-del-commercio`,
`reale-compagnia-delle-assicurazioni-marittime`, `ordinanza-marittima-del-1759`, `codice-marittimo-di-de-jorio`,
`carta-del-lavoro`, `corporativismo`, `legislazione-sociale`, `notaio`, `statuti-comunali`;
da romano: `societas`, `emptio-venditio`, `locatio-conductio`, `mandatum`, `stipulatio`, `ius-gentium`, `ius-commercium`.

**→ Teoria dell'interpretazione (civile II, «L'interpretazione tra legge e contratto»)**
`interpretazione-giuridica`, `interpretazione-letterale`, `interpretazione-sistematica`, `interpretazione-teleologica`,
`interpretazione-evolutiva`, `precomprensione`, `ermeneutica`, `bilanciamento`, `ragionevolezza`, `principi-supremi`,
`ronald-dworkin`, `defettibilita`, `vaghezza`, `kelsen`, `giuspositivismo`, `neocostituzionalismo`, `certezza-del-diritto`.

---

## 5. Controlli automatici da far girare

Per ogni materia nuova, nell'ordine. I primi quattro li può lanciare il subagente sui propri file; dal sync in poi
solo il coordinatore (regola di `AGENTS.md`).

| # | Comando | Che cosa garantisce per mappe e collegamenti |
|---|---|---|
| 1 | `node studio/scripts/validate-content.mjs "<Materia>/05 - Contenuti/uNN.json"` | formato; tipi di relazione validi; nessun arco su se stesso; id citati definiti o canonici (**attenzione al buco dei canonici**, 2.2); mappa ≥ 3 livelli, etichette ≤ 60 |
| 2 | `node piani/strumenti/controlla-mappe-materia.mjs "<Materia>" --dettagli` (Appendice A) | le regole della rassegna applicate ai file nuovi: una voce un nodo, un nodo una cosa, etichette ≤ 48, note ≤ 95, ≤ 8 figli, ≤ 5 livelli, voci dell'unità tutte in mappa, etichetta dell'arco presente e ≤ 34, coppie ripetute, `collegato` ≤ 25%, ≥ 1,5–2 archi per voce, voci isolate o mai citate, **ogni id definito nella materia**, e il confronto con le altre materie: id uguali con nome diverso (`≠`), nomi uguali con id diverso (`⇄`) |
| 3 | `python3 piani/strumenti/collega-voci.py "<Materia>"` (prova) poi `--scrivi` | link `[[id\|testo]]` alla prima menzione in ogni sintesi; poi rilanciare il n. 1 |
| 4 | `grep -i "<nome>" piani/fase-anni/analisi/voci-1-anno.tsv` prima di ogni id nuovo | riuso degli id del 1° anno |
| 5 | `cd studio && node scripts/sync-content.mjs` | deve stampare **zero** «concetti citati ma non definiti», zero «unità saltata», zero avvisi di `quadro`/`oltre`; controllare che voci e relazioni contate siano quelle attese |
| 6 | Misure del § 3 sulla materia nuova (lo script delle misure di `piani/stato-qualita.md`; copia in `/private/tmp/claude-501/s/439719576151/scratchpad/misure.mjs`) | confronto con la barra: archi per voce, `collegato`, nodi per unità, link ogni 100 parole |
| 7 | `node studio/scripts/check-graph-layout.mjs` | costellazione senza nomi sovrapposti, etichette posate, tempi (materie fino a ~800 voci sono già provate; oltre, guardare i tempi) |
| 8 | `node studio/scripts/check-domande.mjs`, `check-corsi.mjs`, `check-cerca.mjs` | glossario (premesse delle persone), corsi, indice di ricerca con le voci nuove |
| 9 | `npm run check:letture` (comprende `check-mappa-geometrica`, `check-mappa-corpus`) e `npm run check:mappa` (`check-mappa-personale`) | mappa personale: servono solo se la materia ha Originali; per ogni documento nuovo vanno generati i segni di prova (`genera-segni-campione.mjs`) e aggiornati gli elenchi delle materie negli script |
| 10 | `npm run build && npm run check:build` | tutto insieme (comprende 7–9, responsive su 11 dispositivi, navigazione) |
| 11 | Dopo la prima pubblicazione, a ogni modifica: `node piani/strumenti/controlla-id.mjs` | nessun id di lezione, domanda, voce o evento perso; la mappa non perde nodi |
| 12 | Rassegna a campione nel browser (porta 7101): Mappa → Per unità, Tutti i collegamenti, pannello della voce | frasi «da verbo a» sensate, nessun arco assurdo, nodi che aprono la voce giusta |

Per una rassegna successiva delle mappe (materia già pubblicata) resta valido il giro di
`piani/strumenti/rassegna-mappe.mjs`: `mostra` → proposta in `piani/fase-mappe/<slug>/uNN.json` → `verifica` →
`applica`; richiede il `corso.json` del sync e confronta con la mappa esistente (non sfoltire, non perdere voci).

---

## Appendice A — `controlla-mappe-materia.mjs`

Provato sulle sette materie del 1° anno (errori attuali: privato 11, costituzionale 8, storia 17, filosofia A-L 4,
SSG 4, romano 0, M-Z 0: etichette lunghe e coppie ripetute nella stessa unità). Lavora sui file delle unità, senza sync.
La radice del progetto si può cambiare con la variabile `IURIS`.

```js
// Controllo di mappe e collegamenti di una materia, direttamente sui file delle unità (non serve il sync).
//   node controlla-mappe-materia.mjs "<Cartella materia>" [--dettagli]
// Regole: quelle di piani/strumenti/rassegna-mappe.mjs (verifica) + confronto degli id con le altre materie.
import fs from 'node:fs';
import path from 'node:path';
const radice = process.env.IURIS ?? '/Users/carlogalli/Desktop/IURIS';
const [cartella, ...opz] = process.argv.slice(2);
const dettagli = opz.includes('--dettagli');
const TIPI = ['parte-di', 'crea', 'supera', 'influenza', 'contrasta', 'evolve-in', 'testimonia', 'interpreta', 'causa', 'esempio-di', 'collegato'];
const leggi = (dir) => fs.readdirSync(dir).filter((f) => /^u\d+\.json$/.test(f)).sort().map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
const dirDi = (c) => path.join(radice, c, '05 - Contenuti');
const unita = leggi(dirDi(cartella));
const voci = new Map();
for (const u of unita) for (const c of u.concetti) if (!voci.has(c.id)) voci.set(c.id, { ...c, unita: u.id });
for (const f of ['concetti-extra.json']) { const p = path.join(dirDi(cartella), f); if (fs.existsSync(p)) for (const c of JSON.parse(fs.readFileSync(p, 'utf8'))) if (!voci.has(c.id)) voci.set(c.id, c); }
for (const f of fs.readdirSync(dirDi(cartella)).filter((f) => /^oltre.*\.json$/.test(f))) for (const c of JSON.parse(fs.readFileSync(path.join(dirDi(cartella), f), 'utf8')).nuovi ?? []) if (!voci.has(c.id)) voci.set(c.id, c);
const err = [], avv = [];
const links = (s) => [...(s || '').matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)].map((m) => m[1].trim());
let nodi = 0, nodiVoce = 0, parole = 0, nLink = 0;
const coppie = new Map(), rel = [], inMappaTot = new Set(), citati = new Set();
for (const u of unita) {
  const inMappa = new Map(); let prof = 0;
  const visita = (n, liv, padre) => {
    nodi++; prof = Math.max(prof, liv);
    if (n.testo?.length > 48) err.push(`${u.id}: etichetta lunga (${n.testo.length}) «${n.testo}»`);
    if (n.nota?.length > 95) err.push(`${u.id}: nota lunga (${n.nota.length}) sul nodo «${n.testo}»`);
    if (n.figli?.length > 8) err.push(`${u.id}: «${n.testo}» ha ${n.figli.length} figli (max 8)`);
    if (n.figli?.length === 1 && liv > 1) avv.push(`${u.id}: «${n.testo}» ha un solo figlio`);
    if (liv > 5) err.push(`${u.id}: «${n.testo}» al livello ${liv} (max 5)`);
    if (n.concetto) {
      nodiVoce++; citati.add(n.concetto);
      if (!voci.has(n.concetto)) err.push(`${u.id}: nodo «${n.testo}» apre la voce ${n.concetto}, non definita nella materia`);
      if (liv > 1) inMappa.set(n.concetto, [...(inMappa.get(n.concetto) ?? []), n.testo]);
      if (liv > 1 && /( · | \/ | ↔ | → | vs )/.test(n.testo)) err.push(`${u.id}: «${n.testo}» [${n.concetto}] elenca più cose ma apre una voce sola`);
      if (padre?.concetto === n.concetto) err.push(`${u.id}: «${n.testo}» ripete la voce del padre`);
    }
    for (const f of n.figli ?? []) visita(f, liv + 1, n);
  };
  visita(u.mappa, 1, null);
  if (prof < 3) err.push(`${u.id}: mappa poco profonda (${prof})`);
  for (const [id, t] of inMappa) { inMappaTot.add(id); if (t.length > 1) err.push(`${u.id}: la voce ${id} è su ${t.length} nodi (${t.map((x) => `«${x}»`).join(', ')})`); }
  if (u.mappa.concetto) inMappaTot.add(u.mappa.concetto);
  const fuori = u.concetti.filter((c) => !inMappa.has(c.id) && u.mappa.concetto !== c.id);
  if (fuori.length) avv.push(`${u.id}: ${fuori.length} voci dell'unità fuori dalla mappa: ${fuori.slice(0, 8).map((c) => c.id).join(', ')}`);
  for (const l of u.lezioni) { parole += (l.sintesi || '').split(/\s+/).length; const ls = links(l.sintesi); nLink += ls.length; for (const id of [...ls, ...l.concetti]) { citati.add(id); if (!voci.has(id)) err.push(`${l.id}: cita ${id}, non definita nella materia (il link resta testo semplice)`); } }
  let gen = 0;
  for (const r of u.relazioni) {
    const w = `${u.id}: ${r.da} → ${r.a}`; rel.push(r); citati.add(r.da); citati.add(r.a);
    for (const x of [r.da, r.a]) if (!voci.has(x)) err.push(`${w}: ${x} non è definita nella materia (il sync scarta il collegamento)`);
    if (!TIPI.includes(r.tipo)) err.push(`${w}: tipo ${r.tipo}`);
    if (!r.etichetta) err.push(`${w}: manca l'etichetta`); else if (r.etichetta.length > 34) err.push(`${w}: etichetta lunga «${r.etichetta}»`);
    const k = [r.da, r.a].sort().join('|');
    if (coppie.has(k)) (coppie.get(k) === u.id ? err : avv).push(`${w}: coppia già collegata in ${coppie.get(k)}`); else coppie.set(k, u.id);
    if (r.tipo === 'collegato') gen++;
  }
  if (u.relazioni.length && gen / u.relazioni.length > 0.25) avv.push(`${u.id}: ${gen} collegamenti su ${u.relazioni.length} di tipo generico «collegato»`);
  if (u.relazioni.length < u.concetti.length * 1.5) avv.push(`${u.id}: ${u.relazioni.length} collegamenti per ${u.concetti.length} voci definite (obiettivo ≥ 2 per voce)`);
}
const grado = new Map(); for (const r of rel) for (const x of [r.da, r.a]) grado.set(x, (grado.get(x) ?? 0) + 1);
const isolate = [...voci.keys()].filter((id) => !grado.has(id));
if (isolate.length) avv.push(`${isolate.length} voci senza collegamenti: ${isolate.slice(0, 12).join(', ')}`);
const mai = [...voci.keys()].filter((id) => !citati.has(id));
if (mai.length) avv.push(`${mai.length} voci mai citate in lezioni, mappe o collegamenti: ${mai.slice(0, 12).join(', ')}`);
// confronto con le altre materie
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const condivise = [], diverse = [], doppioni = [];
const perNome = new Map();
for (const d of fs.readdirSync(radice, { withFileTypes: true })) {
  if (!d.isDirectory() || d.name === cartella || !fs.existsSync(dirDi(d.name))) continue;
  for (const u of leggi(dirDi(d.name))) for (const c of u.concetti) {
    const mia = voci.get(c.id);
    if (mia) { (norm(mia.nome) === norm(c.nome) ? condivise : diverse).push(`${c.id} (${d.name.trim()}: «${c.nome}» / qui: «${mia.nome}»)`); }
    perNome.set(norm(c.nome), `${c.id} in ${d.name.trim()}`);
  }
}
for (const c of voci.values()) { const altro = perNome.get(norm(c.nome)); if (altro && !altro.startsWith(`${c.id} in `)) doppioni.push(`${c.id} «${c.nome}» esiste già come ${altro}`); }
const u1 = (a) => [...new Set(a)];
console.log(`# ${cartella.trim()}: ${unita.length} unità, ${voci.size} voci, ${rel.length} collegamenti (${(rel.length / voci.size).toFixed(2)} per voce), ${nodi} nodi di mappa (${Math.round(100 * nodiVoce / nodi)}% con voce), voci in mappa ${Math.round(100 * [...voci.keys()].filter((i) => inMappaTot.has(i)).length / voci.size)}%, «collegato» ${Math.round(100 * rel.filter((r) => r.tipo === 'collegato').length / Math.max(1, rel.length))}%, link ${(100 * nLink / parole).toFixed(2)} ogni 100 parole`);
console.log(`id condivisi con altre materie: ${u1(condivise).length} con lo stesso nome, ${u1(diverse).length} con nome diverso (da guardare), ${u1(doppioni).length} voci con lo stesso nome ma id diverso (da allineare)`);
if (dettagli) { for (const x of u1(diverse)) console.log(`  ≠ ${x}`); for (const x of u1(doppioni)) console.log(`  ⇄ ${x}`); }
for (const a of dettagli ? avv : avv.slice(0, 5)) console.log(`! ${a}`);
for (const e of dettagli ? err : err.slice(0, 15)) console.log(`✗ ${e}`);
console.log(`${err.length ? '✗' : '✓'} ${err.length} errori, ${avv.length} avvisi`);
process.exit(err.length ? 1 : 0);
```
