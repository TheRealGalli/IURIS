# Audit di glossario e approfondimenti · Storia del diritto romano (romano-audit, 23 novembre 2026)

Materia: `Diritto Romano /05 - Contenuti/`. Non ho toccato `u16.json` né `oltre-06.json` (in lavorazione da
`romano-integrazione`) e non ho tolto voci dell'età regia. Sui file condivisi ho fatto solo sostituzioni puntuali
(lettura e scrittura immediate, stessa indentazione). Nessun sync, build o commit.

## Numeri

- **Approfondimenti controllati: 342 su 342** (`oltre-01`…`oltre-05`), tutti letti. Tra questi i 25 aggiunti o
  riscritti dal controllo interrotto (`git diff cf8d7b8`, `oltre-03.json`), verificati sui testi di Gaio, Digesto, Livio.
- **Approfondimenti corretti: 31** (errori di fatto o formulazioni sbagliate: 8; frasi con riferimenti redazionali
  «negli appunti…», «gli appunti dicono…», tolte o riscritte: 23 frasi in 20 voci).
- **Approfondimenti aggiunti: 9** (in `oltre-03.json`): `constitutio-antoniniana`, `lex-poetelia-papiria`,
  `lex-canuleia`, `dittatore`, `tribunicia-potestas`, `cursus-honorum`, `lex-falcidia`, `quaestiones-perpetuae`,
  `tetrarchia`. Ogni fatto controllato sulla fonte citata (URL verificati). Copertura: 342 → 351 voci con approfondimento
  (esclusa u16).
- **URL**: 77 controllati uno per uno (stato HTTP e titolo; PDF aperti e cercati per parola chiave). Tolti o sostituiti 4:
  Gutenberg *Etica Nicomachea* (link rotto, sostituito con Perseus), Teca Laurenziana *Pandette* (non verificabile,
  sostituito con la voce Wikipedia *Littera Florentina*), PDF UCL 144434 per il Codice Ermogeniano (contenuto non
  verificabile, tolto), pagina Bentham Project UCL (non verificabile, tolta; resta UCL Special Collections). Verificati con
  ricerca anche i link bloccati da Cloudflare (Projet Volterra, Walters 48.1455, UCL 1369843, DOI di Schulz via Crossref,
  BnF Gény e Doneau). Nessun link a `therealgalli.github.io/IURIS/originali/` presente.
- **Schede inverse: 272 controllate** (262 + quelle dell'età regia aggiunte nel frattempo, lette ma lasciate a
  `romano-integrazione`); **13 corrette**.
- **Glossario** (`glossario.json`, 70 voci): premesse e date controllate, nessun errore trovato; tolta la voce `goethe`.
- **Voci delle unità**: scansione automatica di tutte le 596 definizioni (date senza era, messaggi redazionali, lunghezza,
  alias doppi, collegamenti rotti o con testo incoerente); letti per intero i casi segnalati.

## Pulizia del glossario (voci tolte)

| Voce | Motivo |
|---|---|
| `goethe` | Personaggio notissimo citato solo per un'immagine (l'«anatra» del diritto romano): cultura generale. La domanda u13-q025 sull'immagine resta, collegata a `tradizione-romanistica`; il nodo della mappa resta senza collegamento. |
| `cartagine` | Luogo di cultura generale, citato come contorno del primo trattato. Restano `trattato-romano-cartaginese` e `guerre-puniche`. |

Tolte da unità (concetti, lezioni, relazioni, eventi, domande, mappa), `glossario.json`, `oltre-05.json` e dal glossario
dei testi `studio/letture-src/glossario-diritto-romano.json` (525 → 522 voci, contando anche `lex-iulia-iudiciorum-privatorum`
rimasta senza etichette). Etichette fuorvianti tolte da quel file: «Cato» (collegava il *Cato maior* di Cicerone),
«Rufo» (Rutilio Rufo), «Varo», «diritti civili» (→ ius civile), «legge naturale» (→ vera lex), «Di oratori» (collegava
«di oratori e giuristi»), «Lex Iulia» (collegava anche la *lex Iulia* sui processi pubblici).

Voci di confine **tenute**: `plauto` (fonte atecnica discussa nel corso), `guerre-puniche`, `tempio-di-cerere`,
`arti-liberali`, `aristotele`, `lucio-verazio` (aneddoto di Gellio spesso chiesto), `codice-di-hammurabi`, `lipit-istar`,
`solone`, `max-weber`, `jeremy-bentham` e gli altri studiosi moderni (il corso ne discute le tesi).

## Errori di fatto trovati e corretti

1. `oltre-03` *diocleziano*: persecuzione «303–304» → dal 303, in Oriente fino al 311.
2. `oltre-03` *locatio-conductio*: esempio «uso contro uso» attribuito a Gaio senza riscontro nelle Istituzioni → tolto,
   resta il caso della *merces* rimessa a un terzo (Gai. 3.143).
