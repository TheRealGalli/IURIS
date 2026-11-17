# Diritto privato: cronologia arricchita (subagente `privato-cronologia`, 17 novembre 2026)

## In breve

- Eventi (id distinti): **70 → 197** (127 nuovi). Toccato solo il campo `eventi` delle unità `u01`–`u27`
  (riscritte con `json.dumps(indent=2)`, identico al formato originale; nessun altro campo cambiato).
- Fonte: rilettura del testo IURIS (`studio/letture-src/testi/privato-iuris.txt`) con estrazione di tutti gli atti
  «n/anno», delle date «giorno mese anno» e degli anni citati (circa 420 frasi), poi scelta manuale. Ogni evento nuovo è
  citato nel testo alla pagina indicata in `pagine` (pagina precisa, non l'intervallo dell'unità).
- Domande: **nessuna aggiunta a mano**. Le domande sulle date le genera l'app dagli eventi
  (`studio/src/lib/domande-eventi.ts`: «Quando…?» per ogni evento e `ordina` a gruppi di 5 per unità).
- Validazione: tutte le 27 unità 0 errori (u11 ha 2 avvisi già esistenti sulla lunghezza di `u11-l3`).
- Stesso fatto in più unità = stesso id (il sync li unisce); verificato che gli id nuovi non collidono con gli esistenti
  e che tutte le `concetti` siano voci definite in privato.

## Eventi per unità (id distinti presenti nell'unità)

| Unità | Prima | Dopo | | Unità | Prima | Dopo |
|---|---|---|---|---|---|---|
| u01 | 8 | 15 | | u15 | 1 | 4 |
| u02 | 4 | 14 | | u16 | 0 | 4 |
| u03 | 1 | 2 | | u17 | 0 | 2 |
| u04 | 8 | 28 | | u18 | 0 | 4 |
| u05 | 3 | 8 | | u19 | 0 | 3 |
| u06 | 1 | 6 | | u20 | 0 | 4 |
| u07 | 0 | 4 | | u21 | 10 | 29 |
| u08 | 0 | 12 | | u22 | 3 | 19 |
| u09 | 0 | 3 | | u23 | 2 | 6 |
| u10 | 2 | 3 | | u24 | 2 | 6 |
| u11 | 0 | 4 | | u25 | 18 | 27 |
| u12 | 1 | 3 | | u26 | 2 | 9 |
| u13 | 2 | 4 | | u27 | 0 | 3 |
| u14 | 2 | 4 | | **Totale id distinti** | **70** | **197** |

Eventi esistenti ripresi con lo stesso id in altre unità dove il testo li cita: riforma del diritto di famiglia (u02,
u09, u26), riforma della filiazione (u02, u26), negoziazione assistita e riforma Cartabia (u02; Cartabia anche u04),
regolamento successioni (u02), Codice civile 1865 (u19), legge antiusura (u20), Codice del consumo (u16), TUB (u06),
legge sulle locazioni abitative (u17).

## Eventi aggiunti, per anno

