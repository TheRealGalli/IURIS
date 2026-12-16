# Brief e strumenti per le materie degli anni 2–5 (15 dicembre 2026)

## Che cosa è stato fatto

**Brief** (in `piani/fase-anni/`):

| File | Per chi | Contenuto |
|---|---|---|
| `brief.md` | tutti | stadi, cartelle e proprietà dei file, ambiente e comandi, checklist dei contenuti (fedeltà, diritto vigente, sintesi, sigle degli articoli, voci e id, relazioni, mappe, eventi, domande, note, dati personali), errori da non ripetere, resoconto, dubbi, risposta JSON |
| `brief-piano.md` | Opus, uno per materia | ossatura, pulizia, unità/lezioni/blocchi, id delle voci con proprietario e riuso, tracce, aggiornamenti verificati, classi, `materia.json`; **schema di `piano.json`** e del risultato |
| `brief-scrittura.md` | Sonnet, uno per blocco | testo IURIS poi unità; un esempio reale per tipo (lezione, voce, relazione, evento, le 7 domande) da Diritto privato unità 7, adattato alle regole nuove |
| `brief-verifica.md` | Opus, uno per blocco | fedeltà, diritto vigente in rete, sintesi, voci, relazioni, domande una per una; riga «Verifica (dicembre 2026)» |
| `brief-chiusura.md` | Opus (+ aiutanti) | d1 «oltre» e schede inverse per blocco; d2 file unici, eventi, id, testo unito |

**Strumenti** (in `piani/strumenti/`; niente in `studio/`):

- **`cancello.mjs`** (nuovo): il controllo ufficiale di ogni stadio (sotto).
- `controlla-iuris.py`: `--extra` ripetibile (se dato sostituisce il default), `--rigoroso` (esce con 2 se fonte o
  extra non hanno marcatori di pagina; pagina senza corrispondente nella fonte = errore), JSON con `citazioni` e
  `senzaFonte`, etichetta della fonte con il nome del file. Default (Martines/Bin-Pitruzzella) invariati.
- `rassegna-domande-2.mjs`, `rassegna-risposte.mjs`: `lotti "<Cartella>"` o variabile `IURIS_MATERIE="A|B"`;
  senza argomenti le 7 materie di prima.
- `raccogli-dubbi.mjs --fase-anni`: legge `piani/fase-anni/dubbi/*.md` → `piani/fase-anni/dubbi/elenco.json`
  (chiave `slug|unità`). Senza opzione fa quello di prima (non lanciato: sovrascriverebbe `piani/fase-dubbi/elenco.json`).
- `unita.py`: `--out=<cartella>` per i JSON; tipo di domanda con fonti d'esame `A@lobuono+pennasilico|…`.
- `misure-materia.py`: cartelle come argomenti e `--out=`.
- Cartelle vuote `piani/fase-anni/dubbi/` e `piani/fase-anni/resoconti/`. `id-esistenti.txt` non serve: il cancello
  e i brief usano `analisi/voci-1-anno.tsv` (nomi multipli separati da « | », gestiti).

## Come si usa il cancello

```
node piani/strumenti/cancello.mjs "<Materia>" --stadio piano
node piani/strumenti/cancello.mjs "<Materia>" --blocco g3 [--stadio scrittura|verifica|oltre]   # default scrittura
node piani/strumenti/cancello.mjs "<Materia>" --stadio chiusura                                  # default senza --blocco
  opzioni: --dettagli (tutti gli errori) · --json (solo il risultato) · --senza-registro (non scrive stato.json)
  per prove su materie esistenti: --piano= --fonte= --extra= --iuris= --unita=u07,u08 --programma=
```

Legge `lavoro/piano.json`, `lavoro/fonte.txt`, `extra.txt`, `testo-iuris/gN.txt` (o il testo unito in chiusura),
`parziali/gN-programma.json` (o `programma.json`), le unità del blocco. Sezioni: piano · formato (validatore +
pagine/ordine come nel piano + `noteRedazione` + `note`) · testo IURIS (pagine, `controlla-iuris --rigoroso`, rapporto
≥ 0,85, impaginazione, frasi spezzate, lezioni su un titolo) · sintesi · voci e relazioni (proprietario, nome/tipo
del piano, collisioni con il 1° anno, copertura) · id · domande (conteggi, lunghezze, multiple, vero/falso, tracce
con la funzione del validatore, programma) · eventi · mappe · dati personali (`@`, StuDocu, Docsity, «scaricato
da», nomi di `riservato.txt`) · sigle degli articoli ovunque · e, per gli stadi: verifica (riga e resoconto), oltre
(quota, schede inverse), chiusura (materia intera, approfondimenti, glossario, programma, `esame.json`, più
`controlla-mappe-materia.mjs`). Stampa una riga per sezione con le misure, gli errori (✗) e gli avvisi (!), poi
`VERDE`/`ROSSO` e `RISULTATO {json}`; esce con 1 se rosso. Registra esito e misure in `lavoro/stato.json`
(`blocchi.gN.<stadio>` o `materia.<stadio>`), scrittura atomica. Tempo: 0,5 s un blocco, 1,5–4,5 s una materia.

