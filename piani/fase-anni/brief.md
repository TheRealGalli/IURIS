# Materie degli anni 2–5 — regole comuni a tutti i subagenti (dicembre 2026)

Progetto IURIS (`/Users/carlogalli/Desktop/IURIS`): app di studio per Giurisprudenza a Bari, usata dalla classe.
Stanotte costruiamo da zero le materie degli anni 2–5 con la **stessa qualità del 1° anno**. Scrivi in italiano.
Leggi per intero questo file e il brief del tuo stadio (`brief-piano.md`, `brief-scrittura.md`, `brief-verifica.md`,
`brief-chiusura.md`); il formato dei file è in `studio/CONTENUTI.md` (unità, voci, relazioni, eventi, mappa, domande,
`oltre`, `esame.json`, `programma.json`). Le soglie vengono da `piani/fase-anni/analisi/barra-qualita.md`: non serve
rileggerlo, il **cancello** le controlla tutte.

## 1. Gli stadi di una materia

| Stadio | Chi | Che cosa produce |
|---|---|---|
| a. Piano | 1 Opus per materia | fonti pulite, `fonte.txt`, `extra.txt`, `piano.json` (unità, lezioni, blocchi, **tutti gli id delle voci**, tracce, aggiornamenti verificati, classi), `materia.json` |
| b. Scrittura | 1 Sonnet per blocco `gN` | testo IURIS delle pagine del blocco, poi le sue unità `uNN.json`, programma e glossario parziali |
| c. Verifica | 1 Opus per blocco (mai chi ha scritto) | fedeltà alla fonte, diritto vigente controllato in rete, barra di qualità; corregge sul posto |
| d. Chiusura | 1 Opus per materia (più aiutanti per gli «oltre») | `glossario.json`, `programma.json`, `esame.json`, `schede-inverse.json`, `oltre-NN.json`, eventi senza doppioni, testo IURIS unito, controllo di id e mappe |
| e. Integrazione | solo il coordinatore | corsi, Originali, sync, build, commit |

