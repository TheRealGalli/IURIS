# Storia del diritto italiano — piano (30 novembre 2026)

Stato: **completata il 30 novembre 2026** (contenuti, Originali, corsi; restano da rilanciare i controlli con il browser
di `check:build`, perché i browser di Playwright non erano installati). Misure finali: 24 unità, 69 lezioni, 807 voci
(definizioni: mediana 74 parole, nessuna sotto 40), 2,12 relazioni per voce, 1.197 domande (17,3 per lezione, minimo 14),
371 eventi, 583 approfondimenti (72%), 314 schede inverse (39%), 56 tracce d'esame tutte collegate. Resoconti in
`piani/fase-italiano/` (gruppi g1–g9, integrazione, originali, verifica-a/b, oltre-a/b). Programma di SSG (9 CFU), dalle schede
insegnamento UniBa 2025/26: stessa parte generale di LMG; della *Transizione* solo le pp. 1–216 (Parte I), quindi per SSG è
fuori programma la Parte II «Letture» (`u29`, segnalato nella nota dell'unità). Le stesse schede indicano come manuale
«Tempi del diritto» (o Cassi, *L'esperienza giuridica europea*), mentre nel 2022/23 era Pene Vidari: il testo IURIS li
copre entrambi. Programma 2026/27 (Course Catalogue Cineca) non ancora consultato. Approvato da Carlo e avviato il 30 novembre 2026. PDF spostati in `Storia del Diritto Italiano/00 - Appunti e
fonti/`, testi puliti in `testo/` (la Transizione è passata dall'OCR). Rispetto al piano qui sotto, all'avvio:

- **Originale = Testo IURIS** scritto da noi (come le altre materie), 171 pagine numerate: pp. 1–84 sul riassunto
  Pene Vidari età medievale e moderna, pp. 85–126 sui capitoli 10–19 dei *Lineamenti*, pp. 127–171 sulla Transizione;
  i capitoli 1–9 dei *Lineamenti* e *Tempi del diritto* sono integrati pagina per pagina. `pagine` = pagine IURIS.
- **Scrittura in 9 gruppi Opus** (g1–g9), ognuno scrive le sue pagine IURIS e le sue unità (u01–u30 riservate).
  Istruzioni, gruppi e concordanza in `piani/fase-italiano/brief.md`; tracce in `piani/fase-italiano/tracce.md`;
  resoconti in `piani/fase-italiano/gN.md`.

## Decisione: una sola materia per le tre classi

Docente unico (Francesco Mastroberti) in LMG A-L, LMG M-Z (10 CFU) e SSG (9 CFU, programma ridotto), come in
`studio/src/data/corsi.ts`. Quindi una cartella `Storia del Diritto Italiano/`, slug `storia-del-diritto-italiano`,
colore `#6b5b95` (quello già usato tra gli «in arrivo»). Da verificare sul programma: che cosa è escluso per SSG.

## Fonti (5 PDF, 325 pagine, circa 155.000 parole)

| File (nome breve) | Che cos'è | Pagine | Uso |
|---|---|---|---|
| `lmgi- D. ITALIANO 1+2.pdf` | Pene Vidari, *Lineamenti di storia giuridica*, 19 capitoli (dal diritto romano al secondo dopoguerra) | 89 | **ossatura** della parte generale (nuovo programma) |
| `storia-del-diritto-eta-medievale-e-moderna…pene-vidari` | Pene Vidari, età medievale e moderna, 9 capitoli (fino al Settecento, più dettagliato) | 84 | integra i capitoli 1–9 dell'ossatura |
| `RIASSUNTO-TEMPI-DEL-DIRITTO-TOTALE-modif.pdf` | *Tempi del diritto* (vecchio programma), fino al diritto del lavoro di fine Ottocento | 105 | integrazione e temi chiesti solo nel vecchio programma (Alciato, De Luca, Gravina, Muratori, Orléans…) |
| `riassunto_Mastroberti_transizione (1).pdf` | Parte speciale: *La transizione dall'antico al nuovo diritto nel Regno di Napoli* (Parte I Momenti, Parte II Letture) | 45 | parte speciale, comune a vecchio e nuovo programma |
| `domande mastroberti.pdf` | Domande frequenti: 26 + 8 (vecchio programma e parte speciale), 22 (nuovo programma) | 2 | `esame.json`, 56 tracce |

Trappole: il PDF della Transizione ha le legature rotte («diri?o» = diritto, «giurisB» = giuristi, «fa^» = fatti):
serve la mappa di sostituzione come per Filosofia M-Z. *Tempi* ha tabulazioni al posto degli spazi. Nessuna email
trovata nei testi; controllare comunque intestazioni e nomi di chi ha caricato prima di pubblicare.

## Struttura prevista (circa 27 unità)

- **u01–u19 Parte generale**: un'unità per capitolo dei *Lineamenti* (tradizione romana, periodo germanico, feudo,
  comuni, rinascimento giuridico, monarchie, umanesimo, dal principe allo Stato, illuminismo, rivoluzione americana,
  rivoluzione francese, Napoleone, Restaurazione, costituzioni del 1848, Regno di Sardegna, Regno d'Italia, tra
  Ottocento e Novecento, fascismo, secondo dopoguerra). In ogni unità confluiscono le pagine corrispondenti delle
  altre due fonti (metodo di `piani/costituzionale-unica.md`): `pagine` e `fonte` indicano da dove viene ogni lezione.
- **u20–u27 Parte speciale**: Carmina di Lucia, arrivo dei Francesi e insurrezione, usi civici, Capecelatro,
  rapporti con la Santa Sede, revisione dei codici del 1814, Cassazione napoletana, letture (Reid, Rambaud).
- `glossario.json` con `premessa` per le persone (giuristi, sovrani), `esame.json` con le 56 tracce, eventi con date certe.
- Riuso: id canonici e schede di persone e opere già presenti in Diritto romano (Giustiniano, Corpus iuris, Irnerio),
  Filosofia (Hobbes, Grozio, Savigny, Beccaria, Montesquieu) e Costituzionale (Statuto albertino, fascismo, Costituente).
- Originali: testo pulito dei quattro riassunti, **solo testo** (senza PDF), salvo diversa scelta di Carlo.

## Agenti: 12 (9 Opus, 3 Sonnet)

| Fase | Agenti | Modello | Compito |
|---|---|---|---|
| 0 | coordinatore (questa sessione) | — | cartella, spostamento PDF, `.gitignore`, `materia.json`, tabella di concordanza capitolo → pagine delle tre fonti, formato comunicato a tutti |
| 0 | 1 | Sonnet | testo per pagina delle quattro fonti (legature, tabulazioni, intestazioni) in `00 - Appunti e fonti/testo/` |
| 1 | 5 | Opus | parte generale: u01–u04, u05–u08, u09–u12, u13–u16, u17–u19 (ognuno legge le sue pagine nelle tre fonti) |
| 1 | 2 | Opus | parte speciale: u20–u23, u24–u27 |
| 2 | 1 | Opus | glossario, persone, eventi, collegamenti tra unità, `esame.json` e domande aperte per ogni traccia |
| 2 | 1 | Sonnet | Originali (catalogo, estrazione, sezioni, confini) |
| 3 | 2 | Opus (1), Sonnet (1) | verifica di fedeltà a campione contro gli appunti e date; misure obiettivo di `stato-qualita.md` |

Il coordinatore integra tra le fasi: `sync`, `corsi.ts` (materia nei tre corsi, via da `inArrivo`), `check-corsi`,
controlli degli Originali, `README.md`, `INDICE.md`, `build`, `check:build`. Commit e push solo su richiesta.

## Definizione di fatto

Come per le altre materie: misure obiettivo raggiunte, 56 tracce collegate a lezione, voci e domanda aperta,
validazione senza errori, build e `check:build` verdi, resoconto in `piani/fase-finale/storia-italiano.md`.
