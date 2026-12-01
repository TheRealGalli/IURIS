# Revisione di qualità — Filosofia del Diritto MZ, revisione di materia (1 dicembre 2026)

Guardata la materia nel suo insieme dopo i revisori delle unità (g01–g08): 16 file `uNN.json`, 101 eventi
(98 id distinti), 1.126 domande. File toccati: tutti i `uNN.json` della materia (u02, u11, u12, u18 solo per una
riga) e questo resoconto. Nessun altro file.

## Numeri

| | |
|---|---|
| Eventi corretti | 16 copie (13 id distinti) |
| Eventi aggiunti | 1 (`ev-savigny-sistema`, u04) |
| Rimandi corretti | 17 |
| Collegamenti `[[…]]` alla voce sbagliata tolti | 6 |
| Domande corrette | 1 (`u19-q059`) |
| Domande aggiunte o riscritte | 0 |
| Altri ritocchi | 1 voce di glossario dentro u04, 1 voce di memoria in u13 |

## 1. Cronologia

Riletta tutta in ordine di anno. Le date sono corrette (ricontrollate una per una; nessuna cambiata).

**Stesso id in due unità, con titolo o testo discordante: ora identici** (il sync tiene la prima copia e unisce le
voci, quindi lo studente vede un solo evento; restano due copie nei file):

| Id | Unità | Che cosa non coincideva | Ora |
|---|---|---|---|
| `ev-holmes-path-of-the-law` (1897) | u03, u15 | «Holmes, The Path of the Law» / «Holmes, La via del diritto» | titolo inglese in entrambe (come «The Common Law»), con «La via del diritto» nella descrizione |
| `ev-realismo-giuridico-americano` (anni Trenta) | u03, u15 | «Realismo giuridico statunitense» / «Stagione del realismo giuridico americano» | «Realismo giuridico americano», stessa descrizione (i quattro nomi, le decisioni dei giudici, i libri del 1930) |
| `ev-critical-legal-studies` (1977 indicativo) | u02, u15 | `data` diversa («fine anni Settanta» / «dalla fine degli anni Settanta») e due descrizioni | stessa data e una sola descrizione che tiene insieme le due letture (Barberis: sbocco radicale; Schauer: eredità del realismo) |

Non ci sono doppioni con id diversi. Vicini ma distinti, e giusti così: `ev-jerome-frank` (1930, il libro) e il periodo
del realismo; `ev-kelsen-problemi-fondamentali` (1911) ed `ev-kelsen-problemi-1923`; le due edizioni della *Teoria pura*.

**Titoli e descrizioni**
- `ev-commentaries-blackstone` (u19): «Commentaries di Blackstone» → «Blackstone, Commentari sulle leggi d'Inghilterra»
  (forma «Autore, Opera» del resto della materia; titolo italiano come nella sintesi di u03).
- `ev-hohfeld-concetti-fondamentali` (u03): titolo con la maiuscola dell'opera; la descrizione dice a che cosa serve la tavola.
- `ev-codice-prussiano` (u01): «Diritto territoriale generale prussiano» → «Codice prussiano (Diritto territoriale generale)».
- `ev-codice-austriaco` (u01): precisato «promulgato nel 1811, in vigore dal 1812» (era il dubbio di g01).
- `ev-hart-separazione` (u03, 1958): ora nomina la *Harvard Law Review* e la replica di Fuller. Così l'unico evento del
  1958 copre anche il dibattito Hart–Fuller citato nelle unità 1 e 16, che non hanno un evento proprio (dubbi di g01 e g07:
  risolti senza creare doppioni).
- `ev-ragione-artificiale` (u10, 1628): la descrizione nomina l'opera (prima parte delle *Institutes*), così il tipo
  «opera» è giustificato.
- `ev-leviatano`, `ev-llewellyn-some-realism` (u03), `ev-fuller-moralita-del-diritto` (u01): descrizioni che ora dicono
  perché il fatto conta.
- `ev-decisioni-sommarie` (u17): tipo «giurisprudenza» → «altro» (è un dato statistico sugli appelli 1986–2008).

**Evento nuovo**: `ev-savigny-sistema` (u04), *Sistema del diritto romano attuale*, 1840–1849. È l'opera da cui la
lezione fa partire sistema esterno e interno; il riassunto la cita senza anno, le date sono certe (annotato in `noteRedazione`).

**Grandi date mancanti**: nessun'altra. Ogni anno citato nei testi per lo studente ha un evento, salvo quattro richiami
di contorno (Enrico IV 1399–1413, Darwin 1859, New Deal 1933, nascita di Ferrajoli 1940).

