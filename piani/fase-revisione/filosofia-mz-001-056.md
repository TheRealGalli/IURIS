# Rilettura del testo IURIS, Filosofia del diritto M-Z, pp. 1–56 (Barberis, *Giuristi e filosofi*)

File: `piani/fase-revisione/lavoro/filosofia-mz-001-056.txt`. Fonte: `Filosofia del Diritto MZ/00 - Appunti e fonti/testo/mz-fonte.txt`.

## Pagine lette

Tutte, dalla 1 alla 56, ciascuna messa a confronto con la pagina della fonte che ha lo stesso numero. Le righe
`=== pagina N ===`, i titoli `##` e `###` e l'ordine dei temi non sono cambiati. Nessun capoverso è stato aggiunto
né diviso: ogni correzione sta dentro un capoverso che c'era già. Il testo di partenza era già fedele e pulito: non
mancava nessun autore, nessuna opera, tesi, data o distinzione della fonte. Restano anche le correzioni già annotate
nei `noteRedazione` di u01–u06.

## Correzioni (circa 115 interventi)

| Tipo | N. | In breve |
|---|---|---|
| Esattezza | 6 | titolo di Grozio, codice prussiano, Hugo e la Scuola storica, datazione del neokantismo, Wittgenstein e Frege, Rawls e le relazioni internazionali |
| Chiarezza | 5 | categorie kantiane (p. 12), l'ultimo Kelsen sull'inferenza (p. 35), «questi» ambiguo (p. 43), apertura del cap. 6 (p. 48), «Dopo il 1950» (p. 19) |
| Lingua | 2 | concordanza (p. 44), maiuscola di «Seconda guerra mondiale» (p. 44) |
| Forma | circa 100 | corsivo per le parole straniere e latine; titoli delle opere uniformati tra «…» senza grassetto |

Esempi (prima → dopo):

