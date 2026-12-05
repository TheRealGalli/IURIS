# Domande del ripasso: analisi dei difetti e piano di riscrittura (5 dicembre 2026)

Obiettivo: domande **autosufficienti** (si capiscono fuori dalla lezione, settimane dopo, mescolate con le altre
materie), che **insegnano** (la risposta spiega il perché) e che puntano su ciò che si chiede in un orale di un'ora
(concetti, istituti, evoluzioni, confronti), non su dettagli di contorno.

## 0. In breve

- Base: **6.829 domande nel ripasso** (escluse le facoltative di `programma.json`): Costituzionale 1.369, Privato 1.174,
  Romano 1.166, Filosofia LMG 725, Filosofia M-Z 685, Filosofia SSG 891, Storia del diritto italiano 819.
- Lette per intero (solo quelle nel ripasso): **Romano u02** (quella dell'esempio, u02-q067), u08, u14;
  **Costituzionale** u03, u14, u26; **Privato** u02, u13, u25 (in parte); **Filosofia LMG** u02, u07;
  **Filosofia M-Z** u02, u12, u18; **Filosofia SSG** u03, u18; **Storia** u03, u12, u27. In più un **campione casuale
  di 30 domande per materia** (210, esclusi ordina/abbina) classificato a mano, e 20 criteri automatici provati su tutte
  le 6.829 domande (§ 4).
- Quota di domande con almeno un difetto serio nel campione casuale (±15 punti, n = 30):

| Materia | Difettose | Difetto prevalente |
|---|---|---|
| Diritto costituzionale | 7% | risposte secche «No.» (32 casi), dettagli di competenza («chi dispone…») |
| Diritto privato | 7% | multiple con la giusta più lunga, spiegazioni che non spiegano |
| Diritto romano | **37%** (u02 letta per intero: 44%) | periodo mancante, dettagli eruditi su fonti letterarie e numeri |
| Filosofia LMG (Incampo, Moro, Cotta) | **43%** | autore mancante («secondo chi?»), rimandi «il testo», etichette dell'unità |
| Filosofia M-Z (Barberis, Schauer) | 17% | «con gli esempi del testo», esempi americani come fine |
| Filosofia SSG | 15% | «secondo il corso», «la prima/terza critica», «nel lessico della lezione» |
| Storia del diritto italiano | 23% | dettagli monografici (Rambaud, Carmina di Lucia, prede), aperte ridotte a titolo |

- Difetti **sistemici di forma**, misurati su tutto il ripasso: nelle multiple la risposta giusta è la più lunga nel
  **54–70%** dei casi (atteso 25%), staccata di oltre il 15% dalle altre nel 16–24%; nei vero/falso con «sempre, mai,
  solo, tutti, ogni…» la risposta è **Falso nel 68–85%** dei casi; i vero/falso falsi sono il 50–68% del totale.
- Stima delle domande da riscrivere: **circa 1.650 (forbice 1.370–1.980), il 24% del ripasso**: Romano ~450,
  Filosofia LMG ~320, Storia ~240, Filosofia SSG ~180, Costituzionale ~170, Privato ~150, Filosofia M-Z ~140 (§ 7).

Nota sull'app: la scheda del ripasso mostra già, in piccolo e in grigio, il titolo della lezione
(`Allena.tsx`, riga 426: «Ripasso del giorno · <titolo lezione>»). Non basta: molti titoli sono generici («Le leges
nella mentalità tradizionalistica: che cos'è la legge», «Prima critica: la materia del fatto bruto non è indifferente»)
e lo studente legge la domanda, non l'occhiello. La domanda deve reggersi da sola.

## 1. L'esempio di Carlo, smontato

`diritto-romano u02-q067` (flashcard, lezione «Le leges nella mentalità tradizionalistica»):

> «Che fine fa l'auctoritas del Senato sulla legge?» ⇒ «In origine il comando del magistrato era subordinato, per
> antica consuetudine, all'auctoritas del Senato nella sua parte patrizia; questa ratifica si trasformò poi in un parere
> favorevole sulla proposta del magistrato, prima di scomparire del tutto.»

Tre difetti insieme, che ritornano in tutta la materia:
1. **periodo mancante**: non dice «Repubblica»; la stessa parola *auctoritas* nell'unità 8 indica la preminenza di
   Augusto (u08-q004), quindi fuori contesto la domanda è ambigua;
2. **oggetto implicito**: «la legge» è la *lex publica* votata dai comizi su proposta del magistrato, ma non lo dice;
3. **evoluzione nascosta**: la risposta è una sequenza (ratifica → parere preventivo → scomparsa), la domanda chiede
   «che fine fa», cioè solo l'ultimo stadio. Chi risponde «scompare» ha risposto alla domanda e sbaglia la scheda.

Riscrittura (stesso id, stesso tipo, stessa lezione):

> «Nella Roma repubblicana, come cambia nel tempo il peso dell'*auctoritas* dei senatori patrizi sulle leggi votate dai
> comizi su proposta del magistrato?» ⇒ «All'inizio la *lex* è un comando del magistrato che, per antica consuetudine,
> ha bisogno dell'*auctoritas* dei senatori patrizi: una ratifica successiva, senza la quale non vale. Poi la ratifica
> diventa un parere favorevole dato prima, sulla proposta (*rogatio*); infine scompare e decide il voto dei comizi. È il
> segno del passaggio da comando del magistrato a deliberazione del popolo.»

(Niente date o leggi che la sintesi non riporta: se la sintesi nomina la legge che rese preventiva l'*auctoritas*, la si
aggiunge; altrimenti no.)

## 2. I difetti, uno per uno

Per ogni difetto: esempi veri (id, testo attuale → riscrittura), frequenza, criterio automatico e falsi positivi.
I conteggi automatici sono sul ripasso intero; le percentuali «a mano» vengono dal campione di § 0.

### D1. Manca il contesto: periodo, ordinamento, autore, opera («secondo chi?», «quando?»)

Il difetto principale nelle materie storiche e filosofiche. Nel diritto positivo quasi assente: l'ordinamento è
implicitamente quello italiano vigente e va bene così (eccezioni: «Come si distinguono i pareri?» senza dire
«nell'attività consultiva della pubblica amministrazione»).

| id | Ora | Riscrittura |
|---|---|---|
| romano u02-q070 (MU) | «Davanti a quale assemblea il magistrato presentava, di regola, la sua proposta di legge?» | «Nella Roma repubblicana, davanti a quale assemblea il magistrato presentava di regola la sua proposta di legge (*rogatio*)?» |
| romano u06-q076 (FL) | «Perché Servio, così preparato, non capisce il responso di Quinto Mucio?» | «Nel I secolo a.C. il giovane Servio Sulpicio Rufo non capisce un responso di Quinto Mucio Scevola, pontefice massimo. Perché, e che cosa rivela l'episodio sul modo di rispondere dei giuristi più antichi?» |
| romano u10-q019 (FL) | «Perché la tipologia dei generi letterari non va intesa come uno schema rigido?» | «Nella letteratura dei giuristi romani (responsi, commentari, *regulae*, epistole), perché la divisione per generi non va presa come uno schema rigido?» |
| filosofia u09-q035 (FL) | «Che cosa significa che il diritto è «resistenza di azione ad azione»?» | «Per Aldo Moro (lezioni baresi), che cosa significa che il diritto è «resistenza di azione ad azione»?» |
| filosofia u01-q016 (FL) | «Quali sono le due condizioni essenziali che l'ordinamento presuppone?» | «Secondo Incampo, quali due condizioni presuppone ogni ordinamento giuridico, perché si sappia quali norme gli appartengono?» |
| filosofia u14-q024 (MU) | «Per quale caratteristica della giustizia universale la tortura è ingiusta soprattutto perché trasforma la vittima in una cosa?» | «Per Cotta la tortura è ingiusta non solo per il dolore, ma perché riduce la persona a cosa. Quale carattere della giustizia viola?» |
| storia u27-q012 (VF) | «La corrispondenza di Capecelatro con gli intendenti conferma in pieno il giudizio di un ministro passivo.» | «La storica Angela Valente giudicò Giuseppe Capecelatro, ministro dell'Interno di Murat (1808), un ministro passivo: la sua corrispondenza con gli intendenti conferma in pieno questo giudizio.» (Falso) |

Frequenza (a mano): Romano 17%, Filosofia LMG 30%, Storia 5–8%, Filosofia M-Z e SSG 3–7%, Costituzionale e Privato
sotto il 3%.

Criteri automatici provati:
- **periodo implicito** (Romano, Storia; flashcard, multipla, VF, completa): la risposta (o l'opzione giusta) contiene un
  segno di tempo — anni, «secolo», «a.C./d.C.», età, Repubblica, Principato, Dominato, impero, sovrani e dinastie
  (Augusto, Costantino, Longobardi, Borbone, Napoleone…), «in origine», «antichi» — e la domanda nessuno. Trovate
  **Romano 239 (20,5%), Storia 175 (21,4%)**. Su 30 estratte a caso, **7–8 vere** (u02-q068 «La legge romana era un
  atto scritto?», u07-q033 sul responso orale, u06-q123 sul monopolio pontificale, u11-q039 sul rescritto) e il resto
  falsi positivi: la domanda è già ancorata da un'opera o un nome che porta con sé il periodo (Novellae, Legge delle
  citazioni, Tripertita, *ius respondendi ex auctoritate principis*, ordonnances di Luigi XIV). Serve come lista di
  candidati, non come verdetto: ~25% di precisione, quindi ~100 domande vere tra Romano e Storia.
- **autore implicito** (tre Filosofie): domanda senza alcun nome proprio, data o etichetta di scuola (giusnaturalismo,
  positivismo…) e senza i nomi degli autori del corso. Trovate **Filosofia LMG 223 (30,8%), M-Z 215 (31,4%), SSG 305
  (34,2%)**. Falsi positivi frequenti: concetti di uso comune che non hanno bisogno di autore («Che differenza c'è tra
  linguaggio performativo e constatativo?», «Che cos'è il circolo ermeneutico?»). Precisione stimata 40–50% in
  Filosofia LMG, 15–20% in M-Z e SSG (dove le lezioni sono costruite per autore e il nome è quasi sempre già nel testo).

### D2. Rimandi impliciti al materiale

«il testo», «secondo il testo», «nel testo», «gli esempi del testo», «nel capitolo IV», «dell'unità», «nella lezione»,
«nel lessico della lezione», «secondo il corso», «la critica del corso», «questo passo», «nel racconto», «presentato».
Fuori dalla lezione non vogliono dire niente; nell'app pubblica, poi, «il corso» è ambiguo (tre classi).

| id | Ora | Riscrittura |
|---|---|---|
| filosofia u02-q035 (MU) | «Secondo il testo, nello Stato di diritto prevalgono...» | «Secondo Incampo, quale tipo di argomento interpretativo prevale nello Stato di diritto, a differenza della giurisprudenza degli interessi?» |
| filosofia u03-q052 (VF) | «Per il testo, con l'entrata in vigore della Costituzione le norme di diritto internazionale generalmente riconosciute sono entrate nel nostro ordinamento senza bisogno di ulteriori disposizioni.» | «Per Incampo l'art. 10, primo comma, Cost. è una norma costitutiva: con l'entrata in vigore della Costituzione le norme internazionali generalmente riconosciute sono entrate nell'ordinamento senza bisogno di altre disposizioni.» (Vero; spiegazione: perché è un esempio di norma che produce l'effetto con la sola entrata in vigore) |
| filosofia SSG u07-q001 (FL) | «In che cosa consiste la terza critica del corso a Kelsen?» | «Che cosa si rimprovera alla teoria pura di Kelsen quanto al ruolo del soggetto, cioè della persona che vive il diritto?» |
| filosofia SSG u03-q043 (MU) | «…Di quale condizione di validità si tratta nel lessico della lezione?» | «…Nella teoria di Kelsen, letta da Incampo, di quale condizione di validità si tratta?» |
| storia u29-q050 (MU) | «Perché, secondo il testo, Giuseppe ebbe una certa libertà nel codice penale…?» | «Secondo lo storico Jacques Rambaud, perché Giuseppe Bonaparte, re di Napoli (1806–1808), ebbe una certa libertà nel codice penale e nella procedura penale?» |

Frequenza: rara in Costituzionale, Privato e Romano (0,1%), **Filosofia SSG 48 (5,4%)**, Filosofia LMG 17 (2,3%),
M-Z 7 (1,0%), Storia 8 (1,0%). Criterio automatico (domanda + opzioni):
`/\b(secondo il|per il|nel|dal) (testo|manuale|riassunto|capitolo|brano)\b|\bdel (testo|riassunto|capitolo)\b|\b(negli|degli) appunti\b|\b(nella|della|dalla) lezione\b|\bnell'unità\b|\bcome (visto|detto)\b|\bnel racconto\b|\bquest[ao] (tesi|autore|teoria|passo|opera|dottrina)\b|\bl'autore\b(?! (di|del|della))|\bsuddett|\bnel lessico (della|del)\b|\b(nel|del|secondo il|dal) corso\b|\ba lezione\b/i`
→ **83 domande**. Falsi positivi: «nel corso di un processo» (Costituzionale u18-q501), «il testo» della legge nella
manipolazione della Corte (u19-q062, u19-q702), «il testo della formula» (Romano u05-q180): circa 1 su 10. Da
aggiungere a mano: «Secondo la conclusione dell'unità» (Filosofia u04-q042), «questo passo di Moro» (u10-q034).

### D3. Etichette ed esempi che esistono solo nella lezione

Formule coniate dal manuale o dalla sintesi («il gioco di specchi», «l'immagine del binocolo», «la prima critica», «le
tre complessità», «i mesofatti») e casi citati per nome senza dire che cosa sono. La domanda presuppone che si ricordi
l'etichetta, non il concetto.

| id | Ora | Riscrittura |
|---|---|---|
| romano u02-q081 (FL) | «Che cos'è il «gioco di specchi» del De oratore?» | «Nel *De oratore* Cicerone presenta le XII Tavole ora come lontanissime («remota antichità del linguaggio»), ora come un disegno attuale e completo dell'ordinamento. Perché alterna distanza e attualità, e a quale scopo?» |
| romano u08-q065 (VF) | «Nel caso del libello di Cesidia Longina il principe cambiò opinione dopo aver discusso più a fondo la questione con i giuristi amici.» | «Chiamato a decidere se il nipote del patrono potesse chiedere la *bonorum possessio* contro il testamento del liberto, il principe, dopo aver discusso con i giuristi del suo consiglio, abbandonò la prima soluzione conforme a Proculo.» (Vero) |
| filosofia u08-q054 (MU) | «Quale di queste è una conseguenza della teoria dei mesofatti?» | «Incampo chiama «mesofatti» istituti come i diritti, la città o la vendita, che stanno tra i fatti immutabili e quelli in continuo mutamento. Che cosa ne segue?» |
| filosofia SSG u13-q008 (FL) | «Qual è la prima critica che il corso muove alla formula di Searle?» | «Quale obiezione «realista» si muove alla formula di Searle «X conta come Y in C» a proposito della materia del fatto bruto?» |
| filosofia u10-q046 (FL) | «Quali sono le tre complessità dell'attività dei soggetti nello Stato?» | «Per Aldo Moro (*Il diritto e lo Stato*) l'attività dei soggetti nello Stato è «complessa» in tre sensi: quali, e che cosa dicono del rapporto tra singolo e Stato?» |

Frequenza (a mano): Filosofia LMG ~10%, Romano ~7%, SSG ~5%, Storia ~3%. Criteri automatici:
- caso o esempio citato per nome: `/\b(il|nel|del|dal) caso (di|del|della|dello|dei)\s+[A-Z]|\bl'esempio (di|del|della)\s+[A-Z]|\bla vicenda (di|del)\s+[A-Z]|\bil libello di\b/` → **21** (Romano 7, Filosofie 11, Storia 3); falsi positivi pochi (il caso di Wiesbaden in Radbruch è ben spiegato dalla domanda);
- etichetta numerata: `/\b(prima|seconda|terza|quarta) (critica|tesi|obiezione|fase|ondata)\b/` e «le (due|tre|quattro) X» con X non giuridico (si sovrappone al criterio D4-elenchi);
- etichetta tra virgolette nella domanda («gioco di specchi», «a rime obbligate»): molte sono citazioni legittime del docente («a rime obbligate» va tenuto), quindi solo lista da rivedere.

### D4. Dettagli mnemonici di contorno

In quale libro di quale opera, a chi è dedicata un'opera, numeri di frammenti del Digesto nella domanda, quanti membri,
chi presiedeva, chi sedeva nel consiglio, percentuali e soglie di una legge minore, elenchi di dodici valori. Vanno tenuti
solo se sono il centro del discorso (la Lex Hortensia del 287 a.C., Costa contro ENEL, art. 138), e allora resi espliciti.

| id | Ora | Che cosa fare |
|---|---|---|
| romano u02-q021 (FL) | «Dove evoca Cicerone le XII Tavole nel primo libro del De officiis, e che cosa vuole dire?» | «Nel *De officiis* (44 a.C.) Cicerone parla dei beni che «le leggi e il diritto civile» assegnano ai singoli. Che cosa vuol dire, con questa endiadi, sul ruolo delle XII Tavole?» (via il numero del libro) |
| romano u14-q025 (MU) | «A quale giurista Cicerone dedica i Topica (44 a.C.)?» | «Perché i *Topica* di Cicerone (44 a.C.), dedicati al giurista Trebazio Testa, interessano la storia della giurisprudenza?» con opzioni sul rapporto giuristi/retorica |
| romano u08-q154 (MU) | «Quali giuristi sedevano nel consiglio di Adriano?» | «Che cosa cambia nel *consilium principis* con Adriano (117–138 d.C.)?» (da stabile collaborazione occasionale a organo stabile con giuristi come Giuliano, Celso, Nerazio) |
| romano u16-q053 (FL) | «Come cresce il numero delle tribù territoriali?» (risposta: 21, 25, 35 con anni) | «Tra V e III secolo a.C. come cresce il numero delle tribù territoriali, e quando si ferma?» — o scambio con una facoltativa (vedi § 6) |
| storia u24-q035 (MU) | «Quando una nave neutrale con contrabbando poteva essere restituita?» (tre quarti del carico) | dettaglio di una legge sulle prede: scambio con una facoltativa o domanda sul principio («Nel Regno di Napoli del decennio francese, che differenza c'è tra buona preda e preda legittima?») |
| romano u08-q114 (FL) | elenco di dodici valori (benignitas, benevolentia, humanitas…) | «Quali valori invoca la normativa imperiale (per esempio *humanitas*, *aequitas*, *clementia*) e perché il loro uso è ambivalente?» |

Frequenza (a mano): **Romano 17%, Storia 17%** (unità monografiche 23–29: Rambaud, Carmina di Lucia, prede, Capecelatro),
Filosofia LMG 7%, Costituzionale 3–5%, le altre sotto il 3%. Criteri automatici:
- `/\b(in quale|nel|dal) (primo|secondo|terzo|quarto|quinto|I|II|III|IV) libro\b|\bin quale (libro|opera|capitolo|anno)\b|\bin che anno\b|\bD\. ?\d+\.\d+|\bGaio \d|\bquant[ie] (erano|sono|membri|capitoli|anni)\b|\ba quale giurista .* dedica\b|\bpresieduto da\b|\bquali giuristi (sedevano|facevano parte)\b/i`
  → **25** (Romano 22): precisione alta, ma prende poco (i numeri del Digesto nella risposta non sono un difetto).
- multipla con opzioni fatte solo di nomi o numeri → **82** (Romano 35, Privato 18, Storia 10): da rivedere una per una;
  falsi positivi tipici in Privato (opzioni «Il mediatore / L'agente / …», che sono concetti) e quando il nome è il
  punto (Lex Hortensia).
- elenco con numero fisso «quali (due|tre|quattro…)» → **190** (Filosofie 5%, Romano 3%): non è un difetto in sé
  (le distinzioni a due/tre termini sono il cuore della filosofia del diritto), lo è quando l'elenco non ha un
  criterio («le tre complessità»). Solo lista da rivedere.

### D5. Domanda vaga o che non chiede ciò che la risposta dice

«Che fine fa…», «Che ruolo ha…», «Che rapporto c'è…» senza dire sotto quale aspetto; risposte che raccontano
un'evoluzione o due tesi quando la domanda ne chiede una.

| id | Ora | Riscrittura |
|---|---|---|
| romano u11-q020 (FL) | «Che fine fanno le magistrature nel Dominato?» | «Nel Dominato (da Diocleziano) le magistrature repubblicane sono abolite? Che cosa ne resta e chi ha davvero il potere?» |
| storia u03-q006 (FL) | «Che cos'è il gairethinx?» (risposta: prima assemblea in armi, poi atto formale) | «Che cos'era il *gairethinx* presso i Longobardi e come cambia il suo significato dall'Editto di Rotari in poi?» |
| romano u03-q082 (FL) | «Che cos'è il sacramentum e chi incassa la somma?» (risposta: in origine giuramento, poi scommessa) | «Nella *legis actio sacramento*, che cos'era il *sacramentum* in origine e che cosa diventa? A chi va la somma del soccombente?» |
| costituzionale u14-q018 (FL) | «Come si distinguono i pareri?» | «Nell'attività consultiva della pubblica amministrazione, come si classificano i pareri secondo l'obbligo di chiederli e di seguirli?» |

Criteri automatici: «che fine fa/fanno, che ne è, che sorte ha» → 3; **evoluzione nascosta** (flashcard la cui risposta
ha ≥ 2 segni di sequenza — in origine, all'inizio, poi, in seguito, più tardi, col tempo, infine — e la domanda nessuna
parola di cambiamento: cambia, evolve, si trasforma, nel tempo, origine, sviluppo, tappe, dalla… alla…) → **9**, quasi
tutte vere. Il criterio è preciso ma prende poco: la maggior parte delle evoluzioni nascoste si trova solo leggendo.

### D6. Risposte e spiegazioni che non insegnano

Risposte secche («No. …» in una riga), definizioni-etichetta senza il perché, spiegazioni vuote o che rimandano a un
capitolo o a un articolo senza dire niente.

| id | Ora | Riscrittura |
|---|---|---|
| costituzionale u03-q518 (FL) | «La sussidiarietà attribuisce da sola nuove competenze all'Unione?» ⇒ «No. Presuppone competenze attribuite e disciplina l'esercizio di quelle non esclusive.» | «Il principio di sussidiarietà può attribuire all'Unione europea competenze nuove? A che cosa serve?» ⇒ «No: l'Unione ha solo le competenze che i Trattati le attribuiscono (principio di attribuzione). La sussidiarietà regola come si esercitano quelle non esclusive: l'Unione interviene solo se l'obiettivo non può essere raggiunto meglio dagli Stati.» |
| costituzionale u03-q527 (FL) | «Che cosa sono i controlimiti?» ⇒ una riga | risposta: «I principi supremi dell'ordinamento costituzionale e i diritti inviolabili della persona, che il diritto dell'Unione non può superare: segnano il confine dell'apertura consentita dall'art. 11 Cost. La Corte costituzionale li fa valere nel dialogo con la Corte di giustizia (caso Taricco, sent. 115/2018).» |
| privato u13-q014 (FL) | «Che cosa sono i rapporti di provvista e di valuta nella delegazione?» ⇒ «… Il loro richiamo incide sulle eccezioni opponibili.» | completare: «Se la delegazione li richiama (titolata), il delegato può opporre al delegatario le eccezioni che ne derivano; se non li richiama (pura), solo quelle del suo rapporto diretto con il delegatario (art. 1271 c.c.).» |
| storia u29-q043 (CO) | spiegazione: «Capitolo VI, L'Empereur et le Roi.» | spiegazione che dica perché Napoli e la Sicilia contavano nella strategia antinglese di Napoleone |
| privato u07-q019 (CO) | spiegazione: «Artt. 2910 e seguenti c.c.» | spiegazione: che cosa fa il pignoramento (vincola il bene al soddisfacimento dei creditori) |

Frequenza e criteri:
- flashcard con risposta che comincia con «No/Sì» → **39** (Costituzionale 32: sono quasi tutte le domande `u..-q5xx`
  aggiunte nella revisione del passo 3, brevi e corrette ma secche);
- flashcard con risposta < 15 parole → **12** (Costituzionale 8);
- multipla/VF/completa con spiegazione assente o < 8 parole → **80** (Romano 35, M-Z 13, Costituzionale 11): quasi
  tutte vere; tra le completa di Romano molte hanno la spiegazione vuota;
- all'opposto, flashcard con risposta > 75 parole → 9: non è un problema diffuso.

### D7. Multiple che si risolvono per forma

La risposta giusta è la più lunga e la più precisa; i distrattori sono brevi, generici o di categoria diversa.

| Materia | Multiple | Giusta = la più lunga | … e staccata (> 15%) |
|---|---|---|---|
| Costituzionale | 160 | 58% | 16% |
| Privato | 322 | 61% | 19% |
| Romano | 178 | 54% | 22% |
| Filosofia LMG | 131 | **70%** | 23% |
| Filosofia M-Z | 119 | 65% | 24% |
| Filosofia SSG | 173 | 60% | 21% |
| Storia | 106 | 58% | 19% |

(Con quattro opzioni ci si aspetta il 25%. 34 multiple hanno la giusta lunga più di 1,6 volte la più lunga delle altre.)

Esempi:
- filosofia u12-q056 «Quali sono i tre elementi della struttura ontologica umana che Cotta ricapitola?» — giusta:
  «Difettività indigente, relazionalità interna finito-infinito, relazionalità esterna io-altro» contro tre terne brevi.
  I distrattori sono buoni (altre terne di Cotta): basta accorciare la giusta («Indigenza, relazione finito-infinito,
  relazione io-altro») o allungare gli altri allo stesso registro.
- filosofia u05-q046 «Secondo Angelo Falzea, l'effetto giuridico è…» — giusta l'unica lunga e tecnica.
- privato u01-q005 (lacuna) — distrattori «Istituto giuridico», «Combinato disposto» di categoria diversa: si escludono
  senza sapere. Meglio «Antinomia / Lacuna / Abrogazione tacita / Interpretazione estensiva».
- storia u24-q023 (buona preda) — giusta la più lunga e la più circostanziata.

Falsi positivi del criterio: quando le opzioni sono nomi o atti brevi la «più lunga» è un caso (romano u08-q076: «Senatus
consulta» è più lunga di «Edicta» per puro numero di lettere). Criterio da usare dopo la riscrittura: la giusta non deve
superare di oltre il 30% la più lunga delle altre, e in ogni lezione la giusta non deve essere la più lunga in più di
metà delle multiple.

### D8. Vero/falso che si risolvono per forma

Le affermazioni con un quantificatore assoluto sono quasi sempre false; le false sono più delle vere.

| Materia | VF | Falsi | VF con «sempre, mai, solo, tutti, ogni, in ogni caso…» | di cui falsi |
|---|---|---|---|---|
| Costituzionale | 195 | 68% | 40 | **85%** |
| Privato | 163 | 64% | 37 | 81% |
| Romano | 200 | 64% | 41 | 68% |
| Filosofia LMG | 101 | 58% | 18 | 72% |
| Filosofia M-Z | 84 | 65% | 19 | 79% |
| Filosofia SSG | 166 | 55% | 26 | 81% |
| Storia | 128 | 50% | 19 | 53% |

Esempi e riscritture:
- costituzionale u14-q028 «Lo spoil system può applicarsi liberamente a tutti i dirigenti pubblici.» (F) → «Per la
  Corte costituzionale (sentenze 103 e 104 del 2007) la decadenza dei dirigenti al cambio di Governo è ammessa solo per
  gli incarichi di diretta collaborazione con il vertice politico.» (V)
- romano u05-q113 «Tutte le parti della formula sono sempre presenti in ogni formula.» (F) → «Nel processo formulare
  l'*adiudicatio* compare solo nei giudizi divisori, come la divisione dell'eredità o il regolamento dei confini.» (V)
- privato u27-q007 «Ogni contratto a titolo gratuito è una donazione.» (F) → «Il comodato è un contratto gratuito ma
  non è una donazione, perché non arricchisce stabilmente il comodatario.» (V)
- romano u08-q024 «Con l'avvento del principato la giurisprudenza smise subito di essere una fonte di produzione del
  diritto.» (F, si indovina da «subito») → «Nel passaggio al principato i giuristi restano il cuore della produzione del
  diritto, ma cambia la loro figura: dal giureconsulto aristocratico al giurista funzionario e consigliere del principe.» (V)

L'errore di una falsa deve stare in un punto preciso (un soggetto, un effetto, una data), non in un «mai».

### D9. Completa: lacune banali, ambigue o senza spiegazione

Poche (123 nel ripasso) e in genere buone. Difetti: spiegazione vuota (romano u03-q076, u04-q014, u12-q015, u12-q030,
u13-q014; filosofia SSG u02-q039), lacune di parole ovvie («creditori», «azione»), lacuna già leggibile nel testo
(3 casi: costituzionale u14-q507, romano u06-q115, SSG u01-q031), mancanza di contesto (storia u23-q026 «Irena Fanti
fu condannata a {{morte}}…»: → «Nel processo calabrese per il caso di Carmina di Lucia (fine XVIII secolo d.C.), Irena
Fanti fu condannata a {{morte}}…», o scambio con una facoltativa).

### D10. Aperte ridotte a titolo; punti telegrafici

- Domande senza verbo e senza «?»: **89** (Privato 37, Storia 23, Costituzionale 17). In Privato e Costituzionale sono
  titoli con i due punti («La risoluzione per inadempimento: presupposti, scelta del creditore, prova ed effetti.») e si
  capiscono: priorità bassa. In **Storia** sono parole sole: «Leggi germaniche» (u02-q028), «Legge Salica» (u02-q029),
  «Editto di Rotari» (u03-q017), «Giuseppe Capecelatro» (u27-q015), «Cosa fanno i Franchi» (u03-q032).
  Riscrittura: «Mi parli dei Longobardi in Italia (568–774): conquista, organizzazione del regno, Editto di Rotari e
  leggi di Liutprando.» Il testo della traccia in `esame.json` resta com'è nel PDF; la `domanda` della scheda può essere
  «in stile orale» (`CONTENUTI.md`, «Domande d'esame dei docenti»).
- Punti (la lista di controllo mostrata dopo la risposta): media 4,6 parole in Storia, con il **51% dei punti di 4 parole
  o meno** («1651 e opere di Hobbes», «patto leonino e obbedienza»); 24–34% nelle altre materie, 4% in Filosofia LMG.
  Un punto deve essere una frase breve che si possa verificare: «Hobbes scrive il *Leviatano* nel 1651».

### D11. Ordina e abbina con consegna generica

**75** (Storia 30, Romano 22): «Metti in ordine cronologico.» (storia u03-q049), «Abbina ogni personaggio al ruolo che ha
nel racconto.» (storia u27-q037), «Abbina ogni nozione alla sua descrizione.» (M-Z u18-q032). Riscrittura: «Metti in
ordine cronologico questi fatti dell'Italia altomedievale, dall'arrivo dei Longobardi alla fine del Sacro Romano
Impero»; «Abbina ogni protagonista del decennio francese a Napoli (1806–1815), o storico che lo ha studiato, al suo
ruolo». Criterio: consegna ≤ 6 parole o formula generica nota (regex in appendice).

### D12. Doppioni nella stessa lezione

Poco frequenti. Coppie sospette (somiglianza delle parole di domanda e risposta): 1–2 ogni 100 domande, 3,4 in Filosofia
SSG; quasi sempre sono lo stesso concetto in due tipi diversi (flashcard + vero/falso), che va bene. Doppioni veri:
M-Z u10-q030/q050 (Church of the Holy Trinity due volte), SSG u14-q017/q020 (governance rizomatica), SSG u10-q006/q059,
Privato u13-q060/q064 (due aperte d'esame sulla decadenza dal beneficio del termine: non si toccano le domande d'esame,
si differenzia il testo). Si correggono solo questi, differenziando il punto di vista (definizione / esempio / confronto).

### D13. Due domande in una

**367** flashcard (5–8% in Costituzionale, Privato, Romano) chiedono due cose («Che cos'è il Codex repetitae
praelectionis e con quale costituzione fu pubblicato?»). Va bene quando la seconda parte è il «perché» o la conseguenza;
non va bene quando aggiunge un dettaglio mnemonico (nome della costituzione, numero) o un secondo argomento.
Priorità bassa: si corregge solo quando la domanda è già da riscrivere per altri motivi.

## 3. Quadro per tipo di domanda

| Tipo (nel ripasso) | Difetti ricorrenti | Peso |
|---|---|---|
| flashcard (3.428) | D1 contesto, D3 etichette, D4 dettagli, D5 evoluzione nascosta, D6 «No.» secco, D13 | il grosso del lavoro |
| multipla (1.189) | D7 giusta più lunga, distrattori di categoria diversa, D1, D4 opzioni solo nomi | sistemico |
| verofalso (1.037) | D8 assoluti → falso, eccesso di false, D1 (Capecelatro), spiegazione corta | sistemico |
| completa (123) | spiegazione vuota, lacune ovvie, contesto | piccolo |
| aperta (840) | D10 titolo (Storia), punti telegrafici, «con gli esempi del testo» | medio in Storia |
| ordina (88) / abbina (124) | D11 consegna generica | piccolo |

## 4. Criteri automatici: riepilogo dei conteggi (ripasso, 6.829 domande)

| Criterio | COST | PRIV | ROM | FIL | FMZ | FSSG | SDI | Precisione stimata |
|---|---|---|---|---|---|---|---|---|
| rimandi al materiale (D2) | 2 | 0 | 1 | 17 | 7 | **48** | 8 | ~90% |
| periodo implicito (D1, solo storiche) | – | – | 239 | – | – | – | 175 | ~25% |
| nessun nome/data/periodo (D1, filosofie) | – | – | – | 223 | 215 | 305 | – | 15–50% |
| caso citato per nome (D3) | 0 | 0 | 7 | 3 | 4 | 4 | 3 | ~70% |
| dettaglio mnemonico, regex (D4) | 2 | 0 | 22 | 0 | 0 | 1 | 0 | ~90% |
| multipla solo nomi/numeri (D4) | 8 | 18 | 35 | 3 | 4 | 4 | 10 | ~50% |
| evoluzione nascosta (D5) | 1 | 1 | 2 | 0 | 0 | 0 | 5 | ~90% (recall bassa) |
| risposta «No/Sì» (D6) | 32 | 0 | 5 | 0 | 0 | 1 | 1 | ~80% |
| spiegazione vuota/< 8 parole (D6) | 11 | 2 | 35 | 8 | 13 | 6 | 5 | ~95% |
| multipla, giusta staccata più lunga (D7) | 26 | 60 | 40 | 30 | 29 | 36 | 20 | ~70% |
| VF con assoluti (D8) | 40 | 37 | 41 | 18 | 19 | 26 | 19 | da bilanciare, non tutte |
| aperta senza verbo né «?» (D10) | 17 | 37 | 6 | 1 | 0 | 5 | 23 | alta in SDI, bassa altrove |
| ordina/abbina generica (D11) | 5 | 0 | 22 | 2 | 7 | 9 | 30 | ~80% |
| due domande in una (D13) | 105 | 69 | 82 | 36 | 28 | 19 | 28 | bassa priorità |
| flashcard con domanda ≤ 6 parole | 57 | 122 | 53 | 10 | 30 | 26 | 63 | **non è un difetto**: «Che cos'è l'ipoteca?» va benissimo |

Lezione dei criteri: i difetti di **forma** (D2, D6, D7, D8, D9, D11) si trovano bene a macchina; il difetto principale,
il **contesto** (D1, D3, D5), no: i criteri danno una lista di candidati con molti falsi positivi, e la decisione la deve
prendere chi legge la domanda accanto alla sintesi. La brevità della domanda non è un indicatore utile.

## 5. Regole di scrittura per una domanda autosufficiente

### (a) Che cosa deve contenere il testo

Prova da fare per ogni domanda: **«Se la leggo tra un mese, in mezzo a domande di altre materie, so di che cosa si parla
e che tipo di risposta si vuole?»**

1. **Dove e quando.** Nelle materie storiche: periodo (età, secolo con l'era, sovrano o data) e ordinamento (Roma, Regno
   di Napoli, Francia…), salvo che li porti con sé il nome stesso (Novellae di Giustiniano, Editto di Rotari). Nel diritto
   positivo: l'ordinamento è l'Italia di oggi; si dice solo se è un altro (UE, CEDU, diritto previgente).
2. **Secondo chi.** Nelle filosofie e quando si riferisce una tesi: l'autore («Per Incampo», «Secondo Schauer», «Per Moro»),
   e l'opera solo se serve a distinguerla. Mai «il testo», «il corso», «la lezione», «l'autore», «l'unità».
3. **Di che cosa.** Il nome pieno dell'istituto o del concetto (la *lex* votata dai comizi, non «la legge»; il parere
   nell'attività consultiva della PA, non «i pareri»). Un'etichetta coniata dal manuale («gioco di specchi», «mesofatti»)
   si usa solo dopo averla spiegata in mezza frase.
4. **Che tipo di risposta.** Il verbo dice il compito: «che cos'è», «perché», «come cambia nel tempo», «che differenza
   c'è tra», «quali conseguenze». Se la risposta è un'evoluzione, la domanda chiede un'evoluzione; se è un confronto,
   nomina i due termini.
5. **Un caso o un esempio si racconta**, non si nomina: «Nel caso in cui un barbiere rade uno schiavo dove si gioca a
   palla…», non «Il caso del barbiere».
6. **Non regalare la risposta**: il contesto non deve contenere il termine chiave che si chiede (nella multipla la parola
   della risposta giusta non sta nella domanda; nella completa la lacuna non si legge altrove nella frase).
7. **Misura**: domanda di flashcard di norma 8–35 parole; risposta 25–70 parole, con il perché o la conseguenza (non
   solo «No.»); spiegazione di multipla/VF/completa almeno una frase che dica perché la giusta è giusta e dove sta
   l'errore delle altre.
8. **Dettagli**: numeri di libro, numeri di frammento, chi presiedeva, quanti membri, soglie minori non sono mai
   l'oggetto della domanda. Restano nella risposta se aiutano a ricordare. Le date e le citazioni davvero importanti
   (Lex Hortensia 287 a.C., *omnis definitio in iure civili periculosa*, Costa contro ENEL) si chiedono in modo esplicito
   e insieme al loro significato.
9. **Multipla**: quattro opzioni della stessa categoria e della stessa lunghezza (± 30%), stesso registro; distrattori
   che sono errori tipici (l'altro istituto vicino, l'altra scuola, il periodo accanto); la giusta non sistematicamente
   la più lunga né la più precisa.
10. **Vero/falso**: circa metà vere in ogni lezione; l'errore delle false in un punto preciso; «sempre», «mai», «solo»
    compaiono anche nelle vere (quando la regola è davvero assoluta: «la promessa di matrimonio non obbliga mai a
    sposarsi»), così non diventano un indizio.
11. **Aperta**: domanda in stile orale con verbo («Mi parli di…», «Confronti…»), con l'ambito («dei Longobardi in Italia,
    568–774»); `punti` come frasi brevi verificabili, non etichette di due parole.
12. **Ordina/abbina**: la consegna dice che cosa si ordina e in quale arco di tempo o ambito.
13. **Mai inventare**: ogni fatto aggiunto (data, nome, autore) deve stare nella sintesi della lezione o nella domanda
    attuale. Se il contesto giusto non si ricava, si annota il dubbio e non si scrive.

### Esempi prima/dopo

**Materia storica (Diritto romano, Storia del diritto italiano)**

| Prima | Dopo |
|---|---|
| «Che fine fa l'auctoritas del Senato sulla legge?» (romano u02-q067) | «Nella Roma repubblicana, come cambia nel tempo il peso dell'*auctoritas* dei senatori patrizi sulle leggi votate dai comizi su proposta del magistrato?» |
| «Che cosa sostiene Cicerone nel De legibus a proposito delle XII Tavole?» (romano u02-q079, già quasi buona) | invariata nel testo; si aggiunge «(I secolo a.C.)» solo se la risposta non funziona senza |
| «Quali giuristi sedevano nel consiglio di Adriano?» (romano u08-q154, MU) | «Che cosa cambia nel *consilium principis* sotto Adriano (117–138 d.C.)?» |
| «Che cos'è il gairethinx?» (storia u03-q006) | «Che cos'era il *gairethinx* presso i Longobardi e come cambia il suo significato dopo l'Editto di Rotari (643)?» |
| «Editto di Rotari» (storia u03-q017, aperta d'esame) | «Mi parli dell'Editto di Rotari (643): come nasce, che cosa raccoglie e perché rafforza il re legislatore.» |

**Materia di diritto positivo (Costituzionale, Privato)**

| Prima | Dopo |
|---|---|
| «Come si distinguono i pareri?» (cost. u14-q018) | «Nell'attività consultiva della pubblica amministrazione, come si classificano i pareri secondo l'obbligo di chiederli e di seguirli?» |
| «La sussidiarietà attribuisce da sola nuove competenze all'Unione?» ⇒ «No. Presuppone…» (cost. u03-q518) | risposta riscritta col perché (principio di attribuzione; sussidiarietà come criterio di esercizio delle competenze non esclusive) |
| «Che cos'è il pagamento con surrogazione e da che cosa può dipendere?» ⇒ «… Può dipendere da volontà del creditore, volontà del debitore o legge.» (priv. u13-q024) | risposta: «Il terzo che paga subentra nel credito del creditore soddisfatto, con le sue garanzie (privilegi, ipoteche), e può agire contro il debitore. La surrogazione nasce per volontà del creditore (art. 1201), del debitore (art. 1202) o per legge (art. 1203 c.c.).» |
| «Lo spoil system può applicarsi liberamente a tutti i dirigenti pubblici.» (cost. u14-q028, VF falso) | VF vero sul limite fissato dalla Corte (sentenze 103 e 104/2007) |

**Filosofie**

| Prima | Dopo |
|---|---|
| «Secondo il testo, nello Stato di diritto prevalgono...» (fil. u02-q035) | «Secondo Incampo, quale tipo di argomento interpretativo prevale nello Stato di diritto, a differenza della giurisprudenza degli interessi?» |
| «In che cosa consiste la terza critica del corso a Kelsen?» (SSG u07-q001) | «Che cosa si rimprovera alla teoria pura di Kelsen quanto al ruolo del soggetto?» |
| «Spieghi … secondo Schauer, con gli esempi del testo.» (M-Z u19-q045) | «… secondo Schauer, con un esempio di presunzione (per esempio la garza dimenticata nell'addome).» |

## 6. Vincoli fermi (b)

- **Gli id non cambiano mai.** Neppure il **tipo**, la **lezione** (`lezione`), l'**unità**, il campo `esame`. Si
  riscrive il testo sul posto: i progressi degli studenti (FSRS, voti, «sapute») sono legati all'id.
- Campi che si possono cambiare: `domanda`, `risposta`, `affermazione`, `vero` (solo se la riscrittura lo richiede: è
  ammesso trasformare una falsa con «mai» in una vera precisa), `spiegazione`, `opzioni` (sempre lo stesso numero) e
  `corretta`, `testo` delle completa (stesso numero di lacune o più, con alternative), `traccia` e `punti` (con `chiavi`)
  delle aperte, `consegna` di ordina/abbina. `elementi` e `coppie` solo per correggere errori.
- Restano invariati: `concetti` (salvo voce sbagliata, segnalata), `pagine`, `livello`, `serie`.
- Le **tracce d'esame** in `esame.json` restano come nel PDF; si può riscrivere la `domanda` della scheda aperta collegata,
  in stile orale, senza cambiarne il senso.
- **Nessun fatto nuovo** che non sia nella sintesi della lezione o nella domanda attuale. Le correzioni di errori veri si
  annotano (elenco per unità nel resoconto del lotto), come i dubbi.
- Non si spostano domande tra ripasso e facoltative durante la riscrittura. Se un lotto trova una domanda nel ripasso che
  è solo dettaglio e, nella stessa lezione, una facoltativa migliore, propone lo **scambio** (al massimo uno per
  lezione) in una lista a parte: decide il coordinatore, rispettando le soglie di `rassegna-domande.mjs verifica`.
- Il lavoro tocca i `uNN.json`, su cui ora lavorano altri agenti (mappe): i lotti **non scrivono nei `uNN.json`** ma in
  file di modifiche (sotto), applicati dal coordinatore quando le mappe hanno finito.

## 7. Organizzazione del lavoro (c)

### Stima per materia

| Materia | Nel ripasso | Da riscrivere (stima) | Forbice | Lotti (unità per lotto) |
|---|---|---|---|---|
| Diritto romano | 1.166 | ~450 | 380–520 | 8 (2 unità, ~145 domande, ~55 da riscrivere) |
| Filosofia LMG | 725 | ~320 | 260–360 | 7 (2 unità, ~105 domande, ~45) |
| Storia del diritto italiano | 819 | ~240 | 200–290 | 8 (3 unità, ~100 domande, ~30) |
| Filosofia SSG | 891 | ~180 | 150–220 | 5 (4 unità, ~180 domande, ~35) |
| Diritto costituzionale | 1.369 | ~170 | 150–220 | 5 (5–6 unità, ~270 domande, ~35) |
| Diritto privato | 1.174 | ~150 | 120–190 | 5 (5–6 unità, ~235 domande, ~30) |
| Filosofia M-Z | 685 | ~140 | 110–180 | 4 (4 unità, ~170 domande, ~35) |
| **Totale** | **6.829** | **~1.650** | 1.370–1.980 | **42 lotti** |

La stima unisce la quota di difettose del campione a mano con i difetti di forma trovati a macchina (multiple staccate,
VF, spiegazioni vuote, rimandi), senza contarli due volte. Carico per agente: **30–55 domande da riscrivere**, leggendone
100–270: oltre, la qualità scende (le prime prove di sfoltimento hanno mostrato che un agente regge bene 1–3 unità).

### Sequenza

1. **Strumento comune** (coordinatore, prima di tutto): estendere `piani/strumenti/rassegna-domande.mjs` con
   - `segnala <slug> <unita>`: le domande del ripasso dell'unità, ciascuna con le sigle dei criteri automatici scattati
     (D1…D11, § 4), accanto alla sintesi della lezione;
   - `verifica-riscritte <slug> <unita>`: i controlli qui sotto sul file delle modifiche;
   - `applica <slug>`: scrive le modifiche nei `uNN.json` (solo i campi ammessi).
   File delle modifiche: `piani/fase-domande-2/<slug>/<unita>.json` →
   `{ "riscritte": { "u02-q067": { "domanda": "…", "risposta": "…" } }, "scambi": [["u02-q079","u02-q080"]], "dubbi": ["…"] }`.
2. **Pilota**: un lotto per materia (7 agenti, un'unità ciascuno, scegliendo unità con molti difetti: romano u02,
   filosofia u10, storia u27, SSG u13, M-Z u19, costituzionale u03, privato u13). Il coordinatore rilegge tutto e
   mostra a Carlo 20–30 coppie prima/dopo; si correggono le regole.
3. **Ondate** di 6–8 agenti in parallelo, una o due materie per volta (prima Romano e Filosofia LMG, che pesano di più;
   poi Storia e SSG; infine M-Z, Costituzionale, Privato, dove il lavoro è soprattutto di forma).
4. **Applicazione** (coordinatore, dopo le mappe): `applica`, `validate-content`, sync, `check-domande`, build,
   `check:build`, commit per materia.

### Che cosa mostrare a ogni agente

- Questo file (§ 5 e § 6 per intero; § 2 per gli esempi), `studio/CONTENUTI.md` (parte sulle domande).
- Per ogni unità del lotto: l'uscita di `segnala` (domande del ripasso + sigle), la **sintesi** e i `puntiChiave` di ogni
  lezione, le voci dell'unità, le tracce d'esame collegate. Le facoltative della stessa lezione solo come lista (per gli
  scambi). Non i PDF: se serve, il testo per pagina in `00 - Appunti e fonti/testo/`.
- Il compito: leggere **tutte** le domande del ripasso del lotto (non solo quelle segnalate: il difetto principale non si
  trova a macchina), riscrivere quelle che non passano la prova del § 5, lasciare intatte le altre, annotare i dubbi.

### Controlli automatici dopo ogni lotto (`verifica-riscritte`)

1. Ogni id riscritto esiste, è nel ripasso, e nel file compaiono solo campi ammessi; `opzioni` stesso numero; `corretta`
   valida; completa con lacune ben formate.
2. Nessun rimando (regex D2) e nessuna domanda di flashcard senza verbo.
3. Flashcard: domanda ≥ 8 parole o nome dell'istituto esplicito; risposta 20–80 parole; non comincia con «No.»/«Sì.»
   seguito da meno di 15 parole.
4. Multipla: la giusta non più lunga del 30% della più lunga delle altre; la parola chiave della giusta non sta nella
   domanda; per lezione la giusta non è la più lunga in più di metà delle multiple.
5. Vero/falso: per unità le false tra il 40% e il 60%; le assolute non tutte false; spiegazione ≥ 12 parole.
6. Spiegazioni di multipla/VF/completa ≥ 12 parole e senza solo riferimenti («Capitolo VI», «Artt. 2910 ss.»).
7. Materie storiche: segnalare (non bloccare) le domande riscritte ancora senza segno di tempo con risposta che ne ha.
8. **Fatti nuovi**: ogni numero (anni, articoli) e ogni parola con l'iniziale maiuscola del testo nuovo deve comparire
   nella sintesi della lezione, nella domanda vecchia o nelle voci dell'unità; gli altri vanno in una lista da
   controllare a mano. È il controllo contro le invenzioni.
9. Ripasso: il numero di domande per lezione e i tipi non cambiano (gli scambi si verificano con
   `rassegna-domande.mjs verifica`).
10. Dopo l'applicazione: `validate-content.mjs` su ogni unità, `check-domande.mjs`, i criteri del § 4 rilanciati su
    tutto il ripasso per misurare il «dopo» (obiettivo: rimandi 0, spiegazioni vuote 0, giusta-più-lunga ≤ 35%, VF
    assoluti falsi ≤ 60%, aperte senza verbo in Storia 0).

### Verifica umana

Il coordinatore rilegge a campione il 15% delle riscritte di ogni lotto (tutte nel pilota) e tutte quelle con fatti nuovi
segnalati dal controllo 8. Un subagente di verifica per materia, alla fine, fa la prova del § 5 su 60 domande del
ripasso estratte a caso (prima e dopo) e riporta le percentuali come nella tabella del § 0.

## Appendice: altri criteri provati

- Abbina/ordina generici: `/^(Metti in ordine cronologico( questi eventi)?|Ordina cronologicamente|Abbina ogni (termine|nozione|autore|personaggio) al(la)? su[oa] (significato|descrizione|tesi|ruolo|caratterizzazione))\.?/i` oppure consegna ≤ 6 parole.
- VF assoluti: `/\b(sempre|mai|soltanto|solo|unicamente|esclusivamente|in ogni caso|in nessun caso|del tutto|qualsiasi|qualunque|ogni|tutti|tutte|nessun[oa]?|automaticamente|necessariamente|completamente|interamente|subito)\b/i` sull'affermazione.
- Periodo (per D1 nelle storiche): segni di tempo `\b\d{2,4}\b`, secol, a.C., d.C., età, epoca, arcaic, repubblic,
  principat, dominato, monarch, regio/regia, imperial, impero, classic, postclassic, tardo, medioev, rinasciment,
  illumin, restaurazion, decennio, longobard, carolingi, normann, svev, angioin, aragones, borbon, napoleon, giustinian,
  augusto/augustea, costantin, teodosi, severi, adriano, traiano, marco aurelio, diocleziano, XII Tavole, decemvir,
  in origine, antichi, veteres, moderno, oggi, comunale, feudal, assolutismo.
- Doppioni: somiglianza (Jaccard) delle radici di 6 lettere delle parole piene ≥ 0,55 sulle domande o ≥ 0,45 su domanda
  + risposta, nella stessa lezione: 108 coppie in tutto, quasi tutte lo stesso concetto in due tipi diversi.
- Gli script di prova (node, sola lettura) sono nella cartella temporanea della sessione; vanno riscritti dentro
  `rassegna-domande.mjs` (modi `segnala` e `verifica-riscritte`) come al § 7.
