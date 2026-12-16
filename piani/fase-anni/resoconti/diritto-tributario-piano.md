# Diritto tributario — stadio a (piano)

Cartella `Diritto Tributario`, slug `diritto-tributario`, 3° anno LMG (A-L Uricchio, M-Z Selicato, I semestre, 9 CFU), SSG 2° anno (Uricchio). Colore `#a16207`.

## Fonti e testo pulito

In `00 - Appunti e fonti/testo/` (righe `=== pagina N ===`):

| file | fonte | pp. | uso |
|---|---|---|---|
| tesauro-compendio.txt | riassunto del Compendio Tesauro, 8ª ed. 2020 | 209 | ossatura, parte generale e capp. 20-21, 23-27 |
| singoli-tributi.txt | dispensa sui singoli tributi (IRPEF, redditi, IRES), aggiornata al 2025 | 94 | ossatura al posto dei capp. 17-19 |
| iva.txt | dispensa IVA, aggiornata al 2025 | 24 | ossatura al posto del cap. 22 |
| tributario-digitale.txt | riassunto di Paparella e Del Federico, Diritto tributario digitale (2023) | 31 | ossatura u40-u45, solo M-Z |
| uricchio-riassunto.txt | riassunto del manuale Uricchio | 142 | confronto (extra 1001-1142) |
| domande-selicato.txt | domande frequenti di Selicato | 2 | tracce |

Pulizia: tolte intestazioni e piè di pagina delle piattaforme di condivisione con nome ed email di chi ha scaricato (elenco in `lavoro/riservato.txt`), legature del riassunto Uricchio corrette a dizionario (8/2/5 → ti, 6/< → tti, ecc.), righe riunite. Nessun dato personale nei testi (controllo del cancello verde).

`lavoro/fonte.txt`: 283 pagine IURIS, 168.478 parole; concordanza in `piano.json` (ossatura). `lavoro/extra.txt`: Uricchio 1001-1142 e capitoli esclusi del Compendio 2089-2141, 2157-2173.

## Struttura

45 unità, 108 lezioni (tutte ≤ 4 pagine), 24 blocchi (g1-g24) di 4.600-8.900 parole. Parte generale u01-u15 (fonti, principi, obbligazione, dichiarazione, Statuto, istruttoria, accertamento, abuso, riscossione, rimborsi, sanzioni, reati, processo); parte speciale u16-u37 (IRPEF e redditi, IRES, gruppi, redditi transnazionali, operazioni straordinarie, IVA, registro, successioni, altri tributi, tributi locali); u38-u39 fiscalità UE e internazionale; u40-u45 diritto tributario digitale (solo M-Z).

Avvisi accettati: g7-g8 (processo, 5.760 e 4.769 parole) e g14 (componenti negativi IRES, 4.611) sotto l'obiettivo, g1, g2, g5, g13, g15, g21 sopra: unirli o dividerli avrebbe spezzato capitoli o superato 10.000 parole. g22 (5.606) e g20 (5.864) di poco sotto.

## Voci

511 voci (4-6 per lezione), 9 riusate dal 1° anno (capacità contributiva, federalismo fiscale, autonomia finanziaria, interpretazione autentica, circolare amministrativa, analogia, principio di sussidiarietà, impresa familiare, trust). Omonimi con altre materie distinti con id propri e nota (territorialità, doppio binario, onnicomprensività, giudizio di ottemperanza, atti impugnabili, abuso del diritto tributario, autotutela tributaria). Nomi allineati a quelli delle altre materie del piano (Taricco, aiuti di Stato, OCSE, scritture contabili, principio di competenza…).

## Tracce

59 tracce di Selicato (corso `uniba-lmg-1-mz`): 1-58 come numerate, la 5.1 (inversione contabile) è `esame-selicato-59`. Tutte collegate a lezioni e voci, nessuna `senzaFonte`; la 19 (sussidiarietà) è coperta solo in parte dall'ossatura (dubbio). Le 56-58 (legge delega, riscossione, riforma della giustizia) si rispondono con gli aggiornamenti. Nella 58 il PDF ha «220/202», corretto in 220/2023.

## Aggiornamenti (28)

Verificati il 15 dicembre 2026 su Normattiva (testi vigenti della raccolta Norme), temi.camera.it (riforma fiscale e testi unici), dossier della Camera, Agenzia delle entrate, ADM, MEF: legge delega 111/2023 e decreti; Statuto riscritto (d.lgs. 219/2023); adempimento collaborativo; contraddittorio e vizi; CPB e redditometro; riscossione (110/2024); transazione fiscale (CCII); interpello antiabuso; sanzioni e reati (87/2024); corti di giustizia tributaria (l. 130/2022, d.lgs. 220/2023, TU 175/2024 dal 2027); monocratico 10.000 euro; prova e appello; residenza e neo-residenti; tre scaglioni con il 33% dal 2026; forfetario; cripto 33%; IRES (residenza, ACE, aliquota); fiscalità internazionale e imposta minima globale; IVA e TU IVA; successioni (139/2024); dogane (141/2024); tributi locali (147/2026); Pillar Two; imposta sui servizi digitali. Due voci non verificate (DAC8, cedolare secca): `verificato: false`, nei dubbi.

Testi unici: tutti applicabili dal 1° gennaio 2027; fino ad allora si citano TUIR, d.P.R. 600/1973, d.P.R. 633/1972, d.lgs. 546/1992.

## Classi

A-L: u01-u39 (parte digitale fuori programma). M-Z: tutto. SSG: elenco provvisorio senza u29 e u38-u45.

## Cancello

`node piani/strumenti/cancello.mjs "Diritto Tributario" --stadio piano`: VERDE, 0 errori, 14 avvisi (parole dei blocchi, voci per lezione in g10, g15, g23).

## Dubbi

Nove righe in `piani/fase-anni/dubbi/diritto-tributario.md` (programma A-L/SSG, sussidiarietà, bilancio 2027, soglie non verificate).
