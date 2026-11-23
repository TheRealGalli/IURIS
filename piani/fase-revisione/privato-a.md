# Diritto privato, revisione unità u01–u07 (revisore `a`, 23 novembre 2026)

Pagine 1–50 del testo IURIS (`studio/letture-src/testi/privato-iuris.txt`), rilette per intero e confrontate riga per riga
con le sintesi, le voci e tutte le domande. Codice civile dell'app non toccato; campo `eventi` non toccato; nessun id
cambiato, nessuna `pagine` o divisione in lezioni cambiata. File condivisi non toccati. `validate-content.mjs`: 0 errori,
0 avvisi su u01–u07 ed `esame.json`. Collegamenti `[[id]]` e `concetti` controllati con uno script: tutti esistono.

## Problema comune trovato

Quasi tutte le lezioni avevano la stessa struttura difettosa: una prima sintesi più paragrafi o sezioni accodate nei
giri successivi («Aggiornamenti e dettagli», «Precisazioni», «Esempi e figure vicine», paragrafi isolati in fondo) che
ripetevano due o tre volte gli stessi passaggi, in ordine diverso da quello del testo. Ho riscritto per intero le
lezioni di u02, u03, u04 (l1, l3, l4), u06 (l1, l2), u07 e integrato in modo mirato u01, u04-l2, u05, u06-l3, seguendo
l'ordine del testo IURIS e mettendo per ogni istituto: nozione, articolo, requisiti, effetti, confronto in tabella,
esempio. Le domande q033–q044 circa di ogni unità avevano in `concetti` l'elenco intero delle voci della lezione:
ristretti a quelli pertinenti.

## Numeri per unità

