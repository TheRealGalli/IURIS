# Revisione di qualità — Diritto Romano, gruppo g05

File rivisto: `Diritto Romano /05 - Contenuti/u05.json` (unità 6 per lo studente, «Oltre il formalismo», 12 lezioni).

## Numeri

| Voce | Numero |
|---|---|
| Rimandi interni corretti | 4 |
| Domande corrette sul posto | 11 |
| Domande riscritte da capo | 0 |
| Domande aggiunte | 5 (u05-q189 … u05-q193) |
| Eventi corretti | 13 su 13 (descrizioni; 5 anche nella data, 6 nel titolo) |
| Eventi aggiunti | 0 |
| Ritocchi di chiarezza nelle sintesi | circa 25 |

Domande: da 188 a 193. Parole di sintesi: da 10.587 a 10.460 (−1,2%).

## Correzioni più importanti

1. **Rimandi (A).** In u05-l9 «§ 7 del capitolo sesto» e «cap. 6, § 7» ora portano all'unità 7, «Una professione aristocratica» (lezione sull'editto fragile e persistente). In u05-l3 «ripreso al § 4» è diventato il rimando alla lezione sul pretore e il processo formulare. In u05-l12 «lezione 6» è diventato «in questa unità, la lezione sulla emptio venditio e l'usucapione».
2. **Lex Valeria de provocatione.** La sintesi u05-l2 diceva allo studente «negli appunti 320, probabile refuso»: ora dà la data, 300 a.C., con le altre due leggi Valerie (509 e 449 a.C.). Allineati la voce di memoria e l'evento (`data` era «300 a.C. (negli appunti «320»)»).
3. **Lex Iulia iudiciorum privatorum.** L'evento aveva solo «età augustea»; ora è 17 a.C., come già nella voce, in u05-q095 e in u05-q178. Aggiornata anche la sintesi u05-l7.
4. **Collegamenti sbagliati in u05-l6.** «mancipio dans» apriva la voce `mancipatio-familiae` e «mancipio accipiens» la voce `testamentum-per-aes-et-libram`: tolti i due collegamenti.
5. **Multiple con la risposta giusta riconoscibile dalla lunghezza.** Riequilibrati i distrattori di u05-q007, q008, q039, q097, q141, q156, q170; accorciata la risposta di q053; sostituito un distrattore implausibile in q065. In q008 ho tolto anche il distrattore sugli attacchi dal mare, che Cicerone nel *De re publica* sostiene davvero.
6. **Completa.** Aggiunte le varianti «ricuperatorio» (q160) e «oportere» (q176).
7. **Domande nuove.** q189 (in bonis habere: res mancipi consegnata senza mancipatio), q190 (le actiones in factum entrano nell'editto), q191 (provocatio e imperium domi), q192 (ius commercium contro conubium), q193 (Polibio e la costituzione mista).
8. **Cronologia.** Tutte le descrizioni dicevano solo il fatto in mezza riga: ora dicono anche perché conta. Guerre puniche da «III–II sec. a.C.» a 264–146 a.C.; Lenel da «fine Ottocento» a 1883; editto perpetuo «verso il 130 d.C.» (data tradizionale, detto nella descrizione); primo trattato con Cartagine con la data di Polibio (509 a.C.) nella descrizione. Titoli resi parlanti («Lex Cornelia sull'editto», «Ordine equestre», «Lex Iulia iudiciorum privatorum»). `pagine` del pretore peregrino da [62, 69] a [69, 69].
9. **Note redazionali nelle sintesi.** Tolte dal testo che lo studente legge una quindicina di parentesi del tipo «negli appunti…», «p. 68…», «il passo è corrotto»: sono tutte riportate in `noteRedazione`. L'avviso di u05-l12 sulle formule in ius / in factum è diventato un «Attenzione» utile a chi studia.
10. **Piccoli difetti.** «XVI secolo» e «II secolo» ora con l'era; «Qui bisogna cogliere qui» corretto; nei comizi centuriati «abrogazione delle leggi» reso con «votazione delle leggi».

## Dubbi rimasti (non toccati)

- **Edili curuli e littori** (u05-l2): la sintesi segue gli appunti, ma gli edili curuli di norma non avevano littori. Era già segnalato in `noteRedazione`; serve il manuale.
- **Editto perpetuo, «azioni penali»** (u05-l10 e u05-q136): la frase «le azioni penali che seguono il 31° titolo si trovano dopo il 23°» è oscura già negli appunti. Lasciata com'è.
- **u05-q124 e u05-q127** chiedono entrambe chi stabiliva che una norma dell'editto desse buona prova (una flashcard, una multipla). Tipi diversi, quindi non le ho considerate doppioni.
- **Intestazioni «§ 1.» e «§ 5.»** in u05-l1 e u05-l11: sono i paragrafi del manuale, non rimandi. Lasciate.

## Difetti visti in file non miei

- Nessuno verificato. I difetti dei collegamenti in u05-l6 fanno pensare che le voci `mancipatio-familiae` e `testamentum-per-aes-et-libram` abbiano alias troppo larghi («mancipio dans», «mancipio accipiens») nel glossario o in un'altra unità: da controllare.

## Chiusura

- `validate-content.mjs` su u05.json: **0 errori, 0 avvisi**.
- Nessun id tolto o cambiato: tutti gli id di lezioni (12), domande (188), voci (107) ed eventi (13) presenti prima ci sono ancora; nessuna domanda ha cambiato `tipo` o `lezione`. L'elenco di `id-prima.json` è unico per tutta la materia, quindi il confronto è stato fatto anche con la copia del file presa prima delle modifiche.
