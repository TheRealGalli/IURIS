# Revisione di qualità — Storia del diritto italiano, revisione di materia

Guardata la materia nel suo insieme dopo i dieci revisori di unità: cronologia completa (399 eventi, ora 400), rimandi
tra unità, coerenza dei dati, domande doppie fra unità, dubbi lasciati aperti. File toccati: u01, u02, u03, u04, u05,
u07, u08, u11, u12, u13, u14, u16, u17, u19, u20, u23, u24, u25, u29 (solo `uNN.json`).

## Numeri

| Voce | Quanti |
|---|---|
| Rimandi corretti | 1 (u14, abstract) |
| Eventi corretti (data, titolo, tipo o descrizione) | 45 |
| Eventi aggiunti | 1 (`ev-leggi-di-liutprando`, u03) |
| Domande riscritte perché doppie fra unità | 4 (`u07-q020`, `u04-q038`, `u04-q008`, `u16-q003`) |
| Correzioni di fatto nelle sintesi | 1 (u17, codice penale austriaco) |

## 1. Cronologia

### Doppioni con lo stesso id in più unità (allineati)
Il sync tiene la versione della **prima** unità e unisce i `concetti`: lo studente vede un solo evento. Ho allineato
data, titolo e tipo; le descrizioni restano diverse dove ogni unità guarda il fatto dal suo lato.

| Evento | Unità (file) | Che cosa ho allineato |
|---|---|---|
| `ev-trattato-di-verdun` | u02, u04 | data «agosto 843» in entrambe |
| `ev-battaglia-di-poitiers` | u03, u04 | data «ottobre 732» in entrambe |
| `ev-ottone-i` | u03, u04 | data «2 febbraio 962», tipo `istituzione`; in u03 (quella mostrata) aggiunti Giovanni XII e la renovatio imperii |
| `ev-dieta-di-roncaglia` | u05, u07 | data «novembre 1158», tipo `legge` |
| `ev-codice-di-diritto-canonico` | u07, u19 | in u07 (mostrata) data «27 maggio 1917», titolo «Codice di diritto canonico», descrizione completa |
| `ev-magna-charta` | u08, u14 | data «15 giugno 1215», titolo «Magna Charta libertatum» |
| `ev-ordonnance-marine` | u12, u24 | titolo unico; in u12 (mostrata) aggiunte le regole sulle prede |
| `ev-gloriosa-rivoluzione` | u12, u14 | 1688–1689 (`annoFine` 1689), titolo unico |
| `ev-difetti-della-giurisprudenza` | u12, u13 | titolo unico |
| `ev-dei-delitti-e-delle-pene` | u13, u23 | titolo unico |
| `ev-allgemeines-landrecht` | u13, u16 | titolo unico |
| `ev-codice-napoleone` | u16, u25 | titolo «Code civil des Français» |
| `ev-eversione-della-feudalita` | u16, u25, u29 | titolo unico; in u16 (mostrata) e u25 la descrizione nomina la legge «eversiva» |
| `ev-riforma-giudiziaria-del-1808` | u25, u29 | data «20 e 22 maggio 1808» |
| `ev-codex-theresianus`, `ev-18-brumaio`, `ev-codice-civile-tedesco`, `ev-codice-per-lo-regno-delle-due-sicilie`, `ev-divisione-dei-demani` | varie | già coerenti, non toccati |

Proposta: in una prossima passata conviene tenere ogni evento in una sola unità (quella che il sync mostra) e togliere
le copie; oggi non si può, per la regola sugli id.

### Quasi doppioni con id diversi (non toccati, da decidere)
- `ev-ordonnances-di-luigi-xiv` (u13, 1667–1681) ripete in un solo evento `ev-ordonnance-civile`, `-criminelle`,
  `-commerce`, `-marine` di u12. Proposta: lasciare le quattro e nascondere quello riassuntivo.
- `ev-legge-del-30-ventoso-anno-xii` (u28) e `ev-codice-napoleone` (u16): stesso giorno, 21 marzo 1804. Proposta:
  tenere il secondo e portare nella sua descrizione la clausola abrogativa dell'art. 7.
- `ev-vittorio-amedeo-ii-re` (1713) e `ev-regno-di-sardegna` (1720), u13: due tappe dello stesso fatto; vanno bene.
- `ev-repubblica-napoletana` (u29) e `ev-armata-sanfedista` (u23), 1799: due lati dello stesso anno; vanno bene.
- `ev-codice-silano` (1790) e `ev-pubblicazione-codice-silano` (1864), `ev-caso-carmina-di-lucia` (1767) e
  `ev-caso-carmina-1772`: coppie della parte speciale, coerenti.

### Titoli resi uniformi o distinguibili
- Opere: forma unica «Titolo di Autore», senza virgolette (u11 Bodin; u13 Muratori, Montesquieu, Rousseau, Beccaria;
  u23 Beccaria, Caldora; u29 Reid, De Martino, Rambaud).
