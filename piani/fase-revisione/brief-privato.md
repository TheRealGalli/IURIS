# Diritto privato: revisione completa unità per unità — istruzioni

Leggi prima per intero `W/piani/fase-revisione/brief-pulizia.md` (vincoli generali e pulizia del glossario: valgono
tutti) con `W` = `/Users/carlogalli/Desktop/IURIS/.claude/worktrees/project-review-improvement-dcca8c`, poi
`W/studio/CONTENUTI.md` e `W/piani/fase-revisione/brief-verifica.md` (metodo del revisore).

Carlo: «Privato non mi convinceva». È la materia su cui lavorare di più. Finora in questa revisione sono stati
riletti il testo degli Originali (`W/studio/letture-src/testi/privato-iuris.txt`, 238 pagine, **diritto vigente a
novembre 2026**: è la fonte di riferimento, già verificata), la cronologia e gli approfondimenti; **le unità no**.
Tu rifai da revisore e da autore le unità che ti sono assegnate (`W/Diritto Privato/05 - Contenuti/uNN.json`), una
alla volta, per intero. Modello di livello: `W/Filosofia del Diritto/05 - Contenuti/u05.json` e
`W/Diritto Romano /05 - Contenuti/u06.json`. Resoconti precedenti utili: `riporto-privato.md`, `audit-privato.md`,
`privato-cronologia.md`, `privato-oltre.md` in `W/piani/fase-revisione/`.

## Per ogni lezione

1. **Rileggi tutte le sue pagine nel testo IURIS** e confronta la sintesi riga per riga.
   - *Esattezza*: ogni regola, articolo, termine, eccezione dice ciò che dice il Codice civile (testo nell'app:
     `W/Diritto Privato/05 - Contenuti/norme*`, allineato a Normattiva: non modificarlo) e il testo IURIS. Diritto
     vigente a novembre 2026. Correggi ciò che è sbagliato, superato o impreciso.
   - *Completezza*: nulla di ciò che il testo spiega deve mancare (istituti, requisiti, effetti, termini di
     prescrizione e decadenza, distinzioni, casi). Dove la sintesi è sotto ~350 parole per pagina o salta passaggi,
     riscrivila (obiettivo 800–1.100 parole per lezione di 2–3 pagine).
   - *Chiarezza per uno studente del primo anno*: di ogni istituto devono risultare **nozione, fonte (articolo),
     requisiti, effetti, differenza dall'istituto vicino, un esempio concreto**. Tabelle per i confronti (nullità /
     annullabilità; prescrizione / decadenza; possesso / detenzione; ecc.). Niente elenchi di articoli senza spiegazione.
     Collegamenti `[[id|testo]]` alla prima occorrenza delle voci (non dentro gli esempi).
2. **`puntiChiave`, `memoria`, `note`**: corretti e utili; `note` solo consigli di studio brevi, niente messaggi redazionali.
3. **Voci** dell'unità: definizione corretta e autosufficiente (nozione + articolo + elemento distintivo), ≥ 60 parole
   per le voci importanti; alias sensati; relazioni sensate. **Pulizia secondo `brief-pulizia.md`**: via le voci che
   sono esempi, lessico comune o non di materia.
4. **Domande** (tutte): risposta giusta e unica secondo il Codice; distrattori plausibili ma sbagliati; `completa` con
   una sola soluzione; casi pratici corretti; `pagine` giuste; niente doppioni. Aggiungi domande di ragionamento e
   casi pratici dove mancano (obiettivo ≥ 16 per lezione, con almeno 2 `aperta` con `traccia` e `punti`/`chiavi`).
   Le domande con `"esame": [...]` (tracce di Lobuono e Pennasilico, vedi `esame.json`) vanno curate di più: la
   risposta modello deve bastare per rispondere all'esame.
5. **Non toccare il campo `eventi`** (cronologia appena rifatta e verificata) salvo errori evidenti.
6. Ogni correzione di fatto va in `noteRedazione`. Mai inventare sentenze, numeri di legge o date: se non puoi
   verificare (Normattiva, Corte costituzionale, Cassazione in fonti affidabili), non citare.

## Vincoli

Non cambiare gli id esistenti di unità, lezioni, domande, concetti (tranne le voci tolte per pulizia), né `pagine` e
divisione in lezioni. Solo i tuoi file `uNN.json`; file condivisi (`oltre-*.json`, `schede-inverse.json`, `quadro.json`,
`esame.json`, `studio/letture-src/glossario-diritto-privato.json`) solo con Edit puntuali per togliere le voci
eliminate o correggere un errore di fatto. Se trovi un errore nel **testo IURIS**, non correggerlo: elencalo nel
resoconto (pagina, frase, correzione). Non usare né citare `torrente-dispense.txt`. Valida dopo ogni unità (0 errori).

## Resoconto

`W/piani/fase-revisione/privato-<nome>.md`: per unità, parole di sintesi prima/dopo, domande prima/dopo, errori di
fatto corretti (elenco con articolo), voci tolte e voci di confine tenute, errori del testo IURIS da correggere,
giudizio onesto (pronta / debole e perché), dubbi. Risposta finale ≤ 120 parole.
