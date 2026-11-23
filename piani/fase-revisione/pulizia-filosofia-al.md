# Pulizia del glossario: Filosofia del diritto A-L

Revisore: `pulizia-filosofia-al` (23 novembre 2026). Criterio di `brief-pulizia.md`. Ho letto tutte le 538 righe di voci delle
unità u01–u14 (483 voci distinte con `concetti-extra` e i `nuovi` degli approfondimenti). Ho letto anche tutte le 399
voci del glossario dei testi, con le etichette contate e lette nel loro contesto in `filosofia-al-iuris.txt`.

## Numeri

| Misura | Prima | Dopo |
|---|---|---|
| Voci distinte | 483 | **474** |
| Voci del glossario dei testi | 399 | **392** |
| Domande | — | 4 tolte, nessuna lezione sotto soglia |
| Eventi (id distinti) | 44 | **65** |

Validazione: `validate-content.mjs` su u01–u14 e oltre-00…44, **0 errori e 0 avvisi**. Con grep, i 9 id tolti non
compaiono più in nessun file della materia né in `glossario-filosofia-del-diritto.json`. L'indentazione di ogni file è
rimasta la stessa.

## Voci tolte (9)

| id | Motivo |
|---|---|
| `compravendita` | Istituto di diritto privato usato solo come esempio di struttura e funzione (u05), più un inciso in u07 e u12 («ogni compravendita quotidiana»). |
| `performance-bond` | Caso di diritto privato citato come esempio dell'atipicità (u08). |
| `imprese-multinazionali` | Contorno economico della globalizzazione, non è un termine della materia. |
| `agenzie-di-rating` | Esempio del «volto problematico» della tecnodemocrazia, che resta come voce. |
| `ragno-e-ape` | Immagine usata per illustrare il diritto globale. Restano le voci sul concetto: governance, modello orizzontale delle fonti. |
| `metafora-climatica` | Immagine (la «temperatura del giorno»). I concetti che illustra restano: mesofatti, decodificazione. |
| `teoria-dei-giochi` | Disciplina diversa, citata di passaggio da Cotta sulla guerra. |
| `virtu-cardinali` | Cultura generale: l'elenco di virtù cardinali e teologali è citato per inciso. |
| `socrate` | Compare solo come esempio nel sillogismo («Socrate è un uomo», «Socrate che siede»). Il corso non ne discute il pensiero. |

Come sono state tolte: le voci sono uscite da unità, `concetti-extra`, `glossario.json`, `schede-inverse` (`metafora-climatica`),
`oltre-01` (`socrate`), `oltre-40` (`compravendita`) e `oltre-41` (`agenzie-di-rating`). Ho tolto 10 relazioni o
collegamenti, gli id dalle lezioni, dagli eventi (`ev-performance-bond` e `ev-crisi-finanziaria-2007` restano, con gli
altri concetti) e dalle domande. Nei testi i collegamenti `[[…]]` sono diventati testo semplice. I nodi di mappa restano
con il loro testo, ma senza `concetto`.