- Titoli uguali per fatti diversi: «Bill of Rights» (1689 e 1791) → il secondo è «Bill of Rights americano»;
  «Repubblica italiana» (1802) → «Repubblica italiana napoleonica»; «Regno d'Italia» (1805) → «Regno d'Italia
  napoleonico»; «Costituzione siciliana» → «… del 1812»; «Codice civile» → «Codice civile del 1942»; «Codice di procedura
  civile» → «… del 1940»; «Codice di procedura penale» → «… del 1913»; «Codice di commercio» → «… del 1882».
- Titoli poco parlanti: «Fine della guerra per l'Italia» → «Fine della Grande guerra per l'Italia»; «Discorso del 3
  gennaio» → «Discorso di Mussolini del 3 gennaio»; «Nasce l'ONU» → «Organizzazione delle Nazioni Unite (ONU)»; «Editto
  di tolleranza dei cristiani» → «Editto di Milano»; «Il tardo antico» → «Tardo antico» (come «Alto medioevo»).

### Descrizioni e date
- `ev-authentica-habita` (u07): aggiunto che nel 1158, a Roncaglia, il privilegio diventa costituzione imperiale (così
  anche gli appunti): chiarisce il dubbio del gruppo 03 senza toccare la data del 1155.
- `ev-glossa-a-stampa` (u05): l'edizione del 1468 è quella delle Institutiones con la glossa (Magonza); la descrizione
  ora lo dice.
- `ev-onu` (u20): data «26 giugno 1945» (firma della Carta), in vigore dal 24 ottobre.
- `ev-distruzione-di-milano`, `ev-clementinae` (u07), `ev-fine-regno-di-sicilia` (u08), `ev-battaglia-di-lipsia` (u16):
  descrizioni che ora dicono perché il fatto conta.
- Evento nuovo `ev-leggi-di-liutprando` (u03, 713–735): le leggi di Liutprando sono un punto d'esame della lezione
  sui Longobardi e mancavano del tutto nella linea del tempo.