| Data | Titolo | Id | Unità |
|---|---|---|---|
| 13 giugno 1912 | Prima legge organica sulla cittadinanza | `ev-legge-cittadinanza-1912` | u04 |
| 16 febbraio 1913 | Legge notarile | `ev-legge-notarile` | u06 |
| 23 maggio 1924 | Regolamento di contabilità generale dello Stato | `ev-regolamento-contabilita-1924` | u06 |
| 24 giugno 1929 | Legge sui culti ammessi | `ev-legge-culti-ammessi` | u25 |
| 11 febbraio 1929 | Patti Lateranensi | `ev-patti-lateranensi` | u25 |
| 22 aprile 1941 | Legge sul diritto d'autore | `ev-legge-diritto-d-autore` | u04 |
| 17 agosto 1942 | Legge urbanistica | `ev-legge-urbanistica` | u08, u21 |
| 23 novembre 1944 | Soppressione dell'ordinamento corporativo | `ev-soppressione-ordinamento-corporativo` | u01, u16 |
| 10 dicembre 1948 | Dichiarazione universale dei diritti dell'uomo | `ev-dichiarazione-universale-1948` | u04 |
| 4 novembre 1950 | Convenzione europea dei diritti dell'uomo | `ev-cedu` | u04 |
| 18 aprile 1951 | Trattato di Parigi (CECA) | `ev-trattato-di-parigi` | u01 |
| 6 dicembre 1962 | Nazionalizzazione dell'energia elettrica | `ev-nazionalizzazione-elettrica` | u08 |
| 26 maggio 1965 | Prelazione agraria | `ev-prelazione-agraria-1965` | u22 |
| 22 luglio 1966 | Affrancazione dell'enfiteusi | `ev-legge-607-1966` | u09 |
| 15 luglio 1966 | Legge sui licenziamenti individuali | `ev-legge-licenziamenti-1966` | u19 |
| 16 dicembre 1966 | Patti internazionali di New York | `ev-patti-onu-1966` | u04 |
| 14 agosto 1971 | Prelazione del proprietario confinante | `ev-prelazione-confinante-1971` | u22 |
| 26 ottobre 1973 | Convenzione di Washington sul testamento internazionale | `ev-convenzione-washington-testamento` | u26 |
| 22 ottobre 1974 | Cassazione n. 3022/1974 sulle garanzie del venditore | `ev-cass-3022-1974` | u21 |
| 10 maggio 1976 | Usucapione speciale della piccola proprietà rurale | `ev-legge-346-1976` | u11 |
| 3 maggio 1982 | Legge sui contratti agrari | `ev-contratti-agrari-1982` | u22 |
| 14 aprile 1982 | Rettificazione dell'attribuzione di sesso | `ev-legge-164-1982` | u04 |
| 29 gennaio 1983 | Cassazione n. 829/1983 sull'aliud pro alio | `ev-cass-829-1983` | u21 |
| 18 febbraio 1984 | Accordo di revisione del Concordato | `ev-accordo-villa-madama` | u25 |
| 28 febbraio 1985 | Legge sul condono edilizio | `ev-condono-edilizio-1985` | u08, u21 |
| 1 luglio 1985 | Convenzione dell'Aja sui trust | `ev-convenzione-aja-trust` | u19 |
| 20 dicembre 1985 | Direttiva 85/577/CEE sui contratti fuori dei locali commerciali | `ev-direttiva-fuori-locali` | u21 |
| 20 maggio 1985 | Legge sugli enti ecclesiastici | `ev-enti-ecclesiastici-1985` | u05 |
| 22 settembre 1988 | Nuovo codice di procedura penale | `ev-codice-procedura-penale-1988` | u15 |
| 24 maggio 1988 | Responsabilità per prodotti difettosi | `ev-prodotti-difettosi-1988` | u24 |
| 24 marzo 1988 | Sentenza 364/1988 sull'ignoranza della legge | `ev-sentenza-364-1988` | u02 |
| 3 febbraio 1989 | Ruolo dei mediatori | `ev-ruolo-mediatori-1989` | u22 |
| 15 dicembre 1990 | Assegni senza autorizzazione o senza provvista | `ev-legge-386-1990` | u23 |
| 8 novembre 1991 | Legge sulle cooperative sociali | `ev-cooperative-sociali-1991` | u05 |
| 11 agosto 1991 | Legge quadro sul volontariato | `ev-legge-volontariato-1991` | u05 |
| 17 febbraio 1992 | Limite alla fideiussione per obbligazioni future | `ev-fideiussione-omnibus-1992` | u22 |
| 25 febbraio 1992 | Indennizzo per danni da vaccinazioni e trasfusioni | `ev-legge-210-1992` | u04 |
| 11 febbraio 1992 | Legge sulla fauna selvatica | `ev-legge-fauna-selvatica` | u08 |
| 3 febbraio 1992 | Sentenza 25/1992 sul divieto di cumulo | `ev-sentenza-25-1992` | u11 |
| 7 febbraio 1992 | Trattato di Maastricht | `ev-trattato-di-maastricht` | u01 |
| 29 maggio 1993 | Convenzione dell'Aja sull'adozione internazionale | `ev-convenzione-aja-adozione` | u25 |
| 5 aprile 1993 | Direttiva 93/13/CEE sulle clausole abusive | `ev-direttiva-clausole-abusive` | u16 |
| 29 dicembre 1993 | Accertamento e certificazione della morte | `ev-legge-578-1993` | u04 |
| 8 ottobre 1996 | Sentenza 334/1996 sulla formula del giuramento | `ev-sentenza-334-1996` | u07 |
| 28 febbraio 1997 | Trascrizione del contratto preliminare | `ev-trascrizione-preliminare-1997` | u18, u27 |
| 18 giugno 1998 | Legge sulla subfornitura | `ev-subfornitura-1998` | u14, u22 |
| 25 luglio 1998 | Testo unico sull'immigrazione | `ev-testo-unico-immigrazione` | u02 |
| 24 febbraio 1998 | Testo unico della finanza | `ev-tuf` | u06, u22 |
| 30 dicembre 1999 | Depenalizzazione dell'assegno a vuoto | `ev-depenalizzazione-assegni-1999` | u23 |
| 25 maggio 1999 | Direttiva 1999/44/CE sulla vendita dei beni di consumo | `ev-direttiva-vendita-beni-consumo` | u21 |
| 1 aprile 1999 | Legge sui prelievi e trapianti di organi | `ev-legge-trapianti-1999` | u04 |
| 10 maggio 1999 | Sentenza 167/1999 sul passaggio coattivo | `ev-sentenza-167-1999` | u09 |
| 2 giugno 1999 | Soppressione delle preture | `ev-soppressione-preture` | u25, u26 |
| 3 novembre 2000 | Nuovo ordinamento dello stato civile | `ev-ordinamento-stato-civile` | u04 |
| 18 agosto 2000 | Testo unico degli enti locali | `ev-tuel` | u06 |
| 30 ottobre 2001 | Sezioni Unite n. 13533/2001 sull'onere della prova | `ev-cass-su-13533-2001` | u20 |
| 6 giugno 2001 | Testo unico dell'edilizia | `ev-testo-unico-edilizia` | u08, u21 |
| 8 giugno 2001 | Testo unico sulle espropriazioni | `ev-testo-unico-espropriazioni` | u08 |
| 26 febbraio 2001 | Trattato di Nizza | `ev-trattato-di-nizza` | u01 |
| 5 luglio 2002 | Sentenza 318/2002 sull'equo canone agrario | `ev-sentenza-318-2002` | u22 |
| 9 aprile 2003 | Decreto sul commercio elettronico | `ev-commercio-elettronico-2003` | u21 |
| 11 luglio 2003 | Sentenza 233/2003 sul danno non patrimoniale | `ev-sentenza-233-2003` | u24 |
| 22 gennaio 2004 | Codice dei beni culturali e del paesaggio | `ev-codice-beni-culturali` | u08 |
| 29 ottobre 2004 | Trattato che adotta una Costituzione per l'Europa | `ev-costituzione-per-l-europa` | u01 |
| 6 maggio 2004 | Legge sull'affiliazione commerciale | `ev-legge-franchising` | u21, u22 |
| 7 marzo 2005 | Codice dell'amministrazione digitale | `ev-cad` | u07 |
| 7 settembre 2005 | Codice delle assicurazioni private | `ev-codice-assicurazioni` | u22 |
| 20 giugno 2005 | Tutela degli acquirenti di immobili da costruire | `ev-dlgs-122-2005` | u18 |
| 14 maggio 2005 | Limiti temporali alla restituzione dei beni donati | `ev-legge-80-2005-donazioni` | u26 |
| 17 agosto 2005 | Legge sulla vendita diretta a domicilio | `ev-vendita-diretta-2005` | u22 |
| 20 febbraio 2006 | Dal «sordomuto» al sordo | `ev-legge-95-2006` | u04 |
| 10 febbraio 2006 | Sentenza 50/2006 sulla dichiarazione di paternità | `ev-sentenza-50-2006` | u25 |
| 21 novembre 2007 | Decreto antiriciclaggio | `ev-antiriciclaggio-2007` | u13, u23 |
| 24 ottobre 2007 | Sentenza 348/2007 sull'indennità di esproprio | `ev-sentenza-348-2007-esproprio` | u08 |
| 15 luglio 2009 | Stretta sulla cittadinanza per matrimonio | `ev-cittadinanza-2009` | u04 |
| 1 dicembre 2009 | Entrata in vigore del Trattato di Lisbona | `ev-lisbona-in-vigore` | u01, u04 |
| 18 giugno 2009 | Misure di coercizione indiretta (art. 614-bis c.p.c.) | `ev-misure-coercitive-2009` | u07 |
| 2 luglio 2010 | Codice del processo amministrativo | `ev-codice-processo-amministrativo` | u03 |
| 4 marzo 2010 | Mediazione civile e commerciale | `ev-mediazione-civile-2010` | u02, u11 |
| 8 ottobre 2010 | Sentenza 293/2010 sull'acquisizione sanante | `ev-sentenza-293-2010` | u08 |
| 26 marzo 2010 | Soppressione del ruolo dei mediatori | `ev-soppressione-ruolo-mediatori` | u22 |
| 23 maggio 2011 | Codice del turismo e nuova multiproprietà | `ev-codice-turismo` | u10, u21 |
| 25 ottobre 2011 | Direttiva 2011/83/UE sui diritti dei consumatori | `ev-direttiva-diritti-consumatori` | u21 |
| 13 maggio 2011 | Nuovo calcolo della soglia d'usura | `ev-dl-70-2011-usura` | u12 |
| 10 giugno 2011 | Sentenza 181/2011 sulle aree agricole | `ev-sentenza-181-2011` | u08 |
| 21 giugno 2013 | Usucapione accertata in mediazione | `ev-decreto-del-fare-2013` | u11 |
| 12 dicembre 2014 | Sezioni Unite nn. 26242 e 26243/2014 sul rilievo della nullità | `ev-cass-su-26242-2014` | u20 |
| 27 giugno 2015 | Espropriazione dei beni oggetto di atti gratuiti | `ev-art-2929-bis` | u15 |
| 22 dicembre 2015 | Sezioni Unite n. 25767/2015 sulla nascita indesiderata | `ev-cass-su-25767-2015` | u04 |
| 12 luglio 2016 | Cassazione n. 14188/2016 sulla responsabilità precontrattuale | `ev-cass-14188-2016` | u16 |
| 15 marzo 2016 | Sezioni Unite n. 5068/2016 sulla donazione di cosa altrui | `ev-cass-su-5068-2016` | u27 |
| 15 gennaio 2016 | Depenalizzazione dell'ingiuria | `ev-depenalizzazione-ingiuria` | u04 |
| 6 giugno 2016 | Legge delega sul Terzo settore | `ev-legge-delega-terzo-settore` | u05 |
| 21 aprile 2016 | Mutui immobiliari ai consumatori | `ev-mutui-immobiliari-consumatori` | u15 |
| 19 gennaio 2017 | Unioni civili nel diritto internazionale privato | `ev-dlgs-7-2017-unioni-civili` | u02 |
| 3 luglio 2017 | Decreto sull'impresa sociale | `ev-impresa-sociale-2017` | u05 |
| 4 agosto 2017 | Legge annuale sulla concorrenza e leasing | `ev-leasing-2017` | u22 |
| 24 aprile 2017 | Locazioni brevi | `ev-locazioni-brevi-2017` | u22 |
| 10 agosto 2018 | Adeguamento del Codice privacy al GDPR | `ev-dlgs-101-2018` | u04 |
| 31 dicembre 2018 | Fine dei libretti al portatore | `ev-libretti-al-portatore` | u22 |
| 21 maggio 2018 | Nuova disciplina dei pacchetti turistici | `ev-pacchetti-turistici-2018` | u21 |
| 11 gennaio 2018 | Sospensione dalla successione | `ev-sospensione-dalla-successione` | u26 |
| 22 marzo 2019 | Sezioni Unite n. 8230/2019 sulla nullità urbanistica | `ev-cass-su-8230-2019` | u08, u21 |
| 12 gennaio 2019 | Codice della crisi d'impresa e dell'insolvenza | `ev-codice-della-crisi` | u01, u18 |
| 20 maggio 2019 | Direttiva (UE) 2019/771 sulla vendita di beni | `ev-direttiva-2019-771` | u21 |
| 16 marzo 2019 | Preliminare di immobile da costruire per atto notarile | `ev-immobili-da-costruire-2019` | u18 |
| 26 aprile 2019 | Riforma della legittima difesa | `ev-legittima-difesa-2019` | u24 |
| 29 gennaio 2019 | Regolamento europeo sui regimi patrimoniali tra coniugi | `ev-regolamento-regimi-patrimoniali` | u02 |
| 22 novembre 2019 | Sentenza 242/2019 sull'aiuto al suicidio | `ev-sentenza-242-2019` | u04 |
| 11 febbraio 2022 | Ambiente in Costituzione | `ev-legge-costituzionale-1-2022` | u08 |
| 15 luglio 2022 | Dal fallimento alla liquidazione giudiziale | `ev-liquidazione-giudiziale` | u14, u17, u20 |
| 28 marzo 2022 | Sentenza 79/2022 sull'adozione in casi particolari | `ev-sentenza-79-2022` | u25 |
| 10 marzo 2023 | Azioni rappresentative dei consumatori | `ev-azioni-rappresentative-2023` | u21 |
| 5 dicembre 2023 | Sezioni Unite n. 33954/2023 sull'arricchimento | `ev-cass-su-33954-2023` | u23 |
| 31 marzo 2023 | Codice dei contratti pubblici | `ev-codice-contratti-pubblici-2023` | u22 |
| 7 marzo 2023 | Direttiva Omnibus: sanzioni più alte | `ev-dlgs-26-2023` | u21 |
| 1 gennaio 2023 | Soglia del contante a 5.000 euro | `ev-soglia-contante-2023` | u13 |
| 23 ottobre 2024 | Nuova direttiva sui prodotti difettosi | `ev-direttiva-prodotti-2024` | u24 |
| 18 gennaio 2024 | Sentenza 5/2024 sull'adozione dei maggiorenni | `ev-sentenza-5-2024` | u25 |
| 31 dicembre 2025 | Nuova direttiva sul credito ai consumatori | `ev-credito-consumatori-2025` | u21 |
| 28 marzo 2025 | Riforma della cittadinanza per discendenza | `ev-dl-cittadinanza-2025` | u04 |
| 18 dicembre 2025 | Legge 182/2025: assenza, morte presunta e donazioni | `ev-legge-semplificazioni-2025` | u04, u26, u27 |
| 21 marzo 2025 | Sentenza 33/2025: adozione internazionale per le persone singole | `ev-sentenza-33-2025` | u25 |
| 25 settembre 2026 | Diritto alla riparazione | `ev-diritto-alla-riparazione` | u21 |
| 1 gennaio 2026 | Interesse legale all'1,60% | `ev-interesse-legale-2026` | u12 |
| 19 giugno 2026 | Pulsante di recesso nei contratti online | `ev-pulsante-di-recesso` | u21 |
| 23 gennaio 2026 | Sentenza 7/2026: prescrizione sospesa tra conviventi | `ev-sentenza-7-2026` | u07 |

