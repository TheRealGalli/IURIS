# Storia del diritto italiano — istruzioni per i gruppi di scrittura

Progetto IURIS (`/Users/carlogalli/Desktop/IURIS`). Scrivi in italiano. Materia nuova, unica per le tre classi
(prof. Francesco Mastroberti): cartella `Storia del Diritto Italiano/`, slug `storia-del-diritto-italiano`.
Leggi **prima**: `AGENTS.md` (sezioni «Qualità dei contenuti» e «Ambiente»), `studio/CONTENUTI.md` (formato delle
unità: è la regola), `piani/costituzionale-unica.md` (stesso metodo). Come esempio di unità finita e di testo IURIS:
`Filosofia del Diritto MZ/05 - Contenuti/u01.json` e `studio/letture-src/testi/filosofia-mz-iuris.txt`.

Altri 8 gruppi lavorano in parallelo: **tocca solo i tuoi file** (sotto). Non lanciare `sync`, `build`, `check:build`,
non toccare `studio/`, `corsi.ts`, git. Python: `/usr/bin/python3` (ha pypdf). Node: `export PATH=/usr/local/bin:$PATH`.

## Fonti (solo lettura) in `Storia del Diritto Italiano/00 - Appunti e fonti/testo/`

| File | Che cos'è |
|---|---|
| `fonte.txt` | **fonte numerata 1–171**, la base del testo IURIS: pp. 1–84 = riassunto Pene Vidari età medievale e moderna (9 capitoli); pp. 85–126 = riassunto dei *Lineamenti* di Pene Vidari, capitoli 10–19 (sue pp. 48–89); pp. 127–171 = riassunto di Mastroberti, *La transizione dall'antico al nuovo diritto nel Regno di Napoli* (sue pp. 1–45) |
| `lineamenti.txt` | riassunto completo dei *Lineamenti di storia giuridica* (89 pp., 19 capitoli): i capitoli 1–9 (pp. 4–47) coprono gli stessi secoli delle pp. 1–84 di `fonte.txt` e vanno **integrati** |
| `tempi.txt` | riassunto di *Tempi del diritto* (105 pp., vecchio programma, dal tardo antico al 1945): da **integrare** dove tratta gli stessi temi; contiene argomenti ancora chiesti all'esame (Alciato, De Luca, Gravina, Muratori, scuola di Orléans, consilia, duello, giustizia criminale, ALR/ABGB, scuola storica, pandettistica, decretazione d'urgenza, diritto del lavoro…) |
| `extra.txt` | uso tecnico (controllo di originalità): non leggerlo |

