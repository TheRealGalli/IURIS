# Diritto penale del lavoro · stadio a (piano)

## Che cosa è stato fatto
- **Testo pulito** della fonte (appunti del corso di Filippo Bottalico, 55 pp., PDF n. 19 dell'inventario opzionali): `00 - Appunti e fonti/testo/bottalico-appunti.txt`. Tolti il codice StuDocu (`lOMoARcPSD|…`), l'intestazione ripetuta «Diritto Penale del Lavoro (Università degli Studi di Bari Aldo Moro)» e i segni di riquadro. Nessun nome o email di chi ha scaricato: `riservato.txt` è vuoto.
- **Legature rotte**: il PDF usa più font con sostituzioni diverse. Mappa verificata a campione e controllata con un vocabolario costruito dai testi del progetto (66.000 forme): `0`, `5`, `7`, `L`, `D` → «ti»; `?`, `@`, `A`, `B`, `S`, `Q` → «tt» (`?` → «tti» se la forma esiste: «tu?» = tutti); `I`, `8`, `M`, `U` → «tti» dopo una minuscola; legature tipografiche ﬁ ﬀ ﬃ ﬂ sciolte; `0` isolato tra parole → «ti». Un `?` vero (domanda) resta tale. Correzioni a mano: ripetitivo, spingendoti, artt. 437, post-forfeiture analysis, titolo, tipologia, Attribuzione, Soggetti, riferiscono, incertezza. Restano solo forme rare corrette (gergo dell'autore).
- **Ossatura** `lavoro/fonte.txt`, 59 pagine (cancello: 40.595 parole): pp. 1-55 = pagine del PDF, con quattro spostamenti di poche righe ai confini dei capitoli (fine della p. 19 → p. 18, inizio della p. 27 ← p. 26, p. 44 → p. 43, p. 50 ← p. 49), così ogni unità comincia dove comincia l'argomento; **pp. 56-59 aggiunte** con i testi vigenti degli artt. 603-bis, 603-bis.1, 603-bis.2, 603-ter c.p., dell'art. 25-quinquies d.lgs. n. 231/2001 (raccolte `Norme/`, Normattiva al 15 dicembre 2026) e dell'art. 18 d.lgs. n. 276/2003 (Normattiva, note INL 2024): coprono la «dignità dei lavoratori» del programma, che gli appunti non trattano. `extra.txt` = copia di `fonte.txt` (non ci sono altre fonti).
- **Piano** `lavoro/piano.json`: 11 unità, 24 lezioni, 6 blocchi, 155 voci (11 riusate dal 1° anno con `riuso`; molte altre con lo stesso id e nome di Diritto del lavoro, Diritto penale 1 e 2, Diritto commerciale 2, Costituzionale comparato, Internazionale), 0 tracce, 18 aggiornamenti (13 verificati, 5 `verificato: false`).
- `05 - Contenuti/materia.json` con nome, breve, docente, manuale in programma (Deidda-Gargani 2012), fonte (59 pp.), colore #b04a4a.

## Blocchi
| Blocco | Unità | Pagine | Parole (cancello) | Aggiornamenti |
|---|---|---|---|---|
| g1 | u01 Il lavoro nella Costituzione e il dovere di protezione; u02 Principi penali costituzionali e dignità del lavoratore | 1-9 | ≈ 6.200 | agg-01, 02, 03 |
| g2 | u03 Le fonti e il bene della sicurezza sul lavoro; u04 La valutazione del rischio | 10-18 | ≈ 6.100 | agg-04, 05 |
| g3 | u05 La delega di funzioni | 19-26 | 5.471 | agg-06 |
| g4 | u06 Nesso causale e posizioni di garanzia; u07 L'obbligo di impedire l'evento e il comportamento del lavoratore | 27-37 | 8.944 | agg-07 |
| g5 | u08 Il sistema sanzionatorio del d.lgs. n. 81/2008; u09 La responsabilità degli enti per omicidio e lesioni sul lavoro | 38-49 | ≈ 7.800 | agg-08…14 |
| g6 | u10 La confisca a carico dell'ente; u11 Intermediazione illecita e sfruttamento del lavoro | 50-59 | ≈ 6.000 | agg-15…18 |

Blocchi da 8-12 pagine, come chiesto (pagine dense). Avviso lasciato: g4 a 8.944 parole (sopra l'obiettivo, sotto il limite di 10.000): dividere u06-u07 avrebbe creato un blocco di una sola unità di 5 pagine.

## Cancello
`node piani/strumenti/cancello.mjs "Diritto Penale del Lavoro" --stadio piano` → **VERDE**, 0 errori, 2 avvisi (g4 sopra 8.000 parole; un avviso di nome risolto usando «Giudizio controfattuale (eliminazione mentale)» come in Diritto penale 2).

## Aggiornamenti verificati (fonti ufficiali)
Art. 41 Cost. dopo la l. cost. n. 1/2022; sentenza n. 58/2018 (ILVA); artt. 589-590 c.p. vigenti; Sezioni unite ThyssenKrupp n. 38343/2014; art. 19 d.lgs. n. 81/2008 (preposto, 2021); artt. 301 e 302 d.lgs. n. 81/2008 e art. 24 d.lgs. n. 758/1994; art. 14 (sospensione); art. 27 (patente a crediti, testo dal 31 dicembre 2025); d.l. n. 159/2025 conv. l. n. 198/2025; art. 25-septies e art. 19 (comma 2-bis) d.lgs. n. 231/2001; art. 603-bis c.p. e l. n. 199/2016; art. 18 d.lgs. n. 276/2003 dopo il d.l. n. 19/2024. Rimasti aperti (nei dubbi): rumore e d.lgs. n. 277/1991, omesso versamento delle ritenute, OHSAS 18001/ISO 45001, direttiva (UE) 2024/1260 e d.lgs. n. 186/2026, dettagli della l. n. 199/2016.

## Per gli scrittori
- Le norme del d.lgs. n. 81/2008 non hanno una raccolta in `Norme/`: si citano «art. 16 d.lgs. n. 81/2008» e si leggono su Normattiva.
- Molte pronunce citate dagli appunti (Corte costituzionale nelle pp. 5-9; Sezioni unite del 1992, p. 41) sono senza riscontro: verificare o scrivere senza numero.
- Errori della fonte già noti: «d.lgs. 1/2008» (p. 39) = d.lgs. n. 81/2008; l'art. 41 Cost. citato nel testo anteriore al 2022; «art. 2087» sempre c.c.

## Che cosa manca
Niente per lo stadio a. Tracce d'esame: nessuna disponibile.