| Unità | Parole di sintesi (prima → dopo) | Domande (prima → dopo) | Aperte | Domande riscritte (doppioni o errate) |
|---|---|---|---|---|
| u01 | 3.103 → 3.266 | 44 → 50 | 3 → 6 | q036, q040, q043 |
| u02 | 2.649 → 2.797 (senza le ripetizioni) | 44 → 50 | 3 → 6 | q036, q044; q010, q026 corrette |
| u03 | 1.325 → 1.843 | 31 → 35 | 3 → 5 | q025, q030 |
| u04 | 4.336 → 5.306 | 69 → 73 | 11 → 13 | q046, q057, q042 (coppia ambigua); q060, q061 corrette |
| u05 | 1.973 → 2.450 | 34 → 36 | 6 → 7 | q025, q029 |
| u06 | 3.538 → 3.809 | 47 → 52 | 3 → 6 | q036 |
| u07 | 3.289 → 3.962 | 44 → 50 | 3 → 7 | q036, q040, q043; q010 (traccia d'esame Lobuono/Pennasilico) ampliata |

Ogni lezione ha ora almeno 16 domande e almeno 2 aperte con `traccia` e `punti`/`chiavi`. Le domande nuove sono
soprattutto casi pratici (equità chiesta dalle parti, abrogazione vs incostituzionalità su un contratto in corso, atto
emulativo, morte presunta e vendita dei beni, sosia e pseudonimo nello spot, comitato che non paga, genus numquam perit,
interruzione vs sospensione con i conti degli anni, transazione verbale vs vendita immobiliare verbale).

## Errori di fatto corretti

- u01-l3: la subordinazione delle fonti secondarie alla legge è negli artt. 3–4 preleggi, non nell'art. 1; la legge si abroga anche per referendum (art. 15 preleggi + art. 75 Cost.).
- u02: l'abrogazione richiede una fonte di grado **pari o superiore** (art. 15 preleggi), non «di pari grado» (lezione, `breve`, q010); legge straniera non accertata: prima i criteri di collegamento alternativi, poi la legge italiana (art. 14 l. 218/1995; lezione e q026); tolta la frase redazionale visibile «Esempio degli appunti» e il collegamento di «convenuto» alla voce azione.
- u03: situazioni di fatto protette contro violenza e **inganno**, non «clandestinità»; diritto soggettivo davanti al giudice ordinario «di regola»; voce successione: tolta la frase che richiamava l'errore della fonte, sostituita con l'art. 588 c.c.
- u04-l2: l'interdetto non è «incapace di riconoscere figli»: il riconoscimento è impugnabile (art. 266 c.c.); interdizione del minore nell'ultimo anno (art. 416); tra i legittimati il tutore o curatore (art. 417); annotazione (art. 423); revoca (art. 429); decreto di amministrazione di sostegno **entro sessanta giorni e immediatamente esecutivo** (art. 405), non «con effetto dal deposito».
- u06-l3 e voce atto-giuridico: «per ogni atto serve la capacità di intendere e di volere» → per gli atti in senso stretto basta di regola la capacità naturale; l'art. 2046 riguarda gli illeciti (riporto dal testo IURIS p. 38); tolto il collegamento di «alluvione» alla voce accessione.
- u07-l2: tolto il collegamento di «diritti inviolabili» (art. 24 Cost.) alla voce diritti della personalità e la frase redazionale «negli appunti».
- u07-l3, **p. 50 verificata** (cortecostituzionale.it, giurcost.org): la sent. **149/1995** riguarda la formula del giuramento del **testimone** (art. 251 c.p.c., sostituita dall'impegno a dire la verità); la sent. **334/1996** quella della **parte** (art. 238 c.p.c., tolte «religiosa e» e «davanti a Dio e agli uomini»). La sintesi ora lo distingue.

## Voci: pulizia

Nessuna voce tolta: tutte le 172 voci di u01–u07 sono termini di materia (nessun esempio, nessun lessico comune).
Tolti invece **alias fuorvianti**, che indicavano nozioni distinte dalla voce: «dimora» (residenza), «scomparsa»
(assenza), «ONLUS» (terzo-settore), «cosa» (bene), «avviamento» e «impresa» (azienda), «patrimonio autonomo»
(patrimonio), «remissione» (rinunzia), «beni pubblici» (beni-demaniali), «pubblica fede» e «querela di falso»
(atto-pubblico), «sottoscrizione» (scrittura-privata), «attore» e «convenuto» (azione). Voci di confine tenute:
nessuna in queste unità. Nel glossario dei testi (`glossario-diritto-privato.json`, condiviso) restano le etichette
«avviamento» → azienda, «beni pubblici» → beni-demaniali, «patrimonio autonomo» → patrimonio, «ONLUS» →
terzo-settore, «autonomia privata» → negozio-giuridico: portano a voci che spiegano il termine, non le ho toccate;
il coordinatore valuti.

## Errori del testo IURIS da correggere (non toccato)

| Pagina | Frase | Correzione |
|---|---|---|
| 50 | «La Corte costituzionale (sentenze 149/1995 e 334/1996) ha eliminato i riferimenti religiosi dalla formula» (detto del giuramento decisorio) | «La Corte costituzionale ha eliminato i riferimenti religiosi: la sent. 149/1995 dalla formula del giuramento del testimone (art. 251 c.p.c.), la sent. 334/1996 dall'ammonizione e dalla formula del giuramento della parte (art. 238 c.p.c.)» |
| 50 | «In passato il giudice doveva ammonire chi giurava sull'importanza religiosa e morale dell'atto» | esatto per l'art. 238 c.p.c.; basta collegarlo alla sola 334/1996 |

Nessun altro errore trovato nel testo IURIS pp. 1–49 (già riletto in `privato-001-049.md`).

## Giudizio

- **u01, u02, u03, u05, u07: pronte.** Sintesi fedeli e complete rispetto al testo, ordinate, con tabelle e casi.
- **u04: pronta**, la più ricca (tutte le tracce di Pennasilico e Lobuono sulla persona hanno risposta modello ampia).
- **u06: pronta**, ma u06-l1 resta a ~330 parole per pagina (992 parole): il testo è in gran parte elenchi e
  classificazioni, già tutti presenti.
- u07-l2 ha 788 parole per pp. 45–47; il contenuto delle pp. 45–46 c'è tutto (p. 47 è della lezione sulle prove).

## Dubbi

- Cittadinanza (u04, p. 23): termini dopo il d.l. 36/2025 per i discendenti non riverificati sul testo vigente della l. 91/1992 (come già segnalato).
- Cambiale e assegno non bollati non validi come titolo esecutivo (u06, p. 41): ripreso dal testo, non riverificato.
- Equità del giudice di pace: lasciato «cause di valore modesto» senza cifra (soglia dell'art. 113 c.p.c. non riverificata dopo la riforma Cartabia).
- Gli esempi aggiunti per chiarezza (deroga per i contratti con i consumatori, appartamento a Parigi, circolo culturale, diffida e matrimonio nei conti della prescrizione) sono illustrativi e annotati in `noteRedazione`.
