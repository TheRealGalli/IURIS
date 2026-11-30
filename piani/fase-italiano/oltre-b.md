# Oltre gli appunti e schede inverse, unità u13–u29 (agente B)

## Numeri

- **Voci del mio insieme**: 429 (le voci in `concetti` di u13, u14, u16–u20, u23–u25, u27–u29, tolte le 378 già definite in u01–u12).
  Per tipo: 97 persone, 73 concetti, 64 norme, 56 organi, 33 opere, 31 istituti, 26 eventi e altri.
- **«Oltre» scritti**: 326 voci, cioè il **76%** (obiettivo 50%). Tutti i file danno 0 errori e 0 avvisi con `validate-content.mjs`.

| File | Voci | Contenuto |
|---|---|---|
| `oltre-20.json` | 48 | ripresi da altre materie e adattati (sotto) |
| `oltre-21.json` | 67 | u13–u14: Illuminismo, riforme, codici settecenteschi, rivoluzioni americana e francese |
| `oltre-22.json` | 68 | u16–u18: età napoleonica, Restaurazione, scuola storica e pandettistica, Statuto |
| `oltre-23.json` | 76 | u19–u20: Italia liberale, codici unitari, giustizia amministrativa, fascismo, transizione |
| `oltre-24.json` | 67 | u23–u29: parte speciale (Regno di Napoli), diritto marittimo, usi civici, cultura giuridica napoletana |

- Coperte tutte le voci delle tracce d'esame del mio insieme: Statuto albertino, Restaurazione, codificazione penale (codici sardo,
  toscano, Zanardelli, Rocco, federalismo penale), *droit intermédiaire*, ALR e *Code* (interpretazione, *référé*, esegesi),
  fascismo e leggi fascistissime, decretazione d'urgenza, Regno delle Due Sicilie, questione romana, scuola storica,
  pandettistica, marcia su Roma, rivoluzione russa; parte speciale: caso Carmina di Lucia, usi civici, Capecelatro,
  Santa Sede (concordato di Terracina del 1818), Cassazione napoletana, dibattimento pubblico, libero convincimento, Thomas Reid.
- **Schede inverse**: 164 in `piani/fase-italiano/schede-inverse-b.json`, cioè il **38%** delle voci. Controllate con
  `validateSchedeInverse` sulle voci delle unità (alias uniti): 0 errori. Nessuna sovrapposizione con `schede-inverse-a.json`.
  Ho scelto soprattutto istituti, norme, codici, organi e concetti; poche persone (Montesquieu, Reid, Capecelatro e simili).

## Voci riprese da altre materie (`oltre-20.json`)

48 voci copiate da Filosofia M-Z, Diritto romano, Diritto costituzionale, Filosofia LMG/SSG e Privato, con i link verso id
inesistenti in questa materia trasformati in testo semplice e i riferimenti ad altri corsi tolti (Barberis per Jhering, Cotta
per Vico, Schauer per lo Stato di diritto, Martines per la Commissione dei 75, la «metafora climatica» per la decodificazione):
kant, giuspositivismo, rudolf-von-jhering, rousseau, benedetto-croce, dichiarazione dei diritti del 1789,
separazione-dei-poteri, pandettistica, savigny, cesare-beccaria, montesquieu, lo-spirito-delle-leggi, codificazione,
scuola-dell-esegesi, illuminismo-giuridico, analogia, corte-suprema-degli-stati-uniti, stato-di-diritto (con l'aggiunta su
Orlando e il 1889), codice-civile-tedesco, interpretazione-autentica, abrogazione, stato-federale, onu, nazione,
governo-presidenziale, sovranita-popolare, costituzione-rigida, statuto-albertino, costituzione-italiana,
assemblea-costituente, costituzione, costituzione-flessibile, costituzione-ottriata, referendum-istituzionale,
commissione-dei-75, enrico-de-nicola, democrazia-diretta, controfirma, corte-costituzionale, interesse-legittimo,
piero-calamandrei, liberta-religiosa, patti-lateranensi, questione-romana, vico, decodificazione, proprieta, divorzio.
Le `fonti` con URL di questi testi sono quelle già presenti nelle altre materie.

Riscritte da capo in chiave storica, perché quelle delle altre materie parlavano solo del diritto vigente: corte-di-cassazione,
inamovibilita, presidente-del-consiglio, rapporto-di-fiducia, principio-di-legalita, camera-dei-deputati, giuria,
motivazione-della-sentenza, interpretazione-della-legge (riserva-di-legge, parlamento, decreto-legge, lacune e corpi-intermedi
non riprese).

## Scelte e dubbi

- **Fonti**: il validatore pretende per ogni fonte un URL valido; non essendo certo degli indirizzi (Treccani, DBI), negli
  oltre nuovi non ho messo `fonti`. Il coordinatore può aggiungerle quando verificate.
- **Collegamenti**: non ne ho aggiunti, per non entrare in conflitto con le relazioni delle unità in corso di verifica.
- **Personaggi minori saltati** (notizie non abbastanza certe): Aldo Mazzacane, Umberto Caldora, Angela Valente, Giovanni Curis,
  Romualdo Trifone, Giuseppe Raffaelli, Francesco Ricciardi, Gaspare Capone, Winspeare, Martinangelo De Martino,
  Matteo De Augustinis, Giuseppe Martinez, Jannucci, Michele de Jorio, Giuseppe Carta, Giacinto Troyse, Pierre-Joseph Briot,
  Jacques Rambaud (la definizione dice già tutto ciò che è certo). Saltati anche gli istituti noti solo dagli appunti
  (giunta del 1814, dubbio di legge, autentica *Ingressi*, Supplimento, regolamenti del 1817 e 1838, commissioni supreme…).
- **Da ricontrollare a campione** (fatti che ritengo corretti ma con meno margine): date di nascita e morte di Capecelatro
  (1744–1836), Nicolini (Tollo 1772–1857), Zurlo (Baranello 1757–1828), Poerio (Belcastro 1775–1843); Martin Hübner presentato
  senza date; anni dei *Theoremata* di Lampredi (1776–1778); arrivo di Manhès in Calabria (1810); Consulta nazionale chiusa
  nel marzo 1946 (come nella `breve` dell'unità); Viora citato senza anno.
- La voce `caso-carmina-di-lucia` dà solo contesto (processo irresoluto, delitto d'onore fino al 1981), senza aggiungere
  nulla sul caso che non sia negli appunti.
- Il file di controllo che avevo nella cartella temporanea è stato sovrascritto da un altro agente (la cartella è comune):
  per le schede ho usato quello, che fa lo stesso controllo.
