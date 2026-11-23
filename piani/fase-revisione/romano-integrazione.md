# Romano · Pubblicazione dell'unità sull'età regia (subagente `romano-integrazione`)

Data: 23 novembre 2026. Niente sync, build, check; `studio/` non toccato.

## Fatto

| Passo | Esito |
|---|---|
| `u16.json` | copiato da `in-attesa/` in `Diritto Romano /05 - Contenuti/` con `ordine` 2 |
| `ordine` u02–u15 | +1 al solo campo `ordine` (riga 3): u01 1, **u16 2**, u02 3 … u10 11, u14 12, u15 13, u11 14, u12 15, u13 16 |
| `oltre-06.json` | copiato (7 voci: romolo, lapis-niger, ordinamento-centuriato, esercito-oplitico, lex-curiata-de-imperio, lex-sacrata, interregnum) |
| `glossario.json` | 13 voci inserite in ordine alfabetico (nessuna era già presente); 70 → 83 voci |
| `u16-raccordi.json` | u01 «unità 2» → «capitolo II»; u02-l3 rinvio alla nuova unità; `esame-starace-03`: lezioni `u02-l3`, `u16-l4`, concetti + `tribu-territoriali`, `centuria-praerogativa`, `ordinamento-centuriato` |
| `schede-inverse.json` | 10 schede nuove in coda (interregnum, tribu-gentilizie, curie, ordinamento-centuriato, centuria-praerogativa, capite-censi, tribu-territoriali, lex-sacrata, ius-auxilii, rex-sacrorum) |
| Testo per gli Originali | `piani/fase-revisione/romano-pagine-236-250.txt` (identico alla versione di `in-attesa/`, coerente con u16: nessuna correzione è servita) |

Tutte le modifiche ai file condivisi sono puntuali (inserimenti o sostituzioni a occorrenza unica); ricontrollato alla fine
che le voci inserite ci siano ancora (un altro subagente lavora sugli stessi file).

## Punti sbagliati corretti nelle unità (annotati in `noteRedazione`)

- **u01** (sintesi l. sulla cronologia, voci `leges-liciniae-sextiae`, `pretore-urbano`, `comizi-centuriati`, risposta della
  domanda sui tre effetti): la pretura del 367 a.C. non era subito aperta ai plebei (primo pretore 366 patrizio, Livio VI 42
  «ex patribus»; primo pretore plebeo Quinto Publilio Filone nel 337, Livio VIII 15). Il riconoscimento dei comizi
  centuriati come somma assemblea nel 367 è segnato come ricostruzione discussa; «accesso alle magistrature» precisato
  «a cominciare dal consolato».
- **u06** (sintesi della prima lezione): stessi due punti.
- **u02** (tabella di u02-l3 e voce `equites`): i cavalieri serviani non erano «quasi interamente patrizi» né arricchiti
  con i commerci: sono i cittadini più ricchi e in vista, patrizi e plebei (Livio I 43); distinti dal ceto equestre della
  tarda Repubblica. «4 urbane e 16 rustiche» (sintesi e voce `comizi-tributi`) precisato: tribù con nomi gentilizi,
  21 nel 495 a.C. con la Clustumina (Livio II 21).
- **`schede-inverse.json`**: corrette di conseguenza le schede di `equites` (non più «arricchiti con i commerci») e
  `leges-liciniae-sextiae` (pretore all'inizio patrizio; tolto il riconoscimento dell'assemblea centuriata).

## Citazioni riverificate in rete (The Latin Library; Gellio su LacusCurtius)

Tutte confermate, nessuna correzione a u16 (annotato in fondo alla sua `noteRedazione`):
- Livio II 21 (21 tribù nel 495); II 32 (Monte Sacro versione più diffusa, Aventino per Pisone; apologo di Menenio);
  II 33 (tribuni Gaio Licinio e Lucio Albino che si creano tre colleghi; per alcuni solo due, con la *lex sacrata*);
  II 56 e 58 (rogazione di Volerone: magistrati plebei nei comizi tributi; Pisone: tre tribuni aggiunti ai due).
