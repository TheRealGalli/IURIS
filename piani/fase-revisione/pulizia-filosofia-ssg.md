# Pulizia del glossario — Filosofia del diritto SSG (23 novembre 2026)

Revisore: `pulizia-filosofia-ssg`. Brief: `brief-pulizia.md`. Lette una per una tutte le voci delle 20 unità (412 → 402
voci distinte), il `glossario.json` (128 → 121) e le 376 voci del glossario dei testi
`studio/letture-src/glossario-filosofia-del-diritto-ssg.json` (→ 366), con le etichette controllate sul testo
`studio/letture-src/testi/filosofia-ssg-iuris.txt`. Niente sync, build o commit.

## Voci tolte (10)

| id | unità | motivo |
|---|---|---|
| `cappuccetto-rosso` | u01 | esempio d'aula (la fiaba per spiegare l'esistenza specifica della norma); il concetto resta in `validita` |
| `guerriero-valoroso` | u04 | esempio (la frase di Husserl); l'argomento resta in `edmund-husserl`, `ricerche-logiche`, `fallacia-naturalistica` |
| `fotocellula` | u08 | esempio di vita quotidiana (strisce, semaforo, fotocellula); il concetto resta in `fatto-psicosociale` |
| `philip-k-dick` | u03 | scrittore citato come esempio (Minority Report, Un oscuro scrutare) |
| `minority-report` | u03 | film citato come esempio di *sollen*/*müssen*, fuori dal modulo diritto e cinema |
| `diego-velazquez` | u07 | cultura generale: resta l'opera `las-meninas`, che il corso analizza |
| `george-orwell` | u09 | citato di passaggio nell'«immaginario dello sguardo» |
| `watchmen` | u09 | fumetto citato come esempio; la domanda *quis custodiet* resta nel testo e nelle domande |
| `david-bordwell` | u12 | teorico del cinema citato solo come esempio dei manuali usati dagli avvocati |
| `orson-welles` | u17 | regista citato in una riga (genere «surreale» del law in film), film non analizzato |

Per ciascuna: tolta dai `concetti` dell'unità e delle lezioni, da relazioni, mappa (resta il nodo senza
collegamento), domande, `glossario.json`, `oltre-40/44/60.json`, glossario dei testi; i `[[id|testo]]` sono diventati
testo semplice (sistemate a mano due frasi rimaste goffe in u04 e u08). Grep finale: nessun id tolto resta nella
materia né nel glossario dei testi (restano solo parole nelle `chiavi` delle aperte e nei testi, voluto).

**Domande tolte** (chiedevano solo della voce): `u03-q058` (perché il corso cita Philip K. Dick), `u09-q057`
(1984 di Orwell), `u09-q069` (abbina opera–autore dell'«immaginario dello sguardo»), `u17-q015` (quale film di
Welles). Restano, senza l'id tolto, quelle che usano l'esempio per chiedere il concetto (Cappuccetto Rosso →
validità, guerriero → fallacia naturalistica, fotocellula → fatto psicosociale, Watchmen → chi controlla i
controllori, Las Meninas, Bordwell → law as film). **Aggiunte**: `u17-q053` (flashcard sui generi del law in film,
per non far scendere u17-l2) e `u17-q054` (`ordina`, che in u17 mancava già).

**Correzione trovata strada facendo**: u09-l4 «Alan [[george-edward-moore|Moore]]» collegava l'autore di Watchmen al
filosofo G. E. Moore: ora «Alan Moore».

## Voci di confine tenute

- Modulo diritto e cinema (u12, u16–u17): `law-in-film`, `law-as-film`, `film-as-law`, `attrazione-fatale` (esempio
  principale di film as law, analizzato a lungo), `poliziottesco`, `orange-is-the-new-black`, `la-parola-ai-giurati`,
  `effetto-csi`, `anni-di-piombo` (periodo), `stanley-kubrick` (il suo film è stato visto nel seminario).
- Opere oggetto del corso: `antigone`, `creonte`, `porzia`, `il-mercante-di-venezia`, `las-meninas`, `leviatano`,
  `panopticon`.
- `omero` (tesi dei poemi omerici come prime fonti del diritto e origine del *nomos*), `friedrich-durrenmatt` (due
  opere discusse: *L'incarico* e *La promessa*, con un paragrafo proprio in u16), `franz-kafka` (classico di diritto e
  letteratura, immagine del potere anonimo), `franco-cordero` (sua la tesi del diritto come gioco degli scacchi),
  `jacques-alain-miller` (rilettura del Panopticon).
- Metafore del docente che reggono un argomento: `calice-di-cristallo`, `gioco-degli-scacchi`, `metro-campione`,
  `macchina-sociale`, `gioco-sociale`, `insurrezione`.
- Istituti e norme usati come esempi ma con nome di istituto: `legittima-difesa`, `testamento-olografo`,
  `art-32-codice-penale`, `codice-rocco`, `legge-194`, `negozio-simulato`; e `promessa` (oggetto filosofico, Kant e
  Reinach), `algoritmi`, `multinazionali`, `fordismo`, `unione-europea`.

## Glossario dei testi: etichette tolte

Oltre alle 9 voci tolte sopra (che vi comparivano), tolte le etichette che collegavano male:

| voce | etichetta | perché |
|---|---|---|
| `george-edward-moore` | «Moore» | collegava «Alan Moore» (Watchmen) |
| `karl-marx` | «Marx» | collegava *Spettri di Marx* di Derrida |
| `gaetano-carcaterra` | «Carcaterra» | collegava il padre, il romanista Antonio Carcaterra |
| `montaggio` | «Montaggio» (unica: voce tolta dal glossario dei testi) | collegava la «catena di montaggio» del fordismo |
| `deontica` | «deontica» | aggettivo («forza/qualificazione deontica»); resta «Deontica filosofica» |

Le altre etichette, controllate sul testo, collegano il termine giusto. Resta un caso noto non risolvibile con
etichette letterali: «La promessa» (romanzo di Dürrenmatt, p. 160) prende il collegamento a `promessa`; togliere
l'etichetta farebbe perdere decine di collegamenti corretti.

## Cronologia: da 50 a 74 eventi

Aggiunti 24 eventi, ognuno con anno certo, citato nel testo (pagine indicate) o noto senza dubbi: Hume, *Trattato*
1739; Husserl, *Ricerche logiche* 1900; Kelsen, *Dottrina pura* 1934; Hitler cancelliere (30 gennaio 1933); leggi di
Norimberga (15 settembre 1935); Carcaterra, *Le norme costitutive* 1974; Rodotà, *Il terribile diritto* 1981;
*Las Meninas* 1656; Foucault, *Le parole e le cose* 1966; Wittgenstein, *Ricerche filosofiche* 1953; Hobbes,
*De cive* 1642; Schmitt, *Teologia politica* 1922; Gödel, incompletezza 1931; Freud, *Psicologia delle masse* 1921;
Dürrenmatt, *L'incarico* 1986 e *La promessa* 1958; Kafka, *Il processo* 1925; *Attrazione fatale* 1987; Honneth,
*Lotta per il riconoscimento* 1992; Deleuze, *La piega* 1988; Schmitt aderisce al nazismo 1933; *La parola ai giurati*
1957; Reinach, *I fondamenti a priori del diritto civile* 1913; Betti, *Teoria generale del negozio giuridico* 1943.
Gli anni di Carcaterra 1974, Reinach 1913, Betti 1943, Gödel 1931, Hume 1739, Lumet 1957 e delle leggi di
Norimberga non sono scritti negli appunti: vengono da conoscenza consolidata, da ricontrollare se si vuole il massimo
rigore.

## Controlli

`validate-content.mjs` su tutte le `u*.json` e `oltre-*.json`: 0 errori (avvisi solo preesistenti: lunghezza di
u17-l2 e simili). Tutti i JSON validi, stessa indentazione. Ogni id del glossario dei testi esiste tra le voci.
Al coordinatore: `sync-content`, `sync-letture` (rigenera `public/letture/filosofia-ssg-iuris-v1/`, che contiene
ancora gli id tolti) e i controlli.
