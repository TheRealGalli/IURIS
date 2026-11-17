# Verifica mz-1 — Filosofia del diritto M-Z, u01–u06 (Barberis, pp. 2–56)

Revisione completa (non a campione) di sintesi, voci, relazioni, eventi e domande di ogni unità, confrontati con il testo IURIS e con la fonte grezza, e con la versione in HEAD per controllare che non sia andato perso nulla. Il lavoro è stato diviso in sei sotto-revisori, uno per unità. Correzioni fatte direttamente nei file, annotate in `noteRedazione`; id, `pagine` e lezioni invariati. `validate-content`: 0 errori e 0 avvisi su tutte e sei le unità. Le 9 voci nuove di `glossario.json` (Hugo, Thibaut, Heck, Lundstedt, Saint-Simon, Durkheim 1893, Ferrajoli 1989, Leviatano 1651, Antigone) sono state controllate e sono giuste. Nessun file condiviso modificato.

Giudizio complessivo: tutte e sei le unità sono pronte dopo le correzioni. In ogni unità c erano però 2–6 aggiunte senza base o attribuzioni sbagliate scritte con tono sicuro (es. il camion militare di Fuller attribuito a Hart, Gentile «allievo di Croce», titoli italiani inventati, una riga inventata su Luhmann, un errore concettuale su Habermas). Il primo giro di approfondimento non era affidabile da solo.

## u01

**Che cosa ho controllato.** Ho riletto per intero le 6 sintesi, le 51 voci, le 72 relazioni, i 16 eventi, la mappa e le 117 domande, confrontandole con il testo IURIS (pp. 2–12; per i rimandi a Kant, Bentham, Hobbes, Hume, Comte e Bobbio anche i capitoli 2–6). Ho confrontato il file anche con `HEAD`: nessuna domanda, voce, evento, relazione, punto chiave o voce di memoria è andata persa. Le righe della sintesi precedente sono tutte presenti, a volte riformulate o ampliate.

