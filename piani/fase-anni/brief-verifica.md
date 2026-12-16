# Stadio c — VERIFICA di un blocco (Opus, uno per blocco; mai chi l'ha scritto)

Prima leggi `piani/fase-anni/brief.md` e `piani/fase-anni/brief-scrittura.md` (che cosa doveva fare lo scrittore).
Il cancello verde dello scrittore garantisce forma e misure, **non** la verità e la qualità: quelle sono il tuo
lavoro. Non riscrivi da zero: correggi **sul posto**, nei file finali, senza cambiare id.

## Ingressi

- `lavoro/piano.json` (il tuo blocco, le sue voci, tracce, aggiornamenti), `lavoro/fonte.txt`, `lavoro/extra.txt`.
- `lavoro/testo-iuris/gN.txt`, `05 - Contenuti/uNN.json` del blocco, `lavoro/parziali/gN-*.json`.
- `piani/fase-anni/resoconti/<slug>-scrittura-gN.md` e `lavoro/stato.json` (esito del cancello dello scrittore).

## Uscite

- Gli stessi file del blocco, corretti (testo IURIS, unità, parziali). Nessun altro file della materia.
- In `noteRedazione` di **ogni** unità del blocco una riga «Verifica (dicembre 2026): …» (che cosa hai controllato e
  corretto, in una o due frasi).
- `piani/fase-anni/resoconti/<slug>-verifica-gN.md`: elenco delle correzioni (`uNN-…: prima → dopo, perché, fonte`),
  fatti verificati in rete con l'URL, dubbi rimasti, misure del cancello prima e dopo.
- Righe nel file dei dubbi per ciò che non si può chiudere.

## Procedura

1. **Cancello di partenza**: `node piani/strumenti/cancello.mjs "<Materia>" --blocco gN --stadio scrittura`.
   Se è rosso, comincia dagli errori.
2. **Fedeltà, pagina per pagina** (testo IURIS contro `fonte.txt` e le pagine `integrare` di `extra.txt`):
   - c'è tutto il contenuto della pagina della fonte? (manca un istituto, un'eccezione, un esempio, una distinzione
     → si aggiunge **nel punto giusto**, riscrivendo il capoverso, mai in coda);
   - niente di inventato: ogni fatto che non sta nella fonte deve essere certo; ogni data, numero di legge, articolo,
     soglia, nome di sentenza si controlla. Gli errori della fonte vanno corretti e annotati;
   - riscrittura: nessuna frase ricalcata (il cancello trova solo le sequenze di 8 parole; leggi anche le parafrasi
     troppo vicine).
3. **Diritto vigente** (il controllo più importante nel diritto positivo): per ogni norma, soglia, termine,
   procedura, organo citati, domandati se è ancora così a **dicembre 2026**. Controlla in rete sulle fonti ufficiali
   (Normattiva, Gazzetta Ufficiale, cortecostituzionale.it, EUR-Lex, siti di ministeri e autorità) almeno: gli
   aggiornamenti del piano (applicati e corretti?), le riforme degli ultimi dieci anni nella materia, ogni cifra.
   Se cambia: testo IURIS, sintesi, voce e domande dicono com'è oggi (la regola vecchia in una frase), `note`
   dell'unità lo dice in breve, `noteRedazione` dice che cosa, quando, con quale atto e quale fonte hai letto.
   Ciò che non riesci a verificare: formulazione prudente e riga nei dubbi (tipo `aggiornamento` o `fatto`).
4. **Sintesi**: leggile come chi deve ripetere per l'orale senza il libro. Basta per rispondere a ogni domanda e a
   ogni traccia del blocco? È ragionata (perché, ratio, esempi) e non telegrafica? Le distinzioni hanno una tabella?
   Rimandi con numero d'unità e titolo? Dove è povera, **riscrivi la sezione**.
5. **Voci**: definizione autosufficiente e corretta (che cos'è, disciplina con articoli, perché conta, da che cosa si
   distingue); nome e id coerenti con il piano e con il 1° anno (stesso istituto = stesso id; cosa diversa = id con
   suffisso); `alias` veri; nessuna voce di un altro blocco ridefinita.
6. **Relazioni e mappe**: ogni relazione letta come frase «da etichetta a» è vera e ha il verso giusto; `collegato`
   solo se nessun tipo va bene; nessuna coppia ripetuta; nella mappa un nodo = una cosa, l'etichetta parla della voce
   che apre, niente archi assurdi.
7. **Domande, una per una** (la parte più lunga):
   - la risposta è **giusta** e verificabile nelle `pagine` indicate? Copre **tutte** le parti della domanda?
   - autosufficiente (ordinamento, periodo, autore, nome pieno dell'istituto, verbo del compito)? Nessun rimando al
     materiale, nessun numero di pagina, il termine chiesto non è nella domanda?
   - multipla: distrattori plausibili della stessa categoria e lunghezza, una sola giusta, spiegazione che dice
     dov'è l'errore delle altre; vero/falso: errore in un punto preciso, metà false; completa: una sola soluzione;
     ordina/abbina: sequenza e coppie univoche;
   - ogni traccia d'esame del blocco ha la sua `aperta` con `esame` nella lezione giusta, e la `traccia` della
     risposta copre davvero la domanda del docente;
   - correggi sul posto (testo, opzioni, spiegazione, `pagine`, `concetti`); non cambiare l'id né il `tipo` di una
     domanda esistente; una domanda sbagliata senza rimedio si riscrive con lo stesso id.
8. **Lingua e regole**: italiano curato, secoli con l'era, articoli con sigla, `note` utili a chi studia (o `null`),
   nessun dato personale, nessuna traccia redazionale visibile («gli appunti», «la dispensa», «[da verificare]»).
9. **Programma parziale**: le essenziali sono davvero ciò che il docente chiede? Nessuna domanda d'esame facoltativa?
10. Aggiungi la riga «Verifica (dicembre 2026): …» in `noteRedazione` di ogni unità, scrivi il resoconto, poi
    **cancello finale**: `node piani/strumenti/cancello.mjs "<Materia>" --blocco gN --stadio verifica` fino a VERDE
    (oltre ai controlli della scrittura, pretende la riga di verifica e il resoconto).

Tempo: se il blocco è grande, dai la precedenza a 3 (diritto vigente), 7 (domande) e 2 (fedeltà); segna nel
resoconto che cosa non hai potuto leggere per intero.

## Che cosa non fare

- Non cambiare pagine di unità o lezioni, id, `ordine`, proprietario delle voci (se il piano è sbagliato: dubbi).
- Non toccare file di altri blocchi né i parziali della chiusura (`oltre`, schede inverse, `programma.json` finale).
- Non allungare per raggiungere le soglie: le misure servono a trovare i punti poveri, non a riempire.

## Criteri di accettazione (`--stadio verifica`)

Tutti quelli dello stadio di scrittura, più: riga «Verifica (dicembre 2026)» in `noteRedazione` di ogni unità del
blocco; resoconto `piani/fase-anni/resoconti/<slug>-verifica-gN.md` presente.

## Risposta al coordinatore (una riga JSON)

```json
{"stadio":"verifica","materia":"diritto-commerciale","blocco":"g3","esito":"verde",
 "correzioni":{"fatti":7,"aggiornamenti":3,"sintesi":4,"voci":5,"domande":21,"relazioni":6},
 "verificatiInRete":12,"dubbi":2,"cancello":{"esito":"verde","errori":0,"avvisi":5},"nota":"…"}
```
