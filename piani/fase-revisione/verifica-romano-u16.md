# Verifica indipendente · Romano u16 «Le origini: l'età regia e l'ordinamento della città» (revisore `romano-u16`)

Data: 17 novembre 2026. Su indicazione del coordinatore, a metà lavoro, tutti i file di u16 sono stati spostati in
`piani/fase-revisione/in-attesa/`: le correzioni stanno lì. **Non ho modificato nessun file condiviso** (`u01`–`u15`,
`glossario.json`, `esame.json`, `schede-inverse.json`) e non ho creato file in `05 - Contenuti/`.

## File

| File (in `piani/fase-revisione/in-attesa/`) | Stato |
|---|---|
| `u16.json` | corretto e ampliato; 84 domande (81 + 3 nuove). Validato in una copia di `05 - Contenuti` nella scratchpad: **0 errori, 0 avvisi** |
| `romano-eta-regia.txt` | corretto e ampliato come la sintesi; nessun `[[…]]` |
| `oltre-06.json` | **nuovo**: le 7 voci «oltre» proposte, verificate e corrette. Validato con le altre unità: 0 errori, 0 avvisi. Da copiare in `05 - Contenuti/` |
| `romano-eta-regia-glossario.json` | 13 voci verificate, giuste così; nessuna già nel glossario. Da inserire in ordine alfabetico |
| `u16-raccordi.json` | sostituzioni esatte da applicare a `u01`, `u02-l3` ed `esame.json` (`esame-starace-03` + `u16-l4` e tre concetti; provato in copia: `esame.json` 0 errori) |

## Fonti consultate davvero

Livio I (The Latin Library: cap. 17, 36, 42–43), Dionigi IV 15–21 (LacusCurtius), Cicerone *De re publica* II 25–40
(The Latin Library), Wikipedia it. «Re di Roma» (date dei regni) e «Lapis niger» (scoperta del 10 gennaio 1899,
iscrizione del 575–550 a.C. circa, *RECEI*, *KALATOREM*, bustrofedica). Tutti gli URL citati in `oltre-06.json`
rispondono (HTTP 200). Da conoscenza consolidata, non riletti in rete: Livio II 21, 32–33, 58; III 30, 55; VI 5;
VIII 12; X 6; Gellio VI 13 e X 28.

## Esito del controllo dei fatti

L'unità è **solida**: tutti i numeri richiesti tornano con le fonti — sette re e date convenzionali (uguali a
Wikipedia), 3 tribù / 30 curie / 100 *patres* (+100 Prisco, 300 Bruto), interrex di 5 giorni a decurie (Livio I 17),
classi di Livio I 43 (100.000 / 75.000 / 50.000 / 25.000 / 11.000 assi; 80 / 20 / 20 / 20 / 30 centurie; armi
*galea, clipeus, ocreae, lorica, hasta, gladius*; *scutum* senza corazza; senza schinieri; *hasta* e *verutum*; fionde e
pietre), 2 *fabri* con la I e 2 suonatori con la V (Livio), 1 centuria esente, 12 + 6 centurie equestri, 10.000 assi
per il cavallo, 193 = 18 + 170 + 5, maggioranza 97, Dionigi (mine 100/75/50/25/12½, *fabri* con la II, suonatori con
la IV, anziani oltre 45, 26/31 tribù rustiche per Fabio/Vennonio, Catone senza numero), Cicerone (89 + 8 su 104
restanti, proletarii fino a 1.500 assi), 21 tribù nel 495, 25 nel 387, 35 nel 241, tribuni 2 (+3) / 5 nel 471
(Pisone) / 10 nel 457, Ogulnio (4→8 pontefici, 4→9 auguri; 4 e 5 plebei). Nessuna data o nome inventato.

### Errori o imprecisioni corretti (in `u16.json` e nel testo)

1. **Tarquinio Prisco e il tempio capitolino** (tabella dei re): «tempio di Giove Capitolino» tra le opere di Prisco →
   «avvio del tempio» (Prisco lo vota e ne getta le fondamenta, il Superbo lo completa: Livio I 38 e 53–55).
2. **Catone nel *De re publica***: «l'idea che Cicerone fa esprimere a Catone» → è Scipione che riferisce il detto di
   Catone (rep. II 1–2).
3. **Cicerone, rep. II 40**: «nell'unica centuria dei più poveri c'erano più cittadini…» — Cicerone dice «in una sola
   delle 96 centurie [inferiori]» senza nominarla. Riscritto «in una sola delle centurie inferiori (si pensa a quella dei
   più poveri)» in sintesi, testo e voci `centuria`, `capite-censi`.
4. **Dionigi sull'ultima centuria**: «non era quasi mai chiamata» → più preciso: vota solo se le altre 192 si dividono
   esattamente a metà (Dionigi IV 20).
