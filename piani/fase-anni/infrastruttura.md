# Infrastruttura per 30–40 materie (15 dicembre 2026)

Piano seguito: `piani/fase-anni/analisi/app-scala.md`. Nessun commit. Id di classi, materie, lezioni e domande invariati.

## Che cosa è cambiato

- **Tabella unica** `studio/src/data/catalogo-materie.json`: 7 materie pronte + 3 in arrivo (Istituzioni di diritto
  romano per A-L e M-Z; Abilità informatiche e Lingua inglese per SSG), con docenti, anni e i CFU noti.
  Lettura per gli script: `studio/scripts/lib/catalogo-materie.mjs` (`leggiCatalogo`, `controllaCatalogo`, `slugDi`,
  `CLASSI`, `DURATA`).
- **`corsi.ts`**: tre classi scritte a mano (`id: '…'` letterali, stesso ordine), etichette «LMG · A-L», «LMG · M-Z»,
  «SSG», `durata` 5/5/3 (il campo `anno` non c'è più); `materie`, `docenti`, `inArrivo` derivati dalla tabella.
  Nuove: `gruppiDelCorso(corso, materieDelManifest)`, `datiMateria(corso, slug)`, `dettagliMateria`, `stessoGruppo`,
  `rigaCatalogo`. `inArrivo` ha ora anche lo `slug`.
- **`sync-content.mjs`**: entra nel manifest solo la cartella elencata in tabella con `stato: "pronta"` e con unità;
  con unità ma assente dalla tabella o «in-arrivo» → avviso, fuori dal manifest. Colore dalla tabella (vince su
  `materia.json`). Campi nuovi nel manifest e in `MateriaInfo`: `atto` (`cost` | `cc`, da `norme.json`) e `originali`.
  Opzione `--solo <slug>`. Una tabella non valida ferma il sync. Le cartelle che iniziano con `_` sono saltate.
- **`materie-corso.ts`**: Costituzione e Codice civile dal campo `atto` (con ripiego sugli slug esatti per un manifest
  vecchio in cache), non dal prefisso dello slug.
- **Interfaccia**: `GrigliaMaterie.tsx` raggruppa per anno con titoletti fissi («Primo anno» … «Opzionali», solo se i
  gruppi sono almeno due: oggi la vista è identica a prima); all'apertura e al cambio di classe è in vista il gruppo
  della materia aperta; fumetto «docente · CFU · semestre»; chiave = slug anche per le in arrivo; icona dalla tabella
  (`icona`, se esiste in `ui.tsx`, altrimenti dal nome). `App.tsx`: `<optgroup>` per anno nel menu delle materie,
  Originali nascosti (barra laterale, Altro, menu mobile, barra in basso) se `originali: false`. CSS in `styles.css`
  (`.materia-gruppo`, `.a-gruppi`) e `mobile.css`.
- **Cerca**: ambito iniziale = materia aperta + materie dello stesso gruppo-anno; pulsante «Cerca in tutte le materie ·
  altre N» per allargare; il worker scarica al massimo 3 indici insieme (il ripiego senza worker uno per volta).
- **Controlli**: `check-corsi.mjs` per invarianti (tabella valida; tre id letterali in ordine; le 5 materie storiche di
  ogni classe con i docenti noti; ogni slug del manifest in una classe; ogni riga «pronta» nel manifest con stesso nome,
  colore, originali; anni entro la durata; colori validi e unici per classe; gruppi ordinati; atto dal manifest, con
  prova su `diritto-costituzionale-comparato`). `check-review-plan.mjs`: 7 storiche + campione di 8 dal manifest.
  `check-estrazione-letture.mjs` e `check-originali.mjs`: attese in `studio/scripts/attese-originali.json` (una riga
  per documento, totali calcolati). `backup-dispositivi.mjs`: al massimo 5 materie. `check-cerca.mjs`: prova
  «Cerca in tutte le materie» quando compare. `validate-content.mjs`: id dei corsi da `corsi.ts` + tabella.
- **`.gitignore`**: regola generale (`/*`, `!/*/`, `/*/*`, `!/*/05 - Contenuti/`, cartelle nascoste fuori, `.github`,
  `piani`, `studio` interi, `_fonti-anni/` e `volantino/` fuori). Verificato: elenco dei file ignorati e non tracciati
  identico prima e dopo (`git ls-files -o [-i] --exclude-standard`), nessun file tracciato ignorato; `git check-ignore`:
  `Materia Prova/05 - Contenuti/x.json` pubblicabile, `00 - Appunti e fonti/`, PDF, `_fonti-anni/…`, `volantino/…`,
  `studio/public/content/` ignorati (cartella di prova cancellata).
- **AGENTS.md**: sezione «Com'è fatto il progetto» e «Aggiungere una materia» aggiornate alla tabella.

File toccati: `.gitignore`, `AGENTS.md`, `studio/src/data/{catalogo-materie.json (nuovo), corsi.ts}`,
`studio/src/App.tsx`, `studio/src/components/{GrigliaMaterie.tsx, Cerca.tsx, Cerca.css, ui.tsx}`,
`studio/src/lib/{types.ts, materie-corso.ts, cerca-client.ts, cerca.worker.ts}`, `studio/src/{styles.css, mobile.css}`,
`studio/scripts/{sync-content, check-corsi, check-review-plan, check-estrazione-letture, check-originali, check-cerca,
backup-dispositivi, validate-content}.mjs`, `studio/scripts/lib/catalogo-materie.mjs` (nuovo),
`studio/scripts/attese-originali.json` (nuovo). Non toccati: `views/Percorso.tsx`, contenuti delle materie.

## Per aggiungere una materia (coordinatore)

1. Una riga in fondo a `materie` di `studio/src/data/catalogo-materie.json` (l'ordine dell'array è l'ordine dei
   riquadri dentro il gruppo-anno; prima le pronte, poi le in arrivo):

```json
{
  "slug": "diritto-penale-1", "cartella": "Diritto Penale 1", "nome": "Diritto penale I", "breve": "Penale I",
  "area": "penale", "colore": "#8a3d3d", "icona": "materia-penale", "stato": "in-arrivo", "originali": false,
  "classi": {
    "uniba-lmg-1-al": { "anno": 2, "semestre": "I", "cfu": 9, "docente": "Nome Cognome" },
    "uniba-lmg-1-mz": { "anno": 2, "semestre": "I", "cfu": 9, "docente": "Nome Cognome" },
    "uniba-ssg-1": { "opzionale": true, "cfu": 9 }
  }
}
```

   Regole (le controlla `controllaCatalogo`, quindi sync e `check-corsi`): `slug` = slug della `cartella` (minuscole,
   senza accenti, trattini; «Diritto Penale 1» → `diritto-penale-1`), mai cambiato dopo la pubblicazione; `colore`
   `#rrggbb` diverso dalle altre materie **della stessa classe**; `stato` `in-arrivo` o `pronta`; per ogni classe `anno`
   da 1 alla durata (LMG 5, SSG 3) **oppure** `"opzionale": true` (senza anno); `semestre` `I`, `II` o `Annuale`;
   `cfu` intero; campi facoltativi: `semestre`, `cfu`, `docente`, `icona` (un nome di `components/ui.tsx`; se non
   esiste si usa l'icona ricavata dal nome, altrimenti un libro). `nome` deve coincidere con `nome` di `materia.json`.
2. Con `in-arrivo` il riquadro compare spento nel gruppo del suo anno; la cartella può avere unità a metà: il sync la
   salta con un avviso.
3. Per pubblicarla: `"stato": "pronta"` (e `"originali": true` se ha il testo negli Originali, con la riga in
   `studio/scripts/attese-originali.json`), poi `cd studio && node scripts/sync-content.mjs --solo <slug>` (o il sync
   completo). Nessun `.gitignore`, `corsi.ts` o `check-corsi.mjs` da toccare.
4. Atti: `atto` vale `cost` se `norme.json` ha `"sigla": "Cost."`, `cc` se `"c.c."`; altri codici non hanno ancora un
   atto riconosciuto (vedi limiti).

## Comandi per il coordinatore

- `cd studio && node scripts/sync-content.mjs` (tutto) · `node scripts/sync-content.mjs --solo <slug>` (una materia;
  le altre restano come nell'ultimo sync).
- `node scripts/check-corsi.mjs` dopo ogni cambio della tabella (richiede il sync fatto).
- `npm run build && npm run check:build` (node arm64: `PATH=/opt/homebrew/bin:$PATH`).
- Se mancano: `npm ci` in `studio/` e `npx playwright install chromium webkit` (oggi mancavano entrambi: installati).

## Tempi misurati (7 materie, MacBook di Carlo)

- `sync-content.mjs` completo: ~18 s; `--solo storia-del-diritto-italiano`: ~4 s.
- `npm run build` (con prebuild: sync, cronologia, letture, indici di Cerca): 55 s.
- `npm run check:build`: 534 s (circa 9 minuti), tutto verde (prima esecuzione fallita solo perché mancavano i browser di Playwright).

## Limiti noti

- Titoletti dei gruppi solo con almeno due gruppi: oggi le tre classi hanno solo il primo anno e la griglia è come prima.
- Il menu mobile usa `--materia-h` di 62 px: la regola `.mobile-subjects .materia-lista { --materia-h: 78px }` di
  `mobile.css` non si applica (la classe sta sullo stesso elemento); lasciata com'era per non cambiare l'aspetto.
- `atto` conosce solo Costituzione e Codice civile (come `sync-content.mjs` per gli articoli citati): un codice nuovo
  (penale, procedura) richiede un'estensione del sync, di `materie-corso.ts` e di `collegaArticoli`.
- Cerca: «Cerca in tutte le materie» vale per l'apertura corrente della ricerca; gli indici già scaricati restano
  nel worker. `check-cerca` sezione 1 legge comunque gli indici di tutte le materie (in Node).
- Nel JS iniziale restano `letture-catalogo.json` e `cronologia-gruppi.json` (crescono con le materie: piano, «Scala»).
- `nome`/`breve` del manifest vengono ancora da `materia.json` (il controllo pretende lo stesso `nome` della tabella).
- Durante il lavoro altri agenti hanno modificato `piani/strumenti/*` e creato in `studio/scripts/`
  `norme-normattiva.py`, `norme-ue.py`, `check-norme.mjs`: non sono miei, non li ho toccati né provati.
- `studio/node_modules` mancava: reinstallato con `npm ci` (node arm64 di Homebrew; gli script di installazione di
  esbuild/fsevents non sono stati eseguiti e non servono). Installati anche i browser di Playwright.
