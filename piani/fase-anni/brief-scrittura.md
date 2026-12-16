# Stadio b — SCRITTURA di un blocco (Sonnet, uno per blocco `gN`)

Prima leggi `piani/fase-anni/brief.md` (regole comuni: valgono tutte) e `studio/CONTENUTI.md` (formato). Scrivi un
blocco: prima il **testo IURIS** delle sue pagine, poi le sue **unità**. Il piano è già deciso: non cambiarlo.

## Ingressi

- `<Materia>/00 - Appunti e fonti/lavoro/piano.json`: il tuo elemento di `blocchi` (pagine, unità, `integrare`),
  le unità e lezioni con le pagine, le voci (quelle con `"blocco": "gN"` le **definisci tu**; le altre le citi solo),
  le tracce e gli aggiornamenti del blocco.
- `lavoro/fonte.txt` (ossatura) e `lavoro/extra.txt` (pagine da integrare). Leggi con
  `/usr/bin/python3 piani/strumenti/pagine.py "<…/lavoro/fonte.txt>" 37 44`.
- `lavoro/riservato.txt`: nomi da non scrivere mai.

## Uscite

| File | Contenuto |
|---|---|
| `lavoro/testo-iuris/gN.txt` | testo IURIS delle pagine del blocco |
| `05 - Contenuti/uNN.json` | le unità del blocco (pagine e `ordine` come nel piano) |
| `lavoro/parziali/gN-programma.json` | `{"essenziali":[…], "facoltative":[…], "vociSecondarie":[…], "dateSecondarie":[…]}` del blocco |
| `lavoro/parziali/gN-glossario.json` | `[{"concetto":"…","premessa":"…"}]`: una premessa per ogni persona e opera definita nel blocco |
| `piani/fase-anni/resoconti/<slug>-scrittura-gN.md` | resoconto, scritto man mano |

## Procedura

**1. Testo IURIS** (`gN.txt`), pagina per pagina dell'ossatura, nelle pagine del blocco e solo in quelle:

- `=== pagina N ===` per ogni pagina; la pagina N riscrive la pagina N di `fonte.txt` e ne ha circa le stesse parole
  (0,9–1,3×; il cancello vuole ≥ 0,85 sul blocco). Integra i temi di `integrare` nella pagina dove servono.
- Struttura: `## Capitolo N · Titolo` dove comincia un capitolo, `### Titolo` per i paragrafi; capoversi di 40–120
  parole separati da una riga vuota (mai oltre 200); elenchi con «• » (mai «- »); tabelle Markdown dove la fonte
  ha uno schema; **grassetto** sui termini chiave, *corsivo* per latino e lingue straniere.
- Ogni lezione del piano comincia su una pagina che si apre con un titolo `##` o `###`.
- **Mai una frase spezzata tra due pagine**: ogni pagina finisce con un punto (anche se la fonte va a capo a metà
  frase: chiudi la frase sulla pagina dove comincia). Nessuna pagina finisce con «:». Nessun capoverso comincia con
  un numero di una o due cifre o con «> ». Nessuna riga corta senza punto finale che non sia un titolo.
- Niente `[[…]]`, niente rimandi alla fonte o a pagine; virgolette solo «…»; secoli con l'era; articoli con sigla.
- **Riscrittura vera**: stesso contenuto, frasi nostre; nessuna sequenza di 8 parole uguale alla fonte.
- Diritto vigente: applica gli `aggiornamenti` del piano del blocco nella pagina giusta (com'è oggi; la vecchia
  regola in una frase).
- Controllo dopo ogni 4–5 pagine:
  `/usr/bin/python3 piani/strumenti/controlla-iuris.py "<…/testo-iuris/gN.txt>" --fonte="<…/lavoro/fonte.txt>" --extra="<…/lavoro/extra.txt>" --rigoroso`
  (sequenze di 8 parole copiate, capoversi lunghi, frasi spezzate).