## Eventi esistenti corretti (stesso id)

- `ev-cognome-figli`: `data` da «2022» a «31 maggio 2022» (deposito della sentenza 131/2022), titolo con «n.», descrizione
  completata con la regola oggi vigente (cognomi di entrambi i genitori).
- `ev-riforma-diritto-di-famiglia`: descrizione con l'entrata in vigore (20 settembre 1975, p. 216), riconoscimento dei
  figli adulterini (p. 9) e fine dell'usufrutto uxorio (p. 69).
- `ev-riforma-condominio`: «in vigore dal giugno 2013» → «dal 18 giugno 2013» (p. 76).
- Gli altri 67 eventi esistenti sono stati ricontrollati (date e numeri degli atti): nessun errore trovato.

## Date verificate in rete

Corte costituzionale (scheda della pronuncia o Gazzetta): 25/1992 (dep. 3 febbraio 1992), 149/1995 (5 maggio 1995) e
334/1996 (8 ottobre 1996), 167/1999 (10 maggio 1999), 318/2002 (5 luglio 2002), 50/2006 (10 febbraio 2006),
181/2011 (10 giugno 2011), 79/2022 (28 marzo 2022), 5/2024 (18 gennaio 2024), 33/2025 (21 marzo 2025),
7/2026 (23 gennaio 2026). Cassazione: SS.UU. 25767/2015 (22 dicembre 2015), 26242–26243/2014 (12 dicembre 2014),
8230/2019 (22 marzo 2019), 5068/2016 (15 marzo 2016), 33954/2023 (5 dicembre 2023); Cass. 14188/2016 (12 luglio 2016,
sez. I). Atti recenti: legge 2 dicembre 2025 n. 182 (in vigore 18 dicembre 2025); d.lgs. 31 dicembre 2025 n. 209
(pulsante di recesso, obbligo dal 19 giugno 2026); d.lgs. 31 dicembre 2025 n. 212 (credito ai consumatori, contratti dal
20 novembre 2026); d.lgs. 25 settembre 2026 n. 176 (direttiva 2024/1799 sulla riparazione; modifiche agli artt. 129,
133, 135-bis e 135-ter cod. cons. per i contratti dal 31 luglio 2026); legge 11 gennaio 2018 n. 4 (art. 463-bis c.c.);
d.lgs.lgt. 23 novembre 1944 n. 369 (soppressione dell'ordinamento corporativo, richiamato da Corte cost. 1/1963).
Le altre date (trattati, leggi e decreti più noti) sono date di promulgazione/firma certe; dove il testo IURIS dà la data
per esteso (es. d.lgs. 20 giugno 2005 n. 122, Cass. 3022 del 22 ottobre 1974, Cass. 829 del 29 gennaio 1983) è stata
usata quella.

Convenzione sulle date: leggi e decreti con la data dell'atto; sentenze con la data di deposito; regolamenti e
discipline con una data d'applicazione citata nel testo (GDPR, Roma I, regimi patrimoniali 29 gennaio 2019, interesse
legale 1° gennaio 2026, pulsante di recesso 19 giugno 2026, liquidazione giudiziale 15 luglio 2022) con quella data,
spiegandolo nel titolo o nella descrizione.

