# Domande, seconda rassegna: contesto e importanza per l'esame (piano, 5 dicembre 2026)

Da approvare con Carlo prima di partire. Analisi complete: `analisi-contenuti.md` (domande senza contesto) e
`analisi-ripasso.md` (etichette e ordine del ripasso). Vincolo di sempre: nessun id cambia, tipo/lezione/`esame`
nemmeno; si riscrive il testo sul posto, nessun fatto che non sia negli appunti.

## Che cosa non va oggi

- **Manca il contesto**: nel ripasso le domande escono lontano dalla lezione. «Che fine fa l'auctoritas del Senato
  sulla legge?» non dice il periodo (Repubblica), quale legge (la lex publica votata dai comizi), né che si chiede
  un'evoluzione (ratifica → parere preventivo → scomparsa). Stima a campione delle domande da riscrivere: circa 1.650
  su 6.829 (Romano ~450, Filosofia A-L ~320, Storia it. ~240, Filosofia SSG ~180, Costituzionale ~170, Privato ~150,
  Filosofia M-Z ~140).
- **Forma che regala la risposta**: nelle multiple la giusta è la più lunga nel 54–70% dei casi; i vero/falso sono
  falsi nel 50–68% dei casi (già segnalato, rimandato).
- **Il ripasso non distingue l'importante dal dettaglio**: le nuove arrivano nell'ordine dei file; `livello` non dice
  nulla sull'esame; una lezione studiata sblocca anche decine di schede di glossario su persone e opere.
- **Le schede non sono etichettate**: non si vede se una domanda è del programma, un approfondimento o una domanda d'esame.

## Passi

1. **App, subito (senza toccare i contenuti)**
   - Etichetta di ruolo sulla scheda: «Chiesta all'esame · prof. X» / «Programma» / «Approfondimento», più
     «Glossario» / «Cronologia» per le schede generate; il badge `livello` esce dalla scheda (resta nei dati).
   - Sopra la scheda «Unità N · titolo della lezione» (non per schede inverse e date, dove regalerebbe la risposta).
   - Ordine delle nuove per grado: prima le domande d'esame e quelle sulle voci delle tracce, poi il resto; nel
     glossario per ultime persone, opere e luoghi. Le schede già viste restano come sono (FSRS e progressi intatti).
2. **Formato «essenziali»**: lista `essenziali` in `programma.json` (circa 4–5 domande per lezione: i concetti grandi,
   gli istituti, le evoluzioni, i confronti), letta da sync e validatori; etichetta «Essenziale»; filtro «Solo
   essenziali» nel quiz libero e «Essenziali viste X/Y» in Progressi. Niente impostazione «ripasso essenziale/completo»
   per ora (complica backup e conteggi).
3. **Pilota dei contenuti**: 7 unità, una per materia (per Romano quella delle leges), riscritte con le 13 regole di
   autosufficienza e con la scelta delle essenziali. Carlo le prova e corregge il tiro.
4. **Rassegna completa a lotti** (Opus, rilettura Sonnet): gli agenti scrivono file di modifiche in
   `piani/fase-domande-2/<slug>/<unita>.json`, il coordinatore verifica e applica. Controlli automatici dopo ogni lotto:
   id e campi fissi invariati, rimandi impliciti a zero, risposta giusta non più lunga delle altre, vero/falso
   bilanciati, elenco dei fatti nuovi rispetto alla sintesi; poi `validate-content` e `check-domande`.
   Nello stesso giro: distrattori e vero/falso (il lavoro rimandato) e le poche citazioni importanti rese esplicite.
5. **Controlli e pubblicazione**: build, `check:build`, prova sulla 7101, commit e push quando Carlo lo dice.

## Da decidere con Carlo

- Parto dal passo 1 (solo app) appena chiuse le mappe?
- Le «essenziali»: circa 4–5 per lezione va bene come misura?
- Il pilota: quale unità di Romano vuoi vedere per prima?
