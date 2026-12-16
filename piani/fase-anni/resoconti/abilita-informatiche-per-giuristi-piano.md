# Abilità informatiche per giuristi — stadio a (piano)

Esito del cancello `--stadio piano`: **VERDE**, 0 errori, 8 avvisi (blocchi a 5.852 e 8.120 parole, fuori dall'obiettivo 6.000–8.000 ma dentro i limiti; unità di 2–3 pagine, inevitabili con una dispensa di 18 pagine).

## Fonti e ossatura
- `testo/informatica-dispensa.txt`: dispensa di 18 pp. (PDF «informatica», senza autore, ferma al 2008 circa), ripulita: righe «[riquadro illeggibile]» e «N di 18» tolte, accenti caduti ricostruiti («pu» → «può», «tent» → «tentò», «ci che» → «ciò che»…), parole spezzate riunite.
- `testo/informatica-quiz.txt` (= `domande-esame/quiz-informatica-con-risposte.txt`): 66 voci del PDF «Risposte Informatica», 61 quesiti distinti. L'indirizzo d'esempio del quiz è scritto senza chiocciola.
- `lavoro/fonte.txt`: 24 pagine, 13.972 parole (misura del cancello). Pp. 1–12, 14–15, 17–18, 20–22 = dispensa (con spostamenti ai confini perché ogni argomento cominci a inizio pagina: vedi `ossatura.concordanza`). **Pp. 13, 16, 19, 23, 24 = pagine di aggiornamento** scritte nello stadio di piano sulle fonti ufficiali verificate in rete (Normattiva, EUR-Lex, Parlamento europeo, Commissione europea), perché il programma ufficiale (4 moduli: documento digitale e firme/PEC; banche dati; processo telematico e protezione dei dati; blockchain, IA, giustizia predittiva) chiede temi che la dispensa non tratta. Fonte dichiarata `aggiornamenti-ufficiali`.
- `lavoro/extra.txt`: il quiz (pp. 1001–1002). `riservato.txt` vuoto (nessun dato personale nei due PDF).

## Struttura
| Unità | Titolo | Pagine | Blocco | Lezioni |
|---|---|---|---|---|
| u01 | Il computer, il sistema operativo e le reti | 1–4 | g1 | 3 |
| u02 | Scrivere e presentare: Writer e Impress | 5–6 | g1 | 2 |
| u03 | Software libero, diritto d'autore e licenze | 7–9 | g1 | 2 |
| u04 | Crittografia, firma digitale e documento informatico | 10–13 | g2 | 2 |
| u05 | Posta elettronica, PEC e identità digitale | 14–16 | g2 | 2 |
| u06 | Informatica giuridica, banche dati e processo telematico | 17–19 | g2 | 2 |
| u07 | Reati informatici e lavoro al videoterminale | 20–22 | g2 | 2 |
| u08 | Protezione dei dati, cybersicurezza e intelligenza artificiale | 23–24 | g2 | 2 |

8 unità, 17 lezioni, 140 voci (2 riusate dal 1° anno: `garante-privacy`, `scrittura-privata`; stessi id e nomi delle altre materie nuove per `firma-digitale`, `posta-elettronica-certificata`, `domicilio-digitale`, `codice-dell-amministrazione-digitale`, `agenzia-per-l-italia-digitale`, `codice-privacy`, `diritto-d-autore`, `legge-sul-diritto-d-autore`, `programmi-per-elaboratore`, `testo-unico-sicurezza`, `vilipendio-di-confessione-religiosa`, `regolamento-sull-intelligenza-artificiale`).

## Tracce d'esame (fonte `quiz`)
61 tracce `esame-quiz-01…61` (61 quesiti distinti; le 5 ripetizioni del file sono unite nella stessa traccia). Ogni traccia ha `risposta` verificata, `rispostaNelFile`, `corretta` e `nota`. Regola per gli scrittori in `piano.json → regoleTracceQuiz`: ogni traccia → una multipla (o vero/falso) con `"esame": ["quiz"]`, più un'aperta d'esame per lezione. Risposte del file **corrette**: esame-quiz-31 (Formato pagina: l'allineamento è del paragrafo), esame-quiz-38 (cifrario di Cesare: l'algoritmo è la traslazione, il numero di posti è la chiave), esame-quiz-19 (l'hash si cifra, non si «genera», con la chiave privata); precisate: 12 (CC più liberale), 45 (memoria virtuale), 14, 50, 51, 60 (indirizzo email senza chiocciola). Docente in `fontiEsame`: Ugo Lopez (catalogo), da confermare (il sito del CdS indica Rosa Buonamassa).

Tracce per lezione: u01-l1 7, u01-l2 6, u01-l3 4, u02-l1 9, u02-l2 4, u03-l1 2, u03-l2 7, u04-l1 8, u04-l2 5, u05-l1 3, u05-l2 1, u06-l2 5.

## Aggiornamenti (17, 16 verificati il 15 dicembre 2026)
agg-01 OpenOffice/LibreOffice · agg-02 GPL v3 · agg-03 Creative Commons 4.0 · agg-04 software nella l. n. 633/1941 · agg-05 CAD, eIDAS, reg. (UE) 2024/1183, IT-Wallet · agg-06 PEC (d.P.R. n. 68/2005, non «l. n. 16/2003»; AgID al posto di DigitPA) · agg-07 domicilio digitale, INAD, SPID, CIE · agg-08 Normattiva dal 1861 · agg-09 PCT e PPT · agg-10 reati del codice penale nel testo vigente (640-ter, 612-bis, ingiuria depenalizzata, 595, 402 illegittimo, 494) · agg-11 l. n. 90/2024 · agg-12 pirateria e l. n. 93/2023 · agg-13 videoterminali (d.lgs. n. 81/2008) · agg-14 GDPR e d.lgs. n. 101/2018 · agg-15 NIS 2 (d.lgs. n. 138/2024) · agg-16 reg. (UE) 2024/1689, reg. (UE) 2026/1744, l. n. 132/2025, art. 612-quater c.p. · agg-17 Centro contro la pedopornografia (**non verificato**).
Fonti per il codice penale: testo vigente in `Norme/codice-penale` (da Normattiva).

## Avvisi lasciati
Parole dei blocchi e pagine delle unità: la materia è piccola (idoneità da 3 CFU); due blocchi è il minimo compatibile con il limite di 10.000 parole.