**Domande tolte** (chiedevano solo dell'esempio): `u08-q017` (metafora climatica), `u08-q021` (ragno e ape),
`u08-q037` (che cos'è il performance bond), `u14-q086` (elenco delle virtù). **Domande tenute**: usano l'esempio per
chiedere il concetto, e ho tolto solo l'id.
- u05, compravendita: q032, q036, q043, q052, q088. Su `u05-q033` ora c'è `regole-di-struttura`.
- u08: `u08-q035` (ora `nomos-e-terra` e `lex-mercatoria`), q030, q044, q047, q049.
- `u13-q019` (guerra) e `u04-q051` (sillogismo giudiziale).

## Voci di confine tenute

- `metro-campione`: è collegato alla traccia d'esame Incampo 01.
- `paradosso-del-barbiere`, `paradosso-del-mentitore`, `teoria-dei-tipi`: sono argomenti dell'ordinamento a norma unica e della revisione costituzionale (traccia 17).
- `caso-dell-orso`: è il caso di scuola con nome proprio per l'analogia.
- `testamento` e `testamento-olografo`: hanno 15 occorrenze e titoletti propri, e servono alle regole tecniche e alla struttura essenziale o inessenziale.
- `falso-ideologico` e `falso-materiale`: sono la spiegazione delle due verità (traccia 15).
- `art-32-codice-penale`, `potesta-maritale`, `luftsicherheitsgesetz`, `responsabilita-degli-enti`, `responsabilita-oggettiva`: norme e istituti su cui il corso argomenta.
- `contratti-atipici`, `giudizio-di-meritevolezza`, `unidroit`, `compliance-committees`: fanno parte della tesi Galgano-Incampo sul diritto globale.
- `pena-di-morte` e `guerra`: sono concetti del corso, la prima come banco di prova dei mesofatti.
- `fuci`: entra nella formazione di Moro.
- `rousseau`, `trasimaco`, `carl-von-clausewitz`, `ferdinand-de-saussure`, `anselmo-d-aosta`, `hans-urs-von-balthasar`: il testo ne discute una tesi precisa.
- Le forme coesistenziali di Cotta (`amicizia`, `famiglia`, `gioco`, `carita`, `filantropia`) e le voci di Moro (`amore`, `male`, `valore`, `felicita`): hanno un significato tecnico nel corso.
- `platone`: il corso ne discute il *Cratilo*, le *Leggi* e la *Repubblica*.

## Glossario dei testi (`glossario-filosofia-del-diritto.json`)

- Ho tolto le voci `compravendita`, `performance-bond`, `imprese-multinazionali`, `agenzie-di-rating` e `teoria-dei-giochi`.
  Ho tolto anche `socrate`: tutte le sue 8 occorrenze sono l'esempio del sillogismo.
- Ho tolto l'intera voce `comando`. Le etichette «Comando» e «Comandi» collegavano usi comuni al «comando» tecnico di
  Cotta (prescrizione particolare e forte): i comandi della Regina di cuori, «O la borsa o la vita», il comando di punire
  i ladri, i *mandata* biblici. La voce resta nelle unità e si collega da sola nelle sezioni di Cotta.
- Ho tolto l'etichetta «Austin» da `john-l-austin`. In «*body of rules* (Austin)» indica John Austin, il giurista
  dell'Ottocento, e non J. L. Austin. Resta «John L. Austin».
- Ho spostato «vollkommene Pflichten» da `imperativo-categorico` a `dovere-perfetto`: nel testo è «Doveri perfetti (*vollkommene Pflichten*)».
- Restano due etichette con un uso comune isolato, che ho lasciato perché sono giuste in tutti gli altri casi:
  - «Senso comune»: 1 caso generico su 9, in Incampo;
  - «Riconoscimento»: «segno di riconoscimento» del simbolo in Cotta, 1 caso su 8.

## Voci doppie: definizioni confrontate

Gli id sono rimasti invariati. Non ho trovato contraddizioni vere. Dove le definizioni potevano sembrare in conflitto,
ho aggiunto una frase di raccordo.

- `natura-della-cosa` / `natur-der-sache`: le definizioni sono coerenti (limite del giusnaturalismo, serve pur sempre una norma). Nessuna modifica.
- `sussidiarieta` (u09, valutazione positiva) / `principio-di-sussidiarieta` (u08, effetti decostruttivi): ho aggiunto a entrambe che Incampo critica la lettura privatistica e non il principio dell'art. 118 Cost.
- `norma-di-chiusura`: in u01 è tra le «norme di struttura», in u06 è una «metaregola». Ho aggiunto in u01 che più avanti Incampo la colloca fra le metaregole: è presupposta, non posta dal legislatore. `regola-di-chiusura` (u08) è coerente.
- `pluralismo-giuridico` / `pluralita-degli-ordinamenti`: coerenti. Nessuna modifica.
- `norma-delinquenziale` (Incampo, ordine singolo) / `regola-delinquenziale` (Cotta, prescrizione generale del racket): in u14 la regola delinquenziale era presentata come «non l'ordine del bandito». Ho aggiunto in u14 la distinzione esplicita, con la stessa conclusione: senza giustificazione non c'è obbligo.
- `grundwert` / `grundwerte`: in u08 c'era «validità che **subentra** a quella della Grundnorm», mentre u07 e u14 dicono «**affianca**». Il testo parla di un cammino dalla validità fondata sulla Grundnorm a quella fondata sui valori. Ho riscritto il `breve` di `grundwerte` e aggiunto alla definizione che il valore fondamentale si affianca alla norma fondamentale. In u14 ho aggiunto il rinvio alla formula kantiana della pubblicità.

## Cronologia: 21 eventi nuovi

Sono date certe di opere, leggi e fatti citati nel testo IURIS, con la pagina degli appunti.

| Unità | Eventi |
|---|---|
| u01 | Tractatus (1921) · Geiger, *Vorstudien* (1947) · Alexy, *Begriff und Geltung des Rechts* (1992) |
| u03 | *Ricerche filosofiche* (1953) |
| u04 | Kalinowski, *Introduction à la logique juridique* (1965) |
| u05 | Reinach, *Fondamenti a priori* (1913) · Betti, *Teoria generale del negozio giuridico* (1ª ed. 1943) |
| u06 | *Principia Mathematica* (1910–1913) · Codice di diritto canonico (25 gennaio 1983) · Balthasar, *Was dürfen wir hoffen?* (1986) · d.lgs. 231/2001 (8 giugno 2001) |
| u07 | *Fondazione della metafisica dei costumi* (1785) · Husserl, *Ricerche logiche* (1900–1901) · Hegel, *Scienza della logica* (1812–1816) · Maritain, *L'uomo e lo Stato* (1951) |
| u08 | Rousseau, *Julie* (1761) · Irti, *L'età della decodificazione* (1979) · Principi Unidroit (1ª ed. 1994) |
| u09 | Mounier fonda «Esprit» (1932) |
| u12 | Cotta, *Il diritto nell'esistenza* (1ª ed. 1985) |
| u13 | Clausewitz, *Vom Kriege* (1832, postumo) |

Ho escluso i *Lineamenti di filosofia del diritto* di Hegel (1820 con data 1821), la *Scienza nuova* di Vico (edizioni
diverse) e la *Summa* di Tommaso (scritta in più anni): le date sono ambigue. Le date dei nuovi eventi sono notorie e
le ho controllate a memoria. Non ho aperto pagine web, quindi va fatto un controllo in rete a campione, soprattutto
per Betti 1943, Cotta 1985 e Kalinowski 1965.

## Da fare per il coordinatore

- Lanciare `sync` e `sync-letture`: sono cambiati i concetti e il glossario dei testi.
- Le domande tolte perdono gli eventuali progressi salvati: sono solo 4.
