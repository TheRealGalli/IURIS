# app-rifiniture — schede «Ordina» senza date, titoli interi nella Mappa personale (23 novembre 2026)

## 1. Domande «Ordina»: solo il nome sulle schede

- **`studio/src/lib/ordina.ts`** (nuovo): `separaData(voce)` toglie la **data finale tra parentesi** (anni «367 a.C.»,
  «1942», «451–450 a.C.», «1946–48»; secoli «fine II sec. a.C.», «XIX secolo d.C.», «II–I a.C.»; date complete;
  «anni Trenta del Novecento», «età augustea», «console nel 198 a.C.», «≈200 anni dopo»). Non tocca le parentesi che
  rimandano ad articoli, libri, numeri o edizioni («(libro IV)», «(art. 1321)», «(libri 1–4)», «(1ª ed.)», «(n. 400)»).
  `vociOrdina` lascia intere due voci che dopo il taglio avrebbero lo stesso nome. `contieneData` riconosce anni e
  secoli rimasti nel testo (non «Legge n. 1261»; sì «legge n. 112/2004»); un giorno senza anno («entro il 30
  settembre») è un termine di procedura e non conta.
- **`views/Domande.tsx`** (`Ordina`): prima della verifica solo il nome; dopo, nome + data piccola e grigia
  (`.order-data` in `styles.css`), e nell'«Ordine corretto» «Nome *(data)*». Il formato salvato non cambia.
- **Domande generate dalla cronologia** (`lib/domande-eventi.ts`): le voci sono ora `titoloSenzaAnno (data)`;
  `titoloSenzaAnno` toglie l'anno contenuto nel titolo («Legge n. 47/1948 sulla stampa» → «Legge n. 47 sulla
  stampa», «Sentenza n. 2 del 2004…» → «Sentenza n. 2…», «Direttiva 1999/44/CE sulla vendita…» → «Direttiva sulla
  vendita…»); un evento che conterrebbe ancora l'anno resterebbe fuori (oggi nessuno). Id delle domande invariati.
- **Contenuti corretti** (validati, 0 errori): costituzionale `u18-q036` («Sentenza n. 29: … (1995)», «n. 84 …
  (1996)», «n. 360 … (1996)») e `u23-q059` («Promulgazione come legge n. 112 (2004)»). Privato: nulla da correggere.
- **`scripts/check-domande.mjs`**: per ogni domanda `ordina` di ogni materia, errore se la voce mostrata contiene un
  anno o un secolo; prove unitarie della separazione.

### Casi rimasti (contenuti di altri subagenti, non toccati) — `check:review` fallisce solo per questi 7

| Materia | Domanda | Voce |
|---|---|---|
| Filosofia A-L | u06-q085 | «Decreto luogotenenziale del 25 giugno 1944» |
| Filosofia M-Z | u13-q030 | «Nel 1965 la Corte Suprema decide Griswold v. Connecticut» |
| Filosofia M-Z | u13-q030 | «Nel 1973 la Corte decide Roe v. Wade, …» |
| Filosofia M-Z | u15-q045 | «1930: Frank sostiene che la decisione precede il diritto» |
| Filosofia M-Z | u15-q045 | «Anni Trenta: Llewellyn e Moore chiedono ricerche empiriche» |
| Filosofia M-Z | u15-q045 | «Anni '70–'80: Critical Legal Studies» |
| Filosofia SSG | u01-q044 | «I logici di fine Ottocento ricavano la legge di Hume» |

(SSG `u15-q042`, «Hobbes, Leviatano (1651): …», segnalato al primo giro, risultava già sistemato al secondo.)
Forma da usare: «Nome dell'evento (data)».

## 2. Mappa personale: titoli interi

Causa: da lontano (zoom < 0,85, anche con «Adatta») il titolo veniva ingrandito con `transform: scale(s)` e
contemporaneamente limitato a `max-width: calc(100% / s)` con `nowrap` + `ellipsis`; il 100% era la larghezza del
titolo stesso, quindi restava visibile circa 1/s del testo («Pubblic…»). In più il testo era accorciato in JS
(160/140/90 caratteri).

- `components/MappaGeometrica.css`: da lontano il titolo si ingrandisce **nel layout** (`font-size: calc(var(--mg-s) * 1em)`),
  il collegamento occupa tutta la riga, nessun `nowrap`/`ellipsis`/`transform`; va a capo solo oltre la larghezza
  della mappa e sposta in basso le schede (le misure dei collegamenti si ricalcolano già con il ResizeObserver).
- `components/MappaGeometrica.tsx`: niente `accorcia` per titoli, frasi che introducono un elenco e titoli dello schema.
- Controlli: `check-mappa-geometrica.mjs` (regole CSS dei titoli senza tagli, nessun accorciamento); `check-mappa-personale.mjs`
  (`misuraTitoli`: nessun titolo tagliato o con puntini, dentro la mappa, mai sopra schede o altri titoli, alla vista
  iniziale e da lontano: «Adatta» su PC, doppio tocco su iPad e telefono). Sulla build precedente il controllo trova i
  titoli tagliati; sulla nuova 1004 controlli verdi.

## Controlli

`tsc` ok · `npm run build` ok · `check:review`: verde tranne i 7 casi sopra · `check:mappa` ok (1004 controlli,
6 materie, 4 configurazioni) · `check:letture` ok · `check-tour` ok · `check:responsive` ok (2509 controlli su 11 dispositivi).
Browser: Chrome di sistema tramite `pw-chrome.mjs` (WebKit simulato con Chrome).

## Schermate

Cartella `/private/tmp/claude-501/-Users-carlogalli-Desktop-IURIS--claude-worktrees-project-review-improvement-dcca8c/e42ad462-7b69-437d-be4b-bb5df844a83d/scratchpad/app-rifiniture/foto/`:
`prima-|dopo-ordina-{pc,telefono}-{diritto-romano,diritto-costituzionale}-{1-domanda,2-dopo-verifica}.png`;
`prima-|dopo-pc-chromium-diritto-romano-adatta.png`, `prima-|dopo-telefono-diritto-romano-lontano.png`.
