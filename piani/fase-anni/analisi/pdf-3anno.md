# Inventario dei PDF del 3° anno

Cartella di origine: `/Users/carlogalli/Desktop/pdf /3 anno/` (17 PDF, circa 152 MB).
Testo per pagina (pypdf, righe `=== pagina N ===`): `_fonti-anni/testo/3-anno/` (cartella fuori da git: `.gitignore` la esclude).
Data dell'inventario: 15 dicembre 2026. Solo inventario: nessuna modifica all'app.

**Attenzione ai dati personali.** I testi estratti sono grezzi: dove il PDF ha l'intestazione StuDocu/Docsity, nome ed
email di chi ha scaricato sono rimasti anche nel `.txt` (colonna «Dati di terzi»). Vanno tolti prima di qualsiasi uso
negli Originali; quei PDF non si pubblicano.

## Sorprese rispetto all'elenco atteso

1. **«RIASSUNTO 223 PAGINE.pdf» non è amministrativo: è Diritto dell'Unione europea** («Diritto dell'Unione europea,
   prof. Damato, a.a. 2023/24», 224 pagine, con sommario). Gli appunti di UE quindi ci sono, e sono buoni.
2. Per **amministrativo** resta un solo file (riassunto del Casetta), fermo al 2012–2013, e **nessuna domanda d'esame**.
3. **Commerciale II, crisi d'impresa**: entrambi i riassunti del Campobasso vol. 3 descrivono ancora la legge
   fallimentare; le domande di Chionna chiedono liquidazione giudiziale e composizione negoziata (Codice della crisi).
4. **Penale I**: le dispense seguono un'edizione vecchia del Marinucci-Dolcini (ultimi anni citati 2009–2011) e coprono
   solo una parte del manuale (quella del programma di Penale I).
5. Nessun file indica la classe (A-L / M-Z / SSG): solo il nome del docente, dove c'è.

## Tabella per file

Legenda qualità del testo: **buona** = accenti e parole integri; **legature rotte** = «tt», «ti», «fi» sostituite da
simboli (come nei PDF di Filosofia M-Z); **parole spezzate** = PDF generato da Google Docs, una parola per riga
(si ricompone togliendo gli a capo).

