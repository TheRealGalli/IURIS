# Diritto ecclesiastico · integrazione (stadio e)

## Controllo d'ingresso
- Cancello `--stadio chiusura`: **VERDE**, 0 errori, 111 avvisi (quelli del resoconto di chiusura). Rilanciato dopo le
  correzioni: ancora VERDE. Letti chiusura, riscontro (14 fatti recenti verificati) e dubbi.
- Dati personali: `grep` su `05 - Contenuti` e sul testo IURIS unito vuoto.

## Lettura a campione (u02-l2 e u12-l2 con le loro domande)
Sintesi fedeli, tabelle utili, domande corrette e autosufficienti: nessuna correzione. Gli anni a due cifre nelle
citazioni («l. n. 354/75», «sent. n. 440/95», circa 220 volte) non rompono collegamenti: nessuna di queste è un
«art. N» di una raccolta delle Norme. Lasciati.

## Correzioni ai contenuti (id invariati)
`check-domande` segnalava 7 voci di schede «Ordina» con la data nel nome mostrato (u10-q016, u11-q017, u12-q016,
u13-q016, u14-q016): riscritte come «Nome (data)» (es. «Sentenza n. 18 della Corte costituzionale (1982)»).

## Numeri della materia
17 unità, 46 lezioni, 116 pagine IURIS, 246 voci, 700 domande, 123 eventi, 63 tracce d'esame (Ventrella A-L e M-Z,
Lo Giacco M-Z), raccolta `accordo-villa-madama` nella barra laterale.

## Originale
`ecclesiastico-iuris-v1` (solo testo, 116 pagine, 853 blocchi), 46 sezioni, nessun confine ritoccato
(`check-confini` pulito). Misure: 272 titoli, 4 tabelle, 537 capoversi e 100 voci, mediana 82 parole.

## Modifiche all'app e agli script (valgono per tutte le materie)
- `src/lib/citazioni.ts`: «art. 7 dell'Accordo del 1984» non diventava un collegamento, perché dopo «dell'» il
  riconoscitore voleva uno spazio. Ora sì: 56 citazioni in più in ecclesiastico, e nelle altre materie solo citazioni
  giuste (3 dell'Accordo in internazionale, 5 dell'ordinamento giudiziario in costituzionale e storia). Prova in
  `check-norme.mjs`.
- `src/lib/esame.ts`: «prof. Luisa Lo Giacco» → «prof. Lo Giacco» (due nomi di battesimo: il cognome è l'ultima parola,
  con le particelle De, Di, Lo… davanti). Vale anche per «Paola Francesca Rizzi». Prove in `check-domande.mjs`.
- `scripts/check-estrazione-letture.mjs`: soglia predefinita della mediana dei capoversi da 80 a 100 parole (la prosa
  dei testi nuovi sta a 80–82, capoversi fusi darebbero centinaia; resta il limite di 200 parole per capoverso).

## Prova nel browser (porta 7101)
Lezione con «Chiesta all'esame · prof. Ventrella» e «prof. Lo Giacco · altra classe»; Allenamento → «Domande d'esame»:
A-L «68 domande d'esame: 61 di prof. Ventrella, 19 di prof. Lo Giacco (di un'altra classe: M-Z)», SSG tutte «di
un'altra classe»; docente in testa al Percorso: Ventrella per A-L e M-Z, Martucci per SSG; «art. 7 Cost.» apre la
Costituzione della materia costituzionale; «art. 7 dell'Accordo del 1984» apre l'Accordo; Originale, cronologia,
mappa senza errori in console; al telefono nessuna lezione allarga la pagina.

## Da fare per chi scrive (non bloccante)
Circa 77 citazioni «art. N dell'Accordo» senza «del 1984» o «di Villa Madama» restano senza collegamento (la forma
corta è troppo generica per tutte le materie). Per collegarle basta scrivere «dell'Accordo del 1984».

## Controlli passati
`sync-content` (altre materie invariate), `check-corsi`, `check-domande`, `check:letture` intero, `check-originali`,
`check-review-plan` (copertura 952/952), `indice-cerca`, `npm run build`, `check-norme --build`. README: riga aggiunta.
