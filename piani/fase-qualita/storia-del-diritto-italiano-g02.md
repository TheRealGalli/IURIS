# Revisione di qualità — Storia del diritto italiano, gruppo 02 (u04, u05)

Revisione A–D del brief su `u04.json` (unità 4, il feudo e la lotta per le investiture) e `u05.json` (unità 5,
Comuni, Irnerio, glossatori). Letti per intero sintesi, domande ed eventi; confrontati con `fonte.txt` pp. 19–36
e, per i punti integrati, con `tempi.txt`.

## Numeri

| | u04 (unità 4) | u05 (unità 5) |
|---|---|---|
| Rimandi interni corretti | 0 (nessun rimando a unità, capitoli o lezioni) | 0 |
| Domande corrette o riscritte | 17 | 12 |
| Domande aggiunte | 4 (q065–q068) | 6 (q054–q059) |
| Eventi corretti | 11 su 11 | 12 su 12 |
| Eventi aggiunti | 0 | 0 |
| Domande totali prima → dopo | 64 → 68 | 53 → 59 |

## Correzioni più importanti

**u04**
- **Fatto corretto**: nel 1084 Enrico IV non «fa eleggere» un antipapa: Clemente III era stato eletto nel 1080
  (sinodo di Bressanone) e nel 1084 fu insediato a Roma, dove incoronò Enrico. Corretti sintesi di `u04-l3`, voce
  `enrico-iv`, `u04-q035`, evento `ev-enrico-iv-roma`; annotato in `noteRedazione`.
- `u04-q061` (ordina): voci nella forma «Nome (data)»; spiegazione riscritta (prima era solo un elenco di anni).
- `u04-q040`: la risposta giusta era riconoscibile (unico nome proprio completo, un distrattore inverosimile):
  ora quattro persone reali dello stesso genere.
- `u04-q034`: «si abbandonava la vecchia elezione canonica» → elezione affidata a clero e popolo di Roma.
- `u04-q014`: tolta la spiegazione «Data certa aggiunta dalla redazione» (messaggio interno); `u04-q002`, `q026`,
  `q028`: tolti «il testo ricorda / precisa / considera».
- Multiple: la risposta giusta era in seconda posizione in 10 casi su 13; posizioni variate (`q007`, `q008`, `q024`,
  `q025`, `q039`, `q051`, `q060`) e distrattori di `q060` portati alla lunghezza della risposta.
- `u04-q064` (abbina): aggiunta la coppia «Bannum».
- Nuove: `q065` successione more Francorum / more Langobardorum, `q066` Verdun 843, `q067` territorialità del
  diritto, `q068` investitura temporale a Worms (punti della sintesi senza domande).
- Eventi: tutti avevano `pagine` [19, 28] (l'intera unità) → pagina esatta; descrizioni riscritte per dire perché
  il fatto conta; date precisate dove certe (Ottone I 2 febbraio 962, Edictum de beneficiis 28 maggio 1037, Worms
  23 settembre 1122, ecc.).

**u05**
- `u05-q051` (ordina): voci nella forma «Nome (data)», spiegazione riscritta.
- `u05-q014`: flashcard con due domande slegate (diritto scritto + Barbarossa) → ora solo il diritto scritto; il
  Barbarossa ha la sua domanda (`u05-q054`), così la voce `federico-i-barbarossa` resta coperta.
- `u05-q008` e `u05-q025`: la risposta giusta era molto più lunga e precisa dei distrattori; riscritti i distrattori
  e variate le posizioni (anche `q007`, `q009`).
- `u05-q030` (completa): «La dieta di Roncaglia si tenne nel …» senza contesto → frase che determina la data.
- `u05-q053` (abbina): da 4 a 6 coppie (Digestum infortiatum, Codex).
- `u05-q039`: tolto «ricorda il testo»; `q042`, `q043`, `q031`: ritocchi di lingua.
- Nuove: `q054` Barbarossa, `q055` il Comune nasce in Italia, `q056` placito di Marturi, `q057` Codex e Volumen,
  `q058` quaestiones legitimae / de facto, `q059` valore delle glosse.
- Eventi: `pagine` esatte al posto di [29, 36]; descrizioni riscritte; date precisate (Marturi marzo 1076,
  Federico I marzo 1152, Roncaglia novembre 1158).

## Dubbi rimasti (non toccati)

- **1468, «prima edizione a stampa della Glossa»** (evento `ev-glossa-a-stampa`, `u05-q047`): così `tempi.txt`;
  l'edizione del 1468 è quella delle Institutiones con la glossa (Magonza). Lasciato com'è, da verificare.
- **Milano, Comune «dal 1130»**: è la data degli appunti; i consoli milanesi sono attestati anche prima.
- **Poitiers 732**: data tradizionale (ottobre 732); lasciata, segnalata in `noteRedazione`.
- **Piacentino «allievo di Martino»** e Rogerio «allievo di Bulgaro»: seguono la fonte; non verificato altrove.
- **Bologna 1116**: il privilegio di Enrico V è del maggio 1116; ho lasciato solo l'anno.

## Difetti visti fuori dai miei file

- Stesso evento in due unità (stesso id, quindi il sync li unisce, ma descrizioni e pagine possono divergere):
  `ev-trattato-di-verdun` (u02 e u04), `ev-battaglia-di-poitiers` e `ev-ottone-i` (u03 e u04),
  `ev-dieta-di-roncaglia` (u05 e u07). Conviene allineare le descrizioni a quelle riviste qui.
- La voce `pillio-da-medicina` è collegata nella sintesi di `u04-l2` ma definita solo in u05 (nessun errore del
  validatore; solo una nota).
- I file `fonte.txt`, `tempi.txt` e `pene-vidari-medievale-moderna.txt` contengono byte nulli: `grep` li tratta
  come binari (serve `grep -a` o una copia ripulita).

## Chiusura

- `validate-content`: `u04.json` 0 errori, 0 avvisi; `u05.json` 0 errori, 0 avvisi.
- Id: tutti gli id di lezioni, domande, voci ed eventi dei due file elencati in `id-prima.json` sono presenti;
  nessun id tolto o cambiato, nessun `tipo` o `lezione` di domanda cambiato; sintesi di lunghezza invariata.
- Non toccati: `ordine`, glossario, oltre, schede inverse, esame, altri `uNN.json`. Niente sync, build o git.
