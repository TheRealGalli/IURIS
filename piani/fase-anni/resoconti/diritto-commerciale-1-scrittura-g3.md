# Diritto commerciale 1 — scrittura, blocco g3 (u04)

Cancello `--stadio scrittura --blocco g3`: **VERDE** (0 errori, 1 avviso: voce nuova `consob`, non nel piano).

## Che cosa è stato fatto
- **Testo IURIS** `lavoro/testo-iuris/g3.txt`: pp. 28–37, 5.948 parole contro 6.659 della fonte (rapporto 0,89), nessuna sequenza di 8 parole copiata.
  Integrazioni da `extra.txt` (buttaro-92, pp. 1010–1015): art. 2083 c.c. e sub-fattispecie, poteri della Consob, art. 820 c.c., godimento indiretto, affitto d'azienda, locazione con servizi aggiuntivi.
- **Unità** `u04.json` (pp. 28–37, ordine 4): 3 lezioni, 14 voci, 29 relazioni (2,07 per voce), 4 eventi, mappa di 79 nodi, 44 domande.
  Sintesi: 1.214–1.215+ parole per lezione (mediana 1.215, rapporto con il testo IURIS 0,67), 2,27 collegamenti ogni 100 parole, tabelle in tutte le lezioni.
- **Parziali**: `parziali/g3-programma.json` (15 essenziali, 3 facoltative), `parziali/g3-glossario.json` (premessa per `consob`).

## Lezioni (confini spostati di una pagina rispetto al piano)
| Lezione | Pagine IURIS | Parole sintesi |
|---|---|---|
| u04-l1 Dall'atto di commercio all'impresa | 28–30 | circa 1.215 |
| u04-l2 L'assetto del codice e l'economicità | 31–34 (piano: 31–33) | circa 1.530 |
| u04-l3 Erogazione, godimento e destinazione al mercato | 35–37 (piano: 34–37) | circa 1.215 |

Motivo: il § 6 (erogazione) comincia a p. 34 della fonte; nel testo IURIS è riscritto per intero a p. 35, così la lezione 3 si apre su un titolo e la lezione 2 chiude l'economicità.

## Domande
44 domande (14 + 16 + 14): 16 flashcard (risposta mediana 80 parole), 8 multiple, 8 vero/falso (4 false), 3 completa, 6 aperte (traccia mediana 169 parole), 1 ordina, 2 abbina.
Tracce d'esame del blocco: nessuna (le tracce di Di Rienzo cominciano da u06).

## Voci
- Definite (13 del piano): imprenditore, impresa, atto-misto, attivita-economica, intento-speculativo, requisito-dell-economicita, metodo-economico, illiceita-derivata, attivita-di-mera-erogazione, attivita-di-godimento, impresa-per-conto-proprio, produzione-o-scambio-di-beni-e-servizi, gestione-del-patrimonio-immobiliare.
- **Voce nuova**: `consob` (tipo organo). Nessun omonimo nel 1° anno né nel piano; `u03` la cita in grassetto (lezione 4) senza definirla e può ora collegarla. Nella chiusura: aggiungere il link in u03.
- Id del 1° anno riusati: nessuno.
- Voci di altri blocchi citate, senza ridefinirle: atti-di-commercio, codice-di-commercio-1882, codice-civile-1942, unificazione-del-diritto-privato, societa-a-partecipazione-statale, impresa-pubblica, impresa-illecita, imprenditore-agricolo, imprenditore-commerciale, piccolo-imprenditore, impresa-minore, liquidazione-giudiziale, organizzazione-dell-impresa, professionalita, spendita-del-nome, imprenditore-occulto, registro-delle-imprese, bilancio-d-esercizio, mandato, azienda, affitto-e-usufrutto-di-azienda, leasing-operativo, autorita-garante-della-concorrenza-e-del-mercato.
- Non collegato `borsa` (u02) perché è la borsa storica di Bruges e Anversa, non il mercato regolamentato di oggi.
- Relazione `impresa-illecita → illiceita-derivata` già presente in u05: non replicata. Evento `ev-codice-antimafia` già in u05: non replicato (il d.lgs. n. 159/2011 è però citato nella sintesi).

## Errori della fonte corretti (anche in `noteRedazione`)
- p. 29: «articolo 4» del codice di commercio per la solidarietà presunta → art. 40; «articolo 108» non identificabile, omesso.
- p. 34: Ministero delle partecipazioni statali abrogato «con il referendum del 91» → referendum abrogativo del 18 aprile 1993 (da verificare: dubbi).
- p. 33: «patria potestà» → responsabilità genitoriale.

## Aggiornamenti
Nessun `agg-NN` assegnato a g3. Richiamato (non definito qui) `agg-01` per il passaggio dal fallimento alla liquidazione giudiziale (d.lgs. n. 14/2019, in vigore dal 15 luglio 2022). Aggiunto il TUF (d.lgs. n. 58/1998) come disciplina attuale della Consob e l'evento relativo, da conoscenza di manuale (dubbi).

## Avvisi lasciati
- Voce `consob` non nel piano (vedi sopra).
- Eventi 4 (invece di 5–9): l'unità tratta soprattutto categorie concettuali; i fatti datati certi sono questi quattro, gli altri anni sono già eventi di u03/u05/u07.

## Che cosa manca
Nulla per lo stadio b. Per la verifica: controllare il referendum del 1993 e la data del TUF su fonti ufficiali; valutare se u03 debba collegare `[[consob]]`.