Per leggere un intervallo: `/usr/bin/python3 piani/strumenti/pagine.py "<file>" 9 15`.
I riassunti sono appunti di studenti: stile telegrafico, frecce, refusi, errori di date e nomi. Correggi gli errori
evidenti e annotali in `noteRedazione`. **Mai inventare**: un fatto che non è nelle fonti e di cui non sei certo non
si scrive; un dubbio va in `noteRedazione` e nel resoconto. Fatti notissimi e certi (data di una battaglia, anni di
regno, autore di un'opera) si possono precisare.

## Prodotto 1 — Testo IURIS delle tue pagine

File `Storia del Diritto Italiano/00 - Appunti e fonti/testo-iuris/<gruppo>.txt`, con **tutte** le tue pagine, ognuna
introdotta da `=== pagina N ===` (numerazione di `fonte.txt`). La pagina N riscrive con parole nostre la pagina N di
`fonte.txt` senza perdere nulla (istituti, distinzioni, giuristi, opere, leggi, date, esempi) e vi **integra** ciò
che `lineamenti.txt` e `tempi.txt` aggiungono sullo stesso tema (per i gruppi della parte speciale non c'è nulla da
integrare). Un tema che compare solo in `tempi.txt` o `lineamenti.txt` entra nella pagina cronologicamente e
logicamente più vicina. Le pagine di confine tra due capitoli appartengono al gruppo indicato nella tabella.

- Lunghezza: 1,0–2,0 volte la pagina di `fonte.txt` (di più dove integri), di norma 450–750 parole per pagina.
- Testo da manuale, frasi complete: niente frecce, niente stile telegrafico, niente «il prof», «a lezione»,
  «vedere su», «domande», nomi di chi ha scritto gli appunti.
- Impaginazione: un titolo `### …` (riga a sé) per ogni tema; all'inizio di un capitolo `## Capitolo … · Titolo`;
  capoversi brevi (40–120 parole) separati da UNA riga vuota; elenchi con «• » (mai «- »), una voce per riga;
  grassetto solo sui termini chiave; termini latini e stranieri in corsivo `*…*`; nessun link `[[…]]`.
- Citazioni letterali solo tra «…»; fuori dalle «» nessuna sequenza di 8 parole uguale alle fonti.
- **Secoli sempre con l'era** («XII secolo d.C.»), in tutto ciò che scrivi (testo e unità).
- Dopo ogni 3–5 pagine lancia e porta a 0 errori:
  `/usr/bin/python3 piani/strumenti/controlla-iuris.py "<tuo file>" --fonte="Storia del Diritto Italiano/00 - Appunti e fonti/testo/fonte.txt" --extra="Storia del Diritto Italiano/00 - Appunti e fonti/testo/extra.txt"`
  (errori = sequenze copiate o anni/articoli della pagina fonte assenti; se un anno della fonte è sbagliato,
  correggilo, lascia l'errore del controllo e segnalalo nel resoconto).

## Prodotto 2 — Le tue unità `uNN.json`

In `Storia del Diritto Italiano/05 - Contenuti/`, con i numeri di unità riservati al tuo gruppo (tabella). Un'unità
per capitolo o blocco tematico (8–14 pagine); usa quante unità servono tra quelle riservate, in ordine, senza
sovrapporre pagine; `ordine` = numero dell'unità. Formato e soglie: `studio/CONTENUTI.md`. In breve:

- `pagine` = pagine del **testo IURIS** (1–171). Le lezioni (2–6 pagine ciascuna) coprono tutte le pagine dell'unità,
  in ordine, senza buchi. Sintesi di 200–300 parole per pagina, con `###`, tabelle per le distinzioni e collegamenti
  `[[id|testo]]` (almeno 2 ogni 100 parole): deve bastare per ripetere senza riaprire il testo.
- Le unità si scrivono **dopo** il testo IURIS delle stesse pagine e gli sono fedeli (stessi fatti, stesse date).
- Concetti: `definizione` di almeno 60 parole (mediana), `breve` di una riga; tipi come in `CONTENUTI.md`
  (persona, opera, norma, istituto, concetto, evento…). **Riusa gli id esistenti**: elenco in
  `piani/fase-italiano/id-esistenti.txt` (es. Giustiniano, Corpus iuris, Irnerio, Hobbes, Grozio, Savigny, Beccaria,
  Montesquieu, Statuto albertino…: cerca con grep prima di creare un id). La definizione la riscrivi tu dal nostro
  testo. Id nuovi in kebab-case, senza prefissi di gruppo (persone: `nome-cognome`). Ogni voce è citata in almeno
  una lezione (`concetti` della lezione) e ha almeno una domanda.
- `relazioni` tra voci (almeno 2 per voce in media), `eventi` solo con date certe (`anno` intero, `data` leggibile):
  ogni anno importante del testo ha il suo evento. `mappa` come negli esempi.
- Domande per lezione: almeno 14, di cui ≥ 4 `flashcard`, ≥ 2 `multipla`, ≥ 2 `verofalso`, ≥ 1 `completa`,
  ≥ 1 `aperta` (con `traccia`, `punti`, `chiavi`); per unità almeno un `ordina` e un `abbina`. Ogni domanda ha
  `pagine` e `concetti`; risposte verificabili nel testo IURIS di quelle pagine.
- **Domande d'esame**: `piani/fase-italiano/tracce.md` elenca le 56 tracce del docente. Per **ogni traccia il cui
  argomento cade nelle tue pagine** scrivi una domanda `aperta` con `"esame": ["mastroberti"]`, traccia = testo della
  traccia, e tratta l'argomento con cura nella sintesi (deve bastare per rispondere all'orale).
- `note`: 1–2 frasi «Da sapere» per chi studia, oppure `null`. `noteRedazione`: fonti e pagine usate (anche di
  `lineamenti.txt` e `tempi.txt`), correzioni, dubbi.
- Dopo ogni unità: `export PATH=/usr/local/bin:$PATH; node studio/scripts/validate-content.mjs "Storia del Diritto Italiano/05 - Contenuti/uNN.json"`
  fino a 0 errori (gli avvisi su id definiti da altri gruppi si possono lasciare, ma elencali nel resoconto).
  Se ti è comodo, puoi scrivere il sorgente compatto e generare il JSON con `piani/strumenti/unita.py` (leggi la sua
  intestazione); eventuali file di servizio vanno in `piani/fase-italiano/lavoro-<gruppo>/`, non in `05 - Contenuti/`.

## Prodotto 3 — Resoconto `piani/fase-italiano/<gruppo>.md`

Pagine e parole scritte, esito dei due controlli, unità e numero di lezioni/voci/domande, **tabella delle tracce
d'esame coperte** (`NN | unità-lezione | id della domanda aperta | id dei concetti`), id riusati da altre materie,
voci che meritano un approfondimento («oltre»), errori corretti nelle fonti, dubbi aperti.
Risposta finale al coordinatore: al massimo 100 parole.

## Gruppi

| Gruppo | Pagine IURIS | Contenuto (`fonte.txt`) | Da integrare: `lineamenti.txt` pp. · `tempi.txt` pp. (indicative: controlla anche le vicine) | Unità |
|---|---|---|---|---|
| g1 | 1–18 | Cap. 1 eredità del mondo antico · cap. 2 dal tardo antico ai regni romano-germanici · cap. 3 periodo germanico (Longobardi, Franchi) | L 4–13 · T 1–9 | u01–u03 |
| g2 | 19–36 | Cap. 4 rapporti personali e feudali · cap. 5 (prima parte) il diritto del nuovo millennio: comuni, rinascita, Irnerio, glossatori, Accursio | L 14–25 · T 5–19 | u04–u06 |
| g3 | 37–54 | Cap. 5 (seconda parte) università, diritto canonico, diritto comune, statuti, *ius mercatorum* · cap. 6 tardo medioevo: commentatori, monarchie | L 22–30 · T 18–27, 39–42 | u07–u09 |
| g4 | 55–74 | Cap. 7 umanesimo ed età moderna · cap. 8 età moderna (Seicento: giusnaturalismo, assolutismo, tribunali) | L 31–42 · T 28–57 | u10–u12 |
| g5 | 75–92 | Cap. 9 ultima età moderna (Settecento, illuminismo, prime codificazioni) · rivoluzione americana · rivoluzione francese (fino a p. 92) | L 43–47 · T 58–64, 68–76 | u13–u15 |
| g6 | 93–109 | Periodo napoleonico e codici · Restaurazione · costituzioni del 1848 | T 64–68, 76–86 | u16–u18 |
| g7 | 110–126 | Regno di Sardegna · Regno d'Italia e unificazione · diritto tra Ottocento e Novecento · primo dopoguerra e fascismo · guerra e secondo dopoguerra | T 79–81, 87–105 | u19–u22 |
| g8 | 127–148 | Parte speciale, Parte I: Carmina di Lucia · Calabria napoleonica e insurrezione · prede marittime · usi civici | nulla | u23–u26 |
| g9 | 149–171 | Parte speciale: Capecelatro · rapporti con la Santa Sede · revisione dei codici e costituzione di Baiona · Cassazione napoletana · dibattimento e libero convincimento · Parte II Letture (scuola storica napoletana, De Martino, Reid, Rambaud) | nulla | u27–u30 |

Temi di `tempi.txt` che non hanno una pagina evidente in `fonte.txt` e a chi toccano: giustizia criminale, scienza
dell'onore e duello, tribunali e *consilia*, Alciato, De Luca, Gravina, Muratori, scuola di Salamanca → g4;
ALR, ABGB e differenze con il Code Napoléon, *droit intermédiaire*, problema dell'interpretazione del Code → g6
(l'ALR e i codici del Settecento in breve anche in g5); scuola storica, pandettistica, scuola dell'esegesi → g6
(Restaurazione) con richiamo in g7; codificazione penale in Italia, decretazione d'urgenza, leggi speciali, diritto
del lavoro, giustizia amministrativa → g7. Se un tema è a cavallo, trattalo tu e dillo nel resoconto.
Pagina 1 di g1: comincia con `## Storia del diritto italiano` e due righe di presentazione, poi il capitolo 1.
