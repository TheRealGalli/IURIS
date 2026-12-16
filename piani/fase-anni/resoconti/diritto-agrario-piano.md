# Diritto agrario · stadio a (piano)

Stato: **piano completato, cancello VERDE** (0 errori, 1 avviso: g2 4.597 parole, sotto l'obiettivo 6.000, sopra il limite 4.000).

## Fonti e ossatura
- Ossatura pp. 1-40: riassunto della parte agroalimentare del Germanò (PDF «Diritto Agrario dell'UE Germanò», 40 pp, fermo al 2019 circa). Il testo per pagina in `testo/germano-diritto-agroalimentare.txt`.
  Attenzione: `piani/strumenti/pagine.py` mostra «[riquadro illeggibile]» in cima a ogni pagina di questo testo, ma è un effetto dello strumento (la riga `=== pagina N ===` viene unita alla riga successiva e scartata dalla regex dei riquadri): il testo in `_fonti-anni` e in `fonte.txt` è completo. Gli scrittori leggano `fonte.txt` direttamente (o con `awk`), non con `pagine.py`.
- Righe riunite in capoversi; dentro ogni lezione le interruzioni di pagina spostate a fine frase (pagine di peso simile, ogni lezione comincia col suo titolo): script `lavoro/costruisci-fonte.py`. Corrispondenza col PDF ± 1 pagina.
- Pagine 41-47: impresa agricola dal riassunto del Buttaro (stesse pagine 62-68 di Diritto dei mercati agroalimentari), aggiunte perché il programma da 9 CFU comprende l'impresa agricola.
- `extra.txt`: riassunto di Diritto dei mercati agroalimentari pp. 1-61 come pp. 1001-1061 (integrazione di PAC, DOP e IGP, biologico, marchi, filiera).
- Nessun dato personale nei PDF: `riservato.txt` vuoto.
- 47 pagine, 17.613 parole (misura del cancello). 7 unità, 18 lezioni, 3 blocchi: g1 pp. 1-19 (u01-u03, 6.735), g2 pp. 20-32 (u04-u05, 4.597), g3 pp. 33-47 (u06-u07, 6.281).

## Voci
130 voci (g1 58, g2 35, g3 37). Riuso dal 1° anno: sussidiarieta-ue, primato-del-diritto-ue, regolamento-ue (costituzionale), responsabilita-del-produttore, consumatore, pratiche-commerciali-scorrette (privato). Circa 60 id ripresi con lo stesso nome da Diritto dei mercati agroalimentari (PAC, OCM, reg. 178/2002, alimento, EFSA, precauzione, DOP, IGP, STG, biologico, OP, impresa agricola…), altri da Diritto dell'Unione europea, Diritto commerciale 1, Diritto amministrativo 1, Economia politica.

## Tracce (Genovese, 15 voci, 12 distinte)
| traccia | lezione dell'aperta |
|---|---|
| 01 Definizione di alimento | u01-l2 |
| 02 Sicurezza alimentare (principio di precauzione) (anche voci 5 e 6) | u02-l1 |
| 03 Mutuo riconoscimento | u01-l3 |
| 04 Reg. 178/2002 | u01-l2 (con u02-l1) |
| 05 Responsabilità del prodotto difettoso | u02-l2 |
| 06 Etichetta | u03-l2 |
| 07 Informazioni obbligatorie UE e nazionali | u04-l1 |
| 08 Art. 39 reg. 1169/2011 | u04-l1 |
| 09 DOP e IGP | u05-l1 |
| 10 Biologico | u05-l3 |
| 11 Controlli e rintracciabilità (anche voce 14) | u06-l1/u06-l2 |
| 12 Pubblicità alimentare e comparativa | u06-l3 |
Nessuna traccia senza fonte.

## Aggiornamenti (16, verificati il 15 dicembre 2026 salvo agg-03 e agg-13)
PAC 2023-2027; reg. (UE) 2019/515; reg. (UE) 2019/1381 (non riletto); d.lgs. n. 211/2026 sui prodotti difettosi (Normattiva); pacchetto igiene e d.lgs. n. 27/2021; d.lgs. n. 231/2017; vino (reg. 2021/2117); OGM, novel food, NGT (reg. (UE) 2026/1388, EFSA) e l. n. 172/2023; decreti origine prorogati al 31 dicembre 2026; l. n. 75/2026 sui reati agroalimentari (Normattiva); reg. (UE) 2024/1143; biologico e l. n. 23/2022; controlli (reg. 2017/625, non riletto su EUR-Lex); d.lgs. n. 198/2021 e l. n. 61/2022; d.lgs. n. 145/2007 e d.lgs. n. 30/2026 (green claims); CCII.
Rimasto senza riscontro ufficiale diretto (per lo stadio d3): testo di EUR-Lex (bloccato), definizioni numeriche della l. n. 61/2022, articoli della l. n. 23/2022 oltre l'art. 1, sanzioni e autorità del d.lgs. n. 231/2017, pene dei nuovi artt. 517-sexies e 517-septies c.p., norma transitoria del d.lgs. n. 211/2026.

## Dubbi
Scritti in `piani/fase-anni/dubbi/diritto-agrario.md` (6 righe).
