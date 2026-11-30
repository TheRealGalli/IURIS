# Originali · Storia del diritto italiano (`storia-italiano-iuris-v1`)

Stato: **fatto** (30 novembre 2026). Documento solo testo (`testoFonte` + `testoMarkdown`), 171 pp., nessun PDF.

## Fatto
- Catalogo `studio/src/lib/originali-catalogo.json`: voce `storia-italiano-iuris-v1`, materia `storia-del-diritto-italiano`, sha256 del testo.
- `extract-letture.py --solo`: 171 pagine, 2.371 blocchi, testo conservato. `sezioni-letture.mjs --scrivi --solo`: 70 sezioni (una per lezione, 24 unità).
- Confini (`letture-src/confini-sezioni.json`, chiave `storia-italiano-iuris-v1`): 14 gruppi di blocchi iniziali riportati alla sezione precedente
  (u09-l1, u11-l3, u13-l4, u19-l4, u23-l3, u23-l4, u24-l2, u25-l1, u25-l2, u27-l1: capoversi di pagina che proseguono l'argomento prima).
- Controlli aggiornati: `check-estrazione-letture.mjs` (7 documenti, 1.425 pagine, 7 testi senza PDF, soglie IURIS, materia nella copertura),
  `check-originali.mjs` (scenario Storia: 171 pp., solo testo), `check-review-plan.mjs` (materia nell'elenco).
- Verdi (con node arm64 di Homebrew: `node_modules` ora ha solo `@rollup/rollup-darwin-arm64`, col node x64 rollup non parte):
  estrazione, confini, letture, ordine-segni, mappa-geometrica, mappa-corpus, letture-selection, originali, review-plan, segni-migrati.

## Da rilanciare dal coordinatore
Se cambiano le `pagine` delle lezioni (pp. ~92 e ~109) o gli id: `node scripts/sync-content.mjs`, poi
`node scripts/sezioni-letture.mjs --scrivi --solo storia-italiano-iuris-v1`, `node scripts/sposta-blocchi.mjs --scrivi`,
`node scripts/sync-letture.mjs`, `node scripts/check-confini-letture.mjs` (i confini sono per id di blocco/sezione: ricontrollare).
Poi build e `check:build`. Non toccati: corsi.ts, check-corsi.mjs, README.md, check-build.mjs (non lanciato).

## Dubbi
Nessun glossario del lettore (`letture-src/glossario-storia-del-diritto-italiano.json`) creato: facoltativo.