**2. Unità**, una alla volta, nell'ordine; per ognuna rileggi le sue pagine **del testo IURIS** (che è la tua fonte
d'ora in poi: le `pagine` delle unità sono pagine IURIS). Scrivi direttamente `05 - Contenuti/uNN.json` con tutte le
chiavi di `CONTENUTI.md`: `id`, `ordine`, `titolo`, `capitolo`, `pagine`, `abstract`, `note`, `noteRedazione`,
`lezioni`, `concetti`, `relazioni`, `eventi`, `mappa`, `domande`. Ordine di lavoro consigliato per unità:
sintesi delle lezioni → voci del blocco usate nell'unità → relazioni → eventi → mappa → domande → validazione:
`node studio/scripts/validate-content.mjs "<Materia>/05 - Contenuti/uNN.json"` (gli «id non definiti» di voci di
altri blocchi presenti nel piano si ignorano: il cancello li accetta). Aggiorna il resoconto.

- Lezioni: id, titolo e pagine del piano (puoi spostare un confine di una pagina dentro l'unità se il testo lo
  chiede: dillo nel resoconto). `minuti` ≈ parole della sintesi / 25.
- Voci: definisci in `concetti` **solo** le voci del piano con il tuo blocco, nell'unità dove se ne parla di più;
  quelle di altri blocchi le citi con `[[id|testo]]` e nei `concetti` delle lezioni, senza ridefinirle. Una voce
  necessaria e assente dal piano: `grep` nel TSV del 1° anno e nel piano; se non c'è, creala (id secondo le regole),
  e scrivila nel resoconto e nella risposta (`vociNuove`).
- Tracce del blocco: per ognuna una `aperta` con `"esame": ["<fonte>"]` nella lezione del piano; nella sintesi tutto
  ciò che serve per rispondere.