## Non aggiunti (e perché)

- **ABGB 1811, BGB 1900, Savigny, Windscheid, pandettistica, Codice di commercio 1882**: il testo IURIS non li cita
  (parla solo di «modello francese e codice italiano dell'Ottocento», già coperti da Code Napoléon e codice 1865).
- **Corte cost. 184/1986 (danno biologico), Statuto dei lavoratori 1970, legge 194/1978, «dopo di noi» (l. 112/2016),
  Meroni, Superga**: non citati nel testo.
- Atti citati ma di scarso rilievo per l'esame o puramente tecnici: d.lgs. 77/1995, l. 448/1998, d.lgs. 228/2001,
  interesse legale al 2,5% dal 1999, d.lgs. 192/2012, d.lgs. 99/2004 (IAP), l. 205/2017, reg. UE 596/2014, Euronext
  2021, vigilanza unica BCE 2014, termine transitorio del 15 gennaio 1978, d.lgs. 7/2016 come atto a sé (c'è come
  depenalizzazione dell'ingiuria).

## Dubbi e segnalazioni

- **Testo IURIS, p. 182**: dice che il d.lgs. 176/2026 vale «per i contratti conclusi dal 31 luglio 2026» ma il decreto
  è del 25 settembre 2026 (in vigore 22 ottobre 2026). Le fonti in rete confermano che le modifiche alla garanzia si
  applicano ai contratti dal 31 luglio 2026 (data della direttiva): coerente, ma retroattivo; da tenere d'occhio se
  il testo ufficiale dicesse altro. Evento datato al decreto.
- **Testo IURIS, p. 50**: «sentenze 149/1995 e 334/1996» sono presentate insieme come relative al giuramento; la 149/1995
  riguarda il giuramento del **testimone** (art. 251 c.p.c.), la 334/1996 il giuramento **decisorio** (art. 238 c.p.c.).
  Nell'evento lo si dice; il testo IURIS potrebbe precisarlo.
- **Testo IURIS, p. 132**: la Cass. 14188/2016 è della sez. I e riguarda la responsabilità precontrattuale della
  **pubblica amministrazione**; il testo la presenta come regola generale. Evento formulato in modo neutro.
- La legge 182/2025 (p. 24) cambia anche assenza e morte presunta: in rete ho trovato conferma solo generica per
  questa parte (le fonti trattano soprattutto le donazioni); i termini «un anno» e «cinque anni» vengono dal testo IURIS.
- La cronologia di u21 (29) e u04 (28) è affollata: il raggruppamento della striscia (`cronologia-striscia.mjs`) dovrebbe
  reggere, ma conviene guardarla nel browser (7101) dopo il sync.