| # | File (PDF) | Testo estratto (`3-anno/…txt`) | Pag. | MB | Testo | Qualità | Materia · manuale · aggiornamento | Dati di terzi |
|---|---|---|---|---|---|---|---|---|
| 1 | `riassunto campobasso-vol-2-diritto-delle-societa docx.pdf` | `riassunto-campobasso-vol-2-diritto-delle-societa` | 229 | 35,0 | estraibile | discreta: l'apostrofo è diventato «9» («l9esercizio», «SOCIETA9»), qualche «3» al posto del trattino; accenti integri | Commerciale II · Campobasso, *Diritto commerciale 2. Diritto delle società*, **10ª ed. 2020** (dichiarato in copertina; riassunto nato per un'altra università) · cita il Codice della crisi (modifiche 2019 all'art. 2086 e 2380-bis) | sigla StuDocu su ogni pagina, **nessun nome o email** |
| 2 | `Riassunto Campobasso volume 3 Diritto Commerciale.docx.pdf` | `riassunto-campobasso-volume-3-diritto-commerciale` | 207 | 30,4 | estraibile | buona (mancano spesso gli spazi dopo la virgola) | Commerciale II · Campobasso vol. 3 (contratti, titoli di credito, procedure concorsuali) · edizione non dichiarata; **legge fallimentare**, sovraindebitamento l. 3/2012, ultimi anni 2012–2016 → crisi d'impresa superata | sigla StuDocu su tutte le pagine; **nome ed email presenti** alle pp. 165–207 |
| 3 | `CAMPOBASSO_VOLUME_3_CONTRATTI_TITOLI_DI.docx.pdf` | `campobasso-volume-3-contratti-titoli-di` | 97 | 15,1 | estraibile in parte | **scarsa**: parole spezzate; lettere accentate perse («propriet», «Ł» = è, «Ø» = é, «ø» = ù); **pp. 73–97 in gran parte cifrate** (font senza tabella dei caratteri: simboli giapponesi al posto del testo) | Commerciale II · stesso volume 3, riassunto più breve, firmato dall'autore del riassunto («Riassunti a cura di…» in testa alle pagine finali) · legge fallimentare, ultimi anni 2005–2007 | nessuno (solo il nome dell'autore del riassunto) |
| 4 | `Domande commerciale 2 chionna.pdf` | `domande-commerciale-2-chionna` (da OCR) | 1 | 0,1 | **scansione** | OCR con `piani/strumenti/ocr.m` riuscito (qualche puntino mancante, una riga spuria «LOND») | Domande d'esame · Commerciale II, prof. Chionna | nessuno |
| 5 | `Riassunto  Diritto Tributario Compendio Tesauro VI_221207_161325.docx.pdf` | `riassunto-diritto-tributario-compendio-tesauro-vi-221207-161325` | 209 | 31,2 | estraibile | buona | Tributario · Tesauro, *Compendio di diritto tributario*, **8ª ed. 2020** (la copertina dice VIII, il nome del file «VI») · parte generale (capp. 1–16) e speciale (17–25) · parla ancora di «commissioni tributarie»: precede la riforma del 2022 | **nome ed email presenti** (Docsity su 208 pagine, più sigla StuDocu da p. 89) |
| 6 | `uricchio Riassunto di Diritto Tributario - Capacità Contributiva e Tributi.pdf` | `uricchio-riassunto-di-diritto-tributario-capacita-contributiva-e-tributi` | 142 | 1,6 | estraibile | **legature rotte** («contribu2va», «tu6», «soggeDo», «diri<»): mappa di sostituzione o OCR | Tributario · manuale di Uricchio (titolo esatto non indicato nel file; 24 capitoli) · cita la legge delega 111/2023 e fatti del 2024, ma dice ancora «commissioni tributarie» | **nome ed email presenti** (StuDocu, ogni pagina) |
| 7 | `Trib_singoli_tributi_.docx.pdf` | `trib-singoli-tributi` | 94 | 13,8 | estraibile | buona (sommario con maiuscoletto spezzato: «S OGGETTI») | Tributario, parte speciale · capitoli XVII (IRPEF), XVIII (singoli redditi), XIX (IRES; nel file «IX») con la stessa numerazione del Compendio Tesauro · **aggiornato al 2023–2025** (legge delega 111/2023, d.lgs. 216/2023) | nessuno |
| 8 | `TRIB_IVA.docx.pdf` | `trib-iva` | 24 | 3,6 | estraibile | buona | Tributario, parte speciale · capitolo XXII (IVA), stessa serie del n. 7 · aggiornato al 2025 | nessuno |
| 9 | `DIRITTO TRIBUTARIO DIGITALE.pdf` | `diritto-tributario-digitale` | 31 | 0,5 | estraibile | buona | Tributario, «parte speciale» sul digitale · riassunto dei capitoli 1, 2, 3, 5, 6, 10, 13 di un volume sull'economia digitale (titolo e autore non indicati: da chiedere/identificare dal programma) · anni fino al 2021–2023 | nei metadati del PDF c'è il nome di chi ha creato il file (presente; non compare nel testo) |
| 10 | `DOMANDE FREQUENTI DIRITTO TRIBUTARIO Prof. Selicato.docx.pdf` | `domande-frequenti-diritto-tributario-prof-selicato` | 2 | 0,6 | estraibile | buona (spazi doppi) | Domande d'esame · Tributario, prof. Selicato | nessuno |
| 11 | `Riassunto Diritto Amministrativo Casetta.pdf` | `riassunto-diritto-amministrativo-casetta` | 232 | 3,4 | estraibile | buona | Amministrativo · Casetta, *Manuale di diritto amministrativo* · edizione non dichiarata; **fermo al 2012–2013** (l. 190/2012, d.lgs. 33/2013; nessun cenno a legge Madia 2015, codice dei contratti 2016 e 2023) | **nome ed email presenti** (StuDocu, 231 pagine) |
| 12 | `RIASSUNTO 223 PAGINE.pdf` | `riassunto-223-pagine` | 224 | 4,4 | estraibile | buona | **Diritto dell'Unione europea** · appunti delle lezioni «prof. Damato, a.a. 2023/24», con una parte finale dichiarata «Manuale Triggiani-Villani» (da p. 167) · aggiornato al 2024 | nessuno |
| 13 | `Domande frequenti UE Damato-5.pdf` | `domande-frequenti-ue-damato-5` | 1 | 0,2 | estraibile | legature rotte, ma leggibile («diri4o», «a?») | Domande d'esame · UE, prof. Damato | nessuno |
| 14 | `Dispense Penale I Marinucci.pdf` | `dispense-penale-i-marinucci` | 119 | 2,1 | estraibile | buona (tabulazioni al posto degli spazi) | Penale I · Marinucci-Dolcini, *Manuale di diritto penale. Parte generale* (edizione non dichiarata) · **vecchio**: ultimi anni 2009–2011; c'è ancora la semidetenzione, mancano tenuità del fatto, messa alla prova, riforma Cartabia | nessuno |
| 15 | `DOMANDE_DIRITTO_PENALE_I-BOTTALICO.pdf` | `domande-diritto-penale-i-bottalico` | 1 | 0,2 | estraibile | accenti staccati dalla lettera («legalita ̀»), «conIisca» = confisca | Domande d'esame · Penale I, prof. Bottalico | nessuno |
| 16 | `riassunto-diritto-dei-mercati-agroalimentari-1.pdf` | `riassunto-diritto-dei-mercati-agroalimentari-1` | 63 | 1,2 | estraibile | **legature rotte**, e in modo variabile (lo stesso «tt» diventa «?», «:», «$», «A»): serve l'OCR o una correzione a dizionario | Mercati agroalimentari · riassunto di un manuale in tre parti (titolo e autore non indicati; Bari) · aggiornato al 2021 (direttiva 2019/633 sulle pratiche sleali; manca il reg. 2024/1143 sulle indicazioni geografiche) | **email presenti** (Docsity, ogni pagina; al posto del nome un codice utente) |
| 17 | `Domande Diritto dei Mecati Agroalimentari - Canfora.pdf` | `domande-diritto-dei-mecati-agroalimentari-canfora` | 2 | 0,2 | estraibile | buona | Domande d'esame · Mercati agroalimentari, prof.ssa Canfora | nessuno |