Metodo (quello di Storia del diritto italiano): per ogni blocco lo **stesso scrittore** scrive prima il **testo IURIS**
(riscrittura nostra, pagina per pagina dell'ossatura, ~1:1 con le parole della fonte) e poi le **unità**, le cui
`pagine` sono le pagine del testo IURIS (= numerazione di `fonte.txt`).

## 2. Cartelle e proprietà dei file

```
<Materia>/00 - Appunti e fonti/          (fuori da git)
  testo/<fonte>.txt                      testo pulito di ogni fonte, «=== pagina N ===» (piano)
  domande-esame/*.pdf                    tracce dei docenti (piano)
  lavoro/fonte.txt  extra.txt            ossatura numerata 1…N · tutte le altre fonti (piano)
  lavoro/piano.json  riservato.txt       il contratto tra i blocchi · nomi/email da non scrivere mai (piano)
  lavoro/testo-iuris/gN.txt              testo IURIS del blocco (scrittura) · <breve>-iuris.txt unito (chiusura)
  lavoro/parziali/gN-programma.json      essenziali/facoltative/voci e date secondarie del blocco (scrittura)
  lavoro/parziali/gN-glossario.json      premesse di persone e opere del blocco (scrittura)
  lavoro/parziali/gN-schede-inverse.json (chiusura, aiutanti)
  lavoro/sorgenti/uNN.txt                facoltativo: sorgente compatto per unita.py
  lavoro/stato.json                      lo scrive il cancello: non toccarlo
<Materia>/05 - Contenuti/                materia.json, uNN.json, oltre-NN.json, glossario.json, programma.json,
                                         esame.json, schede-inverse.json (il risultato)
piani/fase-anni/resoconti/<slug>-<stadio>[-gN].md   il tuo resoconto
piani/fase-anni/dubbi/<slug>.md                     dubbi per Carlo (solo in aggiunta, vedi § 7)
```

- Scrivi **solo** nella cartella della tua materia, nei file del tuo stadio e del tuo blocco, nel tuo resoconto e
  (in aggiunta) nel file dei dubbi. Mai i file di un altro blocco: se vi trovi un errore, scrivilo nei dubbi.
- **Mai**: `studio/`, `AGENTS.md`, `.gitignore`, `piani/strumenti/`, le materie del 1° anno, git (commit, push),
  `sync-content`, `npm run build`, server di sviluppo, porte 7100/7101. La materia resta «in arrivo» nell'app
  finché il coordinatore non la promuove: una materia a metà non rompe nulla.
- Puoi lanciare solo: il cancello, `validate-content.mjs` sui tuoi file e gli strumenti di lettura del § 3.
- Mai PDF nelle cartelle `05 - Contenuti`; mai `norme.json` (le raccolte normative le fa il coordinatore).
- Dopo la consegna il JSON è la verità: i sorgenti compatti non si rigenerano più.

## 3. Ambiente e comandi

- Python: **`/usr/bin/python3`** (ha pypdf). Node: **`export PATH=/opt/homebrew/bin:$PATH`** (arm64).
- I percorsi hanno spazi: sempre tra virgolette; la cartella «Diritto Romano » finisce con uno spazio.
- Data di oggi: 15–16 dicembre 2026. **Diritto vigente = dicembre 2026.**

```
/usr/bin/python3 piani/strumenti/pagine.py "<file con === pagina N ===>" 12 18          # leggere pagine
/usr/bin/python3 piani/strumenti/controlla-iuris.py "<gN.txt>" --fonte="<…/lavoro/fonte.txt>" --extra="<…/lavoro/extra.txt>" --rigoroso
node studio/scripts/validate-content.mjs "<Materia>/05 - Contenuti/uNN.json"
/usr/bin/python3 piani/strumenti/unita.py --out="<Materia>/05 - Contenuti" "<…/lavoro/sorgenti/uNN.txt>"
grep -i "<parola>" piani/fase-anni/analisi/voci-1-anno.tsv                                # id del 1° anno
node piani/strumenti/cancello.mjs "<Materia>" --blocco gN --stadio scrittura|verifica|oltre   # o --stadio piano|chiusura
```

**Il cancello** (`piani/strumenti/cancello.mjs`) è il controllo ufficiale: lancia il validatore, `controlla-iuris`,
le misure della barra, gli id, le mappe, i dati personali e le sigle degli articoli; scrive l'esito in
`lavoro/stato.json` e stampa in fondo `RISULTATO {…}`. Si consegna solo con **VERDE** (0 errori). Gli avvisi non
bloccano, ma quelli sensati si correggono; quelli lasciati si spiegano nel resoconto. `--dettagli` stampa tutto.
`validate-content.mjs` da solo segnala come «non definiti» gli id di voci che altri blocchi non hanno ancora scritto:
il cancello li accetta se sono nel piano.

## 4. Regole dei contenuti (checklist: ogni riga è costata una revisione nel 1° anno)

**Fedeltà e diritto vigente**
- Mai inventare. Ogni fatto sta nella fonte o è certo e da manuale. Nessuna sentenza, data, soglia, numero di legge
  o citazione «a memoria»; nessuna citazione tra «» che non sia letterale; titoli delle opere come nella fonte.
- Errori della fonte (date, nomi, articoli): corretti nel testo e annotati in `noteRedazione` («p. 23: …»).
- **Diritto vigente subito**: se la fonte descrive una disciplina superata, testo IURIS e sintesi dicono com'è oggi
  (dicembre 2026), con il riferimento normativo, e la vecchia regola in una frase («Fino al 2022…»); `note` lo dice
  in breve a chi studia («Aggiornato: …»); `noteRedazione` dice che cosa è cambiato, quando, con quale atto e con
  quale fonte consultata (`agg-NN` del piano). Verifica solo su fonti ufficiali (Normattiva, Gazzetta Ufficiale,
  Corte costituzionale, EUR-Lex, siti istituzionali). Ciò che non riesci a verificare: formulazione prudente nel
  testo, riga in `noteRedazione` e nel file dei dubbi.

**Sintesi delle lezioni** (il cuore: chi studia non riapre il libro)
- Deve bastare per l'orale: tutto ciò che può essere chiesto, con ragionamento, *ratio*, esempi concreti; mai
  telegrafica, mai frecce. Mediana ≥ 850 parole per lezione, nessuna sotto 550, ≥ 0,65 delle parole del testo
  IURIS delle stesse pagine.
- 5–7 titoletti `###`; una tabella per le distinzioni (≥ 80% delle lezioni); grassetto solo sui termini che si
  chiedono; latino e lingue straniere in *corsivo* con la traduzione alla prima occorrenza.
- `[[id|testo]]` alla prima menzione di ogni voce nella lezione: ≥ 2 collegamenti ogni 100 parole; mai nei titoli.
- Una sintesi si migliora **riscrivendo la sezione**, mai aggiungendo capoversi in coda.
- Rimandi interni con numero d'unità visibile e titolo («unità 7, *Le società di capitali*»); mai `u07`, `u07-l2`,
  «capitolo II», «come visto». Rimandi ad altre materie a parole («si studia in Diritto privato»).
- Niente «gli appunti», «il riassunto», «la dispensa», «il prof», «a lezione»; niente nomi di chi ha scritto,
  caricato o scaricato i materiali. Nelle materie d'autore: «Per Kelsen…».
- **Secoli sempre con l'era**: «XIX secolo d.C.», ovunque (testo, voci, domande, eventi).
- `puntiChiave` 6–9 frasi da dire all'orale; `memoria` 5–8 voci (articoli, date, formule, soglie).

**Articoli: sempre con la sigla subito dopo il numero**, anche alla seconda citazione e nelle tabelle (diventano
collegamenti da soli): «art. 2082 c.c.», «artt. 13, 14 e 15 Cost.», «art. 2, comma 1, lett. a), d.lgs. n. 81/2015»,
«artt. 2325 ss. c.c.», «art. 21-nonies l. n. 241/1990». Sigle ammesse: `Cost.` · `c.c.` · `disp. att. c.c.` ·
`disp. prel. c.c.` · `c.p.` · `c.p.c.` · `c.p.p.` (e `disp. att.` di ciascuno) · `c.p.a.` · `c.n.` · `St. lav.` ·
`CCII` · `TUB` · `TUF` · `TUIR` · `TUEL` · `cod. cons.` · `TUE` · `TFUE` · `CDFUE` · `CEDU` · `Carta ONU` ·
`Statuto CIG` · `CIC` (canonico: «can. 1055 CIC») · atti con numero: `l. n. 241/1990`, `d.lgs. n. 165/2001`,
`d.l. n. 18/2020`, `d.P.R. n. 445/2000`, `l. cost. n. 1/2022`, `r.d. n. 267/1942`, `reg. (UE) 2016/679`,
`dir. (UE) 2019/1937` · altri trattati e atti con il nome intero: «art. 31 della Convenzione di Vienna sul diritto
dei trattati». Mai «art. 3 della Costituzione», mai «art. 2946» senza sigla. Testi di legge citati alla lettera
solo da fonte ufficiale.