- Livio III 30 (dieci tribuni «nel trentaseiesimo anno dai primi», 457 a.C.); III 52–55 (seconda secessione; leggi
  Valerie Orazie: plebisciti per tutto il popolo, provocatio, sacrosanctitas con la formula *Iovi sacrum* e vendita
  presso il tempio di Cerere, Libero e Libera).
- Livio IV 1–7 (Canuleia 445; tribuni militari con potestà consolare aperti ai due ordini, i primi nel 444, tutti patrizi).
- Livio VI 5 (25 tribù nel 387); VI 35 e 42 (tre rogazioni; Lucio Sestio primo console plebeo; un pretore *ex patribus*).
- Livio VIII 12 (tre leggi di Publilio Filone, 339); VIII 15 (Publilio Filone primo pretore plebeo, 337); VIII 28 (fine
  del *nexum*).
- Livio X 6–9 (Ogulnio: da 4 a 8 pontefici, da 4 a 9 auguri; 4 pontefici e 5 auguri plebei; stesso anno *lex Valeria de
  provocatione*).
- Gellio XV 27 (comizi curiati per stirpi, centuriati per censo ed età, tributi per luoghi; *concilium* per una parte del
  popolo; plebisciti vincolanti per i patrizi dalla *lex Hortensia*).

## Punti da correggere nel testo degli Originali (`studio/letture-src/testi/romano-iuris.txt`, non toccato)

| Pagina | Frase attuale | Correzione proposta |
|---|---|---|
| 7 | «nasce la magistratura del **pretore urbano**, aperta anche ai plebei, con il compito di **amministrare la giustizia**.» | «nasce la magistratura del **pretore urbano**, con il compito di **amministrare la giustizia**: all'inizio è riservata ai patrizi e il primo pretore plebeo è del **337 a.C.**» |
| 7 | «l'**esercito centuriato** patrizio-plebeo è riconosciuto anche come massima **assemblea deliberante**: sono i **comizi centuriati**;» | aggiungere «(secondo una ricostruzione discussa)» |
| 14 | «**18** di **cavalieri**, in gran parte patrizi, composte da chi si era arricchito con i commerci e aveva accumulato un buon patrimonio.» | «**18** di **cavalieri**, scelti tra i cittadini più ricchi e in vista, patrizi e plebei (da non confondere con il ceto equestre degli affari della tarda Repubblica).» |
| 15 | «all'inizio erano **4 urbane** e **16 rustiche**.» | «all'inizio erano **4 urbane** e **16 rustiche** con nomi gentilizi (con la Clustumina, **21** nel **495 a.C.**).» |
| 84 | «fu creata la magistratura del **pretore urbano**, incaricata di amministrare la giustizia, anch'essa aperta ai plebei.» | «… incaricata di amministrare la giustizia, all'inizio riservata ai patrizi (primo pretore plebeo nel 337 a.C.).» |

## Per chi aggiorna i controlli

- Unità di Romano: **15 → 16**; lezioni: **+5** (u16-l1…l5); domande **+84**; eventi +18; voci definite in u16: 48.
- Testo degli Originali: **235 → 250 pagine** (15 nuove, 236–250, ~7.000 parole); in coda a `romano-iuris.txt`.
  Ogni lezione comincia con un titolo `###` in cima alla pagina (236 con il `##` del capitolo, 239, 242, 245, 248):
  **+5 sezioni** se il documento resta diviso una sezione per lezione.
- Etichette nuove da aggiungere al glossario dei testi (`glossario-diritto-romano.json`): almeno re/*rex*, curie, tribù
  gentilizie e territoriali, *interregnum*, *census*, classi, centuria, *capite censi*, *lex sacrata*, *ius auxilii*,
  Romolo e gli altri re.
- Glossario 70 → 83 voci; schede inverse 262 → 272; `oltre-06.json` nuovo (7 voci).

## Validazione

`validate-content.mjs`: u01–u16, oltre-01–06, esame.json → **0 errori** (u09: 1 avviso già presente, pp. 153–154 non
coperte). Ogni id usato in u16 (lezioni, relazioni, domande, eventi, `[[…]]`) è definito in una unità della materia;
le voci di glossario, schede inverse, `oltre-06` ed esame nuove puntano a voci definite. Nota fuori dal mio campo: in
`glossario.json` la voce `giovanni-ex-questore` non è definita in nessuna unità (preesistente: per `romano-audit`).