**Eventi marginali (non cancellati) e proposta**
- `ev-savigny` (u04, 1779–1861, tipo «periodo»): è la vita di una persona, unico caso nella materia; nella linea del
  tempo fa una fascia lunga 82 anni. Proposta: toglierlo dalla cronologia (ora ci sono `ev-savigny-vocazione` 1814 ed
  `ev-savigny-sistema`), oppure lasciarlo ma non come fascia.
- `ev-guerra-dei-trent-anni` (u03) e `ev-modernita` (u01, 1492–1789): sfondo storico, utili come fasce; da tenere.
- `ev-sessantotto-statunitense` (u02, aggiunto da g02): 1968 è l'anno convenzionale, la fonte non dà date. Proposta:
  tenerlo (spiega da dove vengono CLS e postmoderni) con `approssimato: true`; non l'ho toccato.
- `ev-llewellyn-some-realism` (1931), `ev-ross-direttive-e-norme` (1968), `ev-esser-principio-e-norma` (1956),
  `ev-tocqueville-antico-regime` (1856): opere minori, ma sono citate con l'anno nelle sintesi; da tenere.
- 1977 è l'anno più affollato (CLS, Bobbio, Dworkin): tre fatti diversi, nessun intervento.
- u14, u16 e u18 restano senza eventi: i capitoli non hanno date.

## 2. Rimandi tra unità

Cercati in tutti i testi per lo studente (sintesi, abstract, note, memoria, punti chiave, domande, spiegazioni, voci,
eventi) «unità N», «capitolo», «cap.», «lezione N», «§», id di file. I numeri di unità scritti dai revisori sono tutti
giusti secondo la tabella (controllati uno per uno: 2, 3, 5, 10, 11, 12, 14, 17, 19). Corretto ciò che restava:
- u10-l1: «i temi dei capitoli che seguono» → «delle unità che seguono»; abstract di u10: «Il secondo capitolo» →
  «La seconda parte dell'unità (il secondo capitolo del libro)».
- voce `thomas-hobbes` (u01): «Nel primo capitolo… nel terzo capitolo» → unità 1 e unità 3 con il titolo (la voce si
  legge da qualunque unità).
- «Il capitolo…» → «L'unità…» negli abstract di u01, u11, u12, u13, u14, u15, u16, u17, u18, nella `note` di u16 e nelle
  sintesi di u16-l1, u17-l1, u17-l2 (come g04 aveva già fatto in u05).
- Lasciati, perché parlano davvero del libro: «I sei capitoli di Barberis… corrispondono alle unità 1–6» (u01-l1),
  «nel settimo capitolo del *Concetto di diritto*» (u03), «Gli ultimi due capitoli del libro di Schauer» (u19).
- Nessun id di file nei testi per lo studente.

## 3. Coerenza

- **Dati ripetuti in più unità**: controllati date di opere e casi, date di vita, numeri (otto requisiti di Fuller, otto
  concetti di Hohfeld, sette caratteri del formalismo, sei rinascite, periodi di Kelsen, «dieci colpevoli» di
  Blackstone, Hart 1958/1961, Holmes 1881/1897, Frank 1930, Riggs 1889): nessuna discordanza.
- **Domande quasi identiche in unità diverse**: confronto automatico su testo e risposta di tutte le coppie. Nessun
  doppione vero. Le due coppie più vicine hanno tipo diverso e stanno in unità che trattano lo stesso caso da due libri:
  `u06-q062` (completa) / `u10-q034` (multipla) sul principio di Riggs v. Palmer; `u03-q058` (multipla) / `u15-q013`
  (completa) sull'aforisma di Holmes. Lasciate.
- **Collegamenti alla voce sbagliata** (lo stesso difetto segnalato da g01, g05, g07, g08, cercato in tutta la materia):
  tolti «natura delle cose» → `natura-della-cosa` in u01-l3, u05-l1 (Montesquieu) e u14-l2 (Aristotele); «caso per caso»
  → `cambiamento-incrementale` in u05 (Weber) e u14-l2; «giusrealismo» → `realismo-giuridico-americano` in u06. Nessun
  `santi-romano|Romano` rimasto. Lasciati, perché pertinenti: «caso per caso» in u03-l1 e nel primo passo di u14-l2
  (il common law che cresce a piccoli passi).
- Voce `teoria-generale-del-diritto` (u04): «Quarta fase della storia di Barberis» → «…della storia della filosofia del
  diritto secondo Barberis» (segnalazione di g03).