1. p. 6: «Il diritto della pace e della guerra» (De iure belli ac pacis) → «Il diritto della guerra e della pace» («De iure belli ac pacis», 1625). La fonte inverte il titolo; le unità hanno già quello giusto.
2. p. 7: codice prussiano «voluto da Federico II» → «avviato da Federico II ed entrato in vigore sotto il suo successore Federico Guglielmo II», come dice il `noteRedazione` di u01.
3. p. 12: Hugo «fondatore della Scuola storica» → «considerato l'iniziatore della Scuola storica». A p. 28 il fondatore è Savigny, come nella fonte e in u02/u04: prima le due pagine si contraddicevano.
4. p. 15: neokantismo «proposto all'inizio del Novecento» → «tra la fine dell'Ottocento e l'inizio del Novecento». Il motto «ritorno a Kant» è del 1865 (O. Liebmann); la stessa pagina dice già che il neoidealismo nasce «sul finire del secolo».
5. p. 17: «Allievo di Frege è … Wittgenstein» → «Erede del pensiero di Frege è …». Wittgenstein incontrò Frege, che lo indirizzò da Russell a Cambridge: non ne fu allievo.
6. p. 11: la teoria di Rawls «per i rapporti fra gli Stati … contratto sociale fra le nazioni» → «per le relazioni internazionali … contratto sociale internazionale», come nella fonte. Per Rawls i contraenti sono i popoli, non gli Stati.
7. p. 12: «organizzato dalle categorie, che sono universali e necessarie (in numero di dodici, …), che strutturano l'esperienza: danno…» → «…universali e necessarie (sono dodici, e vi si aggiungono…): esse strutturano l'esperienza, danno…» (due «che» di fila).
8. p. 35: «se è vero che la norma astratta è valida, non per questo si può concludere che sia vera la proposizione sulla validità della norma concreta» → «dalla verità della proposizione che afferma valida la norma astratta non si può dedurre la verità della proposizione che afferma valida la norma concreta posta dal giudice». La tesi riguarda le proposizioni sulle norme, non le norme.
9. p. 43: «nella versione ridotta in cui questi si limita» → «in cui il sociologo si limita».
10. p. 44: «la sociologia, sia generale sia giuridica, ottiene il loro riconoscimento» → «la sociologia generale e quella del diritto ottengono il loro riconoscimento».
11. p. 19: «Dopo il 1950 questa tradizione…» → «Nella seconda metà del Novecento…», come nella fonte (il libro di Hart è del 1961).
12. p. 48: «In questo campo di studi confluiscono…» → «La **filosofia del diritto in senso ampio** raccoglie…»: la frase ora dice di quale disciplina parla.
13. pp. 2–4: *dikaion*, *ius*, *iustitia*, *mos*, *fas*, *mores maiorum*, *ius gentium*, *ius civile*, *ius naturale*, *Codex*, *Corpus Iuris Civilis* in corsivo (prima erano tondi o in grassetto).
14. pp. 6–34: in corsivo anche *Aufklärung*, *Aufhebung*, *Volksgeist*, *Sein*/*Sollen*, *Grundnorm*, *Bürgerliches Gesetzbuch*, *référé législatif*, *interpretatio*, *bad man*, *sociological jurisprudence*, *ante litteram*, *philosophical analysis*, *Critical Legal Studies*, e *jurisprudence*, *common law*, *common lawyers*, *civil law* fuori dai grassetti (circa 45 occorrenze).
15. Titoli delle opere: tolto il grassetto da quelli tra «…» (Critiche di Kant, *Lineamenti*, *Per la pace perpetua*, *Ingiustizia legale e diritto sovralegale*, i codici prussiano e austriaco, il *Code Napoléon*, l'*Etica Nicomachea*); tra «…» anche il *Poscritto*, il *Concetto di diritto*, *Law and the Modern Mind*, *De la démocratie en Amérique* e il *Manifesto del Circolo di Vienna*.

**Scelta sui titoli delle opere.** Il brief chiede il corsivo per i titoli e io l'ho provato. Il problema è che
`controlla-iuris.py` esclude dal confronto solo il testo tra «…»: in corsivo, i titoli lunghi (Hugo, Savigny, Hart
1958, Ross 1961, Ferrajoli…) risultavano sequenze copiate su 13 pagine, e non si possono riscrivere. Per questo nel
blocco tutti i titoli restano tra «…», com'era già in queste pagine; le parole straniere sono in corsivo. Il blocco
057–132 usa in parte il corsivo per i titoli: tocca al coordinatore scegliere una regola unica per tutta la materia.

## Esito di `controlla-iuris.py`

`--fonte=mz-fonte.txt --extra=mz-fonte.txt`: 56 pagine, 25.570 parole; **0 sequenze copiate**; nessun avviso di
lunghezza, di diario di lezione o di «- ». Resta un solo errore voluto: a p. 54 manca il «2009» della fonte, perché
*Principia iuris* di Ferrajoli è del 2007 (correzione già verificata e annotata nel `noteRedazione` di u06).

## Da riportare nelle unità

| Pagina | Che cosa è sbagliato | Forma corretta | Fonte della correzione |
|---|---|---|---|
| 17 | u02 (sintesi e scheda «memoria»): «Allievo di Frege è Ludwig Wittgenstein» | «erede del pensiero di Frege» (Wittgenstein studiò con Russell a Cambridge, su consiglio di Frege) | biografie di Wittgenstein (es. R. Monk, *Wittgenstein. Il dovere del genio*) |
| 15 | u02 (sintesi e definizione di `neokantismo`): «ritorno a Kant proposto agli inizi del Novecento» | «tra la fine dell'Ottocento e l'inizio del Novecento» (il motto è di O. Liebmann, *Kant und die Epigonen*, 1865) | storia della filosofia; la stessa u02 dice «verso la fine dell'Ottocento» nella voce `neoidealismo` |

Già a posto nelle unità: il titolo di Grozio («guerra e pace»), Hugo «iniziatore», Federico II (`noteRedazione` u01).

## Dubbi non risolti

- **p. 45, Parsons «ammiratore di Hegel»**: è scritto così nella fonte, ed è passato anche in u05 (sintesi e
  definizione). L'apposizione che segue nella fonte, «studioso dei processi di razionalizzazione», fa pensare che il
  riassunto volesse dire «ammiratore di Weber», che Parsons tradusse e fece conoscere negli Stati Uniti. Non avendo il
  libro di Barberis per controllare, il testo resta com'è: da verificare.
- **p. 37, «la sociologia nasce nel XVIII secolo d.C.»**: così nella fonte. Il nome «sociologia» è di Comte (anni
  Trenta dell'Ottocento), ma la frase è coerente con Montesquieu «precursore settecentesco». Lasciata com'è.
- **Titoli `###` senza numero**: alcuni paragrafi della fonte non hanno il numero nel titolo («### Habermas e la
  teoria critica» per il 5.5, «### La Scuola analitica italiana» per il 6.1, «### La Scuola di Buenos Aires» per il
  6.2, «### Dworkin…», «### Il neocostituzionalismo», «### Raz…»). Il numero non è stato aggiunto, perché il
  coordinatore usa questi titoli come confini. Va uniformato in un secondo momento, se serve.
- «Paese/paese» compare con l'iniziale sia maiuscola sia minuscola (6 + 6 volte): non uniformato, perché non cambia
  il senso.
