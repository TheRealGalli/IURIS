# Stadio d — CHIUSURA di una materia (Opus; con aiutanti per gli «oltre»)

Prima leggi `piani/fase-anni/brief.md`. La chiusura comincia quando **tutti** i blocchi hanno la verifica verde
(`lavoro/stato.json` → `blocchi.gN.verifica.esito = "verde"`). Due parti:

- **d1 · approfondimenti** (facoltativo in parallelo: un aiutante ogni 2–3 blocchi): `oltre-NN.json` e schede
  inverse dei blocchi assegnati. Cancello: `--blocco gN --stadio oltre`.
- **d2 · chiusura** (un solo agente, alla fine): file unici della materia e controllo dell'intera materia.
  Cancello: `--stadio chiusura`.

Se lavori da solo fai d1 per tutti i blocchi e poi d2.

## Ingressi

`lavoro/piano.json`, `05 - Contenuti/uNN.json` (tutte, già verificate), `lavoro/testo-iuris/g*.txt`,
`lavoro/parziali/g*-programma.json`, `lavoro/parziali/g*-glossario.json`, i resoconti dei blocchi, il file dei dubbi.
Esempi di file finiti: `Storia del Diritto Italiano/05 - Contenuti/` (`oltre-NN.json`, `glossario.json`,
`schede-inverse.json`, `programma.json`, `esame.json`) e `Diritto Privato/05 - Contenuti/oltre-10.json`.

## d1 — Approfondimenti «oltre» e schede inverse (per blocco)

Uscite: `05 - Contenuti/oltre-NN.json` (NN = numero del blocco su due cifre: g3 → `oltre-03.json`) e
`lavoro/parziali/gN-schede-inverse.json`.

1. **«oltre» per almeno il 55% delle voci definite nel blocco** (le più importanti: istituti, principi, organi,
   persone e opere chiave). Ogni voce: `oltre` di 100–200 parole che **completa** la definizione (non la ripete):
   contesto, sviluppi, giurisprudenza consolidata, dibattito, riforme, collegamenti con altre materie; `daSapere`
   2–5 righe brevi (date, articoli, formule); `fonti` con titolo e URL realmente consultati (Normattiva, EUR-Lex,
   cortecostituzionale.it, Treccani, enciclopedie istituzionali). Solo fatti consolidati e verificati.
2. `collegamenti` nell'`oltre` per portare la materia a **≥ 2,2 relazioni per voce** in tutto (stesse regole: frase
   vera, verso giusto, etichetta ≤ 34, una relazione per coppia in tutta la materia: non ripetere coppie già nelle
   unità); `togli` per relazioni sbagliate; `rettifica` solo per errori documentati con fonte.
3. `nuovi` solo se una voce manca davvero (con `nome`, `tipo`, `breve`, `definizione`, senza `pagine`).
4. **Schede inverse** per ≥ 50% delle voci del blocco nel diritto positivo (≥ 40% altrove): solo termini tecnici
   (non persone), definizione di 30–500 caratteri che **non contiene** il termine né i suoi alias, con il contesto che
   basta a distinguerlo dai vicini:
   `[{ "concetto": "decadenza", "definizione": "Perdita di un diritto civile per non aver compiuto un atto entro un termine perentorio, che di regola non si sospende né si interrompe." }]`
5. `node studio/scripts/validate-content.mjs "<Materia>/05 - Contenuti/oltre-NN.json"`, poi
   `node piani/strumenti/cancello.mjs "<Materia>" --blocco gN --stadio oltre` fino a VERDE.

## d2 — Chiusura della materia

Uscite in `05 - Contenuti/`: `programma.json`, `glossario.json`, `schede-inverse.json`, `esame.json` (se ci sono
tracce); `lavoro/testo-iuris/<testoIuris del piano>`; correzioni nelle unità (eventi, relazioni, mappe); resoconto
`piani/fase-anni/resoconti/<slug>-chiusura.md`.

1. **Testo IURIS unito**: concatena `g1.txt`, `g2.txt`… nell'ordine in `lavoro/testo-iuris/<testoIuris>` (es.
   `commerciale-iuris.txt`): pagine 1…N tutte presenti, una volta sola, in ordine. Controllo finale:
   `/usr/bin/python3 piani/strumenti/controlla-iuris.py "<…/testo-iuris/<testoIuris>>" --fonte="<…/lavoro/fonte.txt>" --extra="<…/lavoro/extra.txt>" --rigoroso`.
   Le pagine di confine tra blocchi: la prima pagina di un blocco deve aprirsi su un titolo e l'ultima del blocco
   precedente finire con un punto.
