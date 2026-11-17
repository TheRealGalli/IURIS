# Rilettura del testo IURIS di Diritto costituzionale, pp. 57–117

File rivisto: `piani/fase-revisione/lavoro/costituzionale-057-117.txt`. Fonte di riferimento: `martines.txt`, con la stessa
numerazione; seconda fonte: `bin-pitruzzella-258.txt`. Per le correzioni già decise ho seguito i `noteRedazione` delle
unità u06–u13.

## Pagine lette

Ho letto tutte le 61 pagine, dalla 57 alla 117. Ogni pagina l'ho confrontata con la pagina Martines corrispondente.
I capoversi «Nel percorso A-L.» li ho controllati nel merito. Restano invariati:

- le righe `=== pagina N ===`;
- i titoli `##` e `###`, confrontati con l'originale (nessuna differenza);
- l'ordine dei temi.

Per non spostare i segni degli studenti ho corretto dentro i capoversi esistenti. Ho tolto un solo capoverso (p. 103).
Gli elenchi senza riga vuota prima (pp. 89–117) li ho lasciati così: `markdown_blocks` li tratta già come un blocco solo e
si leggono correttamente.

Il testo era già di buona qualità: fedele, completo e aggiornato. Le correzioni sono mirate.

## Correzioni: 32

| Tipo | Numero |
|---|---|
| Esattezza | 11 |
| Forma (note redazionali visibili, doppioni di citazione, impaginazione) | 12 |
| Lingua | 5 |
| Fedeltà | 2 |
| Chiarezza | 1 |
| Coerenza | 1 |

### Esempi «prima → dopo»

1. **p. 59** (art. 139): «la forma repubblicana, che comprende elettività…» → «che **nella lettura più diffusa**
   comprende…». È un'interpretazione della dottrina, non il testo dell'articolo; così è anche coerente con p. 102.
2. **p. 60**: «Un decreto successivo (del 1946)» → «(d.lgs.lgt. 16 marzo 1946, n. 98)».
3. **p. 64**: «Il divieto di estradizione riguarda soltanto lo straniero accusato di reati politici» → «L'art. 10 vieta
   l'estradizione dello straniero per reati politici (l'art. 26 pone lo stesso divieto per il cittadino)…».
4. **p. 64**, aggiornamento sulle revisioni: aggiunta la l. cost. 2/1999 (giusto processo).
5. **p. 65**: «il collegio vota ma non apre un vero dibattito», detto in generale. Ora vale solo per l'elezione: «Quando
   elegge, il collegio… si limita a votare». Nella messa in stato d'accusa il dibattito c'è.
6. **p. 74**: «d.lgs. n. 235/2012 (la cosiddetta legge Severino)» → «(il cosiddetto decreto Severino, attuativo della
   legge n. 190/2012)».
