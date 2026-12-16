# Inventario PDF — 5° anno e opzionali

Data: 15 dicembre 2026. Solo inventario: nessuna modifica all'app, nessun commit, nessuna build.

- Cartelle esaminate: `~/Desktop/pdf /5 anno/` (17 PDF) e `~/Desktop/pdf /opzionali/` (12 PDF). Totale 29 file, 26 distinti.
- Testo per pagina (righe `=== pagina N ===`) in `_fonti-anni/testo/5-anno/` (14 file) e `_fonti-anni/testo/opzionali/` (12 file); la cartella `_fonti-anni/` è già esclusa da git. Estratto con `/usr/bin/python3` + pypdf.
- **Nessuna scansione**: tutti i 29 PDF hanno testo estraibile su ogni pagina (l'OCR non è servito).
- **Dati personali**: dai `.txt` ho già tolto le righe «Scaricato da …» e le email (2 file, vedi sotto). I PDF originali le contengono ancora: non vanno pubblicati.
- Nessun PDF indica la classe (A-L / M-Z / SSG). Il docente compare solo dove segnalato.

## Copie identiche (sha256)

| File | Copia identica | Esito |
|---|---|---|
| `Riassunto del Diritto Processuale Civile - Vol. 2 .pdf` | `… Vol. 2  2.pdf` (5 anno) | identici (`48db1f36d064…`) |
| `Riassunto Dettagliato … Processo Esecutivo di F.P. Luiso.pdf` | `… Luiso 2.pdf` (5 anno) | identici (`f0a27bac580f…`) |
| `Riassunto Diritto Processuale Civile Luiso - Processo del Lavoro.pdf` | `… Lavoro 2.pdf` (5 anno) | identici (`2c6eac365ded…`) |
| `Civile 1+ 2 Riassunto di Diritto civile  Gallo il Contratto.pdf` | stesso nome in `4 anno/` | identici (`759a911140d0…`) |
| `Riassunto Scalfati Processuale penale .pdf` | stesso nome in `4 anno/` | identici (`f337f64d40c0…`) |
| `opzionali/parte-speciale-diritto-canonico-…_removed.pdf` | `2 anno/parte speciale diritto canonico la dimensione giuridica della fragilità.pdf` | **file diversi, testo identico al 100%** (17 pp): la copia in `2 anno` non ha la riga di chi ha scaricato, quella in `opzionali` sì |
| `5 anno/DIspensa l'interpretazione … Pennasilico …pdf` (8 pp) | `4 anno/Diritto civile parte speciale.pdf` (15 pp) | stesso testo, impaginazione diversa: la copia in `4 anno` ha il **testo pulito**, quella del 5° anno ha le legature rotte |

Delle copie «… 2.pdf» ho tenuto un solo `.txt`.

## Tabella per file — 5° anno

| # | File | Pagine / parole | Testo | Che cos'è | Aggiornato a | Docente / classe | Dati personali | Uso |
|---|---|---|---|---|---|---|---|---|
| 1 | `Riassunto del Diritto Processuale Civile - Vol. 2 .pdf` (+ copia «2») | 98 / 54.100 | buono, pulito | **Non è Luiso: è il riassunto di Balena, vol. II** (intestazione «Riassunto Balena vol. II», copertina StuDocu «riassunto vol. 2 (seconda parte)», UniBa). Processo di cognizione: capp. 2–21 | **post-riforma Cartabia** (d.lgs. 149/2022 citato 10 volte, art. 171-bis, rito semplificato) | non indicati | copertina StuDocu senza nome (solo segnaposto); nessuna email | fonte principale per cognizione/impugnazioni se il corso del 5° anno le comprende; altrimenti materiale del 4° anno |
| 2 | `Riassunto Dettagliato … Processo Esecutivo di F.P. Luiso.pdf` (+ copia «2») | 111 / 49.300 | discreto (copertina con caratteri sovrapposti, pp. 1–2 vuote di contenuto) | riassunto «integrale» di Luiso vol. III, Il processo esecutivo, 28 capitoli; da StuDocu (Univ. Chieti-Pescara) | **datato**: nessun anno citato, parla ancora di «spedizione in forma esecutiva» (abolita dal 2023), non cita l'art. 492-bis (2014): edizione anteriore al 2014, da verificare | non indicati | copertina StuDocu senza nome | **fonte principale** per l'esecuzione, ma da aggiornare a fondo |
| 3 | `Riassunto Diritto Processuale Civile Luiso - Processo del Lavoro.pdf` (+ copia «2») | 46 / 28.700 | buono | riassunto di **Luiso vol. IV, I processi speciali** (non solo lavoro): lavoro pp. 3–12, locazioni p. 13, procedimenti sommari (sommario di cognizione, ingiunzione, convalida di sfratto) pp. 14–26, cautelari (istruzione preventiva, art. 700, nuova opera) pp. 27–…, arbitrato fino a p. 46; da StuDocu (Napoli Federico II) | **pre-Cartabia**: descrive il «procedimento sommario di cognizione» (art. 702-bis, oggi rito semplificato), nessun anno citato | non indicati | copertina StuDocu senza nome | fonte principale per lavoro e riti speciali, da aggiornare |
| 4 | `Civile 1+ 2 Riassunto di Diritto civile  Gallo il Contratto.pdf` | 216 / 112.000 | buono (p. 216 vuota; da p. 152 cambia mano: titoli in minuscolo, stile dettato) | riassunto di **Gallo, «Il contratto»**, capp. 1–14 | anni citati fino al 2016–2017 (unioni civili, patto di famiglia) | non indicati (Robles dalle domande) | nessuno | **fonte principale di Civile I e II** (identico al file del 4° anno) |
| 5 | `DIspensa l'interpretazione tra legge e contratto - Pennasilico - P. Speciale Civile I - Robles.pdf` | 8 / 3.800 | **legature rotte** («contra=o», «interpreta.vi») | parte speciale di **Civile I**: M. Pennasilico, L'interpretazione tra legge e contratto | n.d. | prof. Robles (Civile I) | codice documento StuDocu, nessun nome | **usare la copia del 4° anno** (testo pulito); appartiene a Civile I, non a Civile II |
| 6 | `Prestito vitalizio ipotecario - Capitolo Genovese_241217_154625.pdf` | 4 / 1.750 | **legature rotte** («pres%to», «contra9o») | parte speciale di **Civile II**: sintesi del capitolo di A. Genovese sul prestito vitalizio ipotecario (PVI) | l. 44/2015 e regolamento attuativo | Robles (dalle domande) | nessuno | unica fonte della parte speciale di Civile II: **molto breve**, da correggere le legature |
| 7 | `DOMANDE DIRITTO CIVILE II - ROBLES.pdf` | 1 / 150 | pulito | domande d'esame | — | **prof. Robles** | nessuno | domande: **32 tracce** (20 parte generale, 12 parte speciale sul PVI), solo titoli, **senza risposte** |
| 8 | `Riassunto Scalfati Processuale penale .pdf` | 418 / 227.000 | buono | riassunto del **Manuale di A. Scalfati, ed. 2023**: 15 parti (principi, soggetti, atti, prove, cautele, indagini, archiviazione, azione e udienza preliminare, dibattimento, procedimenti speciali, legislazione periferica, impugnazioni, rimedi straordinari, giudicato ed esecuzione, cooperazione) | **2023, riforma Cartabia compresa** (d.lgs. 150/2022, giustizia riparativa) | non indicati | nessuno | **fonte principale di Procedura penale I e II** (identico al file del 4° anno) |
| 9 | `PROCESSUALE PENALE II - PROF.SSA COLAMUSSI.pdf` | 1 / 38 | lettere spezzate su più righe, ricomponibile | domande frequenti | — | **prof.ssa Colamussi** | nessuno | domande: **7 macro-argomenti** (azione penale, indagini preliminari, udienza preliminare, dibattimento, giudice di pace, appello, ricorso in cassazione), senza risposte |
| 10 | `sociologia combinato.pdf` | 83 / 42.800 | buono | parte generale completa: **9 capitoli** di Campesi–Pannarale–Pupolizio (Stato, proprietà, giustizia, contratto, famiglia, pena, lavoro, diritti umani, migrazioni). «Combinato» = non contiene la parte speciale | anni fino al 2016 (manuale del 2017) | non indicati (UniBa) | copertina StuDocu senza nome | **fonte principale della parte generale** |
| 11 | `sociologia parte generale.pdf` | 97 / 29.000 | buono (pagine corte, ~300 parole) | altro riassunto dello stesso manuale (dichiara «Campesi–Pannarale–Pupolizio, Mondadori, Milano 2017»), con i «box»: **solo capp. I–VII**, mancano diritti umani e migrazioni | 2017 | non indicati | nessuno | confronto (sovrapposizione testuale con il n. 10 solo del 13–19%: sono due riassunti indipendenti) |
| 12 | ` Sociologia - L'Istituzione Reietta e il Sistema Carcerario in Italia.pdf` | 39 / 19.600 | buono, senza legature | parte speciale: riassunto di **Verdolini, «L'istituzione reietta»**, capp. 1–5 | anni fino al 2021 | non indicati (UniBa) | **presenti** (riga di chi ha scaricato con email a p. 1) | **fonte principale della parte speciale** (la più ampia e la più leggibile); PDF non pubblicabile |
| 13 | `Sociologia del Carcere - Sintesi dell'Istituzione e Funzionamento Sociale.pdf` | 17 / 12.600 | **legature rotte** («is7tuzione», «a8raverso») | stesso libro di Verdolini, sintesi: introduzione, capp. 1–5, conclusioni | fino al 2021 | non indicati | codice StuDocu, nessun nome | confronto |
| 14 | `parte speciale Sociologia del Diritto- Istituzioni e Carceri.pdf` | 20 / 7.600 | **legature rotte** («is5tuzione», «tu.o») | stesso libro di Verdolini, sintesi più breve: capp. I–V, conclusioni | fino al 2020 | non indicati | copertina StuDocu senza nome | confronto (il meno utile) |

Sovrapposizioni di sociologia: i file 10 e 11 coprono lo stesso manuale (parte generale), i file 12, 13 e 14 lo stesso libro (parte speciale). Sono cinque riassunti scritti da mani diverse: nessuna copia testuale (sovrapposizione 0–1%, tranne 10/11).

## Tabella per file — opzionali

| # | File | Pagine / parole | Testo | Che cos'è | Aggiornato a | Docente / classe | Dati personali | Uso |
|---|---|---|---|---|---|---|---|---|
| 15 | `- Riassunto Ordinamento Giudiziario Dal Canto.pdf` | 148 / 68.500 | buono | riassunto di **F. Dal Canto, «Lezioni di ordinamento giudiziario»**, 15 capitoli (insegnamento, modelli stranieri p. 4, storia p. 11, fonti p. 20, principi costituzionali p. 25, CSM e consigli giudiziari p. 36, Ministro p. 55, carriera, tabelle p. 71, PM p. 78, magistratura onoraria p. 85, responsabilità, giurisdizioni speciali p. 115, magistratura e politica p. 140) | anni fino al 2017 (d.lgs. 116/2017); PDF creato nel 2021. **Manca la riforma del 2022** (l. 71/2022 e decreti del 2024) | non indicati | nessuno | **fonte principale**, da aggiornare |
| 16 | `Domande Ordinamento giudiziario.pdf` | 1 / 70 | pulito | domande frequenti | — | **prof. Deluca** | nessuno | domande: **16 voci, 14 distinte** (giudice di pace e Cassazione ripetuti), senza risposte |
| 17 | `Compendio di Criminologia dispensa+appunti.pdf` | 84 / 41.800 | discreto: sommario pulito, **corpo con legature rotte** («tra`amento», «detenu\») | «Compendio di criminologia (integrato con appunti presi a lezione)»: sommario alle pp. 2–7, **17 capitoli** (introduzione, evoluzione, metodi, tipologie dei delitti, teorie sociologiche, psicologiche, biologiche, disturbi mentali, droga e alcol, risposta del legislatore, prevenzione, criminologia clinica). Struttura del Compendio di Ponti–Merzagora (da verificare) | nessun anno citato | non indicati (UniBa, «Criminologia generale») | codice StuDocu, nessun nome | **fonte principale** (ha l'indice e gli appunti di lezione), legature da correggere |
| 18 | `Criminologia - Teorie, Metodi e Approcci nel Comportamento Criminale.pdf` | 107 / 54.700 | buono, ma **senza titoli di capitolo riconoscibili** | riassunto di «Criminologia. Storie, teorie, metodi» (autore del manuale non indicato nel file): il male, metodi e statistiche, scuola positiva, teorie sociologiche, profiling, sistemi caotici | n.d. | non indicati | codice StuDocu, nessun nome | seconda fonte / confronto: **è un altro manuale** (sovrapposizione 0% con il n. 17). Serve sapere quale dei due è in programma |
| 19 | `penale del lavoro.pdf` | 55 / 37.000 | **legature rotte** («Cos0tuzione», «diri?o»), pagine dense | appunti di **Diritto penale del lavoro**: fondamenti costituzionali, valutazione del rischio p. 15, delega di funzioni p. 19, sistema sanzionatorio del d.lgs. 81/2008 p. 38, responsabilità degli enti (art. 25-septies d.lgs. 231/2001) p. 44, confisca p. 49 | nessun anno citato: aggiornamento non determinabile | **prof. Bottalico** (intestazione) | codice StuDocu, nessun nome | **unica fonte**; mancano le domande d'esame |
| 20 | `Diritto Agrario dell'UE Germanò .pdf` | 40 / 12.800 | pulito, pagine brevi | riassunto di **Germanò** (diritto agroalimentare): 15 capitoli (UE e agroalimentare, mercato, sicurezza alimentare p. 8, informazione, etichetta p. 13, informazioni obbligatorie e volontarie, DOP/IGP p. 24, biologico p. 31, controlli p. 33, commercio p. 35, pubblicità p. 38); numerazione dei capitoli con salti (manca l'11 e il 14, due «12») | reg. 1169/2011, reg. 2018/848 (biologico), 2017/625 (controlli): circa 2019. PDF del 2024. **Manca il reg. 2024/1143** sulle indicazioni geografiche | non indicati | nessuno | **fonte principale**, sintetica (320 parole a pagina) |
| 21 | `DOMANDE DIRITTO AGRARIO DELL'UE.pdf` | 1 / 75 | pulito | domande d'esame | — | **prof. Genovese** | nessuno | domande: **15 voci, circa 12 distinte**, senza risposte; tutte coperte dall'indice del n. 20 |
| 22 | `Diritto Canonico Arroba Condè .pdf` | 54 / 24.000 | pulito | riassunto di **Arroba Conde, «Introduzione al diritto canonico», terza edizione**: capp. 1–4 (storia, norme generali, popolo di Dio, costituzione gerarchica) e 8–11 (matrimonio p. 26, patrimoniale p. 35, penale p. 39, processuale p. 44). **I capp. 5–7 non ci sono** | anni fino al 2018; non cita la riforma del diritto penale canonico del 2021: da verificare | non indicati (Ventrella dalle domande) | nessuno | **fonte principale** della parte generale |
| 23 | `parte-speciale-diritto-canonico-la-dimensione-giuridica-della-fragilita_removed.pdf` | 17 / 10.700 | pulito | parte speciale: «La dimensione giuridica della fragilità» (si apre con «Territorio, ritorno all'occulto e consenso matrimoniale»; casi di nullità matrimoniale) | anni fino al 2023 | non indicati | **presenti** (riga di chi ha scaricato con email su tutte le 17 pagine) | fonte della parte speciale: **usare la copia in `2 anno`** (stesso testo, senza quella riga) |
| 24 | `DOMANDE FREQUENTI DIRITTO CANONICO.pdf` | 1 / 48 | pulito | domande frequenti | — | **prof. Ventrella** | nessuno | domande: **8 argomenti** + nota «una fragilità a scelta della parte speciale», senza risposte |
| 25 | `d. famiglia. RIASSUNTO DA TORRENTE.pdf` | 52 / 27.000 | **legature rotte** («asseBo», «normaCvo», «preceL») | riassunto dei **capp. 65–71 del Torrente–Schlesinger** (famiglia, matrimonio, regime del vincolo, regime patrimoniale p. 26, filiazione p. 35, responsabilità genitoriale p. 44, adozione p. 46); pagine numerate da 233: è un estratto di un riassunto più ampio | intestazione «A.A. 25/26»; cita l. 219/2012 e l. 76/2016; **nessun cenno alla riforma Cartabia del processo di famiglia**: da verificare | non indicati (Costantino dalle domande) | in ogni pagina il nome dell'autrice del riassunto (non di chi ha scaricato): da togliere se si pubblica il testo | **fonte principale**, legature da correggere |
| 26 | `DOMANDE DIRITTO DI FAMIGLIA - COSTANTINO.pdf` | 2 / 124 (p. 2 vuota) | lettere spezzate e legature («Cigli», «AfCidamento»), ricomponibile | domande d'esame | — | **prof. Costantino** | nessuno | domande: **21 tracce**, senza risposte |

## Giudizio per materia

### Diritto processuale civile II (5° anno)
- **Esecuzione**: file 2 (Luiso vol. III), unica fonte. È datato: va riscritto con la disciplina attuale (ricerca telematica dei beni, abolizione della formula esecutiva, vendite, art. 614-bis, riforma 2022 e correttivo 2024).
- **Lavoro e riti speciali**: file 3 (Luiso vol. IV), unica fonte, pre-2022: il rito sommario va sostituito dal semplificato, da controllare ingiunzione, sfratto e cautelari.
- **File 1 (Balena vol. II)**: il nome inganna, non è Luiso. È il più aggiornato dei tre e copre cognizione di primo grado e impugnazioni: se il programma del 5° anno parte dalle impugnazioni è la fonte giusta per quella parte; altrimenti è materiale del 4° anno, dove non coincide con i tre riassunti di Luiso vol. 2 già presenti (sovrapposizione testuale 1–2%). Manca il cap. 1.
- **Mancano**: domande d'esame del docente del 5° anno (nel 4° anno ci sono solo quelle di Dalfino per Processuale civile I), docente e programma, arbitrato e procedimenti in camera di consiglio solo accennati.

### Diritto civile II
- **Fonte principale**: file 4 (Gallo), lo stesso di Civile I. Le 20 tracce di parte generale di Robles (recesso, responsabilità precontrattuale, doveri di informazione, causa, integrazione e buona fede, nullità, annullabilità, conversione, eccessiva onerosità) cadono nei capp. 5, 9, 11–14. Va deciso con il programma il confine tra Civile I e Civile II: una sola materia «Gallo» condivisa dai due esami è la soluzione più semplice.
- **Parte speciale**: file 6 (PVI), 4 pagine per 12 tracce d'esame: **insufficiente**, alcune tracce (patto marciano, figure affini, PVI e famiglia) non vi compaiono con quel nome. Serve il capitolo originale di Genovese o un riassunto più ampio.
- **File 5** (Pennasilico): è la parte speciale di Civile I, non di Civile II; usare la copia pulita del 4° anno.
- **Domande**: file 7 (Robles, 32 tracce, senza risposte).

### Procedura penale II
- **Fonte principale**: file 8 (Scalfati 2023), condiviso con Procedura penale I. È il materiale migliore dell'intero lotto.
- **Domande**: file 9 (Colamussi), solo 7 macro-argomenti: troppo generici per fare da tracce singole, utili per fissare il perimetro di Procedura penale II (dall'azione penale alle impugnazioni).
- **Mancano**: il procedimento davanti al **giudice di pace**, chiesto all'esame ma assente nel riassunto (la parte XI ha solo il capitolo sugli enti); da verificare anche il capitolo sull'esecuzione (parte XIV, cap. 2). Aggiornamenti successivi al 2023 da controllare.

### Sociologia del diritto
- **Parte generale**: file 10 (9 capitoli, completo). File 11 solo per confronto (si ferma al cap. VII).
- **Parte speciale**: file 12 (Verdolini, il più ampio e pulito); file 13 e 14 per confronto, entrambi con legature rotte.
- **Mancano**: domande d'esame e nome del docente.

### Ordinamento giudiziario
- **Fonte principale**: file 15 (Dal Canto). **Domande**: file 16 (Deluca, 14 tracce distinte, tutte coperte dall'indice).
- **Da aggiornare**: riforma dell'ordinamento giudiziario del 2022–2024; riforma costituzionale della magistratura respinta al referendum del marzo 2026 (verifica già fatta per Costituzionale).

### Criminologia
- Due manuali diversi: file 17 (Compendio, con indice e appunti di lezione) e file 18 (Storie, teorie, metodi). Proposta: file 17 come ossatura, file 18 per integrare storia e metodi. **Serve il programma** per sapere quale è il testo d'esame.
- **Mancano**: domande d'esame e docente.

### Diritto penale del lavoro
- **Unica fonte**: file 19 (appunti dal corso di Bottalico), denso ma con legature rotte e senza date: aggiornamento da verificare su tutto il d.lgs. 81/2008. Tratta solo sicurezza sul lavoro e responsabilità degli enti: l'intermediazione illecita (art. 603-bis c.p.) non compare.
- **Mancano**: domande d'esame, manuale di riferimento.

### Diritto agrario dell'UE
- **Fonte principale**: file 20 (Germanò), sintetico. **Domande**: file 21 (Genovese, circa 12 tracce distinte), tutte collegabili ai capitoli.
- **Da aggiornare**: indicazioni geografiche (reg. 2024/1143), controlli, pratiche sleali. Nel 3° anno c'è una materia affine («Diritto dei mercati agroalimentari», Canfora) con riassunto e domande: da confrontare per riusare voci e norme.

### Diritto canonico
- **Parte generale**: file 22 (Arroba Conde, 3ª ed.). **Parte speciale**: file 23, ma nella copia pulita di `2 anno`. **Domande**: file 24 (Ventrella, 8 argomenti).
- **Mancano**: capp. 5–7 del manuale (da capire se sono fuori programma); aggiornamento del diritto penale canonico al 2021. La stessa docente compare nelle domande di Ecclesiastico del 2° anno: persone e voci in comune.

### Diritto di famiglia
- **Fonte principale**: file 25 (capp. 65–71 del Torrente). **Domande**: file 26 (Costantino, 21 tracce), tutte coperte dai sette capitoli.
- **Riuso**: è lo stesso manuale di Diritto privato del 1° anno: stessi id delle voci, stesso Codice civile dell'app, unità di privato sulla famiglia come base.
- **Da verificare**: riforma del processo di famiglia (2022) e novità successive al 2016; successioni e donazioni non sono comprese.

## Lavori preliminari comuni

1. **Legature rotte** in 8 file (5, 6, 13, 14, 17, 19, 25, 26): prima di scrivere le unità serve la mappa di sostituzione, come per Filosofia M-Z, oppure l'OCR con `piani/strumenti/ocr.m`. Per il file 5 basta la copia del 4° anno.
2. **Originali**: pubblicabili come PDF solo i file senza intestazioni StuDocu e senza nomi. I file 12 e 23 mai come PDF; i file con copertina o codice StuDocu (1, 2, 3, 5, 10, 13, 14, 17, 18, 19) e il file 25 solo come testo pulito.
3. **Programmi ufficiali** dei corsi (docente, testo, classe): nessun PDF li riporta, e servono per sciogliere i dubbi su Processuale civile II, Civile II e Criminologia.
4. **Domande d'esame mancanti**: Processuale civile II, Sociologia del diritto, Criminologia, Penale del lavoro. Tutte le liste presenti sono elenchi di argomenti senza risposte.
