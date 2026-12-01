# Revisione di qualità — Filosofia del Diritto, gruppo g09 (u14.json)

Unità 14, «Diritto e giustizia in Cotta: regola, diritto naturale, temporalità» (pp. 151–161). Unico file toccato: `u14.json`.

## Numeri

| Voce | Numero |
|---|---|
| Rimandi corretti (A) | 8 |
| Domande corrette sul posto (B) | 17 (13 multiple riequilibrate, 2 vero/falso riscritti perché doppioni, 1 completa, 1 abbina) |
| Domande aggiunte | 9 (u14-q088 … u14-q096; da 86 a 95) |
| Eventi corretti (C) | 1 |
| Eventi aggiunti | 1 |
| Ritocchi di chiarezza (D) | 4 |

## Correzioni più importanti

1. **Rimandi a pagine che non esistono più** (sintesi di l1, l2, l3): «La prima riga di p. 20…», «Richiami in fondo alla p. 24», «La replica prosegue a p. 27» erano le pagine del vecchio riassunto di Cotta (oggi pp. 151–161). Ora: rimando esplicito a «unità 13, *Le forme della coesistenza e la funzione del diritto*», titoletto «Tre richiami: Agostino, Aristotele, Platone», «prosegue nella lezione successiva».
2. **«Capitolo X / XI / XII / XIII» nei titoletti** (l1, l3, l4): potevano essere presi per unità (l'unità 10–13 sono altre). Ora il titolo dice il tema e «(Cotta, cap. X)» ecc.; «Si è visto che in tutte le forme coesistenziali…» porta all'unità 13.
3. **«audietur et altera pars» → «audiatur et altera pars»** (forma latina corretta della massima): sintesi e memoria di l2, voce `imparzialita-del-giudizio`, u14-q031 (accetta anche la forma degli appunti), u14-q033. Annotato in `noteRedazione`.
4. **u14-q013** (vero/falso): era la quarta domanda su trascendentale/trascendente (con q002, q007, q014); riscritta sulla legge «creata e non scoperta» in Kelsen, punto senza domande.
5. **u14-q080** (vero/falso): terza domanda sulla simmetria diritto/carità (con q079, q081); riscritta sull'universalità del diritto rispetto alla politica.
6. **Multiple con la risposta giusta riconoscibile perché la più lunga o l'unica con esempi**: u14-q007, q009, q025, q026, q041, q042, q056, q057, q058, q059, q075, q077 (opzioni di lunghezza e genere simili; gli esempi spostati nella spiegazione). u14-q010: tolto il distrattore «il deontico e il valutativo insieme».
7. **Copertura**: nuove domande su regole delinquenziali e ordine del bandito (q088), limiti della giustizia societaria (q089), regola «giusta» e eccezioni (q090), simmetria (q091), legalità formale e vera (q092), tempo che diventa diritto / diritto che diventa tempo (q093), unità interno-esterno (q094), pubblicità in Kant (q095), imperativo categorico (q096).
8. **Eventi**: `ev-zum-ewigen-frieden` aveva titolo diverso da quello dell'unità 7 per lo stesso id («Zum ewigen Frieden (Kant)» → «Kant, Per la pace perpetua») e descrizione con «Gli appunti la richiamano…»; riscritta. Aggiunto `ev-critica-della-ragion-pratica` (1788), l'opera da cui viene la formula dell'imperativo categorico citata in nota, sintesi e memoria.
9. **Rumore redazionale tolto dalle sintesi**: «(gli appunti notano: "non molto chiaro")», «(Negli appunti la frase si interrompe…)», «Gli appunti la segnano come passo da chiarire…» (restano in `noteRedazione`).

10. **Voce `grundwert`**: «Nel capitolo su Kant…» ora rimanda all'unità 7 (*Regole ed eide e ius publicum*); tolta la nota sulle grafie degli appunti.

## Dubbi rimasti

- L'attribuzione dei tre linguaggi (aletico, valutativo, deontico) ad Austin è degli appunti e resta com'è, con «così negli appunti»: non verificata, probabilmente una svista (già segnalata in `noteRedazione`).
- Il formato `data` degli eventi della materia è «1795 d.C.» (in tutte le unità): l'ho mantenuto per coerenza anche nel nuovo evento; se il coordinatore lo uniforma a «1795», va fatto in tutta la materia.
- `noteRedazione` cita ancora le pagine 20–30 del vecchio riassunto: ho aggiunto la corrispondenza (+131) invece di riscrivere la nota.
- `noteRedazione` cita «u14-q086», ma quell'id non c'è nel file né in `id-prima.json` (già assente prima della revisione): la numerazione nuova è partita da q088.

## Difetti visti in file non miei

- `ev-zum-ewigen-frieden` è definito sia in u07 sia in u14 (stesso fatto in due unità, li unisce il sync): le due descrizioni sono diverse.
- Se `glossario.json` o `schede-inverse.json` riportano la voce `imparzialita-del-giudizio` con «audietur», va allineata ad «audiatur».

## Conferme

- `validate-content.mjs` su `u14.json`: **0 errori, 0 avvisi** (come prima).
- Nessun id tolto o cambiato: 5 lezioni, 86 domande, 33 voci, 1 evento di partenza tutti presenti (controllo con script contro `id-prima.json` e contro la versione in git); nessuna domanda ha cambiato `tipo` o `lezione`; `ordine`, `mappa` e `relazioni` invariati.
