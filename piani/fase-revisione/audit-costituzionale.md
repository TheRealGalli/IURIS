# Audit glossario e approfondimenti — Diritto costituzionale (`costituzionale`)

17 novembre 2026. Materia: `Diritto Costituzionale/05 - Contenuti/` (706 voci, 20 file `oltre-*`, `glossario.json`,
`schede-inverse.json`, `quadro.json`, u01–u28). `norme.json`, `esame.json`, `migrazione.json` non toccati.

**Nota di metodo.** Il brief chiedeva di dividere il lavoro tra sotto-revisori, ma la creazione di subagenti è stata
rifiutata (limite di subagenti contemporanei raggiunto). Ho fatto tutto da solo. Ho dato la precedenza alle
priorità indicate (diritto vigente, numeri di sentenze e leggi, residui visibili), con controlli automatici su tutto il
materiale e letture mirate. Non ho riletto per intero una per una le 470 voci `oltre` e le 339 schede inverse
(vedi «Limiti»).

## Numeri

| Cosa | Risultato |
|---|---|
| Residui visibili («Martines», «il manuale», «il riassunto», «gli appunti», «percorso A-L», «Bin-Pitruzzella») nei campi per lo studente (tutto tranne `noteRedazione` e i metadati di `materia.json`) | **417 → 1**. Resta solo un'attribuzione dottrinale vera in `oltre-12` (indirizzo politico: Temistocle Martines, voce «Indirizzo politico», *Enciclopedia del diritto*, 1971) |
| Correzioni testuali applicate | circa 430: 192 con regole controllate (`, per Martines,` → niente ecc., revisionate a campione), 240 a mano (registro in scratchpad `cost/rep.log`), più 3 in `glossario.json` e 1 in `quadro.json` |
| Citazioni di sentenze controllate (oltre, schede, definizioni delle voci) | 85 numeri/anni distinti: tutti esistenti e pertinenti. Riscontri in rete per 168/1963, 15/1969, 200/1972, 390/1991, 137/2001; gli altri sono noti e combaciano |
| Citazioni di leggi controllate (oltre) | circa 95 estremi distinti: nessun errore trovato |
| Premesse del glossario (persone) | 12 persone controllate (date, cariche): corrette |
| URL delle fonti `oltre` | 40 URL distinti provati: 39 rispondono; 1 era un 404 (Normattiva, l. 121/1985) ed è stato sostituito con l'URN funzionante. Contenuto verificato per def.finanze (art. 17 l. 400/1988), brocardi (Cass. SU 31022/2015), programmagoverno (esito del referendum 2026) |
| Approfondimenti aggiunti | **10** in un file nuovo, `oltre-50.json`: legge-ordinaria, promulgazione, legge-costituzionale, legge-di-bilancio, consiglio-di-stato, corte-dei-conti, prorogatio, sentenza-interpretativa, liberta-negative, commissione-referente (134–155 parole, fonti ufficiali) |
| Voci con approfondimento | 380 → 390 su 706 (55%) |
| Definizioni sotto le 60 parole | 0 (già prima) |

## Errori di fatto trovati e corretti

1. `oltre-30` scioglimento-anticipato: «Diversi Presidenti hanno rifiutato lo scioglimento chiesto dal Governo
   dimissionario… (1994, 2011, 2019, 2021)». Nel 2019 e nel 2021 il Governo non chiese lo scioglimento. Ora il testo
   dice che il Presidente ha verificato se ci fosse un'altra maggioranza mentre una parte politica chiedeva il voto,
   con i Governi nati così: Dini 1995, Monti 2011, Conte II 2019, Draghi 2021.
2. `oltre-13` forma-di-governo: «All'11 novembre 2026 A.C. 1921 risulta ancora all'esame della Commissione» non era
   verificabile, e il `daSapere` era confuso («ancora in esame alla verifica»). Ora: approvato dal Senato in prima
   lettura (giugno 2024), poi alla Camera come A.C. 1921, non approvato, non vigente.
3. `oltre-12` indirizzo-politico: «tra gli anni Trenta e Sessanta (… Martines stesso, nota voce enciclopedica)».
   Corretto in «Trenta e Settanta», con gli estremi della voce di T. Martines (*Enc. dir.*, 1971).
4. `oltre-12` trattato-di-lisbona: art. 50 «usato dal Regno Unito nel 2020» → attivato nel 2017, uscita il 31 gennaio
   2020.
5. `u05` (sintesi e voce confederazione): NATO e Lega degli Stati arabi presentate come esempi di confederazione.
   Ora si dice che di solito si classificano come organizzazioni internazionali.
6. `u06` sintesi: «maggioranza semplice (o relativa) = metà più uno dei presenti». Ora la maggioranza relativa è
   distinta dalla semplice.
7. `u04` u04-q009: «fallimento» → «fallimento (oggi liquidazione giudiziale)».
8. `u03` legge-delegazione-europea: la legge comunitaria (l. 11/2005) era descritta come se valesse ancora («il
   riassunto descrive…»). Ora è indicata come disciplina anteriore al 2012.