2. **`programma.json`**: unione dei `g*-programma.json` (chiavi `essenziali`, `facoltative`, `vociSecondarie`,
   `dateSecondarie`), senza doppioni; nessuna domanda d'esame tra le facoltative; ogni voce non secondaria coperta
   da una domanda nel ripasso; 4–5 essenziali per lezione.
3. **`glossario.json`**: unione dei `g*-glossario.json`; una `premessa` per **ogni** persona della materia (anche
   quelle definite nel 1° anno e ridefinite qui) e per le opere; `domanda` solo se quella automatica non va bene.
4. **`schede-inverse.json`**: unione dei `g*-schede-inverse.json`, un solo elemento per voce.
5. **`esame.json`** dalle tracce del piano: `fonti` = `fontiEsame` (`id`, `docente` nome e cognome, `corsi` solo tra
   `uniba-lmg-1-al`, `uniba-lmg-1-mz`, `uniba-ssg-1`, `file`); `tracce` con `id`, `fonte`, `testo`, `lezioni`,
   `concetti` (le tracce `senzaFonte` restano fuori: sono nei dubbi). Ogni traccia deve avere la sua domanda
   `aperta` con `esame` (il cancello lo controlla con la stessa funzione del validatore).
6. **Eventi della materia**: nessun fatto due volte (stesso `anno` e titolo simile in unità diverse → tieni il più
   completo; l'altro diventa `"doppioneDi": "ev-…"` o si toglie se nessuno studente l'ha ancora visto: la materia
   è nuova, quindi si può togliere). Ogni anno citato almeno due volte nelle sintesi ha un evento; date di contorno
   `minore: true` e in `dateSecondarie`.
7. **Id e mappe della materia**: stessa voce con nome o tipo diversi tra unità, coppie collegate più volte in unità
   diverse, voci senza relazioni, etichette lunghe, nodi di mappa con voci sbagliate: il cancello li elenca
   (sezioni «materia intera» e «mappe e id»); correggi nelle unità. Per un controllo a parte:
   `node piani/strumenti/controlla-mappe-materia.mjs "<Materia>" --dettagli`.
8. **`materia.json`**: `fonte.pagine` = pagine del testo IURIS; colore ancora unico; niente `norme.json`.
9. **Misure** per il resoconto: `/usr/bin/python3 piani/strumenti/misure-materia.py "<Materia>"` (sintesi,
   definizioni, collegamenti, domande, eventi a confronto con le materie del 1° anno).
10. **Cancello**: `node piani/strumenti/cancello.mjs "<Materia>" --stadio chiusura` fino a VERDE. Ricontrolla tutti
    i blocchi (sintesi, voci, domande, mappe) più le sezioni della materia intera.
11. Resoconto (numeri finali per unità; tracce coperte; aggiornamenti applicati; dubbi aperti; avvisi lasciati) e
    risposta. La promozione della materia (corsi, Originali, sync, build) la fa il coordinatore.

## Criteri di accettazione (`--stadio chiusura`)

Tutte le unità del piano presenti e nessuna in più; ogni voce del piano definita, con nome e tipo uguali ovunque;
niente `norme.json`; testo IURIS unito completo (rapporto ≥ 0,85 sulla fonte, nessuna sequenza copiata, nessuna
frase spezzata); tutti i controlli di blocco su tutte le unità; «oltre» ≥ 55% delle voci e relazioni (con gli
«oltre») ≥ 2,2 per voce; schede inverse ≥ 50% (positivo) o ≥ 40%; premesse per tutte le persone; programma valido
e che copre tutte le voci non secondarie; `esame.json` con tutte le tracce del piano e domanda d'esame per ognuna;
controllo di mappe e id della materia senza errori; nessun dato personale.

## Risposta al coordinatore (una riga JSON)

```json
{"stadio":"chiusura","materia":"diritto-commerciale","esito":"verde","unita":22,"lezioni":61,"voci":352,
 "domande":880,"eventi":140,"oltre":"58%","schedeInverse":"52%","relazioniPerVoce":2.3,"tracce":"30/30",
 "pagineIuris":180,"dubbiAperti":4,"cancello":{"esito":"verde","errori":0,"avvisi":31},"nota":"…"}
```