3. `oltre-03` *edicta*: frase errata sul Teodosiano («le uniche raccolte, insieme alle costituzioni generali») riscritta.
4. `oltre-04` *costantino*: «(non nel 336)», correzione redazionale visibile, tolta.
5. `oltre-05` *edictum-theoderici*, *consultatio*, *basilici*: frasi che correggevano date degli appunti («870», «poco
   prima della metà del V secolo») o banalità («non una chiesa») riscritte; *Basilici* spiegato da *basileús*.
6. `oltre-01` *senatus-consulta*: «dell'discorso» → «del discorso»; *anarchia-militare*: grafia «Severo Alessandro».
7. `oltre-02` *canuleio*: tolta la frase «non da una figura femminile chiamata Canuleia».
8. Schede inverse: *polibio* («poco più di mezzo secolo» → «meno di cinquantatré anni», Polibio I 1);
   *constitutio-antoniniana* (non «a tutto l'impero» ma ai liberi, esclusi i *dediticii*); *mancipatio-familiae* (non
   «prima forma testamentaria», in contrasto con l'approfondimento); *intercessio* e *collegialita* (non «unanimità»:
   ciascun magistrato agisce, il collega può opporre il veto); *ius-respondendi* (non «sigillo imperiale»);
   *processo-formulare* (non «nato nel 242 a.C.», origine graduale); *comizi-centuriati* (tolto il riconoscimento come
   somma assemblea attribuito alle leggi Licinie Sestie); *diairesis* (non «usata per primo da Manio Manilio»);
   *corpus-iuris-civilis* (nome affermatosi con l'edizione di Gotofredo, 1583); *bona-fides* («di origine greca» →
   accostata alla *pistis*); *provocatio* («secondo la tradizione» per il 509); *lex-romana-visigothorum* («anche» per
   l'intesa con la Chiesa).
9. Unità: in `u05` «*vir bonus*» era collegato a `iudex` → `vir-bonus`; in `u03` tre «conventio in [[manus|manum]]» →
   `conventio-in-manum`; in `u01` breve di `ius-commune` senza era («XII–XIII sec.» → «d.C.»); in `u06` alias
   «giureconsulto» doppio tra `giuristi` e `iuris-consultus` (tolto da `giuristi`); `lex-hortensia` (u02) e `proculiani`
   (u08) portate sopra le 60 parole.

Le 25 voci aggiunte dal controllo interrotto sono risultate corrette (passi di Gaio, Digesto, Livio, Gellio, Polibio e
Sallustio riscontrati); corrette solo le tre del punto 1–3 e un URL.

## Coerenza con `riporto-romano.md`

Controllati negli approfondimenti, schede e glossario: Hortensia 287 (286 solo come variante), *lex de imperio Vespasiani*
oggi ai Musei Capitolini, Marco Aurelio «ultimo degli Antonini scelti per adozione», Papiniano con Paolo e Ulpiano come
assessori, Servio autore di molti libri, Epitome Gai distinta dai frammenti di Autun, *Authenticum* 535–556,
«Severo Alessandro». Nessuna contraddizione residua.

## Giudizio

Gli approfondimenti più recenti (oltre-03, oltre-05 in parte) sono precisi e ricchi di fonti. Quelli di oltre-01, 02 e 04
sono corretti nei fatti ma scritti in tono molto cauto e ripetitivo («non bisogna…», «all'esame conviene…»): aggiungono
poco a uno studente del primo anno e meriterebbero una riscrittura con fatti concreti (come fatto per privato). Non li
ho riscritti in blocco: ho corretto gli errori e tolto i riferimenti agli appunti.

## Dubbi e cose lasciate

- Testo dell'Originale (`romano-iuris.txt`): scrive «legge Petilia» per la *lex Poetelia Papiria*; da correggere
  quando si rigenera l'Originale (fuori dal mio perimetro).
- Glossario dei testi: l'etichetta «rex sacrorum» punta ancora a `ordini-sacerdotali`, mentre u16 introduce la voce
  `rex-sacrorum`: da spostare insieme alle etichette dell'età regia.
- `u09.json`: avviso «pagine 153–154 non coperte da nessuna lezione» (non dipende da queste modifiche).
- `u08` q. 047/spiegazione: «la data oscilla tra il 287 e il 286 a.C.» (riporto: accettare entrambe; lasciato).
- Approfondimenti ancora mancanti per voci di rilievo: `annualita`, `collegialita`, `intercessio`, `possesso`,
  `mandatum`, `codicilli`, `obligatio-naturalis`, `in-bonis-habere`, `legibus-solutus`, `imperium-proconsulare-maius`.
- Validazione: tutte le unità e tutti gli `oltre-*` a 0 errori; JSON validi.
