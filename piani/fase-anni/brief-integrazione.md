# Stadio e — INTEGRAZIONE di una materia chiusa (Opus; un solo agente, una materia alla volta)

Prima leggi `AGENTS.md` (sezioni «Aggiungere una materia», «Norme», «Originali»), `piani/fase-anni/brief.md` e, per
la parte Originali, `piani/fase-anni/analisi/testo-iuris-originali.md` § 2 «Passi del coordinatore [C]».
Sei l'unico che in questo momento può toccare `studio/` e i file condivisi (tabella delle materie, cataloghi degli
Originali, confini, attese). Altri agenti stanno scrivendo nelle cartelle di altre materie: **non toccarle mai**, e non
toccare nessuna materia diversa da quella che ti viene indicata. Niente commit né push. Mai `studio/src/views/Percorso.tsx`.
Porta 7101 per le prove (il server di sviluppo di solito è già acceso), mai la 7100.

Per ogni materia `<Cartella>` (slug `<slug>`):

## 1. Controllo d'ingresso

1. `node piani/strumenti/cancello.mjs "<Cartella>" --stadio chiusura` deve dare **VERDE**. Se è rosso per poche cose
   puntuali, correggile tu seguendo `piani/fase-anni/brief-chiusura.md`; se manca un pezzo intero (unità, blocco senza
   verifica, file di chiusura assenti) fermati per quella materia e dillo nella risposta.
2. Leggi il resoconto `piani/fase-anni/resoconti/<slug>-chiusura.md` e il file dei dubbi `piani/fase-anni/dubbi/<slug>.md`.
3. **Lettura a campione** (non è una seconda verifica): due lezioni lontane tra loro con le loro domande, contro le
   pagine corrispondenti del testo IURIS. Cerca solo difetti evidenti: frasi rivolte a chi scrive, rimandi alla fonte,
   collegamenti che puntano alla voce sbagliata, risposte corte o vaghe, domande che non si capiscono da sole,
   dati personali, nomi di chi ha caricato o scaricato i PDF. Correggi sul posto (senza cambiare id) e annota.
4. Dati personali: `grep -rIl -i "studocu\|docsity\|scaricato da\|downloaded by\|@" "<Cartella>/05 - Contenuti"` e sul
   testo IURIS unito deve restare vuoto (una «@» è ammessa solo se è davvero parte del contenuto).

## 2. Promozione nell'app

1. In `studio/src/data/catalogo-materie.json`, nella riga dello slug, **solo** `"stato": "pronta"` (non cambiare
   altro: colore, classi, norme restano). Il `nome` di `05 - Contenuti/materia.json` deve coincidere con la tabella.
2. `cd studio && /opt/homebrew/bin/node scripts/sync-content.mjs` (controlla che le altre materie pronte restino
   com'erano e che la nuova entri nel manifest). Guarda le statistiche e gli **id citati ma non definiti**: se ce ne
   sono, correggili nei contenuti della materia (collegamento sbagliato o voce da definire) e rilancia.
3. `node scripts/check-corsi.mjs`, `node scripts/check-domande.mjs` (o il nome che ha in `package.json`),
   `node scripts/check-norme.mjs --build` dopo la build: devono passare; se un controllo segnala difetti nei contenuti
   della materia nuova, correggili nei contenuti (mai allentare il controllo per farla passare).

## 3. Testo IURIS negli Originali

Documento **solo testo**, senza PDF. Id `<breve>-iuris-v1` dove `<breve>` è il nome del file del testo unito senza
`-iuris.txt` (campo `testoIuris` di `lavoro/piano.json`, file in `<Cartella>/00 - Appunti e fonti/lavoro/testo-iuris/`).

```
cd /Users/carlogalli/Desktop/IURIS/studio
cp "../<Cartella>/00 - Appunti e fonti/lavoro/testo-iuris/<breve>-iuris.txt" letture-src/testi/<breve>-iuris.txt
shasum -a 256 letture-src/testi/<breve>-iuris.txt
# voce in src/lib/originali-catalogo.json:
# { "id": "<breve>-iuris-v1", "materia": "<slug>", "titolo": "<Nome della materia> · testo IURIS",
#   "descrizione": "Testo scritto da IURIS sul programma di <materia>, comune alle classi che hanno l'esame: segue l'ordine di <manuale o appunti di riferimento, autore e titolo; mai chi ha scritto o caricato il riassunto> ed è aggiornato al diritto vigente a dicembre 2026.",
#   "testoFonte": "testi/<breve>-iuris.txt", "testoMarkdown": true, "pagine": N, "sha256": "…" }
/usr/bin/python3 scripts/extract-letture.py --solo <breve>-iuris-v1
/opt/homebrew/bin/node scripts/sezioni-letture.mjs --scrivi --solo <breve>-iuris-v1     # SEMPRE con --solo
/opt/homebrew/bin/node scripts/sync-letture.mjs
/opt/homebrew/bin/node scripts/check-confini-letture.mjs
# se servono: confini in letture-src/confini-sezioni.json, poi
/opt/homebrew/bin/node scripts/sposta-blocchi.mjs --scrivi && /opt/homebrew/bin/node scripts/sync-letture.mjs
```

Poi: una riga in `studio/scripts/attese-originali.json` (`{"id","materia","pagine","pdf":false}`), `"originali": true`
nella riga della tabella delle materie, di nuovo `sync-content.mjs`, e i controlli
`npm run check:letture && npm run check:originali && /opt/homebrew/bin/node scripts/check-review-plan.mjs`.
Se un controllo ha ancora un elenco scritto a mano che non conosce la materia nuova, rendilo guidato dai dati
(tabella delle materie, `attese-originali.json`, catalogo) invece di aggiungere un'altra riga a mano.
Ogni sezione deve aprirsi con un titolo e non cominciare a metà frase: se il difetto è nel testo (una lezione che
comincia su una pagina senza titolo), sistemalo con i confini, non riscrivendo il testo (cambierebbe l'impronta).
Se proprio il testo va corretto, correggilo **prima** nel file unito della materia, ricopia, ricalcola `sha256` e
rifai l'estrazione (`--replace-base`).

## 4. Build e prova

1. `cd studio && npm run build` (circa un minuto). Il giro completo `npm run check:build` lo lancia il coordinatore
   alla fine, a macchina scarica: tu lancia solo i controlli nominati sopra.
2. Nel browser, porta 7101: scegli una classe che ha la materia, apri la materia, una lezione (sintesi, collegamenti
   alle voci, un articolo citato con sigla che apre la scheda), la mappa dell'unità, tre domande in Allena, la
   cronologia, Norme (le raccolte della materia), una sezione dell'Originale (titoli, tabelle, collegamenti alle voci).
   Controlla anche a larghezza telefono. Difetti dell'app → correggili; difetti dei contenuti → correggili nella materia.
3. `README.md`: aggiungi la riga della materia nella tabella delle materie (stesso stile delle altre).

## 5. Resoconto e risposta

`piani/fase-anni/resoconti/<slug>-integrazione.md`: esito del cancello, correzioni fatte nella lettura a campione,
numeri della materia (unità, lezioni, voci, domande, eventi, tracce, pagine IURIS), sezioni dell'Originale e confini
ritoccati, controlli passati, che cosa hai visto nel browser, difetti lasciati aperti, dubbi per Carlo (i più
importanti in 3–5 righe). Risposta finale: 8–12 righe con le stesse cose.