- u13-l1, memoria: le due voci su Loving v. Virginia dicevano la stessa cosa; una ora dice l'uso del caso come fonte
  dell'analogia (segnalazione di g06; nessuna voce tolta).

## 4. Dubbi dei revisori

Risolti:
- **Alexy 1945–2026** (g05): confermato in rete, morto il 5 settembre 2026 (necrologi di beck-aktuell e Leiter Reports).
- **`u19-q059`** (g08): i due spazi «arbitrario / irragionevole» accettano ora anche l'ordine inverso.
- **Hart–Fuller senza evento in u01 e u16**, **`ev-holmes-path-of-the-law` in due unità**, **codice austriaco**: vedi sopra.

Aperti (non toccati):
- **u06-l4 e `u06-q050`**: «matrimonio omosessuale» fra i temi dei *Diritti presi sul serio* (1977). È nel riassunto
  (riga 669 di `mz-fonte.txt`), ma nel libro Dworkin discute di omosessualità e moralismo giuridico, non di matrimonio.
  Proposta: «diritti degli omosessuali». Lo decide Carlo, perché è il testo che il docente fa studiare.
- **u03**: il libro di Frank è chiamato *Diritto e modernità* (*Law and the Modern Mind*), come nel riassunto; non mi
  risulta un'edizione italiana con quel titolo. In u15 c'è solo il titolo inglese. Lasciato.
- **u01, Antigone** («leggi non scritte della polis»), **u18-l2** («compresi i giudici inferiori»), **u19** (presunzione
  di legittimità): formule del riassunto, lasciate.
- **u10-l1**: tre domande indicano p. 61 mentre la lezione dichiara pp. 58–60; **u17**: due domande della lezione 2 a
  p. 114. Pagine di confine, struttura non toccata.
- *United States v. Kirby*: nessun evento (1868 o 1869 secondo i repertori; è solo un richiamo).
- Le `ordina` con tre elementi (u01-q102, u02-q032, u02-q068, u05-q033, u05-q070, u06-q048, u06-q083): sequenze davvero
  di tre passi; il validatore le accetta.

## 5. Difetti in file che non potevo toccare

- **Collegamento automatico delle voci** (script, non contenuti): ha agganciato espressioni comuni a voci specifiche
  («caso per caso», «natura delle cose», «giusrealismo», «Stewart», «il ragionamento giuridico», «Romano»). Se viene
  rilanciato, i collegamenti tolti a mano tornano: servono esclusioni per queste espressioni.
- **`glossario.json`**: se riporta le definizioni di `conflittualismo` («Teoria teorizzata da…»), `thomas-hobbes`
  («Nel primo capitolo…») e `teoria-generale-del-diritto`, vanno allineate a quelle corrette nelle unità.
- **Lezione `u10-l3`**: `natura-della-cosa` è ancora nell'elenco `concetti` della lezione, anche se il testo non parla
  più della dottrina tedesca (elenco non toccato).
- **Nomi diversi per la stessa voce**: `realismo-giuridico-americano` si chiama «Realismo giuridico statunitense» in u03
  e «americano» in u15; `regola-di-riconoscimento` è «Norma di riconoscimento» in u03 e «Regola di riconoscimento» in
  u12; `hart`, `lon-fuller`, `oliver-wendell-holmes` hanno il nome con o senza iniziali. Il sync ne tiene uno: conviene
  fissare il nome nel glossario.
- **`validate-content.mjs`**: non controlla ancora la forma «Nome (data)» delle `ordina` cronologiche; `CONTENUTI.md`
  chiede 4–7 elementi, il validatore ne accetta 3.
- **`id-prima.json`**: l'elenco delle domande non è in ordine di unità (non incide sul controllo).

## Chiusura

- `validate-content.mjs` su tutti i 16 file: **0 errori, 0 avvisi** ciascuno.
- Tutti gli id di `id-prima.json` (chiave «Filosofia del Diritto MZ») esistono ancora: 58 lezioni, 1.090 domande, 389
  voci, 96 eventi. Confronto con la copia dei file presa prima di cominciare: nessuna domanda ha cambiato tipo o lezione,
  `ordine` invariato, nessuna lezione, voce o evento tolto. Un solo id nuovo: `ev-savigny-sistema`.
- Sintesi: lunghezza invariata (al massimo una parola di differenza). Formato dei file invariato (rientro di 2 spazi).
- Le modifiche sono annotate nel `noteRedazione` delle unità toccate nei contenuti. Nessun `sync`, `build` o comando git.