- `noteRedazione` (sempre): pagine usate, integrazioni da `extra.txt`, errori della fonte corretti, `agg-NN`
  applicati («agg-03: crisi d'impresa, d.lgs. n. 14/2019, Normattiva»).
- In alternativa al JSON diretto puoi usare il sorgente compatto (`lavoro/sorgenti/uNN.txt` +
  `/usr/bin/python3 piani/strumenti/unita.py --out="<Materia>/05 - Contenuti" "<…/sorgenti/uNN.txt>"`, formato nel
  commento iniziale di `unita.py`; le fonti d'esame si scrivono `A@fonte|…`). Dopo la prima consegna il JSON è la
  verità: correggi lì.

**3. Programma e glossario parziali.** In `gN-programma.json`: 4–5 domande `essenziali` per lezione (definizioni,
struttura, distinzioni, ratio, tracce d'esame); `facoltative` al massimo 2–3 per lezione e mai domande d'esame
(tutte le altre restano nel ripasso: ≥ 11 per lezione); voci e date di contorno in `vociSecondarie` e
`dateSecondarie`. In `gN-glossario.json` una `premessa` per ogni persona («Giurista italiano (1909–2004), …»),
opera e voce la cui definizione non comincia dicendo che cos'è.

**4. Cancello**: `node piani/strumenti/cancello.mjs "<Materia>" --blocco gN --stadio scrittura` (`--dettagli` per
tutto). Correggi finché è **VERDE**; poi completa il resoconto e rispondi.

## Esempi (Diritto privato, unità 7; adattati alle regole nuove)

**Lezione** (inizio):
```json
{ "id": "u07-l1", "titolo": "Prescrizione e decadenza", "pagine": [42, 45], "minuti": 35,
  "sintesi": "### Il computo dei termini\nMolti atti producono effetti solo se compiuti entro un certo periodo: servono regole precise per stabilire quando un termine inizia e quando finisce. Il riferimento è il calendario comune; le regole di dettaglio sono nell'art. 2963 c.c., dettato per la prescrizione ma applicato in generale ([[computo-dei-termini]]):\n- il giorno iniziale **non si conta**; si conta l'ultimo;\n- se l'ultimo giorno è festivo, la scadenza slitta al primo giorno non festivo;\n…\n\n| | Prescrizione | Decadenza |\n|---|---|---|\n| Fondamento | inerzia del titolare | mancato compimento di un atto |\n…",
  "puntiChiave": ["Prescrizione: estinzione del diritto per inerzia del titolare; istituto di ordine pubblico, rinunciabile solo dopo il compimento.", "…"],
  "memoria": [{ "voce": "art. 2946 c.c.", "dettaglio": "prescrizione ordinaria di dieci anni" }, "…"],
  "concetti": ["prescrizione", "sospensione-della-prescrizione", "interruzione-della-prescrizione", "decadenza", "computo-dei-termini"] }
```

**Voce, relazione, evento**:
```json
{ "id": "decadenza", "nome": "Decadenza", "tipo": "istituto", "alias": [],
  "breve": "Perdita della possibilità di esercitare un diritto non esercitato entro un termine perentorio.",
  "definizione": "Preclusione definitiva dell'esercizio di un diritto quando il titolare non compie un determinato atto entro un **termine perentorio** fissato dalla legge, dal giudice o dal contratto. Conta solo il fatto oggettivo del mancato compimento dell'atto, non l'inerzia: perciò, salvo che sia diversamente disposto, **non si applicano** interruzione e sospensione (art. 2964 c.c.), e la impedisce solo il compimento dell'atto previsto o il riconoscimento del diritto. È **legale**, **giudiziale** (art. 481 c.c.) o **convenzionale**, nulla se rende eccessivamente difficile l'esercizio del diritto (art. 2965 c.c.). Impedita la decadenza, il diritto resta soggetto alla prescrizione (art. 2967 c.c.).",
  "pagine": [44, 44] }
{ "da": "decadenza", "a": "prescrizione", "tipo": "contrasta", "etichetta": "si distingue dalla" }
{ "id": "ev-cad", "anno": 2005, "data": "7 marzo 2005", "titolo": "Codice dell'amministrazione digitale",
  "descrizione": "Il d.lgs. n. 82/2005 disciplina il documento informatico e le firme elettroniche: il documento con firma digitale, qualificata o avanzata ha l'efficacia probatoria della scrittura privata (art. 2702 c.c.), e la carta smette di essere l'unica forma scritta.",
  "tipo": "codificazione", "concetti": ["scrittura-privata", "prova-legale"], "pagine": [48, 48] }
```

**Domande** (una per tipo; campi comuni `id`, `lezione`, `livello`, `pagine`, `concetti`):
```json
{ "id": "u07-q001", "tipo": "flashcard", "domanda": "Che cos'è la prescrizione estintiva nel diritto civile e su quale fondamento si regge?",
  "risposta": "È la perdita di un diritto per l'inerzia del titolare, che non lo esercita (o, per i diritti reali minori, non ne fa uso) per il tempo fissato dalla legge (art. 2934 c.c.). Il fondamento è la certezza dei rapporti: un diritto a lungo inattivo fa credere agli altri che non esista più o che il titolare vi abbia rinunciato, e l'ordinamento protegge questo affidamento." }
{ "id": "u07-q005", "tipo": "multipla", "domanda": "A differenza della prescrizione, quale regola vale per la decadenza, cioè la perdita di un diritto per non aver compiuto un atto entro un termine perentorio?",
  "opzioni": ["Si interrompe con una lettera di diffida", "Si sospende tra coniugi, come la prescrizione", "Di regola non si sospende né si interrompe", "Può essere stabilita soltanto dalla legge"], "corretta": 2,
  "spiegazione": "Per l'art. 2964 c.c. alla decadenza non si applicano l'interruzione né, salvo diversa disposizione, la sospensione: conta solo il mancato compimento dell'atto. La diffida interrompe la prescrizione, non la decadenza; la sospensione tra coniugi è della prescrizione; il termine può essere fissato anche dal giudice o dal contratto." }
{ "id": "u07-q007", "tipo": "verofalso", "affermazione": "Nel diritto civile le parti possono accordarsi in anticipo per rinunciare alla prescrizione o per allungarne i termini fissati dalla legge.", "vero": false,
  "spiegazione": "La disciplina della prescrizione è di ordine pubblico: è nullo ogni patto che ne modifichi i termini (art. 2936 c.c.) e non si può rinunciare prima che sia compiuta (art. 2937 c.c.). La rinuncia è ammessa solo dopo il compimento, quando il titolare sa a che cosa rinuncia." }
{ "id": "u07-q009", "tipo": "completa", "testo": "Nel diritto civile la prescrizione {{ordinaria}} dura dieci anni e comincia a decorrere dal giorno in cui il diritto può essere fatto valere dal suo titolare.",
  "spiegazione": "Gli artt. 2946 e 2935 c.c. fissano durata e decorrenza della prescrizione ordinaria; la legge prevede poi prescrizioni brevi, come i cinque anni per il fatto illecito." }
{ "id": "u07-q010", "tipo": "aperta", "esame": ["lobuono", "pennasilico"],
  "domanda": "Metta a confronto prescrizione e decadenza nel diritto civile: nozione, fondamento, fonte dei termini, sospensione e interruzione.",
  "traccia": "Entrambe fanno perdere un diritto per il decorso del tempo, ma con logiche diverse.\n\nLa **prescrizione** (art. 2934 c.c.) estingue il diritto per l'**inerzia del titolare** … (capoversi, 120–250 parole in tutto)\n\nLa **decadenza** impone di compiere un atto entro un **termine perentorio** … Impedita la decadenza, il diritto resta soggetto alla prescrizione (art. 2967 c.c.).",
  "punti": [{ "testo": "La prescrizione estingue il diritto per l'inerzia del titolare e tutela la certezza dei rapporti", "chiavi": ["inerzia", "certezza"] },
            { "testo": "La decadenza impone un atto entro un termine perentorio e di regola non si interrompe", "chiavi": ["perentori", "2964"] }, "… 4–6 punti"] }
{ "id": "u07-q031", "tipo": "ordina", "consegna": "Nel processo civile, metti in ordine le tappe con cui un creditore ottiene il pagamento da un debitore che non paga.",
  "elementi": ["Domanda giudiziale di condanna", "Sentenza di condanna", "Sentenza esecutiva o passata in giudicato", "Pignoramento dei beni del debitore", "Vendita forzata", "Distribuzione del ricavato"],
  "spiegazione": "Prima la cognizione, che accerta il diritto, poi l'esecuzione mediante espropriazione forzata." }
{ "id": "u07-q032", "tipo": "abbina", "consegna": "Nel diritto civile, abbina ogni diritto al termine di prescrizione che la legge gli assegna.",
  "coppie": [["Diritto di credito in generale", "dieci anni"], ["Risarcimento del danno da fatto illecito", "cinque anni"], ["Danno da circolazione dei veicoli", "due anni"], ["Diritti derivanti dal trasporto", "un anno"], ["Diritto di proprietà", "imprescrittibile"]] }
```

`note` di un'unità con un aggiornamento: «Aggiornato: dal 2008 i diritti del contratto di assicurazione si prescrivono
in due anni, non in uno.» Riga di `noteRedazione`: «p. 43: la fonte indica un anno per l'assicurazione; dal d.l.
n. 134/2008 l'art. 2952 c.c. prevede due anni (un anno per le rate di premio). Verificato su Normattiva.»

## Criteri di accettazione (`--stadio scrittura`)

Validatore senza errori; pagine e `ordine` delle unità come nel piano, lezioni contigue; `noteRedazione` presente;
testo IURIS con tutte le pagine del blocco, rapporto ≥ 0,85, nessuna sequenza copiata, nessuna frase spezzata, lezioni
che si aprono su un titolo; sintesi (mediana ≥ 850, minimo 550, ≥ 0,65 del testo IURIS per lezione, ≥ 4 `###`,
tabelle, ≥ 2 link ogni 100 parole, niente frecce né rimandi al materiale); voci del blocco tutte definite (e solo
quelle), definizioni ≥ 40 parole e mediana ≥ 80/90, nomi e tipi come nel piano, ognuna in una lezione e in una
domanda, nessun conflitto con il 1° anno; relazioni ≥ 2,0 per voce, etichette ≤ 34, una per coppia; id citati tutti
noti; 12–15 domande per lezione nel ripasso con le soglie di tipo e lunghezza; tracce del blocco coperte; eventi
con descrizione ≥ 25 parole e senza doppioni; mappe nelle regole; articoli con sigla; nessun dato personale.

## Risposta al coordinatore (una riga JSON)

```json
{"stadio":"scrittura","materia":"diritto-commerciale","blocco":"g3","esito":"verde",
 "unita":["u05","u06"],"pagineIuris":[37,54],"paroleIuris":7800,"lezioni":6,"vociDefinite":38,"vociNuove":["…"],
 "domande":86,"tracce":"5/5","eventi":11,"cancello":{"esito":"verde","errori":0,"avvisi":7},"nota":"…"}
```