### File di domande d'esame

| File | Docente | Tracce | Classe | Risposte | Note |
|---|---|---|---|---|---|
| n. 4 Chionna | Chionna (Commerciale II) | 28 | non indicata | no | Società (21) e crisi d'impresa (7: liquidazione giudiziale, composizione negoziata, concordato preventivo, stato passivo, revocatoria, effetti della sentenza, confronto tra concordati). Scansione: testo solo da OCR, da rileggere sul PDF. |
| n. 10 Selicato | Selicato (Tributario) | 58 (più la 5.1) | non indicata | no | Numerate. Le ultime tre chiedono la legge delega 111/2023 con i decreti attuativi e la riforma della giustizia tributaria (l. 130/2022, d.lgs. 220/2023). Alcuni doppioni (capacità contributiva, sanzioni, trasparenza). |
| n. 13 Damato | Damato (UE) | 24 | non indicata | no | Divise in «Pubblico» (13) e «Privato» (11). |
| n. 15 Bottalico | Bottalico (Penale I) | 26 | non indicata | no | Principi, legge penale, pene, misure di sicurezza, responsabilità degli enti, estradizione, CEDU. |
| n. 17 Canfora | Canfora (Mercati agroalimentari) | 19 frequentanti + 15 non frequentanti | non indicata | no | Due elenchi distinti; «Sentenza Indivia» e «Caso della Lituania» da verificare negli appunti. |

## Indici dei capitoli (pagine del PDF)

**1. Campobasso vol. 2, società (229 pp).** 1 Le società 3 · 2 Società semplice e s.n.c. 20 · 3 S.a.s. 49 · 4 S.p.a. 54 ·
5 Le azioni 78 · 6 (partecipazioni rilevanti e gruppi, titolo non marcato) circa 100 · 7 L'assemblea 105 ·
8–9 (amministrazione, titoli non marcati) · 10 Collegio sindacale e controllo contabile 133 · 11 Sistemi alternativi 144 ·
Controlli esterni 148 · 13 Libri sociali e bilancio 152 · 14 Modificazioni dello statuto 168 · 15 Obbligazioni 177 ·
16 Scioglimento della s.p.a. 182 · S.r.l. 188 · Società cooperative 202 · Trasformazione, fusione, scissione 216–229.
La numerazione dei capitoli nel riassunto è irregolare (due «11», mancano 6, 8, 9, 12, e gli ultimi non sono numerati).

