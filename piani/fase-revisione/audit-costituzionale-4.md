# Audit schede inverse e quadro — Diritto costituzionale (`costituzionale-4`)

17 novembre 2026. Sono stati toccati solo `Diritto Costituzionale/05 - Contenuti/schede-inverse.json` e `quadro.json`. Unità,
glossario, `oltre-*` e `norme.json` non sono stati modificati.

## Numeri

| Cosa | Risultato |
|---|---|
| Schede inverse lette a mano, una per una, confrontate con la definizione della voce nelle unità | **339 su 339** |
| Schede corrette (testo riscritto, id e concetto invariati) | **12** |
| Schede tolte | 0 |
| Residui redazionali («Martines», «appunti», «manuale», «percorso A-L») | 0 nelle schede e 0 nel quadro (la `nota` del quadro era già stata ripulita dal primo revisore) |
| Schemi del quadro letti (nodi, archi, elenchi, piramide) | 4 su 4, 2 correzioni |
| Validazione | `validateSchedeInverse` restituisce 0 errori, con 339 schede. Tutti i `concetto` del quadro esistono. JSON valido |

## Schede corrette

**Errori di fatto o affermazioni incomplete**
1. `reati-ministeriali`: la scheda diceva «giudicati da un collegio speciale». In realtà li giudica la giurisdizione
   ordinaria, previa autorizzazione della Camera competente; il tribunale dei ministri si occupa solo delle indagini.
2. `scioglimento-del-consiglio-regionale`: mancavano le «gravi violazioni di legge» dell'art. 126. La frase «o sicurezza
   nazionale» era anche sgrammaticata.
3. `rinvio-presidenziale`: «prima di firmarla» è diventato «prima di promulgarla».
4. `ius-sanguinis`: diceva «ovunque nasca» senza limiti. Ora ricorda le condizioni introdotte nel 2025 (d.l. 36/2025,
   conv. l. 74/2025) per chi nasce all'estero con un'altra cittadinanza.
5. `rappresentante-dello-stato`: «indire le elezioni regionali» è stato tolto. Dopo la l. cost. 1/1999 e le leggi elettorali
   regionali, di regola le indice il Presidente della Regione, e il dato non è sicuro (vedi «Dubbi»). Al suo posto c'è la
   segnalazione al Governo delle leggi regionali da impugnare (l. 131/2003, art. 10).
6. `autonomia-finanziaria`: è stata tolta l'attribuzione a Mortati della «pietra angolare», che non ho potuto verificare.

**Schede compatibili con una voce vicina (ambiguità)**
7. `liberta-positive` e `diritti-sociali`: tutte e due descrivevano «diritti a una prestazione» e quindi si confondevano.
   Ora le libertà positive sono il lato attivo delle libertà civili e politiche (esempio dell'art. 49). I diritti sociali
   sono i diritti a prestazioni degli artt. 32–38.
8. `sentenza-manipolativa`: il testo valeva anche per la sentenza additiva. Ora la scheda la presenta come categoria
   generale (riduttive, estensive, sostitutive).
9. `principio-di-uguaglianza`: comprendeva la rimozione degli ostacoli, che è l'eguaglianza sostanziale (un'altra scheda).
   Ora la scheda parla solo dell'art. 3, primo comma.
10. `norme-attuazione-statuti-speciali`: la scheda parlava di «carte delle autonomie differenziate». Così si confondeva
    con l'autonomia differenziata dell'art. 116, terzo comma, ed era poco chiara. Ora nomina le cinque Regioni speciali.

**Risposta suggerita dal testo**
11. `giudice-a-quo`: è stato tolto «portiere», che coincide con l'alias «portiere della Corte».
12. `autonomia-finanziaria`: nella riscrittura è stato tolto anche «art. 119», perché è un alias della voce e il
    validatore lo segnalava.

## Quadro (`quadro.json`)

- **Piramide delle fonti**: le «norme internazionali generalmente riconosciute (art. 10)» stavano in fondo, tra le
  fonti-fatto, sotto i regolamenti, in uno schema ordinato «per gerarchia». È un errore: prevalgono sulle leggi
  ordinarie. Le ho spostate in un riquadro a lato («Diritto internazionale generale»). La nota delle fonti-fatto dice
  ora che la consuetudine vale solo se richiamata dalla legge o dove la legge tace.
- **Diritto UE**: «Regolamenti e direttive prevalgono… il giudice non applica la norma interna» è diventato «Le norme
  europee direttamente efficaci…». Una direttiva senza effetto diretto non porta alla non applicazione.
- Resto controllato senza modifiche: organi e archi (elezione e nomina dei giudici, seduta comune, CSM, delegati
  regionali, cinque senatori a vita), giurisdizioni (artt. 102, 103, 111; giudici tributari l. 130/2022), vie
  d'accesso alla Corte. Tutto è coerente con il diritto vigente a novembre 2026 (riforma della magistratura respinta,
  CSM invariato).

## Giudizio

Nel complesso le schede sono buone: brevi, riconoscibili, quasi sempre fedeli alla definizione delle unità. I difetti
veri erano pochi: un errore di sostanza (reati ministeriali), alcune formule incomplete e quattro coppie di schede
che si potevano confondere. Le schede 271–338 sono state scritte più tardi: sono più generiche ma corrette.

## Dubbi rimasti (fuori dal mio perimetro)

- `rappresentante-dello-stato` (u27): la definizione della voce dice ancora che il prefetto «indice le elezioni
  regionali». Va verificato: per le Regioni ordinarie, dopo il 1999, di regola le indice il Presidente della Giunta.
- `autonomia-finanziaria` (u28): verificare la «pietra angolare» attribuita a Mortati.
- `legge-delegazione-europea` (u03): tra gli alias c'è «legge europea», che per la l. 234/2012 è un atto diverso.
- `sottosegretari-di-stato` e `viceministri`: la scheda dei sottosegretari vale in parte anche per i viceministri, che
  sono sottosegretari con deleghe più ampie. Accettabile, ma da tenere presente.
- `dottrina-pura-del-diritto` (scheda e u01): la teoria è descritta con le norme «intese come comandi», mentre Kelsen
  prende le distanze dall'imperativismo. Non ho toccato la scheda perché segue la voce dell'unità.