5. **Armi in Dionigi**: la IV classe ha scudo, spada **e lancia**; aggiunta la riga della V classe (giavellotti e
   fionde) nella tabella delle divergenze e in `u16-q039`.
6. `u16-q048` (aperta): il conto «4 centurie senza armi» + «una centuria di capite censi» era giusto ma diverso dalla
   sintesi: uniformato a «5 senza armi (2 fabri, 2 suonatori, 1 capite censi)».

### Aggiunte (qualità didattica, con fonte)

- **«Perché una riforma»** (l3, p. 243): Livio I 42 (carichi di guerra e pace ripartiti non più a testa ma secondo il
  patrimonio) + le tre ragioni ricostruite (militare, sociale, politica), dichiarate come ricostruzione.
- **«Dai comizi curiati ai comizi centuriati»** (l4, p. 245): tabella di confronto (chi ne fa parte, unità di voto,
  esercito, luogo — Campo Marzio fuori del *pomerium* —, chi decide, funzioni residue).
- **Vedove**: 2.000 assi l'anno per i cavalli (Livio I 43).
- **Tappe del pareggiamento**: le *leges Valeriae Horatiae* includono per Livio (III 55) anche la clausola sui
  plebisciti; aggiunta la **lex Publilia Philonis (339 a.C.)** (Livio VIII 12: plebisciti per tutti, *auctoritas*
  preventiva dei *patres*, un censore plebeo) e la frase sulle **tre leggi** (449, 339, 287) con la parificazione
  definitiva legata alla *lex Hortensia*.
- Testo per gli Originali, p. 239: le tre centurie romulee come nucleo dei *sex suffragia*; p. 249: formula di Livio
  III 55 (sacro a Giove, beni venduti presso il tempio di Cerere, Libero e Libera).
- Tre domande nuove: `u16-q082` (perché la riforma), `u16-q083` (curiati → centuriati), `u16-q084` (le tre leggi sui
  plebisciti).
- `noteRedazione` aggiornata con fonti e correzioni.

Pagine del testo ora 411–574 parole; p. 243 (574) e p. 245 (556) un po' sopra le 550: si possono lasciare (contenuto
utile) o spostare il paragrafo «Dalla cifra all'armatura» se serve. Ogni lezione comincia con un titolo in cima alla
sua prima pagina (236 con il `##` del capitolo, come le altre parti di `romano-iuris.txt`). Numeri di pagina e
divisione in lezioni invariati.

### Divergenze tra le fonti (presentate esplicitamente, giuste)

Censo della V classe 11.000 (Livio) / 12.500 (Dionigi); posto di *fabri* e suonatori; armi della IV e V classe; età
dei *seniores* 46 (Gellio) / 45 (Dionigi); Cicerone con prima classe di 70 (ordinamento riformato, data discussa);
tribuni 2+3 o 2, 5 nel 471 per Pisone, 10 nel 457; Monte Sacro / Aventino (Pisone); tribù rustiche 26 / 31; date dei
regni con oscillazioni di un anno. Tradizione e ricostruzione sono sempre distinte.

### Domande, voci, eventi

- 81 domande controllate tutte: risposte giuste e uniche, distrattori sbagliati, `pagine` coerenti con il testo.
  Corrette solo `q039` e `q048` (sopra).
- Le 9 voci ridefinite (eta-regia, servio-tullio, comizi-curiati, comizi-centuriati, equites, lex-curiata-de-imperio,
  patrizi, plebe, tribuno-della-plebe) non contraddicono le altre unità né `oltre-01/02`.
- 18 eventi: anni negativi, date tradizionali dichiarate (`approssimato`), nessun doppione con gli eventi delle altre
  unità (ho confrontato id e anni: `ev-eta-regia` e `ev-repubblica-alta` di u01 sono periodi, non gli stessi fatti).

## `oltre-06.json`: correzioni rispetto alla proposta

- `ordinamento-centuriato`: tolto il collegamento `ordinamento-centuriato → esercito-oplitico` di tipo `evolve-in`
  (direzione rovesciata, e doppione di `esercito-oplitico → ordinamento-centuriato` già in u16); «come mostrano Livio
  (I 43) e Cicerone» → «come lasciano intendere…» con che cosa dice ciascuno (Livio I 43 non parla di 70 centurie né di
  *praerogativa*); aggiunto «Gellio (VI 13)».
- `esercito-oplitico`: etimologia resa prudente (*hopla*, le armi; *hoplon* anche lo scudo).
- `lex-sacrata`: cita Livio III 55 ma linkava solo il libro II: aggiunto l'URL del libro III.
- Il resto (Romolo, lapis niger con la data 10 gennaio 1899, lex curiata e *De lege agraria* II 26–31, interregno e
  Pompeo console senza collega nel 52 a.C.) è corretto.