## Taratura (materie del 1° anno, con piani di prova costruiti dalle unità esistenti)

| Prova | Misure principali | Esito |
|---|---|---|
| Storia, blocco g3 (u07–u09, pp. 37–54) | IURIS 9.798 parole / fonte 6.479 (1,51); sintesi mediana 741, minima 606, 0,45 del testo; link 2,36/100; voci 89, definizioni mediana 84, 1,92 relazioni/voce; 140 domande (23/lezione), risposta flashcard mediana 41, traccia aperte mediana 132; tracce 8/8; eventi 33 (descrizione mediana 24); mappe mediana 50 nodi | rosso, 52 errori veri |
| Privato, blocco g4 (u07–u08) | IURIS 0,96 della fonte; sintesi mediana 1.691; definizioni 104; 1,85 rel./voce; flashcard 63; tracce aperte 210; tracce 7/7 | rosso: quasi tutto sigle mancanti e lezioni non contigue |
| Privato, blocco g6 | IURIS 1,24; sintesi 1.440; definizioni 104; 2,23 rel./voce; flashcard 59; aperte 226 | rosso: sigle, frasi spezzate |
| Storia, chiusura | 24 unità, 808 voci, 1.321 domande, 400 eventi; «oltre» 72%; schede inverse 39% (soglia 40%); relazioni 2,05 (1,98 con gli «oltre», soglia 2,2); 15 etichette lunghe dalle mappe | rosso, 412 errori |
| Privato, chiusura | 27 unità, 524 voci, 1.995 domande; «oltre» 52%; 1,48 rel./voce; schede inverse 64% | rosso, ~800 errori (≈ 350 sigle) |
| Materia finta (u07–u09 di Storia copiate in una cartella di prova con `lavoro/` completo) | tutti gli stadi girano, `stato.json` scritto | come sopra |

Lettura: le soglie riconoscono ciò che `barra-qualita.md` già diceva (Storia sotto la barra per sintesi, risposte e
tracce; Privato sotto per relazioni). Gli errori trovati sono veri (pagine 40, 43, 49 di Storia finiscono a metà
frase; 4 coppie collegate due volte; multiple con la giusta più lunga; descrizioni di eventi di 11–19 parole;
«Dal XIII secolo» senza era negli «oltre»; ecc.). Il rosso sul 1° anno è voluto: regole nuove (sigla sempre, una
definizione per voce, lezioni contigue, unità consecutive) che il 1° anno non rispettava. Aggiustamenti fatti
durante la taratura: nomi del TSV con « | »; programma della materia intera non confrontato con il blocco; `note`
lunghe solo avviso; «ss.»/«seguenti» accettati dopo il numero; frecce nelle tabelle ammesse; lunghezze minime solo
per le domande del ripasso (le facoltative danno avvisi); domande brevi 6–9 parole = errore solo sotto 6 (flashcard)
o 7 (aperte); eventi `minore`/`doppioneDi` esclusi dai doppioni; «caricato da» solo come espressione intera (prima
scattava su «incaricato da»); errori di `controlla-mappe-materia` solo per id non definiti, gli altri come avvisi.

## Limiti noti

- Il cancello misura, non legge: parafrasi troppo vicine alla fonte, fatti sbagliati, risposte incomplete e
  domande non autosufficienti li trova solo la verifica (Opus). `controlla-iuris` vede solo sequenze di 8 parole.
- La regola delle sigle è severa: un articolo senza sigla in una frase che nomina l'atto poco prima («il d.lgs.
  n. 81/2015 … all'art. 2») è errore; si scrive «art. 2 d.lgs. n. 81/2015». Il testo tra «…» è ignorato.
- `validate-content.mjs` accetta in silenzio gli id canonici di `CONTENUTI.md` anche se non definiti: il cancello
  pretende che ogni id citato sia definito nella materia o nel piano.
- `stato.json` è scritto in modo atomico ma senza blocco: due cancelli contemporanei sulla stessa materia possono
  perdere una delle due registrazioni (l'esito resta comunque nella risposta dell'agente).
- Colori: il controllo confronta `materia.json` e `corsi.ts`, non le materie create da altri agenti nello stesso
  istante.
- `rassegna-mappe.mjs` e `rassegna-domande.mjs` (prima versione) leggono `corso.json` generato dal sync: per le
  materie nuove servono dopo l'integrazione del coordinatore; durante la notte bastano cancello e
  `controlla-mappe-materia.mjs`.
- I conteggi di parole dei brief (`wc`) includono gli esempi di codice: `brief.md` ≈ 2.560 parole contando i comandi
  (testo ≈ 2.300); `brief-scrittura.md` ≈ 2.000 con gli esempi.
- Gli id di corso ammessi (`uniba-lmg-1-al`, `uniba-lmg-1-mz`, `uniba-ssg-1`) indicano la partizione A-L / M-Z / SSG
  anche per materie di anni successivi: se il coordinatore creerà corsi per anno, va cambiata la costante
  `CORSI` in testa a `cancello.mjs`.
