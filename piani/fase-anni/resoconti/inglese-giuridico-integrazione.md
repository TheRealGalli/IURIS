# Inglese giuridico · integrazione (stadio e)

## Controllo d'ingresso
- Cancello `--stadio chiusura`: **VERDE**, 0 errori, 43 avvisi (quelli del resoconto di chiusura). Letti chiusura,
  riscontro (24 fatti) e dubbi (già nella forma finale: non toccati).
- Dati personali: `grep` su `05 - Contenuti` e sul testo IURIS unito vuoto.

## Lettura a campione (u03-l1 e u09-l2 con le loro domande)
Forma bilingue rispettata (sintesi in italiano, termini inglesi in corsivo con traduzione, tabella «Lessico
essenziale», completa con frase inglese, aperta «Answer in English»). Contenuti corretti: nessuna correzione.
`check-domande` pulito al primo colpo.

## Numeri della materia
11 unità, 26 lezioni, 62 pagine IURIS, 233 voci, 390 domande, 65 eventi in cronologia (75 nei file, 10 `minore`),
12 tracce d'esame (fonte `rizzi`, corsi A-L e M-Z). Solo LMG: in SSG la materia non c'è.

## Originale
`inglese-giuridico-iuris-v1` (solo testo, 62 pagine, 354 blocchi), 26 sezioni, nessun confine ritoccato. Misure:
235 titoli, 5 tabelle, 333 capoversi e 75 voci, mediana 75 parole.
**Tolte nella copia pubblicata** (`studio/letture-src/testi/inglese-giuridico-iuris.txt`) le 12 righe «*Data del
corso: 22/02*.»: servivano solo a `controlla-iuris` (vedi dubbi) e nell'Originale erano date di lezioni del 2023 senza
senso per chi studia. Il file in `lavoro/testo-iuris/` resta com'è. Se si ricopia il testo, rifare la pulizia (o far
ignorare quei numeri a `controlla-iuris` e togliere le righe alla fonte).

## Modifiche all'app (valgono per tutte le materie)
- `src/lib/speech.ts`, `src/views/Domande.tsx`: sintesi vocale e dettatura erano sempre in italiano. Ora una domanda
  «Answer in English: …» (o con testo chiaramente inglese) si legge con una voce inglese (en-GB, altrimenti un'altra
  inglese) e la risposta a voce si detta in inglese. Nelle altre materie nessuna domanda risulta inglese (controllato
  su tutte le aperte: 32 inglesi, tutte di questa materia).
- `src/views/Glossario.tsx`: il segnaposto della ricerca diceva in ogni materia «anche in latino… (es. imperium,
  pretore, mancipatio)». Ora gli esempi sono le tre voci più collegate della materia aperta e «anche in latino» compare
  solo se la materia ha voci con il latino (qui: «es. Unione europea, Statute, Contract law»).
- `src/components/ui.tsx`: l'icona di Inglese giuridico era un globo, come quella di Diritto internazionale nello
  stesso gruppo del II anno: ora è un fumetto.

## Prova nel browser (porta 7101)
Lezione u09-l1 con «Chiesta all'esame · prof. Rizzi»; glossario (ricerca «corrispettivo» trova *Consideration*);
ricerca generale «consideration» (17 risultati) e «judicial review»; completa in inglese (u09-q027) verificata;
Allenamento → «Domande d'esame»: «12 domande d'esame: 12 di prof. Rizzi»; lettura ad alta voce della traccia inglese
con voce inglese, nessun errore in console; Originale (corsivi e traduzioni leggibili); al telefono nessuna lezione
allarga la pagina (le tabelle a tre colonne del lessico scorrono nel loro riquadro).

## Controlli passati
`sync-content` (altre materie invariate nel manifest), `check-corsi` (12 fonti), `check-domande`, `check:letture`
intero, `check-originali`, `check-review-plan` (copertura 632/632), `indice-cerca`. Build e `check-norme --build`
rifatti alla fine della coda. README: riga aggiunta.