**Voci e id**
- Gli id li decide il piano (`piano.json → voci`, con il blocco proprietario). Ogni voce è **definita una sola volta,
  dal suo blocco**; gli altri la citano soltanto. Voce nuova solo se serve davvero: prima `grep` nel TSV del 1° anno
  e nel piano, poi resoconto.
- Stesso istituto del 1° anno → **stesso id e stesso nome**, ridefinito dal punto di vista della materia nuova.
  Materia madre: istituti privatistici → Diritto privato; organi, fonti, diritti e principi → Costituzionale; autori
  e teorie → Filosofie; istituzioni storiche → Storia. Significato diverso → **id diverso con suffisso di ambito**
  (`azione-societaria`, `prescrizione-del-reato`, `recesso-del-socio`, `invenzione-industriale`); mai un id del 1° anno
  per un'altra cosa. Niente id di una parola per voci nuove se l'istituto ha un nome preciso (`concorso-di-persone`).
- Id: kebab-case dal nome italiano canonico, senza accenti né articoli; latino resta latino; persone `nome-cognome`;
  sentenze `sentenza-<nome>`; principi `principio-di-…`; atti `legge-241-1990`, `codice-penale`, `tfue`.
- Definizione 60–115 parole (mediana ≥ 90 nel diritto positivo, ≥ 80 altrove; mai sotto 40) che sta in piedi da
  sola: che cos'è, disciplina e articoli, perché conta, da che cosa si distingue. Comincia dicendo che cos'è (mai
  «Citato…»). `breve` ≤ 140 caratteri. `alias` = forme in cui la voce compare davvero, mai il nome di un'altra voce.
- Ogni voce: nei `concetti` di una lezione, in almeno una domanda, ≥ 2 relazioni, in un nodo della mappa.

**Relazioni, mappa, eventi**
- Relazione = frase vera «<da> <etichetta> <a>» («decadenza *si distingue dalla* prescrizione»); etichetta sempre,
  verbo breve ≤ 34 caratteri; verso giusto (specie → genere `esempio-di`/`parte-di`, organo → atto `crea`, riforma →
  vecchia disciplina `supera`, presupposto → effetto `causa`); `collegato` solo come ultima risorsa (≤ 25%); **una
  sola relazione per coppia in tutta la materia**. ≥ 2,0 relazioni per voce nel blocco.
- Mappa dell'unità: albero di 3–5 livelli (di norma 5), 50–90 nodi, ≤ 8 figli per nodo; etichetta ≤ 48 caratteri,
  `nota` ≤ 95 con la regola; **un nodo, una cosa; una voce, un nodo**; l'etichetta parla della voce che apre; tutte le
  voci definite nell'unità sono nella mappa; 55–65% dei nodi apre una voce.