## Punti delle altre unità e del testo IURIS da correggere (non toccati)

1. **`u02-l3` e `romano-iuris.txt` p. 14**: i 18 centurie di cavalieri «in gran parte patrizi, composte da chi si era
   arricchito con i commerci» (anche voce `equites` di u02: «quasi interamente patrizia») mescolano i cavalieri
   serviani con il ceto equestre della tarda Repubblica: i cavalieri dell'ordinamento serviano sono i cittadini più
   ricchi e in vista (Livio I 43), patrizi e no.
2. **`romano-iuris.txt` p. 7 / u01**: «nasce il pretore urbano, aperto anche ai plebei» nel 367 — la pretura è aperta
   ai plebei solo dal 337 (Quinto Publilio Filone; coerente con `oltre-01`). Sempre lì: le *leges Liciniae Sextiae* che
   «riconoscono» i comizi centuriati come massima assemblea non sono un dato sicuro (`oltre-01` lo dice già).
3. **`u02-l3`, voce `comizi-tributi` e p. 15**: «all'inizio 4 urbane e 16 rustiche» è una semplificazione (nel 495 le
   tribù sono 21: 4 + 16 gentilizie + Clustumina). u16 lo spiega; in u02 si potrebbe aggiungere «(21 nel 495 a.C.)».
4. **`u01`**: «unità 2» va scritto «capitolo II» quando u16 entra con `ordine` 2 (proposta in `u16-raccordi.json`).
   Con l'ordine attuale (u02 = 2) oggi è ancora giusto.

## Proposta di schede inverse (per `schede-inverse.json`, non toccato)

```json
[
  { "concetto": "interregnum", "definizione": "Periodo tra la morte di un re e la scelta del successore, in cui i senatori tengono il potere a turno per cinque giorni ciascuno e propongono il nuovo re." },
  { "concetto": "tribu-gentilizie", "definizione": "Le tre divisioni più antiche del popolo attribuite a Romolo, fondate sulla stirpe e non sul luogo, con nomi spiegati da Livio con Romolo e Tito Tazio; dieci curie ciascuna." },
  { "concetto": "curie", "definizione": "Le trenta suddivisioni del popolo romano più antico, dieci per ciascuna delle tre tribù di Romolo: gruppi di famiglie con culti comuni e unità di voto dell'assemblea più antica." },
  { "concetto": "ordinamento-centuriato", "definizione": "Ordinamento attribuito a Servio Tullio che distribuisce i cittadini per patrimonio in cinque classi e 193 unità di leva e di voto." },
  { "concetto": "centuria-praerogativa", "definizione": "Nell'assemblea per centurie riformata dopo il 241 a.C., l'unità di voto della prima classe estratta a sorte che vota per prima e orienta le altre." },
  { "concetto": "capite-censi", "definizione": "I cittadini senza patrimonio, registrati nel censo soltanto per la loro persona: una sola centuria, esente dal servizio militare." },
  { "concetto": "tribu-territoriali", "definizione": "Distretti fondati sulla residenza attribuiti a Servio Tullio: quattro urbane e le rustiche, 21 nel 495 a.C. e 35 dal 241 a.C." },
  { "concetto": "lex-sacrata", "definizione": "Giuramento collettivo della plebe del 494 a.C. per cui chi faceva violenza a un tribuno diventava sacro agli dèi e poteva essere ucciso senza colpa." },
  { "concetto": "ius-auxilii", "definizione": "Potere del tribuno della plebe di soccorrere il singolo plebeo interponendosi tra lui e il magistrato." },
  { "concetto": "rex-sacrorum", "definizione": "Sacerdote della Repubblica che conserva il titolo regio e i riti del re cacciato nel 509 a.C., senza alcun potere politico." }
]
```

(Controllate a mano: 30–500 caratteri, nessuna contiene il termine atteso o un suo alias.)

## Giudizio

**Pronta**, con le correzioni fatte: impianto da manuale, numeri esatti, divergenze dichiarate, buon equilibrio tra
tradizione e ricostruzione; ora spiega anche il perché della riforma e il passaggio da curiati a centuriati. Prima di
integrarla: copiare i file di `in-attesa/`, applicare `u16-raccordi.json`, riportare `ordine` 2 (e +1 per u02–u15),
poi sync, build e check.

## Dubbi rimasti

- Data e struttura della riforma dei comizi centuriati del III sec. a.C. (193 o 373 centurie: Mommsen vs Pantagathus):
  u16 dice «ricostruzione corrente» e «discussi», va bene così.
- Lex Poetelia Papiria «≈ 326» (Livio; Varrone 313): u16 la segna come approssimata.
- Non ho riletto in rete Livio II–X e Gellio: i passi usati sono notissimi e coerenti tra loro, ma non verificati
  pagina per pagina in questa sessione.