**2. Campobasso vol. 3, riassunto lungo (207 pp).** Parte I, contratti: vendita 3 · estimatorio 11 · somministrazione 12 ·
distribuzione 13 · appalto 15 · trasporto 20 · turismo 24 · magazzini generali 26 · mandato 28 · agenzia 32 ·
mediazione 35 · conto corrente 37 · contratti bancari 38 · intermediazione finanziaria 53 · intermediazione mobiliare 65 ·
mercato mobiliare 79 · assicurazione 86 · associazione in partecipazione 94. Parte II, titoli di credito: in generale 95 ·
cambiale 107 · assegno bancario 121 · assegno circolare 127. Parte III, crisi dell'impresa: capp. 23–28 alle
pp. 129, 132 (fallimento), 164, 174, 177, 185 (sovraindebitamento).

**3. Campobasso vol. 3, riassunto breve (97 pp).** Stessi capitoli: vendita 1 · estimatorio e somministrazione 6 ·
distribuzione 7 · appalto 8 · trasporto 11 · turismo 14 · magazzini 15 · mandato 16 · agenzia 19 · mediazione 21 ·
conto corrente 22 · bancari 24 · intermediazione finanziaria 32 · mobiliare 38 · borsa 44 · assicurazione 47 ·
associazione in partecipazione 51 · titoli di credito 52 · cambiale 59 · assegno 66 · assegni speciali 70 ·
procedure concorsuali 73–97 (pagine cifrate).

**5. Tesauro, Compendio (209 pp).** Parte generale: 1 Tributi 3 · 2 Fonti · 3 Interpretazione 9 · 4 Principi
costituzionali 13 · 5–10 (obbligazione, soggetti, dichiarazione, attività amministrativa, istruttoria, avviso di
accertamento) · 11 Elusione 47 · 12 Riscossione 50 · 13–16 (rimborsi, sanzioni amministrative e penali, processo) fino a 88.
Parte speciale: 17–18 IRPEF e redditi 89 · 19 IRES 114 · 20 Redditi transnazionali 141 · 21 Operazioni straordinarie 147 ·
22 IVA 157 · 23 Registro 174 · 24 Altri tributi indiretti 186 · 25 Tributi di comuni e regioni 192–209.

**6. Uricchio (142 pp), 24 capitoli.** 1 Capacità contributiva 3 · 2 Entrate e bilancio 6 · 3 Riserva di legge e fonti 12 ·
4 Vincoli europei 17 · 5 Statuto del contribuente 20 · 6 Dalla codificazione alla riforma 26 · 7 Redditi fondiari 30 ·
8 Redditi di capitale 35 · 9 Lavoro dipendente 43 · 10 Lavoro autonomo 48 · 11 Redditi d'impresa 50 · 12 Redditi diversi 54 ·
13 Base imponibile IRPEF 57 · 14 IRES 60 · 15 IVA 73 · 16 Registro 83 · 17 Tributi doganali 92 · 18 Fiscalità locale 95 ·
19 Nuovi tributi 105 · 20 Dichiarazione 111 · 21 Accertamento 114 · 22 Riscossione 123 · 23 Sanzioni 126 ·
24 Giustizia tributaria 135.

**7–8. Singoli tributi (94 pp) e IVA (24 pp).** XVII IRPEF 4 · XVIII Singoli redditi 31 · XIX IRES 59–94; XXII IVA 1–24.
Il n. 7 ha un sommario dettagliato alle pp. 1–3.

**9. Tributario digitale (31 pp).** 1 Economia digitale 1 · 2 OCSE e UE 4 · 3 Sistema tributario ed economia digitale 10 ·
5 Creazione del valore 12 · 6 Imposta sui servizi digitali 17 · 10 Tecnologie digitali nell'applicazione dei tributi 21 ·
13 Attività istruttoria 24.

**11. Casetta (232 pp; pagina del PDF = pagina del riassunto + 1).** I L'amministrazione e il suo diritto 2 ·
II Ordinamento giuridico e amministrazione 7 · III Organizzazione amministrativa 20 · IV Enti pubblici 55 ·
V Situazioni giuridiche soggettive 73 · VI Procedimento 93 · VII Conclusione del procedimento 113 ·
VIII Obbligazioni della p.a. e diritto comune 133 · IX Evoluzione del sistema di giustizia 154 ·
X Tutela davanti al giudice amministrativo 167 · XI Giudici speciali e ricorsi amministrativi 226.

