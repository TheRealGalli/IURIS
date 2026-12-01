# Storia del diritto italiano — revisione di qualità, gruppo g04

File rivisti: `u10.json` (unità 9, «Umanesimo, grandi monarchie e Riforma») e `u11.json` (unità 10, «Dottrina, giustizia e
Stato tra Cinque e Seicento»). Lette per intero sintesi, domande, eventi e voci; fatti dubbi controllati sul testo IURIS
(`studio/letture-src/testi/storia-italiano-iuris.txt`, pp. 55–68) e su `lineamenti.txt` / `tempi.txt`.

## Numeri

| | u10 (unità 9) | u11 (unità 10) |
|---|---|---|
| rimandi corretti | 1 | 0 (nessun rimando nei testi per lo studente) |
| domande corrette sul posto | 9 | 9 |
| di cui riscritte | 2 (q009, q027) | 0 |
| domande aggiunte | 6 (q051–q056) | 6 (q058–q063) |
| eventi corretti (data e/o descrizione) | 13 | 12 |
| eventi aggiunti | 1 | 1 |
| domande totali prima → dopo | 50 → 56 | 57 → 63 |
| eventi prima → dopo | 13 → 14 | 12 → 13 |

## Correzioni più importanti

1. **u10-l1, voce `carlo-v`, u10-q009 — Madrid.** La lezione diceva che Carlo V «sceglie Madrid come capitale» e la
   multipla chiedeva «quale capitale scelse la monarchia di Carlo V». Il testo IURIS (p. 57) è impersonale («viene scelta
   una capitale stabile, Madrid»); Madrid diventa sede stabile della corte nel 1561, con Filippo II. Corretti sintesi,
   definizione della voce e domanda (stesso id e tipo); annotato in `noteRedazione`.
2. **u10-l3 — rimando.** «(vedi la lezione sui tribunali e i *consilia*)» → «(vedi l'unità 10, *Dottrina, giustizia e
   Stato tra Cinque e Seicento*)», secondo la numerazione reale.
3. **u10-q027 — doppione.** Era un vero/falso identico nel contenuto a u10-q025 (re protettore della Chiesa francese).
   Riscritto sul conciliarismo (falso istruttivo: il conciliarismo non rafforza il primato del papa). La lezione passa
   così da 3 veri / 1 falso a 2 / 2.
4. **u10-q049 e u11-q056 — ordina.** Voci portate alla forma «Nome (data)» (l'app nasconde la data sulle schede);
   spiegazioni riscritte, non più un semplice elenco di anni.
5. **u11-q027, q040, q042, q051, q052, q054 — multiple.** La risposta giusta era riconoscibile perché molto più lunga o
   più precisa dei distrattori: opzioni rese omogenee per lunghezza e genere (indice della corretta invariato).
6. **Completa.** Varianti accettate aggiunte: u10-q014 («Impero»), u10-q030 («ordinanze»), u10-q045 («Andrea
   Alciato»), u10-q046 («usus modernus»), u11-q015 («sovranita»).
7. **u10, abstract e punti chiave.** Le tracce d'esame dell'unità sono tre, non due (anche gli Stati generali); «polvere
   da sparo» → «armi da fuoco» (coerente con la sintesi già corretta a novembre); «Il loro modello» senza soggetto →
   «Il modello degli umanisti».
8. **Eventi, date precisate (fatti certi):** Prammatica sanzione 7 luglio 1438 (Carlo VII); Atto di supremazia novembre
   1534; Villers-Cotterêts agosto 1539 (Francesco I); pace di Augusta 25 settembre 1555; pace di Vestfalia 24 ottobre
   1648; Cateau-Cambrésis 3 aprile 1559; decreto Tametsi 11 novembre 1563. Carlo V: aggiunta l'elezione imperiale del 1519.
9. **Eventi, descrizioni.** Quasi tutte erano una frase sola che non diceva perché il fatto conta per la materia
   («Ogni principe tedesco sceglie la religione dei sudditi», «Il diritto penale acquista un proprio statuto
   scientifico»): riscritte in 1–2 frasi autonome (che cosa succede + conseguenza giuridica).
10. **Eventi nuovi:** `ev-nascita-di-alciato` (1492, data citata in sintesi, memoria e traccia d'esame) e
    `ev-leges-novae-genova` (1576, citate in sintesi e memoria accanto alle Reformationes novae del 1528).

Domande nuove (copertura): u10-q051 (critica umanistica al *Corpus iuris*), q052 (debolezza dell'Impero), q053
(Vestfalia), q054 (culto pubblico/privato), q055 (Alciato e i *consilia*, traccia d'esame), q056 (*Parerga*); u11-q058
(Vitoria e il diritto internazionale), q059 (tribunale supremo e precedente), q060 (interinazione), q061 (Tametsi,
falso), q062 (Europa del Seicento), q063 (poteri di viceré e governatori).

## Dubbi rimasti (non toccati)

- u10-l2: i due capoversi su Enrico VIII dicono in parte la stessa cosa (rafforzamento della corona, fede anglicana come
  fattore di coesione). È una ripetizione di stile, non un errore: lasciata per non alterare la lunghezza.
- u11-l3, tabella dei domini: «Napoletano e Sicilia — Constitutiones di Melfi (1231)» segue gli appunti; va bene come
  quadro d'insieme, ma è una semplificazione (accanto c'erano prammatiche e capitoli). Non modificato.
- u11: la disputa di Valladolid (1550–1551) tra Sepúlveda e Las Casas sarebbe un evento utile per la traccia d'esame 18,
  ma gli appunti non la nominano: non aggiunta. Se il coordinatore vuole, è un fatto certo.
- u11, condanna tridentina del duello: resta senza data propria (già segnalato in `noteRedazione`: 1563 / 1573 negli appunti).
- `ev-nascita-di-alciato` ha `tipo: "altro"` (tra gli eventi della materia non c'è un tipo per le persone).

## Difetti visti in file che non potevo toccare

- `studio/letture-src/testi/storia-italiano-iuris.txt`, p. 57: «Viene scelta una capitale stabile, Madrid» subito dopo
  Carlo V: lascia intendere che sia una sua scelta. Basterebbe «(con Filippo II, 1561)».
- `glossario.json`, `oltre-*.json`: nessuna occorrenza di «Madrid come capitale» (controllato con grep); se la voce
  `carlo-v` è ridefinita altrove dal sync, verificare che non reintroduca la frase.

## Conferme

- `validate-content.mjs`: `u10.json` 0 errori, 0 avvisi; `u11.json` 0 errori, 0 avvisi (come prima).
- Id: tutti gli id di lezioni, domande, voci ed eventi presenti in `id-prima.json` e in HEAD sono ancora nei due file
  (controllo con script); nessun id tolto o cambiato; nessuna domanda ha cambiato `tipo` o `lezione`; `ordine` invariato.
- Lunghezza delle sintesi: u10-l1 686 → 695 parole, u10-l3 675 → 678, le altre invariate.
- Formato dei file invariato (JSON con rientro di 2 spazi, come prima). Nessun altro file toccato.