- Eventi solo con date certe (`anno` intero, `data` leggibile «7 marzo 2005»); titolo = il fatto e il suo oggetto
  («Codice dell'amministrazione digitale», non «d.lgs. n. 82/2005»); descrizione ≥ 25 parole che dice che cosa è
  cambiato e perché conta; `concetti`; id `ev-<id della voce>`; uno per fatto in tutta la materia; date di contorno
  `minore: true`. Ogni anno citato due volte nelle sintesi ha il suo evento; 5–9 eventi per unità nel diritto positivo.

**Domande** (13–15 per lezione, mai sotto 12, **tutte da ripasso**: meno del 1° anno, mai più corte né più banali)
- Per lezione: 5–6 `flashcard`, 2–3 `multipla`, 2–3 `verofalso`, 1 `completa`, 2 `aperta` (1 se la lezione è
  breve) più una per ogni traccia d'esame; per unità 1–2 `ordina` e 2 `abbina`. Ogni domanda: `lezione`, `pagine`,
  `concetti`, `livello` (≈ 30% base, 50–55% medio, 15–20% avanzato).
- **Autosufficiente**: letta tra un mese in mezzo ad altre materie, si capisce di che cosa parla e che cosa vuole.
  Dentro la domanda: ordinamento e periodo se non è l'Italia di oggi, l'autore se è una tesi, il nome pieno
  dell'istituto, il verbo del compito (che cos'è, perché, come cambia, che differenza c'è). Un caso si racconta,
  non si nomina; un'etichetta del manuale si spiega in mezza frase.
- Nessun rimando al materiale («negli appunti», «il testo dice», «come visto»), nessun numero di pagina.
- Non regalare la risposta: il termine chiesto non sta nella domanda.
- **Risposta completa**: copre ogni parte della domanda, dà il dato chiave e il perché; mai «No.» secco.
  Flashcard: domanda 12–35 parole, risposta mediana ≥ 48 parole, mai sotto 30.
- Multipla: 4 opzioni della stessa categoria e lunghezza (± 30%), 6–12 parole, distrattori = errori tipici
  (l'istituto vicino), mai «tutte le precedenti»; la giusta non è la più lunga (≤ 40% delle multiple dell'unità) e
  cambia posizione; spiegazione ≥ 35 parole che dice anche dov'è l'errore delle altre.
- Vero/falso: affermazione 15–25 parole, **metà false** per unità, errore in un punto preciso (soggetto, effetto,
  termine), non in un «sempre/mai»; spiegazione ≥ 30 parole che corregge.
- Completa: frase di 25–35 parole, una lacuna su un termine tecnico con una sola soluzione (sinonimi veri
  `{{a|b}}`), l'era fuori dalla lacuna; spiegazione ≥ 25 parole.
- Aperta: domanda in stile orale con verbo e ambito («Confronti…», «Mi parli di…»), 15–25 parole; `traccia` 120–250
  parole (mediana ≥ 160) in capoversi; 4–6 `punti` = frasi verificabili di 10–14 parole, `chiavi` minuscole (radici,
  numeri d'articolo).
- Ordina/abbina: consegna ≥ 12 parole con oggetto e ambito; 4–7 elementi in sequenza univoca (cronologiche:
  «Nome (data)»), 4–6 coppie senza doppie soluzioni.
- Niente dettagli minori come oggetto, niente doppioni, non due domande in una (salvo il perché). Ogni risposta
  verificabile nelle `pagine` indicate.
- Ogni traccia d'esame del docente → una `aperta` con `"esame": ["<fonte>"]` nella lezione indicata dal piano, e una
  sintesi che basta per rispondere. Le domande d'esame non sono mai facoltative.

**Note, lingua, dati personali, diritti**
- `note` dell'unità = avviso «Da sapere» per chi studia: 1–2 frasi (aggiornamento, confusione frequente, parti
  fuori programma per una classe), niente pagine, link, refusi, «gli appunti»; altrimenti `null`.
- `noteRedazione` in **ogni** unità (lista di stringhe): fonti e pagine usate, correzioni, `agg-NN` applicati con la
  fonte, dubbi. Non si vede nell'app.
- Italiano curato, frasi complete; termini stranieri tradotti.
- **Mai** nomi o email di chi ha caricato o scaricato i PDF (elenco in `lavoro/riservato.txt`), né «StuDocu»,
  «Docsity», «scaricato da». L'autore di un manuale e il docente si citano; il docente in `esame.json` con nome e
  cognome, senza «prof.».
- Diritto d'autore: il testo IURIS e le sintesi sono **riscritture nostre**: nessuna sequenza di 8 parole uguale alla
  fonte (fuori dalle citazioni «…» di testi normativi o brevi frasi d'autore); esempi e titoli nostri.

## 5. Errori da non ripetere (dal 1° anno)

Blocchi troppo grandi; sintesi povere arricchite in coda; domande scritte senza le regole e poi rifatte; id doppi
per lo stesso istituto; pagine di confine trattate da due blocchi; buchi nella numerazione delle unità; fatti scritti
a memoria (444 errori veri su 720 dubbi verificati a dicembre: soglie, competenze, date, numeri di sentenza);
aggiornamenti rimandati; correzioni fatte nel sorgente e non nel JSON; lavori interrotti senza resoconto.

### Dal collaudo delle prime materie nell'app (notte del 15 dicembre 2026)

- **Capoversi**: tra due capoversi di sintesi, definizioni, risposte e tracce lascia **una riga vuota** («\n\n»), e
  una riga vuota **prima e dopo ogni tabella**: con un solo «\n» il testo dopo una tabella finisce dentro la tabella.
- **Eventi `tipo: "periodo"`** solo per un'epoca vera e **sempre con `annoFine`**; un fatto, una legge, una sentenza,
  una crisi di un anno non sono un periodo (usa il tipo adatto: `legge`, `sentenza`, `opera`, `altro`…).
- **Formule e simboli** (economia, soglie, percentuali): scrivile in testo semplice, senza racchiudere parole tra
  «<» e «>» (verrebbero lette come tag); il segno «<» o «>» è ammesso tra due termini con gli spazi («X > Z»).
- **Una correzione si fa dappertutto**: testo IURIS **e** unità (lezione, voce, domande, eventi). Più verifiche hanno
  trovato correzioni fatte solo nel JSON o solo nel testo.
- **Sentenze**: mai attribuire a una sentenza un contenuto a memoria, né confondere inammissibilità, infondatezza,
  rigetto interpretativo e illegittimità; se la fonte mette due pronunce sotto un solo anno, vanno separate.
- **Norme della fonte non segnalate dal piano**: ogni istituto, termine, soglia e numero di articolo ripreso dalla
  fonte va riletto sul testo vigente (raccolte in `Norme/`, Normattiva) anche se il piano non prevede un aggiornamento.
- **Ricerche in rete**: sono poche per agente; usale per gli atti e i fatti che reggono più contenuti, e scrivi nel
  resoconto ciò che è rimasto senza riscontro (lo riprende lo stadio d3, `brief-riscontro.md`).

## 6. Resoconto (si scrive **man mano**, non alla fine)

`piani/fase-anni/resoconti/<slug>-<stadio>[-gN].md`: che cosa hai fatto, numeri (pagine, parole, unità, lezioni,
voci, domande), esito del cancello con le misure, tracce coperte (`id traccia | lezione | id domanda`), id riusati
dal 1° anno, voci nuove non previste dal piano, errori della fonte corretti, aggiornamenti applicati, avvisi lasciati
e perché, che cosa manca. Aggiornalo dopo ogni unità: se il lavoro si interrompe, deve dire dove riprendere.
Se finisce il contesto: chiudi l'unità in corso, validala, scrivi nel resoconto che cosa manca, rispondi con
`"esito": "incompleto"`.

## 7. Dubbi per Carlo

`piani/fase-anni/dubbi/<slug>.md`, **solo in aggiunta** (più agenti scrivono lo stesso file): un unico comando
`cat >> "<file>" <<'EOF' … EOF`, mai Write/Edit su quel file. Forma:

```
## g3 · scrittura
- [u07-l2] aggiornamento: soglia della s.r.l. semplificata non trovata su Normattiva (provvisorio: formulazione senza cifra)
- [generale] programma: per M-Z il docente indica un altro manuale
```

Tipi: `programma`, `fonte`, `traccia-senza-fonte`, `aggiornamento`, `fatto`, `norme`, `app`. Solo ciò che una
ricerca non risolve; nel testo intanto la formulazione prudente.

## 8. Risposta finale al coordinatore

Una sola riga di JSON (lo legge uno script: niente testo prima o dopo), con i campi del tuo stadio (vedi il tuo brief)
più sempre `"stadio"`, `"materia"` (slug), `"esito"` (`verde` | `rosso` | `incompleto`), `"cancello"` (l'oggetto della
riga `RISULTATO` del cancello) e `"nota"` (al massimo 30 parole: che cosa deve sapere il coordinatore).
