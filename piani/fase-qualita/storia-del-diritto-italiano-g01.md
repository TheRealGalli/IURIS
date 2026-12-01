# Revisione di qualità — Storia del diritto italiano, gruppo 01 (u01, u02, u03)

Unità 1 «L'eredità del mondo antico», unità 2 «Dal tardo antico ai regni romano-germanici», unità 3 «Il periodo
germanico: Longobardi, Franchi e Sacro Romano Impero». Lette per intero sintesi, domande ed eventi.

## Numeri

| Unità | Rimandi corretti | Domande corrette | Domande aggiunte | Eventi corretti | Eventi aggiunti |
|---|---|---|---|---|---|
| u01 (unità 1) | 0 | 5 | 4 (q036–q039) | 12 | 1 (`ev-gelasio-i`) |
| u02 (unità 2) | 1 | 7 | 5 (q046–q050) | 8 | 0 |
| u03 (unità 3) | 1 | 10 | 5 (q052–q056) | 13 | 0 |
| Totale | 2 | 22 | 14 | 33 | 1 |

Domande: 131 → 145. Eventi: 34 → 35. Nessuna domanda riscritta da capo: solo correzioni sul posto.

## Correzioni più importanti

1. **u03-l1, sintesi** — «Il capitolo si chiude, idealmente, con la rinascita dell'XI secolo d.C.» poteva essere
   letto come «questa unità»: ora «Il periodo germanico si chiuderà…».
2. **u02, abstract** — «È il capitolo delle domande d'esame…» → «È l'unità delle domande d'esame…».
3. **`ev-ottone-i` (u03)** — la descrizione diceva «il duca di Sassonia è incoronato imperatore»: Ottone I era re di
   Germania dal 936 (lo diceva già la nota di redazione). Corretto.
4. **`ev-guerra-gotica` (u02)** — era collegato alla voce `teodorico`, morto prima della guerra: ora `guerra-gotica`
   ed `esarca`.
5. **Domande «ordina»** (u01-q033, u01-q034, u02-q044, u03-q049) — voci nella forma «Nome (data)», con «d.C.» perché
   l'app riconosca la data e la nasconda fino alla verifica; spiegazioni rese leggibili.
6. **Multiple con la risposta giusta riconoscibile dalla lunghezza** — u02-q022 (pactus), u03-q009 (gastaldo/duca, tolto
   anche il distrattore «sono sinonimi»), u03-q027, u03-q042: distrattori riscritti, indice della corretta invariato.
7. **u01-q029** — il vero/falso sul «libro della legge» era legato alla voce `cesaropapismo`: ora
   `interpretatio-prudentium`.
8. **Spiegazioni vuote o monche** riempite: u01-q031, u02-q013, u02-q042, u03-q015, u03-q031, u03-q047; completate
   u01-q011, u02-q011, u02-q021, u02-q025, u03-q025, u03-q040, u03-q044.
9. **Copertura** — domande nuove sui punti senza quiz: partizione delle età e confusione 313/380 (u01-l1); sacco del 410
   e influsso del Cristianesimo sul diritto (u01-l2); arianesimo dei Goti (u02-l1); contenuto e re della legge salica
   (u02-l2); Poitiers e mancato radicamento del diritto giustinianeo (u02-l3); natura dell'Editto di Rotari e Pavia
   (u03-l1); Leone III Isaurico, da non confondere con papa Leone III (u03-l2); falsità della Donazione e Stefano II
   (u03-l3).
10. **Eventi** — tutti avevano come `pagine` l'intera unità: ora le pagine della lezione che ne parla. Descrizioni
    portate a 1–3 frasi con il perché conta; titoli ritoccati («Consacrazione di Pipino», «Egira e nascita
    dell'Islam», «Iconoclastia di Leone III Isaurico», «Collectio Dionysiana donata a Carlo Magno», «Divisione
    dell'impero», «Cristianesimo religione di Stato»). Nuovo `ev-gelasio-i` (494, lettera ad Anastasio I).

Tutte le correzioni di fatto sono annotate in `noteRedazione` (stringa, forma rispettata).

## Dubbi rimasti (non toccati)

- u03-l1: i duchi cedono al re «circa un quarto» delle terre (così le fonti del corso; Paolo Diacono parla della
  metà). Già segnalato nella nota di redazione, lasciato.
- u03-l2: «Corte a Parigi» per il regno franco è come negli appunti; per i Carolingi è discutibile. Lasciato.
- u01-q016 e voce `episcopalis-audientia`: collocate «nel V secolo d.C.» come negli appunti; l'istituto è riconosciuto
  già da Costantino nel IV secolo d.C. Lasciato.
- `ev-pactus-legis-salicae`: anno 507 approssimato (la redazione si colloca di solito fra 507 e 511); lasciato, con
  la precisazione nella descrizione.
- `ev-gelasio-i`: l'anno 494 è certo ma negli appunti c'è solo «fine V secolo»: annotato.

## Difetti visti fuori dai miei file

- Eventi con lo stesso id in più unità: `ev-battaglia-di-poitiers` e `ev-ottone-i` (u03 e u04),
  `ev-trattato-di-verdun` (u02 e u04). Dopo le mie modifiche le descrizioni di u03/u02 sono diverse da quelle di u04:
  da verificare quale tiene il sync.
- `ev-donazione-di-costantino` sta solo in u10 (Umanesimo), mentre la Donazione è trattata in u03-l3: va bene se
  l'evento è la confutazione di Valla, altrimenti manca il collegamento con l'unità 3.
- `studio/CONTENUTI.md` non dice ancora che le voci delle «ordina» cronologiche vanno scritte «Nome (data)» e che per
  gli anni sotto il 1000 serve «d.C.» (altrimenti `ordina.ts` non riconosce la data).

## Chiusura

`validate-content` su u01, u02, u03: **0 errori, 0 avvisi**. Controllo con script su `id-prima.json`: **nessun id
tolto o cambiato** (lezioni, domande, voci, eventi), nessun `tipo` né `lezione` di domanda modificato. Nessun altro
file toccato.
