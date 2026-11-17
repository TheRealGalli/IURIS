# Audit — Filosofia del diritto SSG (glossario, approfondimenti, schede inverse, relazioni)

Revisore `filosofia-ssg`, 17 novembre 2026. Gli approfondimenti li hanno controllati sette sotto-revisori, ciascuno
su file diversi e con verifica in rete. Io ho controllato glossario, schede inverse, relazioni e definizioni segnalate.
Non ho rifatto le sintesi delle unità.

## Numeri

- **Approfondimenti con testo**: 227, controllati tutti (oltre-10, 11, 20, 40–52). Ci sono anche le 202 voci di
  `oltre-60.json`, che hanno solo collegamenti: le ho controllate nel giro sulle relazioni.
  - Per gli id presenti in più file, nell'app vince il testo dell'ultimo file. Siccome `oltre-60` ha solo
    collegamenti, nessun testo ne copre un altro.
- **Corretti per errori di fatto**: 30 circa (elenco sotto).
- **Riscritti per qualità**: 85 circa.
  - **Riscritti tutti**: `oltre-43`…`oltre-51`, 69 voci. Erano esercizi generici, senza date, autori né opere, e
    ripetevano la definizione. Ora hanno 150–210 parole ciascuno, con fatti verificati e una fonte aperta.
  - **Altri file**: 16 voci riscritte, tra cui `giustizia`, `diritto`, `giusnaturalismo`, `filosofia-del-diritto`,
    `grundwert`, `giuridicita`, `antonio-incampo`, `herbert-hart`, `schema-semanticamente-aperto` e
    `norme-di-riconoscimento`.