7. **p. 76**: tolta la nota visibile «(non dell'art. 4, talvolta indicato per svista)». Ora: «la lesione del **diritto di
   difesa** (art. 24)».
8. **p. 78**: tolta la nota «(non l'art. 88, che riguarda lo scioglimento delle Camere)» e il doppione «n. 1261/1965
   (spesso citata come l. 1261/65)».
9. **p. 80**: tolta la nota «(da non confondere con il 1791, anno della prima Costituzione scritta francese)».
10. **p. 80**: «la risoluzione esprime orientamenti o impegni del Governo» → «esprime orientamenti o definisce indirizzi
    su temi specifici» (formula del regolamento della Camera).
11. **p. 80**: «i segretari (otto nel testo originario)» → «otto segretari, il cui numero può crescere perché vi siano
    rappresentati tutti i gruppi».
12. **p. 82**: tolta la frase oscura «Una soglia deliberata per il futuro non si applica in anticipo».
13. **p. 88**: «affida alle Camere, e nel loro ambito ai Consigli regionali» → «e nel proprio ambito ai Consigli
    regionali». Il senso era sbagliato.
14. **p. 90**: la distinzione tra iniziativa vincolata e iniziativa riservata ora è attribuita a **Spagna Musso**, come
    nella fonte. Prima l'attribuzione mancava.
15. **p. 95**: il capoverso A-L diceva «Il rinvio non è un giudizio preventivo di costituzionalità» e contraddiceva il
    capoverso precedente («controllo… preventivo»). Ora: «Il rinvio non prende il posto del giudizio di
    costituzionalità: il controllo con effetti giuridici… spetta alla Corte».
16. **p. 98**: tolto «(a cent'anni dallo Statuto albertino del 1848)». Era una zeppa inserita per far comparire il refuso
    «1848» della fonte.
17. **p. 103**: tolto l'esempio inventato delle liste d'attesa nella sanità, che non c'è nella fonte.
18. **p. 107**: «sessione di bilancio… impedisce di inserire nella manovra materie estranee» → «dalla manovra restano
    escluse le norme estranee al suo contenuto proprio, come deleghe, norme ordinamentali o interventi
    microsettoriali».
19. **p. 110**: «comprimere libertà fondamentali: si pensi alla circolazione e al soggiorno o la segretezza della
    corrispondenza» → «come quelle di circolazione e soggiorno o la libertà e segretezza della corrispondenza».
20. **p. 116** (sentenza n. 13/2012): «l'abrogazione totale avrebbe lasciato gli organi senza regole» → «l'abrogazione
    referendaria non fa rivivere la legge precedente, e le Camere sarebbero rimaste senza regole applicabili».

Altre correzioni minori:

- p. 70: «2000» → «2.000»;
- p. 81: tolta la ripetizione di «di norma»;
- p. 101: *habeas mentem* e *habeas corpus* in corsivo, con la traduzione;
- p. 117: corretto «e con i rappresentanti»;
- p. 110: unito un a capo dentro un capoverso.

## Esito di `controlla-iuris.py`

- **0 sequenze copiate.**
- 61 pagine, 33.483 parole (Martines: 32.704).
- Tre pagine hanno lunghezza 0,79–0,80: sono solo avvisi.
- Mancano **4 riferimenti, tutti refusi della fonte già corretti nelle unità**:

| Pagina | Nella fonte | Forma corretta |
|---|---|---|
| p. 76 | «art. 24 e 4» | art. 24 (sent. 24/2004) |
| p. 78 | «art. 88» | art. 98 |
| p. 80 | «1791» | 1971 |
| p. 98 | «18 aprile 1848» | 1948 |

Prima della revisione il controllo passava solo grazie a note e zeppe visibili («non dell'art. 4», «1791…», «a
cent'anni dallo Statuto del 1848»), che ho tolto.

Le citazioni nella forma «n. 78/84», «9/59», «379/96», «364/88», «196/2009» e «(1/10)» sono rimaste, senza i doppioni:
servono al controllo dei riferimenti.

## Da riportare nelle unità

| Pagina | Errore | Forma corretta | Fonte |
|---|---|---|---|
| 74 | u08: «d.lgs. n. 235/2012 (legge Severino)» | «decreto Severino», attuativo della l. 190/2012 (la «legge Severino» è la l. 190/2012) | d.lgs. 31 dicembre 2012, n. 235, emanato sulla delega dell'art. 1, commi 63–64, l. 190/2012 |
| 80 | u10: «i segretari (otto secondo i regolamenti)» | otto segretari, che alla Camera possono aumentare perché tutti i gruppi siano rappresentati | art. 5 reg. Camera (da riverificare sul testo vigente del reg. Senato) |

Gli altri punti corretti risultano già esatti nelle unità: estradizione (u07), sentenza 13/2012 (u13), sessione di
bilancio (u12).

## Dubbi aperti (non verificati in rete, lasciati come erano)

- p. 71: dettagli della l. 180/2026 (premio, 42%, tetti 220/113, soglie 3%/10%, preferenze). Riprendono la verifica già
  annotata in u06 e u08; non li ho ricontrollati.
- p. 82: gruppo di 6 senatori dopo la riforma del 2022. p. 94: il Senato assegna più spesso in sede deliberante o
  redigente dopo il 2017. Le unità li segnano già «da riverificare».
- p. 78: assegno vitalizio contributivo (65 anni, 5 anni di mandato). L'unità lo segna «da riverificare».
- p. 106: «nel 2026 il DPFP ha preparato la manovra 2027–2029». Dato plausibile, non controllato.
- p. 117: il divieto quinquennale di riproporre il quesito non si applica se manca il quorum. È l'interpretazione
  corrente dell'art. 38 l. 352/1970; la lascio così.
- Convenzione «Nel percorso A-L.»: ci sono 64 capoversi con questa etichetta visibile. È una scelta del coordinamento
  (`consegne-prossimi-passi.md`), quindi non l'ho toccata. Va valutato se agli studenti M-Z/SSG serva vederla.
