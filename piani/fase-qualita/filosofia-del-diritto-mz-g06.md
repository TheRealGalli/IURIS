# Filosofia del Diritto MZ — revisione di qualità g06 (1 dicembre 2026)

File rivisti: `u11.json` (unità 11, precedente), `u12.json` (unità 12, autorità e fonti), `u13.json` (unità 13, analogia),
`u14.json` (unità 14, common law). Lette per intero sintesi, domande ed eventi; fatti controllati sul testo degli appunti
(`00 - Appunti e fonti/testo/mz-fonte.txt`, pp. 67–95). Le sintesi sono fedeli al riassunto: nessuna correzione di fatto
nelle lezioni.

## Numeri

| Unità | Rimandi corretti | Domande corrette / riscritte | Domande aggiunte | Eventi corretti | Eventi aggiunti |
|---|---|---|---|---|---|
| 11 (u11) | 2 | 9 distrattori o lacune + 2 riscritte (q027, q051) | 1 (q052) | 2 | 0 |
| 12 (u12) | 2 | 9 ritocchi + 1 riscritta (q019) | 0 | 1 | 1 (`ev-morte-di-socrate`) |
| 13 (u13) | 1 | 7 | 1 (q036) | 3 | 0 |
| 14 (u14) | 5 | 8 | 2 (q037, q038) | 0 | 0 |
| **Totale** | **10** | **36** | **4** | **6** | **1** |

## Correzioni principali

1. **Rimandi (A)**: «nell'unità precedente», «nelle unità precedenti», «all'inizio del libro», «unità sulle regole»,
   «più avanti nel libro», «il capitolo sul common law» ora portano titolo e numero reale: unità 10 (*Le regole, nel
   diritto e altrove*), 11, 12, 14. In u14-l2 la «speciale giustificazione» rinvia all'unità 11.
2. **u11-q027** (completa, lezione 2): chiedeva un punto della lezione 3 («principio decisionale espresso») con una
   lacuna ambigua; riscritta sui «fatti rilevanti» e sullo standard esterno al precedente.
3. **u11-q051** (vero/falso): doppione di q037 sull'overruling; riscritta sul confine sfumato tra principio decisionale
   e obiter dictum.
4. **u12-q019** (flashcard): doppione di q048 sulla relativizzazione del vincolo; riscritta sull'esempio del giudice del
   Maryland tra Quarto circuito e Corte Suprema (q048 alleggerita di quell'esempio).
5. **u12-q044** (ordina): voci rese esplicite, perché l'ordine tra i due usi delle fonti facoltative non era evidente.
6. **u11-q013, u12-q013** (completa): lacune rese univoche («efficienza cognitiva e decisionale»; seconda lacuna =
   Socrate invece di «ingiuste»).
7. **Multiple**: in 29 domande la risposta giusta era riconoscibile (la più lunga e precisa, distrattori fuori tema come
   «Perché le corti superiori non sbagliano», «Perché diventerebbe uno standard europeo», «La giuria popolare»).
   Distrattori riscritti dello stesso genere e lunghezza: u11 q007, q008, q020, q021, q022, q034, q036, q049;
   u12 q006, q008, q020, q022, q034, q036; u13 q006, q007, q008, q020, q021, q022, q034; u14 q006, q007, q008, q021,
   q022, q023, q033, q036.
8. **Eventi (C)**: date complete e verificate (fatti noti, non nel riassunto, annotati in `noteRedazione`):
   MacPherson v. Buick 14 marzo 1916; International Shoe 3 dicembre 1945; Brandenburg v. Ohio 9 giugno 1969;
   Griswold 7 giugno 1965; Loving 12 giugno 1967; Roe v. Wade 22 gennaio 1973. Descrizioni di MacPherson,
   International Shoe, Brandenburg, Griswold e Roe completate con il perché contano nel capitolo.
   Nuovo `ev-morte-di-socrate` (399 a.C., anno citato in sintesi e memoria di u12-l1).
9. **Copertura**: nuove domande su voci o punti senza domande: u11-q052 (MacPherson e livelli di generalità),
   u13-q036 (giusto processo sostanziale), u14-q037 (aequitas), u14-q038 (dog law di Bentham).

## Dubbi rimasti

- **u14 senza eventi**: nel capitolo non ci sono date certe ripetute (solo gli anni di vita di Mansfield e Cicerone).
  Non ho aggiunto, per esempio, i Judicature Acts inglesi (1873–1875), perché il riassunto non ne parla.
- **u13-l1, memoria**: «Loving v. Virginia» compare due volte (una voce con il nome, una con «1967»), stesso dettaglio.
  Non ho tolto nulla; se la memoria non ha vincoli di progresso, una delle due si può eliminare.
- **u11**: le fonti di Brandeis (Burnet v. Coronado Oil, 1932) e di Cardozo (The Nature of the Judicial Process, 1921)
  restano solo in `noteRedazione`, senza evento: non sono date citate nella sintesi.
- **u12-q044** resta un'ordina su una progressione in parte redazionale (i due usi delle fonti facoltative): ora le voci
  dicono da sole il grado di autorità, ma è l'ordina meno «oggettiva» del gruppo.

## Difetti visti fuori dai miei file

- Nessun difetto di contenuto negli altri file (non li ho aperti, salvo i titoli di u10 per i rimandi).
- Nota tecnica: la cartella scratchpad è condivisa tra i revisori; file con nomi generici (`lib.py`, `dump.py`,
  copie `uNN.json`) vengono sovrascritti a vicenda. Ho lavorato in una sottocartella `mzg06/`, ma all'inizio ho
  scritto `lib.py`, `dump.py` e copie di `u11–u14.json` nella radice dello scratchpad: se un altro revisore teneva lì
  file con quei nomi, potrebbero essere stati sovrascritti (nessun file del progetto è coinvolto).

## Chiusura

- `validate-content.mjs` su u11, u12, u13, u14: **0 errori, 0 avvisi** ciascuno.
- Controllo con script su `id-prima.json` (chiave «Filosofia del Diritto MZ»): **nessun id tolto o cambiato** tra
  lezioni, domande, voci ed eventi; nessuna domanda ha cambiato tipo o lezione. Id nuovi: `u11-q052`, `u13-q036`,
  `u14-q037`, `u14-q038`, `ev-morte-di-socrate`.
- Lunghezza delle sintesi invariata (variazione massima +1%). Formato dei file non toccato (indent 2, come prima).