**12. Unione europea (224 pp; sommario alle pp. 1–8).** Origini e trattati 2 · Ordinamento e adesione 10 · Obiettivi e
principi democratici 19 · Recesso e revisione 24 · Competenze, sussidiarietà, proporzionalità 27 · Cooperazione
rafforzata 40 · Istituzioni (Parlamento 53, Consiglio, Commissione 66, Alto rappresentante 72, Corte 72) ·
Rinvio pregiudiziale 76 · Fonti e Carta dei diritti 87 · Procedura legislativa 97 · Regolamento, direttiva, decisione 104 ·
Effetto diretto, interpretazione conforme 117 · Responsabilità dello Stato 121 · Primato 125 · Tutela giurisdizionale,
annullamento 135 · Carenza 143 · Responsabilità extracontrattuale 146 · Cittadinanza e direttiva 2004/38 153 ·
Partecipazione dell'Italia (legge di delegazione europea, legge europea) 167 · Cooperazione penale, mandato d'arresto 170 ·
Procura europea 185 · Merci 186 · Lavoratori 196 · Stabilimento e servizi 200 · Qualifiche professionali 211–224.

**14. Penale I (119 pp; sommario alle pp. 1–7).** I Legittimazione e compiti del diritto penale 8 · II Le fonti 17 ·
III Limiti all'applicabilità della legge penale 34 · IV Nozione di reato, delitti e contravvenzioni 53 · V Analisi e
sistematica del reato 59 · IX La punibilità 65 · XIII Le pene 70 · XIV Le misure di sicurezza 103 · XV Responsabilità da
reato degli enti 116. Mancano di proposito i capitoli VI–VIII e X–XII (fatto, antigiuridicità, colpevolezza, forme di
manifestazione): corrisponde alle domande di Bottalico.

**16. Mercati agroalimentari (63 pp), tre parti.** Parte I (regole generali): I Agricoltura nel TFUE 3 · II Concorrenza 5 ·
III Circolazione degli alimenti 9 · IV Reg. 178/2002 12 · V Alimento e mangime 14 · VI Principi 16 · VII Diritto
nazionale 17 · VIII WTO, SPS e TRIPS 19 · IX Accordi commerciali 22 · XI Regole e prassi sovranazionali 25.
Parte II (contratti): I Vendita 29 · II Contratti di cessione nella filiera 31 · III OP 34 · IV OI 37 · V Regolazione
dell'offerta e consorzi 38 · VI Contratti di rete 40 · VII E-commerce 42 · VIII Pratiche commerciali sleali 44.
Parte III (qualità): I Politica della qualità 47 · II DOP e IGP 48 · III STG 53 · IV Biologico 55 · V Marchi 57 ·
VI Consorzi di tutela 61.

## Duplicati e sovrapposizioni

- **Campobasso vol. 3**: n. 2 e n. 3 riassumono lo stesso volume, capitolo per capitolo. Non sono lo stesso testo
  (a campione coincide circa un passo su cinque), il n. 3 è la metà e ha le ultime 25 pagine illeggibili.
- **Tributario**: n. 5 (Tesauro intero) contiene anche i capitoli 17–19 e 22, che i nn. 7 e 8 riscrivono più ampi e
  aggiornati. Il n. 6 (Uricchio) copre quasi lo stesso programma su un altro manuale. Il n. 9 è una parte a sé.
- Nessun file è copia identica di un altro.

## Giudizio per materia

**Diritto commerciale II (Chionna).**
- Fonte principale per le società: n. 1 (Campobasso vol. 2, ed. 2020), dopo aver corretto «9» → apostrofo.
- Fonte principale per contratti e titoli di credito: n. 2 (pp. 1–128); togliere le intestazioni con i dati personali.
- Solo confronto: n. 3 (pp. 1–72; il resto è cifrato e superato).
- Domande: n. 4 (28 tracce, da OCR).
- **Manca**: la crisi d'impresa secondo il Codice della crisi (d.lgs. 14/2019, in vigore dal 15 luglio 2022):
  liquidazione giudiziale, composizione negoziata, concordato preventivo attuale. Almeno 7 tracce di Chionna cadono lì
  e nessuno dei due riassunti le copre: serve materiale nuovo o una stesura dalle fonti normative. Per le società
  vanno controllate le novità successive al 2020. Da chiarire anche se i contratti e i titoli di credito sono nel
  programma di Chionna: le tracce non ne chiedono nessuno.

**Diritto tributario (Selicato).**
- Da decidere il manuale di riferimento: il programma del docente dirà se Tesauro o Uricchio (Selicato non è citato
  in nessun riassunto). Come testo, il più solido è il n. 5 (Tesauro, completo e pulito) per la parte generale, con i
  nn. 7 e 8 (aggiornati al 2025) al posto dei suoi capitoli 17–19 e 22.
