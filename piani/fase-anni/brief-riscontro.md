# Stadio d3 — RISCONTRO dei fatti recenti e dei dubbi (Opus; un agente per materia, dopo la chiusura e prima dell'integrazione)

Prima leggi `AGENTS.md` e `piani/fase-anni/brief.md`. La materia `<Cartella>` ha il cancello di chiusura verde.
Lavori **solo** nella sua cartella, in `piani/fase-anni/resoconti/` e nel suo file dei dubbi. Niente `studio/`,
niente altre materie, niente commit. Gli id (unità, lezioni, domande, voci, eventi) non cambiano mai.

## Perché

Le fonti sono riassunti datati; scrittori e verificatori hanno aggiunto aggiornamenti fino a dicembre 2026. Chi
coordina non può confermare da sé i fatti più recenti: ogni affermazione datata **dal 2024 in poi** deve avere un
riscontro su una fonte ufficiale, oppure una formulazione prudente. E il file dei dubbi deve arrivare a Carlo corto:
solo ciò che davvero deve decidere lui.

## Che cosa fare

1. **Elenco dei fatti recenti.** Estrai da `05 - Contenuti/` (sintesi, `note`, definizioni, relazioni, domande e
   risposte, tracce, eventi, `oltre-NN.json`) e dal testo IURIS unito (`00 - Appunti e fonti/lavoro/testo-iuris/`)
   tutte le frasi che citano un anno 2024, 2025 o 2026, o un atto con quell'anno (leggi, decreti, regolamenti UE,
   sentenze, trattati, nomine, dati numerici «attuali» come composizioni, soglie, aliquote, numero di Stati parte).
   Raggruppa le frasi che dicono lo stesso fatto: l'unità di lavoro è il **fatto**, non la frase.
2. **Riscontro.** Per ogni fatto cerca la fonte ufficiale (Normattiva, Gazzetta Ufficiale, cortecostituzionale.it,
   cortedicassazione.it, giustizia-amministrativa.it, europa.eu, curia.europa.eu, un.org, treaties.un.org, coe.int,
   vatican.va, siti di governi e parlamenti, banche centrali, istituti di statistica). Se un sito risponde con una
   verifica anti-robot non aggirarla: usa un'altra fonte ufficiale o una fonte secondaria seria (Treccani, enciclopedie
   istituzionali, stampa di riferimento), dichiarandolo. Esiti possibili:
   - **confermato** (URL): nessuna modifica, salvo precisare estremi incompleti;
   - **sbagliato** (data, numero, nome, contenuto diversi): correggi **dappertutto** (lezione, voce, domande, eventi,
     «oltre», testo IURIS), in modo coerente;
   - **non riscontrabile**: riscrivi in forma prudente (senza l'estremo incerto) o togli la frase se non serve; mai
     lasciare come certo un fatto che non hai trovato. Un evento della cronologia con data non riscontrata si toglie
     (la materia è nuova: nessuno studente l'ha ancora visto) e si sistemano le domande che lo citano.
   Hai un numero limitato di ricerche in rete: comincia dai fatti che reggono più contenuti (quelli citati in più
   lezioni o in domande d'esame) e dagli atti normativi; se le ricerche finiscono, dillo nel resoconto con l'elenco
   dei fatti rimasti senza riscontro (e mettili in forma prudente).
3. **Raccolte di norme.** Gli articoli citati con una sigla che ha una raccolta in `Norme/<id>/` si riscontrano lì
   (testo vigente al 15 dicembre 2026): controlla a campione 15–20 citazioni tra le più usate (numero dell'articolo e
   contenuto attribuito); se trovi un errore sistematico, allarga il controllo.
4. **Dubbi.** Leggi `piani/fase-anni/dubbi/<slug>.md` riga per riga: chiudi quelli che il riscontro ha risolto,
   risolvi con una ricerca quelli che si possono risolvere, e **riscrivi il file** così:
   - in testa `## Per Carlo (da decidere)`: al massimo 8 righe, solo scelte che spettano a lui (programma di una
     classe, fonte da procurare, argomento mancante, docente incerto), ciascuna con la proposta di chi scrive;
   - poi `## Aperti (fatti non riscontrati)`: elenco breve con unità e lezione;
   - poi `## Chiusi stanotte`: una riga ciascuno (che cosa era, com'è finito);
   senza cancellare informazioni utili: ciò che togli dal file deve essere risolto davvero.
5. **Dopo le correzioni**: se hai toccato il testo IURIS, rilancia `controlla-iuris.py` come nel brief di chiusura;
   valida le unità toccate (`node studio/scripts/validate-content.mjs "<file>"`); infine
   `node piani/strumenti/cancello.mjs "<Cartella>" --stadio chiusura` deve restare **VERDE**.

## Resoconto e risposta

`piani/fase-anni/resoconti/<slug>-riscontro.md`: tabella dei fatti (fatto, dove compare, esito, fonte con URL),
correzioni fatte, fatti rimasti senza riscontro, citazioni di norme controllate, stato del file dei dubbi (righe
prima e dopo). Risposta finale: 6–10 righe (quanti fatti, quanti confermati, corretti, resi prudenti; errori più
gravi trovati; cancello; che cosa resta per Carlo).
