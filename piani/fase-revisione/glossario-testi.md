# Glossario dei testi (Originali) — resoconto del subagente `glossario-testi`

## Criterio
Glossari curati (`studio/letture-src/glossario-<slug>.json`) costruiti dalle voci di `corso.json` (nome, latino, alias, plurale, cognome delle persone), tenendo solo le forme presenti nel testo pubblicato (le etichette nuove hanno tutte almeno un'occorrenza). Sono stati esclusi:
- le parole comuni (diritto, norma, legge, Stato, regola, precedente, autorità, organo, procedimento, comune, tutela, azione, legato, assenza, essere, verità…);
- gli omonimi tra voci diverse (Institutiones, Digesta, Codex, Scevola, Gallo, «Punto di vista interno» in SSG…), sostituiti dalla forma specifica quando c'era;
- i cognomi ambigui (Romano, Croce, Gentile, Vecchio, Moro, Paolo, Tullio, Flavio, Aurelio, Nerva, Marciano, Longino, Segni, Nicola…), per cui resta solo nome e cognome;
- i numeri romani (III);
- le citazioni di articoli («art. …», «d.lgs.»), lasciate al collegamento automatico degli articoli;
- i titoli di opere uguali a frasi comuni («Il ragionamento giuridico», «Il concetto di diritto» in M-Z, «Il problema della giustizia» in SSG);
- gli alias impropri (per esempio «maggioranza assoluta» → quorum, «Norma fondamentale» → Grundnorm in costituzionale, «entrata in vigore» → vacatio legis).

La forma più lunga vince già nel meccanismo esistente, verificato: le etichette sono ordinate per lunghezza e non si collega dentro `[[…]]` né nei titoli.

## Misure (prima → dopo, per documento)
| Documento | Voci curate | Voci distinte collegate | Collegamenti | Ogni 100 parole | Capoversi senza collegamenti | Capoversi con più di 8 |
|---|---|---|---|---|---|---|
| costituzionale | 248 → 669 | 637 → 657 | 2230 → 5164 | 1,70 → 3,93 | 52,0% → 23,3% | 1 → 8 |
| romano | 0 → 525 | 520 → 526 | 1414 → 3997 | 1,50 → 4,25 | 63,0% → 26,0% | 2 → 15 |
| privato | 361 → 429 | 392 → 402 | 3559 → 4668 | 2,52 → 3,30 | 35,0% → 26,0% | 2 → 6 |
| filosofia M-Z | 63 → 351 | 348 → 356 | 929 → 1550 | 2,01 → 3,36 | 43,8% → 22,9% | 0 → 0 |
| filosofia SSG | 54 → 376 | 369 → 380 | 1564 → 3051 | 2,00 → 3,89 | 43,0% → 20,6% | 1 → 4 |
| filosofia A-L | 27 → 399 | 389 → 423 | 1265 → 2142 | 1,84 → 3,12 | 48,2% → 30,1% | 0 → 0 |

Le voci distinte crescono poco perché il collegamento automatico copriva già i concetti delle lezioni, una sola volta per sezione. Il guadagno sta nella ripetizione per capoverso e nella copertura dei capoversi.

I capoversi densi sono riepiloghi ed elenchi di giuristi e di fonti (Romano u10, u14; SSG u16-l5 con 19 collegamenti in 118 parole). Ogni collegamento è corretto. Non ho ridotto la densità.

## Errori trovati a campione e corretti
Ho letto circa 60 capoversi per M-Z, SSG e Romano e i capoversi più densi di A-L. Correzioni fatte:
- «Il ragionamento giuridico» collegava frasi comuni all'opera di Schauer;
- «Il concetto di diritto» generico in M-Z;
- «Longino» (Calpurnio Longino) collegato a Cassio Longino;
- «Conti», «permesso» (participio), «Contratto» (participio), «Piega», «Essere», «Verità», «Universale» in filosofia;
- «Grazie», «Comune», «Giudicati» in costituzionale;
- «Legato», «Assenza», «Tutela», «Superficie» in privato;
- «Il processo» (Kafka), «leggi speciali» (anni di piombo);
- «Diritti naturali» confuso con «diritto naturale»;
- «ragione declamata», «principio di utilità», «utilitarismo della regola» spostati sulle voci proprie.

**Non verificato:** a costituzionale e privato non è stato applicato il campione di 60 capoversi, per mancanza di tempo. Hanno avuto solo il controllo sugli elenchi delle etichette.

## Modifiche al codice
`studio/scripts/sync-letture.mjs`, solo prestazioni e con output identico (verificato sulle misure dei documenti non toccati):
- il testo senza collegamenti di un capoverso si calcola una volta per capoverso invece che una volta per etichetta;
- l'elenco ordinato delle etichette si costruisce una volta per sezione invece che una volta per blocco.

## Controlli
- `node scripts/sync-letture.mjs`: riuscito, 17.348 blocchi.
- **Non eseguiti** per l'interruzione richiesta: `npm run check:letture`, `check-originali`, `check-segni-migrati`. Vanno lanciati dal coordinatore.
- Collegare non cambia il testo piano dei blocchi (`piano()` è invariante), quindi le ancore dei segni non dovrebbero spostarsi: va comunque confermato con `check-segni-migrati`.

## Voci mancanti o da sistemare (segnalate, non create)
- Romano: per l'età regia (u16) esistono comizi curiati, centuriati e tributi, tribuno della plebe, patrizi, plebe, Servio Tullio, età regia. Sono già nel glossario. Non esistono voci per re/rex, curie e tribù.
- Molte etichette curate preesistenti di privato e costituzionale hanno 0 occorrenze nel testo attuale. Sono innocue e sono state lasciate.
- Il collegamento automatico usa alias generici (precedente → precedente-giudiziale, legislatore → parlamento, regole → regola, costitutività → norma-costitutiva). Si correggono negli alias delle voci, che sono contenuti delle materie.