- Confronto e integrazione: n. 6 (Uricchio; più recente su alcuni punti, ma con legature rotte e dati personali).
- Parte speciale sul digitale: n. 9, da usare solo se è nel programma.
- Domande: n. 10 (58 tracce).
- **Manca**: la parte generale aggiornata alla riforma (legge delega 111/2023 e decreti attuativi; nuovo Statuto del
  contribuente; riscossione; giustizia tributaria con le Corti di giustizia tributaria, l. 130/2022 e d.lgs. 220/2023).
  Sono proprio le ultime tracce di Selicato; i riassunti parlano ancora di «commissioni tributarie». Parte generale
  da aggiornare con le fonti, come si è fatto per costituzionale.
- Nessuno dei PDF di tributario è pubblicabile così com'è negli Originali, tranne i nn. 7, 8, 9 (senza dati di terzi).

**Diritto amministrativo (docente non indicato).**
- Unica fonte: n. 11 (Casetta), completo come indice ma fermo al 2012–2013 e con dati personali su ogni pagina.
- **Manca quasi tutto il resto**: domande d'esame, docente e classe, un testo aggiornato (legge Madia e decreti,
  codice dei contratti pubblici 2023, modifiche alla l. 241/1990 dal 2014 in poi, trasparenza dopo il d.lgs. 97/2016).
  È la materia più scoperta del 3° anno: conviene procurarsi un riassunto di un'edizione recente prima di costruirla.

**Diritto penale I (Bottalico).**
- Fonte principale: n. 14 (pulito, senza dati di terzi, pubblicabile come testo), che copre le 26 tracce del n. 15.
- **Da aggiornare** con le fonti: pene sostitutive e riforma Cartabia (d.lgs. 150/2022), particolare tenuità del fatto,
  messa alla prova, ergastolo ostativo, confisca, successione di leggi e giurisprudenza recente; la traccia «Quando la
  CEDU prevale sul diritto dello Stato» va verificata sul testo. Manca un riassunto di un'edizione recente del manuale.

**Diritto dell'Unione europea (Damato).**
- Fonte principale: n. 12 (appunti 2023/24, 224 pp, senza dati di terzi). Copre tutte le 24 tracce del n. 13, comprese
  procura europea, mandato d'arresto, direttiva 2004/38 e qualifiche professionali.
- Mancano un secondo testo di confronto e la conferma del manuale adottato (gli appunti citano il Triggiani-Villani).
  Essendo appunti di lezione, contengono anche esempi ed elenchi d'occasione (priorità della Commissione, schemi di
  proposte) da sfoltire.

**Diritto dei mercati agroalimentari (Canfora, opzionale).**
- Fonte principale: n. 16 (63 pp), l'unica; testo da ripulire (legature variabili: meglio l'OCR) e dati personali da
  togliere. Domande: n. 17 (frequentanti e non frequentanti).
- Copertura delle tracce: il riassunto tratta OP, OI, reg. 1308/2013, art. 62 d.l. 1/2012, regolamento Omnibus,
  contratti di filiera, pratiche sleali, DOP/IGP e cita la sentenza sull'indivia. **Mancano** l'antitrust statunitense
  (Sherman Act) e il «caso della Lituania»; sono appena accennati impresa agricola e art. 2135 c.c. (vecchia e nuova
  formulazione), attività connesse e ciclo biologico, chiesti ai non frequentanti. Aggiornamenti dopo il 2021 da
  aggiungere con le fonti (d.lgs. 198/2021, reg. 2021/2117, reg. 2024/1143).

## Lavoro tecnico prima di scrivere le unità

1. Togliere dai `.txt` le intestazioni StuDocu/Docsity (nn. 2, 5, 6, 11, 16) e le sigle `lOMoARcPSD` (nn. 1, 2, 5, 6, 11).
2. Correggere: «9» → apostrofo (n. 1); legature (nn. 6, 13, 16); parole spezzate (nn. 3, 7, 8, 10); accenti staccati (n. 15).
3. OCR: funziona (provato sul n. 4). Servirebbe per il n. 16 e per le pp. 73–97 del n. 3, se mai servissero.
4. Originali pubblicabili come PDF: nn. 12 e 14 (e 7, 8, 9); gli altri solo come testo pulito, senza PDF.