- Controllo sugli anni: nessun anno citato più volte nelle sintesi resta senza evento (unica eccezione il 1747, un
  regolamento prussiano e un'ordinanza di Luigi XV: marginali).

### Eventi marginali (non cancellati) con proposta
| Evento | Unità | Proposta |
|---|---|---|
| `ev-nascita-di-alciato` (1492) | u10 | nascondere: è una data di nascita, unica nella materia; Alciato è già nella voce |
| `ev-universita-di-leida` (1575) | u10 | nascondere o unire a una voce sulla giurisprudenza elegante |
| `ev-rambaud-in-italia` (1903–1904), `ev-morte-di-jacques-rambaud` (1914) | u29 | nascondere: biografia dell'autore, basta `ev-naples-sous-joseph-bonaparte` |
| `ev-progetto-cocco-ortu` (1909), `ev-progetto-milani` (1918), `ev-convegno-usi-civici-1989` | u25 | unire in un solo evento «Progetti di riforma degli usi civici» |
| `ev-leggi-sugli-usi-civici-1888` e `-1894` | u25 | unire in un solo evento (1888–1894) |
| `ev-prima-guerra-barbaresca` (1801–1805), `ev-anime-del-purgatorio` (1810), `ev-flotta-di-carlo-di-borbone` (1739) | u24 | tenere solo se servono alle tracce; altrimenti nascondere |
| `ev-pubblicazione-codice-silano` (1864), `ev-calabria-napoleonica` (1960), `ev-briot-intendente` (1807) | u23 | nascondere i primi due (storiografia), tenere Briot |
| `ev-islam` (622), `ev-arabi-in-spagna` (711) | u02 | utili come contesto; lasciare |
| 1789 | u14 | sette eventi nello stesso anno: tutti d'esame, ma `ev-giuramento-della-pallacorda` potrebbe entrare nella descrizione di `ev-assemblea-nazionale-francese` |
| 1806 | u16, u23, u24, u25, u27 | nove eventi: è l'anno della parte speciale; nessuna proposta di taglio |

Tipi: restano piccole differenze di criterio fra unità per i titoli sovrani («Carlo Magno imperatore», «Ruggero II
re», «Ducato di Milano» = `istituzione`; «Amedeo VIII duca», «Vittorio Amedeo II re» = `politica`) e per le
costituzioni napoleoniche (`legge`). Non incidono sullo studio; non toccati. Gli eventi di u24 non sono in ordine
cronologico nel file (il sync li ordina).

## 2. Rimandi tra unità
Cercati in tutti i testi per lo studente «unità N», «capitolo N», «cap. N», «lezione N», id di file e rimandi vaghi
(«come visto», «nell'unità precedente»). I quattro rimandi numerati (u14 → unità 14, u16 → unità 15, u18 → unità 17,
u25 → unità 22) sono giusti secondo la tabella. Corretto solo l'abstract di u14, che dava il numero senza titolo:
«(unità 14, *L'età napoleonica*)». I «capitolo VI/VIII/XII» di u29 sono capitoli dell'opera di Rambaud, già resi
espliciti. Nessun id di file nei testi.

## 3. Coerenza e domande doppie
- **u17, sintesi di u17-l2**: «codice penale austriaco del 1804» → «del 1803 (in vigore dal 1804)» (annotato in
  `noteRedazione`).
- Confronto con script di date e numeri degli stessi fatti fra unità (Code civil 2281 articoli, ALR 1794, ABGB 1811,
  Leopoldina 1786, Melfi 1231, Cadice 1812, Vienna 1815, eversione 2 agosto 1806, Cassazione napoletana 1809, codice
  Zanardelli 1889, legge Acerbo 1923…): nessuna discordanza rimasta.
- Domande quasi identiche in unità diverse, riscritte (stesso id, tipo e lezione):
  - `u07-q020` (uguale a `u05-q020`, «Che cosa accadde alla dieta di Roncaglia») → gli anni di guerra dopo Roncaglia.
  - `u04-q038` (uguale a `u03-q043`, anno di Ottone I) → conseguenze per la Chiesa del sistema dei vescovi-conti.
  - `u04-q008` (uguale a `u03-q025`, Poitiers) → come Carlo Martello compensava i vassi.
  - `u16-q003` (quasi uguale a `u13-q051`, caratteri dell'ALR) → perché l'ALR non è ancora un codice moderno.
- Lasciate, perché legate ciascuna a una traccia d'esame nella propria unità: `u14-q052`/`u16-q014` (droit
  intermédiaire), `u10-q032`/`u14-q032` (Stati generali), `u09-q041`/`u11-q018` (consilia). In Allenamento la stessa
  traccia compare due volte: da decidere in `esame.json`. `u18-q034`/`u19-q017` hanno la stessa domanda ma risposte su
  punti diversi: lasciate.

## 4. Dubbi dei revisori di unità
Risolti: Authentica Habita 1155/1158; Glossa a stampa 1468; codice penale austriaco 1803/1804; doppioni di eventi;
`ev-donazione-di-costantino` (è la confutazione di Valla, sta bene in u10).

Restano aperti (non toccati, servirebbe il manuale):
- u12: Legato e Rota di Bologna, probabile inversione degli appunti fra potere pontificio e autonomia cittadina.
- u12: *Origines iuris civilis* di Gravina «1701–1703» (il primo libro è del 1701, l'opera completa del 1708).
- u13: il codice giuseppino «abolisce la tortura» (così il testo IURIS; in Austria la tortura era abolita dal 1776).
- u16: tripartizione dei reati attribuita al codice del 1791; Toscana annessa «nel 1807»; guardia nazionale «giugno
  1790» (u14); costituzione siciliana «tornata in vigore» nel 1848.
- u18: «quattro governi in un anno» sotto Carlo Alberto.
- u19: leggi Siccardi e «abolizione della manomorta» (la legge del 5 giugno 1850 sottopose ad autorizzazione gli
  acquisti; l'evento dice già «limita»).
- u27: Tanucci e l'investitura feudale (la chinea cade nel 1788); costituzione murattiana senza giorno.
- u07: commenda, rischio «a carico del mercante che viaggia»; u01: episcopalis audientia «nel V secolo d.C.».
- u11: disputa di Valladolid (1550–1551) non aggiunta, perché gli appunti non la nominano.

## Difetti in file che non potevo toccare
- `studio/letture-src/testi/storia-italiano-iuris.txt`: p. 102 «codice penale austriaco del 1804»; p. 57 Madrid
  capitale subito dopo Carlo V (è di Filippo II, 1561).
- `esame.json`: le domande nuove sulle tracce (`u07-q045`, `u09-q045`) non hanno il campo `esame`; tre tracce hanno
  due domande aperte in due unità.
- `glossario.json` / voci: `pillio-da-medicina` è collegata in u04 ma definita solo in u05; la voce
  `authentica-habita` è coerente con l'evento.
- `studio/CONTENUTI.md`: manca la regola «Nome (data)» per le `ordina` cronologiche (con «d.C.» sotto l'anno 1000).
- I file di testo in `00 - Appunti e fonti/testo/` contengono byte nulli (serve `grep -a`).
- Sintesi con elenchi «•» e a capo singolo (u03, u12, u16, u17, u19, u20): verificare la resa nell'app.

## Chiusura
`validate-content` su tutti i 19 file toccati: **0 errori, 0 avvisi**. Controllo con script: tutti i 2.424 id di
`id-prima.json` (chiave «Storia del Diritto Italiano») esistono ancora; nessun id tolto o cambiato, nessuna domanda ha
cambiato tipo o lezione, `ordine` invariato, formato dei file invariato (rientro di 2 spazi). Nessun sync, build o git.
