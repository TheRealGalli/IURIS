# Revisione di qualità — Filosofia del Diritto SSG, gruppo g03 (u05, u06)

Data: 1 dicembre 2026. File toccati: `u05.json`, `u06.json` (più questo resoconto).

## Numeri

| Unità | Rimandi corretti | Domande corrette sul posto | di cui riscritte (doppioni) | Domande aggiunte | Eventi corretti | Eventi aggiunti |
|---|---|---|---|---|---|---|
| unità 5 (u05) | 0 (nessun rimando presente) | 30 | 3 | 3 (q073–q075) | 2 | 1 |
| unità 6 (u06) | 4 | 17 | 0 | 1 (q058) | 4 | 0 |
| **Totale** | **4** | **47** | **3** | **4** | **6** | **1** |

Domande: 72 → 75 (u05), 57 → 58 (u06). Lunghezza delle sintesi invariata (u06: +4 parole).
«Corrette» comprende anche le domande a cui è stato solo aggiunto il campo `concetti` mancante (11 in u05, 7 in u06)
e le varianti accettate nelle `completa`.

## Correzioni più importanti

**u05 — Antigone e Porzia**
- `u05-q058` (flashcard): era un doppione di q001 + q002 (ius publicum e differenza da Radbruch). Ora chiede le due
  condizioni a priori della promessa (struttura/funzione, essenza/esistenza), punto della lezione senza domande.
  La voce `pubblicizzabilita`, che aveva solo questa domanda, è ora tra i concetti di q001.
- `u05-q064` (flashcard): doppione di q030 sulla lacuna. Ora: perché in un sistema dinamico ci sono lacune.
- `u05-q044` (flashcard): terza flashcard sullo stesso punto (Porzia dentro il diritto positivo, come q020 e q021).
  Ora chiede la trama del *Mercante di Venezia* (patto Antonio–Shylock), così anche le voci `il-mercante-di-venezia`
  e `william-shakespeare` hanno una domanda.
- `u05-q050` (multipla): distrattori fuori tema («Quella di Porzia sul patto», «Kelsen sulla delegazione») e risposta
  giusta riconoscibile perché la più corta. Ora le quattro opzioni sono i quattro interpreti di Antigone.
- `u05-q006, q015, q034, q035, q053, q059, q066, q069, q072` (multipla): la risposta giusta era nettamente la più
  lunga o la più precisa; opzioni riequilibrate, spiegazioni completate dove erano di una riga.
- `u05-q071`: la domanda («Che cosa si critica…») non reggeva la risposta («Perché…»); riformulata.
- `u05-q040` (abbina): la consegna parlava solo della sala d'aspetto ma una coppia è il patto macabro; consegna corretta.
- `u05-q036`: spiegazione «È una sciocchezza» sostituita da una spiegazione vera.
- Nuove: `u05-q073` (positivismo inclusivo, senza domande), `u05-q074` (vero/falso sull'argomento di Porzia: norme
  scritte, non legge naturale), `u05-q075` (ratio della norma: la voce non aveva domande).
- Lezione `u05-l4`: c'era una chiave spuria `"memoria.0.dettaglio"` accanto a `memoria` (un'Edit andata storta in
  novembre): il testo completo sull'art. 12 preleggi è stato messo in `memoria[0].dettaglio` e la chiave tolta.
- Evento nuovo `ev-lacan-etica-della-psicoanalisi` (1959–1960), data già verificata in `noteRedazione`.
  Descrizioni di `ev-antigone-e-porzia` e `ev-eta-dei-diritti` ampliate (che cosa è successo e perché conta).

**u06 — Austin e Carcaterra**
- Titolo del libro di Austin uniformato in «Come fare cose con le parole» (titolo dell'edizione italiana, già usato
  nella sintesi e nella nota): abstract, punti chiave, memoria, traccia di q010, titolo dell'evento, nome della voce
  `come-fare-cose-con-parole` (id invariato).
- Rimandi: «come mostrerà più avanti Searle» → aggiunto «(unità 12 e 13)»; voce `john-searle` «nelle unità
  successive» → «nelle unità 12 e 13»; «lezione successiva» ora nomina la lezione (*Retiche e tetiche*); «la domanda
  della lezione precedente» → «rimasta aperta nella lezione su Austin». Tolto dalla sintesi l'inciso redazionale
  «(le pagine 58–62 non contengono testo)».
- `u06-q053` (multipla): attribuiva alla «lettura critica di Carcaterra» una tesi che è del corso; ora «secondo il
  corso, la vera prescrittività».
- `u06-q036` (multipla): la risposta giusta diceva «atto ed effetti», la sintesi dice «atto (oggetto) e fine»; allineata.
- `u06-q006, q016, q018, q028, q045` (multipla): opzioni riequilibrate (la giusta era la più lunga).
- Nuova `u06-q058`: perché Austin parla di «enunciazioni» e non di «proposizioni».
- Le voci `john-searle` e `come-fare-cose-con-parole` non avevano domande: aggiunte ai concetti di q044 e q004.
- Eventi: quattro descrizioni ampliate; titolo «Legge 194 sull'interruzione di gravidanza». Date invariate.

## Dubbi rimasti

- u06-l3: «la distinzione tra i tipi di regole sarà ripresa più avanti». Gli appunti (p. 68) dicono solo «vedremo»;
  potrebbe essere Hart (unità 11) o Searle (unità 13). Lasciato senza numero.
- u06-l2 e voce `enunciazioni-retiche-e-tetiche`: «nella seconda parte del corso, sul libro di Incampo» senza
  numero di unità (18–20): non ho verificato in quale delle tre; lasciato com'è.
- u05: non ho aggiunto eventi per l'*Antigone* (442 a.C. è data tradizionale) e per il *Mercante di Venezia*
  (1596–1598 circa): le date non sono negli appunti e non sono certe. Se si vogliono in cronologia, vanno con «circa».
- u06, vero/falso `u06-q041` («la lettura a contrario è inutile…») è un falso un po' debole; lasciato.
- u06-l1 ha i due avvisi di sempre del validatore (9 pagine di cui 5 vuote nel PDF): non toccati.

## Difetti visti fuori dai miei file

- Il titolo «Come fare cose con parole» (senza articolo) può comparire in altre unità o in `oltre-*.json`: da
  uniformare a «Come fare cose con le parole» (in `glossario.json` la premessa cita solo il titolo inglese: va bene).

## Chiusura

- `validate-content`: u05 0 errori, 0 avvisi; u06 0 errori, 2 avvisi (quelli che c'erano già).
- Id: tutti gli id di `id-prima.json` con prefisso `u05-`/`u06-` (4 + 3 lezioni, 72 + 57 domande) sono presenti;
  voci ed eventi dei due file identici a prima più i nuovi. Nessun id tolto o cambiato, nessun `tipo` o `lezione`
  di domanda cambiato, nessun id nuovo già usato altrove nella materia.