**Errori trovati e corretti (in `u01.json`).**
- l3: «Pufendorf … meno coerente di Grozio» → «meno rigoroso», come nella fonte.
- l3: nella riga sulle scoperte scientifiche ho tolto il link `[[natura-della-cosa]]`. L'espressione lì è generica, mentre la voce riguarda la nozione dei neogiusnaturalismi (Gény, Radbruch).
- l3: nella tabella dell'illuminismo tedesco, «insegnamento e trattati» (senza base nella fonte) → «lavoro universitario».
- l4: il codice prussiano non era «voluto da Federico II». Ora è «avviato da Federico II, entrato in vigore sotto Federico Guglielmo II», come nel testo IURIS e nella storia. Corretti anche l'evento `ev-codice-prussiano` e la `noteRedazione`, che descriveva ancora la versione vecchia.
- l5, Finnis: ho tolto la frase senza base «la presunzione rovescia la prospettiva di Agostino» (era un'interpretazione inventata) e l'ho sostituita con una spiegazione neutra del ragionamento.
- l5, Gény: ho ammorbidito la frase «il legislatore che più chiaramente ne accoglie le idee è quello svizzero». Ora dice «l'esempio più noto…». L'art. 1 del codice civile svizzero (1907) è riportato correttamente.
- l5, Fuller/Hart: la frase rendeva ambiguo chi sostenesse la connessione «solo contingente» fra diritto e morale. Ora è chiaro che è la tesi di Hart.
- Memoria «Formula di Radbruch»: riformulata in modo esatto (il diritto positivo prevale anche se ingiusto, salvo ingiustizia di misura intollerabile).
- Voce `dichiarazione-…`: tolte le virgolette da una falsa citazione («imbevuti di idee illuministe»).
- Voce `posizione-originaria`: tolto l'alias «velo di ignoranza», che entrava in conflitto con la voce `velo-di-ignoranza`.
- Relazione `lon-fuller → hart` (contrasta) presente due volte: tolta la copia.
- Evento `ev-giusnaturalismo-antico`: l'anno passa da −450 a −500, perché «V secolo a.C.» comincia lì. All'evento della Dichiarazione ho aggiunto la data «26 agosto 1789».
- Domande:
  - **u01-q024** era un doppione di u01-q106 (entrambe sul diritto delle genti). L'ho riscritta sul diritto civile, con lo stesso id.
  - Pagine corrette: q026 → [3,4], q039 → [7,7], q043 → [5,5].
  - q080: la spiegazione diceva «il testo lo presenta…» (frase redazionale) ed è stata riscritta.
  - q067: la spiegazione rimandava a «il testo»; ora riporta le date.
- `noteRedazione`: tolta l'annotazione superata sul titolo di Grozio e aggiunto il riepilogo di questa verifica.

**Aggiunte fuori fonte verificate come vere.** Sono già elencate in `noteRedazione`:
- Antigone, Polinice e Creonte;
- gli esempi di Tommaso (Summa theologiae I-II, q. 95 a. 2) e la legge ingiusta che non obbliga in coscienza (q. 96 a. 4);
- gli artt. 4 e 544 del Code civil;
- il BGB in vigore dal 1900;
- Gény, *Méthode d'interprétation* (1899);
- l'art. 1 del codice civile svizzero (1907);
- Radbruch (1946) e la sua formula;
- il dibattito Hart-Fuller sulla Harvard Law Review (1958);
- Fuller, *The Morality of Law* (1964);
- Finnis, *Natural Law and Natural Rights* (1980);
- le date di Grozio (1625), Rousseau (1762) e Beccaria (1764).

Le ho verificate in base alle mie conoscenze, senza ricerca in rete, perché sono fatti noti e certi.

**Giudizio: pronta.** Sintesi fedeli, chiare e ben costruite, con tabelle corrette. Le domande sono corrette, a risposta unica, e quasi tutte esattamente collegate alle pagine. Gli errori erano pochi e di peso modesto. Non ho trovato date sbagliate né citazioni false, tranne le virgolette tolte.

**Dubbi rimasti.**
- Alcune parti sono glosse didattiche, non tesi di Barberis: la tabella «Come leggere le sei fasi», la coppia «dall'alto/dal basso», l'esempio del compenso più alto per il principio di differenza, «il giusrazionalismo prepara la propria crisi». Sono segnalate in `noteRedazione` e le ho lasciate perché sono corrette.
- u01-q031 e u01-q107 (aperte sui tre giusnaturalismi) si sovrappongono in parte. Le ho lasciate perché la seconda chiede un confronto.
- La fonte è incoerente: a p. 5 Pufendorf è il «capostipite» dei volontaristi, a p. 6 la corrente «comincia con Hobbes». La sintesi le tiene insieme («Hobbes, poi Pufendorf»).

**Glossario.** Le premesse delle persone dell'unità sono corrette (date verificate). Nessuna correzione da proporre. Unica nota di forma: la premessa di Agostino «(354–430)» è senza «d.C.».

## u02 — La filosofia del diritto in senso stretto (Barberis pp. 12–19)

Controllati per intero, confrontandoli con il testo IURIS (pp. 12–19) e con `mz-fonte.txt`: le 4 sintesi, i puntiChiave e la memoria, 34 voci, 56 relazioni, 8 eventi e 80 domande. Dal confronto con HEAD non manca nulla: nessuna voce, domanda o evento tolto, e nelle sintesi sono cambiate solo frasi già corrette (Gentile, Wittgenstein, neokantismo, società civile).

### Errori corretti (in `u02.json`, annotati in `noteRedazione`)
- **`giovanni-gentile`, definizione**: diceva ancora «Allievo e amico di Croce», in contrasto con la correzione già fatta nella sintesi e in u02-q077. L'ho riscritta («a lungo legato da amicizia e collaborazione, non ne fu allievo») e ho aggiunto il collegamento `[[attualismo]]`. Ho tolto l'alias «attualismo», che si sovrapponeva alla nuova voce `attualismo`.
- **Relazione `gottlob-frege → wittgenstein`**: l'etichetta «è il maestro di» contraddiceva la correzione «Wittgenstein non allievo di Frege». Ora è «ne ispira il pensiero».
- **Relazione `postmodernismo-giuridico → ermeneutica`**: era di tipo `influenza`, con la direzione sbagliata. Ora è `collegato`.
- **`neokantismo`, breve**: diceva «d'inizio Novecento». Ora dice «tra fine Ottocento e inizio Novecento», come la sintesi e la definizione.
- **abstract e `note`**: affermavano «All'esame si chiedono soprattutto…» e «domande classiche». Per M-Z non ci sono tracce d'esame, quindi l'affermazione non ha base. Riformulate.
- **Heidegger** (sintesi u02-l4, breve, u02-q058): «fondatore» è diventato «considerato l'iniziatore» dell'esistenzialismo, come nel testo IURIS. Dalla definizione ho tolto l'analogia con Wittgenstein, che non ha base nella fonte.
- **u02-l1, tabella**: ora la morale riguarda «anche» le azioni interne (p. 13).
- **u02-l3, Markdown**: la frase «La tripartizione ha grande fortuna…» era incollata all'ultima riga della tabella di Del Vecchio. Ora è separata.
- **u02-l4, caratteri dei postmoderni**: ho aggiunto gli elementi che mancavano rispetto a p. 19, cioè gli autori contemporanei che si sono occupati del diritto solo di tanto in tanto e in chiave critica, e l'«educazione morale».
- **Doppioni**: tolti dalla memoria di u02-l3 e u02-l4 (Del Vecchio, Croce/Gentile, Gadamer ed Esser, ripetuti due volte).
- **`stato-etico`**: tolto «Nel riassunto di Barberis», che suonava come un messaggio redazionale.
- **`imperativo-categorico`**: «in tutta la teoria del diritto successiva» ridimensionato in «spesso».
- **Altri ritocchi**: u02-q050 ora ha pagine 16–18 (la risposta cita Gadamer ed Esser); `ev-gustav-hugo` ora è legato anche alla voce `gustav-hugo`.

### Verificati e lasciati
- **Date e attribuzioni**: *Lineamenti* (1820, con data 1821), *Wahrheit und Methode* (1960), le due opere di Esser (1956 e 1970), Lyotard e le «grandi narrazioni» (1979), i CLS (1977), Liebmann (1865), destra e sinistra hegeliana, Spirito oggettivo (diritto astratto, moralità, eticità) e Spirito assoluto (arte, religione, filosofia), Savigny contro la codificazione, Gadamer allievo di Heidegger.
- **Domande**: tutte e 80 rilette. Risposte uniche, distrattori davvero sbagliati, verofalso non ambigui. Oltre a quelle elencate sopra non ci sono errori.
- **Integrazioni interpretative**, non presenti nel riassunto ma plausibili e ora elencate in `noteRedazione`: i motivi delle quattro etichette di Kant, la colonna «sapere con cui si confronta» dei compiti di Del Vecchio, il paragone tra fisico e giurista, le «aspettative condivise» in Esser, gli esempi di enti infra-, sovra-, inter- e transtatali.

### Giudizio
**Pronta.** Le sintesi sono chiare e spiegano i passaggi, le tabelle ora sono corrette. L'errore più serio era la definizione di Gentile rimasta indietro rispetto alla correzione, insieme all'arco Frege → Wittgenstein.

### Dubbi rimasti
- Il riassunto attribuisce a Wittgenstein l'ispirazione del «circolo di Berlino» e chiama Heidegger «fondatore dell'esistenzialismo». Ho lasciato entrambe le affermazioni, la seconda in forma prudente.
- La lettura del titolo di Hugo («il diritto naturale ridotto a riflessione sul diritto vigente») è un'interpretazione, ragionevole.

### Glossario
Premesse verificate: kant, hegel, stammler, del-vecchio, croce, gentile, frege, husserl, wittgenstein, heidegger, gadamer, esser, hugo e lineamenti. Date tutte corrette, nessuna correzione necessaria. Solo un dettaglio di stile: le premesse di `kant`, `husserl`, `wittgenstein` ed `heidegger` ripetono il nome, a differenza delle altre.

## u03 — La jurisprudence: da Hobbes e Bentham a Hart (Barberis, pp. 19–28)

Ho controllato per intero, confrontandole con il testo IURIS (pp. 19–28) e con HEAD: sintesi (5 lezioni), 30 voci, 60 relazioni, 10 eventi, mappa e 102 domande. Da HEAD non manca nulla: nessuna voce, relazione o domanda è stata tolta e le definizioni vecchie sono rimaste uguali.

**Errori di fatto corretti**
- u03-l5, esempio dei veicoli nel parco: «un vecchio camion militare esposto come monumento» era attribuito a Hart. È invece l'esempio della replica di Fuller (1958); Hart cita biciclette, pattini e aeroplani. L'ho tolto.
- u03-l1, ultimo paragrafo: diceva che *entrambe* le idee «in Hobbes servivano a giustificare l'assolutismo», ma l'idea etica viene da Hume. Ho riscritto il paragrafo: l'imperativismo in Hobbes era un'arma contro il common law (come dice il testo a p. 24).
- Titoli italiani di fantasia presentati come titoli di opere: «Il common law», «La via del diritto», «Il roveto», «Un po' di realismo sul realismo», «Il campo della giurisprudenza determinato». Ho rimesso i titoli originali inglesi. Per Austin (1832) ho aggiunto il titolo della traduzione italiana, *Delimitazione del campo della giurisprudenza* (Il Mulino 1995, a cura di Barberis), verificato in rete. Ho corretto anche gli eventi ev-holmes-path-of-the-law ed ev-austin-province e la memoria.
- Tabella Bentham/Austin: «Bentham: principio applicato anche alle singole azioni» non è nel testo e dire che Bentham è utilitarista dell'atto è discusso. L'ho sostituito con «criterio laico, senza coloritura religiosa».
- Llewellyn: decisioni «sempre» prevedibili è diventato «comunque» prevedibili, come nel testo. Corretto nella voce karl-llewellyn e nella domanda u03-q056.

**Messaggi redazionali visibili tolti**
- «il libro che il riassunto intitola…» nella sintesi di u03-l4 e «nel riassunto» nella voce jerome-frank.
- La `note` diceva «ultimo scritto di Hart»; ora dice che il Poscritto è uscito dopo la sua morte.

**Domande**
- u03-q095 era un doppione di u03-q036 (stessa domanda sull'utilitarismo dell'atto e della regola). Ora chiede dell'esempio della menzogna e dice quale via preferisce Austin.
- u03-q091: un distrattore e la spiegazione rimandavano in modo improprio a Rawls («popoli liberali»). Li ho sostituiti.
- u03-q069 e u03-q099: grammatica («disobbedirgli») e titolo di Holmes.
- Le altre 98 domande sono corrette, con risposta unica e senza ambiguità. Ho controllato la tavola di Hohfeld (correlativi e opposti) e le date 1958, 1961, 1977 e 1994.

**Altro**
- Relazione realismo → analytical-jurisprudence: era «contrasta / reagisce alla», ma il testo dice che il realismo ne riprende il richiamo alla cultura giuridica. Ora è «collegato».
- Relazione hart → jurisprudence: il tipo era «evolve-in», ora è «interpreta».
- Voce dottrina-espositiva-e-critica: «Hart ne ricaverà la separabilità» è diventato una formulazione più prudente.
- In `noteRedazione` ho tolto una contraddizione: la data 1897 era detta «non usata» ma era stata usata. Ho annotato tutte le correzioni.

**Aggiunte fuori fonte verificate** (le lascio): Leviathan 1651; *Introduction to the Principles of Morals and Legislation* 1789 con l'incipit sui «due padroni»; «nonsense upon stilts»; Blackstone, *Commentaries* 1765–69; UCL fondata nel 1826 con i corsi dal 1828; Hohfeld 1913; Holmes 1881 e 1897; New Deal 1933; Llewellyn 1930 e 1931; il «sostituto del padre» in Frank; per Hart il semaforo, i tre difetti dei sistemi semplici, le norme che conferiscono poteri, il Poscritto postumo in risposta a Dworkin.

**Giudizio**: dopo queste correzioni l'unità è **pronta**. Le sintesi sono chiare e spiegano i passaggi, e le tabelle sono corrette.

**Dubbi rimasti**
- Alcune spiegazioni sono illustrative ma plausibili e ora sono dichiarate in `noteRedazione`: il cadì turco come regola retroattiva, la finzione del diritto naturale, l'esempio della menzogna.
- La frase del riassunto per cui dopo il 1930 a Frank nessuna scuola diede una cattedra è semplificata (Frank insegnò poi a Yale come lecturer). L'ho lasciata così perché è nella fonte.
- Le voci condivise (common-law, utilitarismo, legalismo-etico e altre) citano autori di altre unità (Hayek, Rawls, Bobbio…). Non le ho controllate qui perché erano invariate da HEAD.

**Glossario**: nessuna correzione proposta. Non l'ho modificato e le premesse delle mie persone non sono state riesaminate in dettaglio.

## u04 — La teoria generale del diritto: da Savigny a Kelsen e Ross (pp. 28–37)

Ho riletto per intero, confrontandoli con il testo IURIS (pp. 28–37) e con la versione in HEAD, le 5 sintesi (circa 4.850 parole), le 35 voci, le 64 relazioni, i 12 eventi, la mappa e tutte le 108 domande. Dalla versione precedente non manca nulla: ci sono ancora tutte le domande, le voci, gli eventi, le relazioni e i puntiChiave.

**Errori di fatto e aggiunte senza base (corretti)**
- u04-l1: tolte le qualità «neutra / descrittiva / polemica» attribuite a «teoria generale», «positivismo teorico» e «formalismo». Il riassunto non le dà. Resta solo che «formalismo» è il nome polemico usato dagli avversari.
- u04-l2: tolto «in ordine di comparsa» per le cinque correnti antiformaliste, perché il riassunto non dà una cronologia.
- u04-l3: la sintesi diceva che istituzionalismo e decisionismo accolgono la critica alla **statualità**, cosa imprecisa per Schmitt. Ho riformulato: entrambi accolgono la critica alla centralità della norma, Romano anche quella alla statualità. «va capito» è diventato «è questo». Ho chiuso la riga della tabella finale, a cui mancava il `|`.
- u04-l4: tolto «verificabili» (atti di volontà «verificabili»), un'aggiunta senza base.
- Schmitt: «si oppone all'Onu» è diventato «all'ampliamento dei poteri dell'Onu», come nel riassunto. La correzione vale per la definizione di `carl-schmitt` e per la spiegazione di **u04-q046**.
- Relazione `karl-olivecrona → axel-hagerstrom` («modera le tesi di»): il riassunto dice che Olivecrona è più misurato di **Lundstedt**, quindi ho spostato l'arco su `wilhelm-lundstedt` («è più misurato di»).
- Alias tolti perché coincidevano con voci autonome create in questa revisione: «Wilhelm Lundstedt» (sotto realismo scandinavo), «Philipp Heck» (sotto giurisprudenza degli interessi), «pluralità degli ordinamenti giuridici» (sotto ordinamento giuridico), «metodo giuridico» (sotto pandettistica). Tolto anche «Direttive e norme», che è un'altra opera, dagli alias di `diritto-e-giustizia`, e il doppione «caso d'eccezione».
- Corretti due refusi nelle etichette delle relazioni: «recupera la idea di» e «porta alla affermazione il».

**Domande**
- **u04-q101** ripeteva **u04-q041** parola per parola («Che cos'è la teoria della pluralità…»). L'ho riscritta sul contesto storico di Romano (crisi dello Stato liberale, partiti e sindacati), da cui si arriva alla pluralità degli ordinamenti.
- **u04-q108** era un doppione di **u04-q084** (il nucleo unico della giustizia). L'ho riscritta come vero/falso sulla giustizia intesa come pretesa di oggettività per opinioni soggettive.
- **u04-q046**: spiegazione corretta (vedi Schmitt sopra).
- **u04-q036**: tolto `eugen-ehrlich` dai concetti, perché Ehrlich non compare nelle coppie.
- Le altre 104 domande sono corrette: risposta unica, distrattori davvero sbagliati, pagine e lezione giuste.

**Aggiunte fuori fonte che ho verificato e lasciato** (sono già in noteRedazione): le date di Kelsen, Jhering, Schmitt, Ross, Thibaut, Heck e Lundstedt; la *Vocazione* del 1814; *La lotta per la scienza giuridica* del 1906; *Om ret og retfærdighed* 1953 / *On Law and Justice* 1958; *Directives and Norms* 1968; la *Teoria generale delle norme* (1979, postuma); il *Concetto di diritto* di Hart del 1961 (spiegazione di q079). Lascio anche alcune spiegazioni didattiche storicamente fondate: la «chimica» del primo Jhering, l'analogia di Savigny tra diritto e lingua, le formule di giustizia di Ross (meriti, bisogni). Le definizioni che citano Hugo, Weber, Ferrajoli, Ehrlich e il «diritto vivente», e la coppia norme primarie/secondarie di Jhering hanno base in altre pagine del riassunto (pp. 2, 13, 27, 42–44, 53).

**Glossario**: ho controllato le premesse delle 14 persone e delle 2 opere di questa unità. Sono tutte corrette (date, università), quindi non propongo correzioni.

**Giudizio**: **pronta**. Le sintesi sono chiare e spiegano i passaggi, con tabelle corrette. Non ho trovato citazioni false né date sbagliate. I difetti erano piccoli: aggiunte interpretative presentate come fatti, due doppioni, un arco sbagliato.

**Dubbi rimasti**
- La tabella in u04-l2 «carattere del formalismo colpito» e il paragrafo finale di u04-l1 sono una lettura nostra, non una tabella del riassunto. Sono plausibili e già dichiarati in noteRedazione.
- Restano domande vicine ma non identiche: q020/q096 su Heck, q075/q106 sull'ideologia secondo Ross. Hanno tipo e livello diversi, quindi le ho lasciate.
- In SSG l'evento `ev-diritto-e-giustizia-ross` va allineato al 1953, come già segnalato.

`validate-content`: 0 errori, 0 avvisi.

## u05 — La sociologia del diritto: da Montesquieu a Habermas (Barberis, pp. 37–48)

Ho controllato tutto il file: 5 sintesi, 46 voci, 64 relazioni, 9 eventi, mappa e 102 domande. Il confronto è stato fatto con il testo IURIS delle pp. 37–48 e con la fonte grezza (Ehrlich, Parsons, Darwin). Rispetto a HEAD non manca niente: le voci, le domande e gli eventi ci sono tutti e le sintesi sono passate da 4.244 a 5.124 parole circa. Il validatore dà 0 errori e 0 avvisi.

**Errori di fatto e cose fuori fonte, corretti**
- l5, tabella Luhmann/Habermas: la riga «Fonte della legittimità: la funzione del sistema», attribuita a Luhmann, era inventata e l'ho tolta. Ho riscritto la riga «Diritto e morale» («il diritto è autonomo») tenendomi alla fonte: sistema autopoietico, autonomo dalla politica.
- Voce `tesi-della-complementarita`: diceva che il diritto «trae dalla morale la propria legittimità». Per Habermas, e nella fonte stessa, la legittimità viene dalla deliberazione democratica: corretto. Ho tolto anche la frase a effetto «con cui la teoria critica chiude il Novecento».
- l4, Darwin: la sintesi diceva che l'evoluzionismo si «presenta» come un insieme di congetture. È invece l'accusa dei critici («soltanto congetture, a loro dire»): corretto.
- l3 e voce `eugen-ehrlich`: «fondatore dell'omonimo movimento» era ambiguo. Ora dice «movimento antiformalista che prende il nome dalla sua disciplina, la sociologia del diritto», come nel riassunto alla p. 42 e nel capitolo sull'antiformalismo.
- l1:
  - tolto il «contrasto netto con il giusnaturalismo», che nella fonte non c'è;
  - Hayek «rovesciato» rispetto a Montesquieu è diventato «lo stesso schema degli effetti non intenzionali»;
  - nella tabella delle tre tesi, la colonna «Disciplina che fonda» per le forme di governo dava «metodo comparativo»: ora la colonna si chiama «Rilievo».
- l2:
  - i controrivoluzionari che vedevano la Rivoluzione come «incidente da cancellare» erano un'aggiunta: ora c'è la formula della fonte, «rottura dei legami naturali»;
  - una frase finiva incollata all'ultima riga della tabella Comte/Durkheim e la rompeva: separata;
  - nella stessa tabella Comte considerava la sociologia «scienza naturale»: ora «scienza positiva», perché la fonte dice «scienza naturale» solo per Durkheim.
- l3:
  - i calvinisti cercano nel successo la «prova» del favore divino, non vogliono «testimoniarlo»; corretta anche la spiegazione di q042;
  - la corrispondenza fra potere tradizionale/carismatico e tipi di diritto è ora resa con prudenza («si accompagnano»).
- Voce `avalutativita`: il legame con Ferrajoli e il giuspositivismo metodologico è ora reso come «idea analoga».

**Domande**: le 102 domande sono tutte corrette nella sostanza. Ho fatto ritocchi minori:
- q042: spiegazione corretta (vedi i calvinisti sopra);
- q071: aggiunto `herbert-spencer` ai concetti, perché nell'abbina c'è una coppia su Spencer;
- q087: tolto `fatti-e-norme` dai concetti, perché la domanda non ne parla;
- q090: «entrambi considerano la sociologia una scienza naturale» è diventato «sul modello delle scienze naturali».

**Altro**: ho tolto una relazione doppia Weber→Marx («corregge»). Le date aggiunte sono tutte esatte:
- persone: Montesquieu, Tocqueville, Comte, Saint-Simon, Durkheim, Marx, Ehrlich, Weber, Geiger, Parsons, Luhmann, Hayek, Habermas;
- opere ed eventi: 1748, 1835–1840, 1856, 1893, 1913, 1922, 1929, 1859, 1992.

La correzione su Parsons («lettore e traduttore di Weber» al posto di «ammiratore di Hegel») è coerente con la sintesi, la voce e il testo IURIS, ed è plausibile: tradusse *L'etica protestante* nel 1930. Tutto è annotato in `noteRedazione`.

**Giudizio**: pronta. Il testo è fedele e chiaro, con buone tabelle di confronto. I difetti erano poche aggiunte interpretative, scritte con tono sicuro, e un errore concettuale su Habermas: ora sono corretti.

**Dubbi rimasti**
- Alcuni alias sono concetti opposti: «democrazia procedurale» è alias di `democrazia-deliberativa` e «razionalità strategica» di `razionalita-comunicativa`. Servono a collegare il termine alla voce che lo spiega, ma una ricerca per alias può confondere. Li ho lasciati.
- Non ho verificato in rete le date: sono tutte note e coincidono con il glossario.

**Glossario**: le premesse delle persone e delle opere di u05 hanno date corrette. Nessuna correzione da proporre.

## u06 — La filosofia del diritto in senso ampio (Barberis, pp. 48–56)

Controllate per intero contro il testo IURIS (pp. 47–56) e la fonte grezza le 6 sintesi, le 45 voci, le 75 relazioni, i 13 eventi, la mappa e le 117 domande. Nessun contenuto della versione HEAD è andato perso (le voci, le domande e gli eventi di prima ci sono tutti). Validazione: 0 errori, 0 avvisi.

**Errori di fatto corretti**
- Robert Alexy è indicato come «nato nel 1945» nella sintesi l5 e nella noteRedazione, ma è morto il 5 settembre 2026 (Wikipedia, necrologi accademici). Ora risulta «(1945–2026)». Il glossario era già giusto.
- Relazione `genaro-carrio → hart` di tipo «influenza»: la direzione era rovesciata. Ora è Hart che «ispira la teoria mista di» Carrió.
- Voce `garantismo`: diceva che la teoria della validità «discende dal garantismo». Nel riassunto sono due tesi distinte dello stesso libro (*Diritto e ragione*). Riformulata.
- Voce `logica-deontica`: il richiamo all'ultimo Kelsen era vago. Ora dice con precisione che per Kelsen alle norme non si applicano i principi di non contraddizione e di inferenza (come nel testo IURIS di u04).
- Domanda q028: pagine corrette da 51 a 50 (le ragioni storiche di Tarello sono a p. 50).

**Aggiunte senza base tolte o rese prudenti**
- Lezione l1:
  - tolto «L'idea è nuova rispetto a Kelsen… (come voleva Ross)»;
  - tolta la tesi ottocentesca «determinatezza» (Bobbio non la elenca);
  - «È anche la risposta alla critica di Ross a Kelsen» sostituita da una spiegazione neutra.
- Lezione l2:
  - tolto l'esempio inventato «(per esempio, per la Costituzione democratica)» su Scarpelli;
  - «lo scetticismo di Ross portato all'estremo» diventa «uno scetticismo interpretativo radicale»: il riassunto non nomina Ross.
- Lezione l3:
  - la conclusione di Carrió non «coincide» con la teoria mista di Hart, «è vicina» (anche nei puntiChiave);
  - tolta la frase enfatica «dopo Carrió nessuno pensa più…».
- Lezione l4: l'attacco ad Hart ora è attribuito esplicitamente a Dworkin («Per Dworkin…»).
- Lezione l6: riscritta la frase tautologica su Raz («moralmente vincolato alla morale»).
- Lezione l5: corretto un collegamento che puntava a `filosofia-del-diritto` invece che a `filosofia-del-diritto-in-senso-ampio`.

**Domande**
- q050, q115 e q116 erano doppioni di q109, q087 e q089. Le ho riscritte su un altro aspetto, mantenendo gli id:
  - q050: i temi trattati da Dworkin;
  - q115: Waldron contro Dworkin;
  - q116: che cosa significa «escludenti».
- q090: risposta riformulata.
- q016, q032, q065, q100: consegne adattate, perché le coppie mescolavano attività e autori, ragioni e definizioni, opere e un caso, correnti e autori.
- Tutte le altre sono corrette: risposta unica, distrattori davvero sbagliati, ordina e abbina giusti.

**Altro**
- Rimosso un doppione nella `memoria` di l2 («Disposizione / norma»).
- Tolti dagli alias «Diritto e ragione» (in `garantismo`) e «ragioni escludenti» (in `tesi-delle-fonti-sociali`): duplicavano voci che esistono già da sole.
- Tutte le correzioni sono annotate in noteRedazione.

**Date verificate**
- Persone: Bobbio, Scarpelli, Tarello, Carrió, Alchourrón, Bulygin, Nino, Dworkin, Raz, Waldron.
- Eventi: Riggs v. Palmer 1889 (Corte d'appello dello Stato di New York), *Principia iuris* 2007 (Laterza), *Concetto e validità del diritto* 1992.

**Giudizio:** pronta. Le sintesi sono chiare e fedeli, con tabelle utili. Le aggiunte didattiche che restano (critica «tutto o niente», accostamento con Radbruch, spiegazione dell'autorità in Raz, lacune e antinomie in Alchourrón e Bulygin) sono vere ed elencate in noteRedazione.

**Dubbi rimasti**
- *Teoria dei diritti fondamentali* è datata 1986 come nel riassunto, ma la prima edizione è Nomos 1985 (l'edizione Suhrkamp è del 1986). L'ho lasciata così e l'ho annotato in noteRedazione: si può decidere se scrivere «1985».
- Non ho verificato in rete che Ferrajoli e Waldron siano ancora in vita («nato nel 1940», «nato nel 1953»).

**Glossario:** nessuna correzione necessaria. La premessa di Alexy (1945–2026) è giusta; è la sintesi che andava allineata.

