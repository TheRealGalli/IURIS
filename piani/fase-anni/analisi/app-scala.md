# App: da 3 corsi di primo anno a 3 classi con tutti gli anni (sintesi del piano tecnico)

Analisi in sola lettura del 15 dicembre 2026 (subagente Plan). Tempi di build non misurati.

## Conclusioni

- Il modello regge: l'app carica una materia alla volta; la classe serve solo a scegliere materie, docente,
  tracce d'esame e ambito di Cerca.
- Gli id dei corsi (`uniba-lmg-1-al`, `uniba-lmg-1-mz`, `uniba-ssg-1`) restano identici: diventano id opachi di
  classe. Nessuna migrazione dei backup. `CORSO_PREDEFINITO = CORSI[0]` e l'ordine dell'array non cambiano.
- `corsi.ts` deve conservare le righe `id: '…'` letterali: `validate-content.mjs:330-335` le legge con una regex;
  senza, la validazione delle fonti d'esame si spegne in silenzio.
- Tre cose si rompono con 40 materie:
  1. Cerca scarica gli indici di tutte le materie della classe (`App.tsx:232`, `Cerca.tsx:63`,
     `cerca.worker.ts:28-30`): ~100 MB a 30 materie. Rimedio: ambito = materia aperta + stesso anno, il resto a richiesta.
  2. `backup-dispositivi.mjs:174-179` studia una lezione in ogni materia del corso: limitarlo a 4–5.
  3. `materie-corso.ts:9-10` riconosce Costituzione e Codice dal prefisso dello slug (`diritto-costituzionale-`,
     `diritto-privato-`): `diritto-costituzionale-comparato` verrebbe scambiato. Rimedio: campo `atto` nel manifest.
- `sync-content.mjs:412-415` conosce solo due atti (c.c. e Costituzione): altri codici richiedono un'estensione.

## Modello dati proposto

Tabella unica `studio/src/data/catalogo-materie.json` (JSON: la leggono app e script):

```jsonc
{ "versione": 1,
  "materie": [{
    "slug": "diritto-penale-1", "cartella": "Diritto Penale 1", "nome": "Diritto penale I", "breve": "Penale I",
    "area": "penale", "colore": "#8a3d3d", "icona": "materia-penale", "stato": "in-arrivo", "originali": false,
    "classi": {
      "uniba-lmg-1-al": { "anno": 3, "semestre": "I", "cfu": 9, "docente": "…" },
      "uniba-lmg-1-mz": { "anno": 3, "semestre": "I", "cfu": 9, "docente": "…" }
      // assente = la classe non ha la materia; opzionale: { "opzionale": true, "cfu": 6 }
    } }] }
```

- Anno, CFU, semestre, docente per classe. L'ordine dell'array è l'ordine dei riquadri nel gruppo.
- `corsi.ts`: restano a mano id, etichette («LMG · A-L», «LMG · M-Z», «SSG»), `durata`; `materie`, `docenti`,
  `inArrivo` derivati dalla tabella. Funzioni nuove `gruppiDelCorso` e `datiMateria`.
- Slug definitivi (chiave dei progressi). Numerali `-1`, `-2`.
- Futuro («nel mio piano», «già dato», ordine trascinato): chiave `iuris:v1:piano`, entra già nei backup tramite
  `altriDati` senza cambiare formato. Ogni riquadro deve avere lo slug come chiave (oggi gli «in arrivo» usano il nome).
- Manifest: campi facoltativi `atto` e `originali`.
- Colori: ~10 aree con una tinta e variazioni di luminosità; unicità controllata per classe, non su tutto il manifest.

## Interfaccia da toccare

`GrigliaMaterie.tsx` (gruppi per anno, titoletti fissi; conservare le stringhe che `check-corsi.mjs:166-178` cerca),
`App.tsx:222-225` (`<optgroup>`), `App.tsx:254-274` e `MobileChrome.tsx:29-41` (etichette), `navDi` (nascondere
Originali se assenti), `materie-corso.ts`. Oggi, Percorso, Allenamento, Progressi, Mappa, Cronologia, Glossario:
nessuna modifica. Non toccare `views/Percorso.tsx` (modifica locale di Carlo).

## Scala (misure a 7 materie → stima a 40)

`corso.json` 24 MB → ~140 MB; indici di ricerca 24 MB → ~140 MB; `public/` 60 MB → ~350 MB (limite Pages 1 GB);
contenuti in git 32 MB → ~180 MB. Nel JS iniziale finiscono `letture-catalogo.json` e `cronologia-gruppi.json`
(~205 kB → ~1,2 MB): rimedio successivo.

## Punti da aggiornare per ogni materia nuova (oggi) → proposta

`.gitignore` (3 righe → regola generale, da verificare con `git status` e `git check-ignore`); `corsi.ts` (→ derivato);
`check-corsi.mjs:99-126` (elenchi esatti → invarianti); `check-review-plan.mjs:720` (elenco fisso → manifest);
`check-estrazione-letture.mjs` e `check-originali.mjs` (conteggi → file di attese); README/INDICE (→ generati);
file condivisi di `letture-src/`, `originali-catalogo.json`, `letture-catalogo.json`, `cronologia-gruppi.json`
(solo coordinatore).

## Prima della notte (coordinatore, in serie)

1. Tabella compilata per tutte le materie con `stato: "in-arrivo"`, slug definitivi, unica o sdoppiata per classe.
2. Cartelle create con il nome esatto e fonti copiate.
3. `.gitignore` con regola generale.
4. `corsi.ts` derivato, `check-corsi.mjs` per invarianti, riquadri raggruppati.
5. `sync-content.mjs`: pubblica solo le materie `pronta` della tabella (un `u01.json` a metà non rompe `check-corsi`);
   colore dalla tabella; `atto` e `originali`.
6. `materie-corso.ts` per `atto`.
7. Cerca con ambito ristretto e limite in `backup-dispositivi.mjs` (prima di rendere `pronte` le materie nuove).
8. Controlli a tabella.
9. Brief per i subagenti.
10. `npm run build && npm run check:build` verdi, commit: da qui partono i subagenti.

Regola per i subagenti: scrivono solo nella cartella della propria materia e nel proprio resoconto; lanciano solo
`validate-content.mjs` sui propri file; mai sync, build, dev, check.

Durante: integrazione a lotti (stato `pronta`, sync; ogni 5–8 materie build e controlli senza browser; giro
Playwright alla fine). Una materia a metà resta `in-arrivo` e non blocca le altre.

## Rischi principali

Slug cambiato dopo la pubblicazione (alta); cartella fuori da git (alta); prefissi degli slug (alta); Cerca sul
telefono (alta); `id:` non letterali (media); file condivisi toccati da due agenti (media); `check:build` lento
(media); `norme.json` per codici nuovi non supportato dal sync (media).