9. `u24` Carta dei diritti UE: «posizioni particolari di Regno Unito, Polonia e Repubblica Ceca» → Polonia e, a suo
   tempo, Regno Unito e Repubblica Ceca (il Regno Unito è uscito dall'Unione).
10. `u25` minoranze linguistiche: «serbo-croati… privi di tutela» → croati, tutelati dalla l. 482/1999.
11. `u16` (spiegazione sul CSM) e `u19` (sospensione in via principale): tolto il rinvio agli «appunti» o al
    «riassunto»; aggiunti i numeri anteriori alla l. 71/2022 e gli estremi dell'ord. 4/2021.
12. Opinioni presentate come fatti dopo che è stato tolto «per il manuale»: le tesi più contestate sono ora
    attribuite a «una parte della dottrina». Sono il computo degli astenuti alla Camera contrario all'art. 64 (u10,
    tre punti) e il «tacito divieto» costituzionale della serrata (u25, quattro punti).

Le correzioni di fatto nelle unità sono annotate in coda al `noteRedazione` (u01–u06, u10, u16, u19:
«Audit glossario 17 novembre 2026: …»).

## Verificato senza modifiche

- **L. 180/2026** (G.U. n. 235 del 9 ottobre 2026, in vigore dal 24 ottobre). Premio di 70 seggi alla Camera e 35
  al Senato con il 42% in entrambe le Camere; tetti 220/113; niente collegi uninominali. Soglie del 3% e del 10% e
  preferenze con capolista bloccato: confermate da LaPresse e Open (15 settembre 2026). Un articolo di
  Quotidiano.net parla però di «doppio listino bloccato», quindi il punto sulle preferenze va ricontrollato sul testo
  in G.U. quando sarà leggibile.
- **Riforma della magistratura**: G.U. n. 113 del 18 maggio 2026, esito sfavorevole. I testi `oltre-30` e
  `oltre-a43`, u16 magistratura e pubblico-ministero sono corretti.
- **Regolamento della Camera**: soglia di 14 deputati per i gruppi dalla XX legislatura, modifica del 2022 (fonte:
  contributo accademico del 2024). u10 è coerente.
- Glossario: Santi Romano, Gierke, Kelsen, Ulpiano, De Nicola, Segni, Mortati, Esposito, Ruini, Calamandrei, Branca,
  Montesquieu: date e cariche corrette.

## Giudizio onesto

Le citazioni numeriche (sentenze, leggi) sono in ottimo stato: non ho trovato numeri inventati. I difetti veri erano
due:

- **I residui della vecchia divisione**, molto diffusi: più di 400 frasi visibili presentavano «il manuale» o
  «Martines» come fonte della lezione. Ora sono quasi tutti eliminati.
- **Alcune ricostruzioni storico-politiche** scritte con sicurezza ma imprecise (scioglimenti, premierato, Brexit,
  confederazioni).

Molte frasi neutralizzate con regole automatiche si leggono bene. Dove però una tesi d'autore è diventata
un'affermazione impersonale, il testo ora la presenta come pacifica: ho corretto i casi più contestati, ma qualche
altra valutazione dottrinale può essere rimasta senza attribuzione (es. u23 «in Italia la libertà della scienza non
è pienamente assicurata», u12 natura normativa dell'indirizzo politico).

## Limiti e dubbi rimasti

- **Schede inverse (339)**: solo controllo automatico (validatore: 0 errori) e ricerca di parole datate (nessun
  problema). Non sono state rilette una per una per l'ambiguità.
- **Approfondimenti**: controllati in modo sistematico numeri, date, frasi su «oggi» e «vigente», URL e residui. Non
  ho riletto parola per parola ogni testo.
- **Relazioni tra voci**: non auditate in modo sistematico. Restano 5 avvisi preesistenti del validatore su
  `oltre-30` (collegamenti che non riguardano la voce: magistratura, presidente-della-repubblica,
  corte-costituzionale).
- **Copertura**: restano senza approfondimento circa 34 voci centrali: premio-di-maggioranza, ineleggibilita,
  incompatibilita, sistema-proporzionale, verifica-dei-poteri, tutela-delle-minoranze, gruppi-parlamentari,
  commissione-deliberante, iniziativa-legislativa, vacatio-legis, limiti-alla-revisione-costituzionale,
  inchieste-parlamentari, regolarita-referendum, reati-ministeriali, ministro-della-giustizia,
  supplenza-presidenziale, sentenza-di-rigetto, ordinanza-rimessione, rilevanza-costituzionale, doveri-costituzionali,
  liberta-positive, principio-personalistico, stato-democratico-pluralista, confessioni-religiose,
  autonomia-regionale, legge-atipica, stato-istituzione, interferenze-funzionali.
- Normattiva risponde in modo instabile: lo stesso URN restituisce a volte 200 e a volte 404.
- `oltre-50.json` è un file nuovo: il coordinatore deve verificare che sync e controlli lo leggano (il validatore
  dà 0 errori e 0 avvisi).
- Le date nelle domande vero/falso riformulate non cambiano la risposta attesa. Le domande sono state
  rinominate solo nel testo (per esempio «secondo il manuale» → forma impersonale), senza toccare opzioni e risposte.

## Controlli

`validate-content.mjs`: 0 errori su u01–u28 e su tutti i file `oltre` toccati e nuovi (`oltre-30`: 5 avvisi
preesistenti). `glossario.json` e `schede-inverse.json` sono stati controllati con le funzioni `validateGlossario` e
`validateSchedeInverse` del validatore: 0 errori. JSON valido ovunque. Niente sync, build o commit.