- **Nuovi approfondimenti**: nessuno. La copertura è già del 55% delle voci (227 su 412).
- **URL**:
  - non restano link a `therealgalli.github.io/IURIS/originali/…` (in `oltre-43`…`51` non ce n'erano già più);
  - nessun link a Wikipedia: i 2 che c'erano sono diventati Treccani DBI (Carnelutti) e Stanford Law (Friedman);
  - **tolti o sostituiti 13 URL** che non si aprivano o dicevano altro:
    - Gutenberg (2), pure.mpg.de (PDF di Austin, 2), Uniba (anti-bot), univie, APA, openyls;
    - la pagina sulla legal interpretation della SEP (al suo posto Schauer, NYU Law Review);
    - Nobel bio e Nobel slide (al loro posto il comunicato o la SEP);
    - foucault.info, che era il saggio sbagliato (al suo posto la SEP);
    - bibliotecadigitale.laterza, con certificato non valido (al suo posto la scheda Laterza);
  - **aggiunte circa 40 fonti verificate**: SEP, NobelPrize, EUR-Lex, Normattiva, NDB, Heidelberg, Gießen, Lincei,
    Ghislieri, Ediciones Complutense, Vanderbilt e altre.
- **Glossario**: da 120 a 128 voci.
  - Aggiunte 8 `premessa` per voci la cui definizione cominciava in modo vago («Il corso…», «Nel corso…»):
    `algoritmi`, `effetto-csi`, `legalita`, `nomos`, `norma-individuale`, `sovranita`, `spettatore-acclamante`,
    `zeitgeist`.
  - Corrette 4 voci:
    - Habermas: da «n. 1929» a 1929–2026;
    - Carcaterra: aggiunto professore emerito alla Sapienza;
    - Lenoble: filosofo del diritto belga, UCLouvain;
    - Conte: domanda «Chi era…?».
- **Definizioni nelle unità**: ho controllato tutte le 412 voci. La mediana è di 75 parole; nessuna voce sta sotto
  le 40 parole e 17 restano tra 51 e 59. Le persone hanno tutte la premessa con le date, e le date coincidono con le
  unità. Non ci sono alias uguali al nome di un'altra voce né messaggi redazionali.
- **Schede inverse**: 168 controllate, 13 corrette. Nessuna contiene il termine o un suo alias.
- **Relazioni**: da 808 a 850, cioè da 1,96 a 2,06 per voce.
  - Archi tolti dai sotto-revisori: 10, in `oltre-10`, senza riscontro negli appunti (per esempio
    giustizia→efficacia «secondo Incampo», wittgenstein→ordinamento «Tractatus 2.05», anselmo→giustizia).
  - Etichette corrette: 6 in `oltre-60`, una decina nei file `oltre-10`, `40` e `52`.
  - Archi aggiunti: 42, per le voci rimaste con 0 o 1 collegamento (`intersoggettivita`, `politica`,
    `realite-deontique`, `paradosso-del-barbiere`, `circolo-di-vienna`, `ricerche-logiche`, i tipi di
    interpretazione, `thomas-mathiesen`, `piega`, `codice-napoleone`, `dovere-perfetto`…).
- **Validazione**: `validate-content.mjs` dà 0 errori su tutti gli `oltre-*.json` e su u01–u20. Glossario e schede
  inverse sono JSON valido. Il formato del file è rimasto identico.

## Errori di fatto trovati e corretti

**Approfondimenti**
- **Kelsen**: morì a Berkeley, non «California». Fu «tra i principali redattori», non «autore», della Costituzione
  austriaca.
- **Habermas**: è morto il 14 marzo 2026 a Starnberg (annuncio di Suhrkamp). Corretti anche `oltre-40`, il `breve` di
  u01, il glossario e la scheda inversa.
- **Searle**: il luogo di morte («Florida») non è verificabile ed è stato tolto.
- **Irti**: morto l'11 giugno 2026 (Lincei); «professore emerito» non è confermato.
- **Grundnorm** come *Vernunftsakt* «per Incampo», **Tractatus 2.05**, **Stuckart e Globke** «negli appunti»,
  **Anselmo e la misericordia**: sono tesi attribuite al corso che negli appunti non ci sono. Tolte o riscritte.
- **Hart**: l'esempio del *Concetto di diritto* non è «il bandito e l'esattore» ma il rapinatore armato e l'impiegato
  di banca.
- **Il mercante di Venezia**: Porzia non è «dottore di Padova». Si traveste da giovane dottore (Baldassarre) mandato
  dal giurista padovano Bellario.
- **Norimberga**: 24 imputati, ma i giudicati furono 22.
- **Costituzione di Weimar**: approvata il 31 luglio e promulgata l'11 agosto 1919.
- **Criterio teleologico**: attribuito per errore a Savigny; si deve soprattutto a Jhering.
- **Frege**: l'opera è *Leggi fondamentali dell'aritmetica*, non *Principi*.
- **«Materialismo dialettico»**: non è un'espressione di Engels.
- **Kafka**: non pubblicò «quasi tutto postumo»; in vita uscirono i racconti.
- **Debord**: morì a Bellevue-la-Montagne, non a Parigi.
- **Ascarelli**: «commercialista» → studioso di diritto commerciale.
- **Postmoderno**: il termine non nasce con Jencks nel 1977.
- **Rechtsstaat**: non lo inventa von Mohl, che lo diffonde.
- **Corte costituzionale austriaca** «prima» al mondo: corretto (la Cecoslovacchia la prevedeva già dal febbraio 1920).
- **Sorvegliare e punire**: «ottant'anni dopo» → circa tre quarti di secolo.
- **Cordero**: la frase sugli scacchi «un po' più serio» è ora presentata come detta dal corso, perché nelle opere non
  si trova.

**Unità** (correzioni puntuali delle definizioni)
- **Jacques-Alain Miller** (u10, definizione ed evento): il saggio *La machine panoptique de Jeremy Bentham* fu
  scritto nel 1973 (bibliografia dei Cahiers pour l'analyse, Kingston) e pubblicato in francese nel 1975, lo stesso
  anno di *Sorvegliare e punire*.
  - Prima diceva che «precede di qualche anno» *Sorvegliare e punire*. L'anno dell'evento resta il 1973 (anno di
    stesura); la descrizione ora indica la pubblicazione nel 1975.
- **`hard-power` e `soft-power`** (u15): lo *smart power* non è un sinonimo del soft power; per Nye è la combinazione
  di hard e soft power. Ho lasciato l'alias, perché il corso usa l'espressione in quel senso.
- **`leviatano`** (u15): il libro non «si apre con la metafora del teatro». L'immagine teatrale (persona e attore) è
  nel cap. XVI; l'Introduzione parla dello Stato come «uomo artificiale».
- **`simulacro`** (u16): la «copia senza originale» è una formula soprattutto di Baudrillard (1981), non di Debord.
- **`contenuto-minimo-di-diritto-naturale`** (u11): si trova nel cap. IX del *Concetto di diritto*, non «nelle norme di
  riconoscimento». La «ripresa di Radbruch» è indicata come lettura del corso (Hart criticò Radbruch nel 1958).
- **`effetto-csi`** (u17): gli schemi interiorizzati da giudici e giurie sono un'ipotesi del corso. Le ricerche
  empiriche (Shelton, 2006) non provano un effetto diretto.
- **`gaetano-carcaterra`** (u06): che Antonio Carcaterra fosse suo padre non è verificabile in rete; ora la definizione
  dice «indicato come suo padre» dal corso.

**Schede inverse**
- Ross non «disprezza» ma critica (era rimasto il vecchio verbo).
- Gödel «il più grande logico» → tra i maggiori.
- Weber «padre delle scienze sociali» → tra i fondatori della sociologia.
- Lyotard non «dà nome» al postmoderno.
- Legendre è storico del diritto e psicoanalista.
- Morris è un filosofo, non un «semiologo».
- Critical Legal Studies: nati a fine anni Settanta.
- Law and Literature: anni Settanta, *The Legal Imagination* (1973).
- Jhering: «il corso gli attribuisce» l'esempio dei cani.

**Relazioni**
- Gödel «fu amico di» Kelsen → «è attivo nella stessa Vienna di».
- *La condizione postmoderna* non «dà nome al» postmoderno.
- Moore non «riprende la» legge di Hume.
- Il diritto ed economia non «deve molto a» Hayek.
- Friedman non «contribuisce al» Law and Literature.
- Lo status deontico non «coincide con la» modalità deontica.

## Id diversi da Filosofia A-L e M-Z

Sono 8 coppie, tra cui `herbert-hart`/`hart`, `edmund-husserl`/`husserl` e `muessen`/`mussen`. Non li ho cambiati.
Ho confrontato le date e le tesi principali: le definizioni non si contraddicono.

## Giudizio

- Gli approfondimenti vecchi `oltre-43`…`51` erano quasi vuoti, ma non sbagliati. Gli errori veri stavano in
  `oltre-10`, `40`, `41` e `42`:
  - date e luoghi di morte inventati (Kelsen, Searle, Debord);
  - attribuzioni al corso senza riscontro;
  - esempi di Hart e Shakespeare citati male.
- Il nuovo `oltre-52` aveva 2 errori (Frege, contenuto minimo) e una citazione non verificabile (Cordero).
- Dopo questo passaggio il materiale mi sembra affidabile. Il punto più debole resta la parte di attribuzioni che
  il corso fa a voce e che non si possono verificare.

## Dubbi rimasti

- **Miller**: la sede della prima pubblicazione (*Ornicar?* n. 3, 1975) non è confermata.
- **Esempio dei cani e dell'orso**: l'attribuzione a Jhering non si trova in fonti esterne.
- **Carcaterra**: la parentela con Antonio Carcaterra non è verificata.
- **Art. 32 c.p.**: non ho trovato il testo del 1930.
- **«Sintasseologica» e «praxeologica»**: sono termini del solo lessico di Incampo.
- **Pagine non aperte**:
  - Gutenberg 50922 (`oltre-10`) è verificata solo tramite ricerca;
  - UCL Bentham Project e il comunicato Nobel 2009 rispondono 403.
- **u11 `herbert-hart`**: la formula «Searle ne è il correlato postmoderno» è del corso; non l'ho toccata.
- **Voci ancora con un solo arco**:
  - `franco-cordero`, `anni-di-piombo`, `steuerungstheorie`, `interpretazione-dogmatica`, `intersoggettivita`;
  - non ho trovato collegamenti ovvi e certi.
