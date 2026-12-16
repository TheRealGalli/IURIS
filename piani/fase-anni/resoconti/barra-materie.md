# Barra delle materie con molti anni (15 dicembre 2026)

## Causa

`check:navigazione` falliva a 1280×720 solo per Diritto costituzionale e Istituzioni di diritto privato (nove sezioni di
Studio, con «Costituzione» / «Codice civile»; Romano ne ha otto e passava). Misurato sulla porta 7101: la colonna Studio
aveva 303 px di contenuto in 296 px di spazio (**7 px di troppo**). La differenza veniva dal titoletto del gruppo
(«Primo anno», 22 px) che compare da quando la tabella delle materie ha anche gli anni 2–5 e le opzionali: sopra la
griglia c'erano due etichette una sotto l'altra («MATERIE» e «PRIMO ANNO»). La griglia era già limitata in altezza e
scorreva al suo interno; la vista Norme (seconda etichetta «Corte costituzionale (l. 87/1953)») sta nel contenuto
principale e non c'entra.

## Correzione

- **Una riga sola** sopra i riquadri: con più gruppi l'etichetta «Materie» entra nel titoletto fisso del gruppo
  («MATERIE · PRIMO ANNO», «MATERIE · SECONDO ANNO» …, stesso carattere e rientro di «Studio» e «Backup»). Con un solo
  gruppo resta l'etichetta «Materie» di prima. Studio ora ha 18 px di margine a 720 px (321 px di spazio, 303 di
  contenuto); la griglia mostra sempre due file di riquadri e scorre al suo interno, titoletti fermi in alto, gruppo
  della materia aperta in vista all'apertura (logica già presente in `GrigliaMaterie.tsx`).
- **Riquadri in arrivo riconoscibili**: quasi tutte le materie degli anni successivi avevano la stessa icona (il libro).
  Ora l'icona viene, dopo `icona` della tabella, dall'`area` della riga (`materia-<area>`): penale (manette),
  processuale (martelletto), lavoro (valigetta), commerciale (bottega), ecclesiastico (chiesa), internazionale
  (mappamondo), economia (monete), amministrativo (timbro), tributario (scontrino con %), agrario (spiga), comparato (due
  documenti). Nessuna riga della tabella toccata. Restano spenti (opacità .45, pallino grigio) come prima.
- **Accenno di scorrimento**: i titoletti dei gruppi successivi si muovono insieme ai riquadri (prima restavano fermi
  mentre i riquadri salivano, lasciando un vuoto).
- **Telefono**: titoletti dei gruppi allineati a «Scegli la materia» (prima rientrati di 6 px).
- **Fumetto**: larghezza massima da 240 a 280 px, così «docente · CFU · semestre · in arrivo» va a capo meno spesso.

## File toccati

`studio/src/components/GrigliaMaterie.tsx` (prop `etichetta`, icona per area), `studio/src/App.tsx` (una riga:
`<GrigliaMaterie etichetta="Materie" …>` al posto dell'etichetta separata), `studio/src/components/ui.tsx` (11 icone),
`studio/src/styles.css`, `studio/src/mobile.css`, `studio/scripts/check-corsi.mjs` (il controllo testuale cercava
`<div className="nav-label">Materie</div>` in `App.tsx`: ora controlla l'etichetta passata alla griglia).
Non toccati: `Percorso.tsx`, cartelle delle materie, `piani/strumenti/`, tabella delle materie.

## Prove

- Porta 7101, Playwright (Chromium, schermo 2×) per le tre classi a 1280×720 e 1440×900: Studio senza scorrimento in
  tutti e sei i casi; griglia scorsa a metà, fumetto su una materia in arrivo («Istituzioni di diritto romano —
  Andrea Lovato · 9 CFU · II semestre · in arrivo»); tutte le 38 caselle di A-L a griglia aperta per controllare le icone.
- Telefono (WebKit, iPhone 13): foglio «Corso e materie» per A-L e SSG, gruppi con titoletti, scorrimento interno.

## Controlli

- `npm run build`: verde.
- `npm run check:build`: tutti i passi verdi, in tre tratti (nessuna modifica al codice dell'app fra i tratti):
  1. prima esecuzione intera fino a `check:backup` verde, poi `check-corsi.mjs` fermo sul controllo testuale
     dell'etichetta «Materie» (aggiornato, vedi sopra) → rilanciato da solo: verde;
  2. `check:letture` verde; `check:responsive` fermo su `page.reload: Timeout 30000ms` (Pixel 7 → iPhone SE Chromium)
     con la macchina a carico medio 294 per gli altri agenti al lavoro: non dipende dall'app;
  3. a carico sceso: `check:responsive` (2509 controlli, 11 dispositivi), `check:mappa` (1197), **`check:navigazione`
     (496 controlli, Chromium e WebKit, 600/720/900 px, Romano, costituzionale e privato)** e `check:cerca` (142) verdi.
- Nessun errore dovuto ai contenuti delle materie nuove in lavorazione (il sync le salta come «in arrivo, nessuna unità»).

## Com'è la schermata ora

PC (1280×720 e 1440×900): logo, selettore della classe, una riga «MATERIE · PRIMO ANNO», due file di riquadri che
scorrono (sfumatura in basso quando ce ne sono altri, titoletto dell'anno sempre in alto), poi tutte le voci di Studio,
Cerca, Backup e Demo senza scorrere. Le materie degli anni successivi sono spente ma con un'icona propria; al passaggio
del mouse il fumetto dice nome, docente, CFU, semestre e «in arrivo». Telefono: nel foglio «Corso e materie» i gruppi
«PRIMO ANNO» … «OPZIONALI» con titoletti fissi, tre file visibili e scorrimento interno.

Limite rimasto: sul telefono una materia in arrivo non mostra il nome (niente passaggio del mouse; i riquadri spenti non
si toccano), come prima di stanotte.
