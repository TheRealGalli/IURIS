# Punto della situazione — 17 novembre 2026 (per riprendere)

> **Aggiornamento del 23 novembre 2026:** i punti 1–6 di «Da fare alla ripresa» sono stati completati e il lavoro è
> stato pubblicato su `main`. Vedi l'ultima sezione di `../consegne-prossimi-passi.md`. Resta da ripetere il collaudo
> con i browser di Playwright (WebKit) quando verranno reinstallati.

Ramo di lavoro: `claude/project-review-improvement-dcca8c` (worktree in `.claude/worktrees/project-review-improvement-dcca8c`).
Tutto il lavoro è in un commit locale su questo ramo; **non è stato fatto il push su `main`**.
Resoconto completo: [`../consegne-prossimi-passi.md`](../consegne-prossimi-passi.md) (ultime due sezioni);
misure: [`../stato-qualita.md`](../stato-qualita.md); resoconti dei subagenti in questa cartella.

## Fatto

1. **Originali**: i sei testi riletti per intero contro le fonti (1.254 pagine, circa 900 correzioni), ricomposti e
   rigenerati nell'app con le stesse 507 sezioni; in costituzionale tolta l'etichetta «Nel percorso A-L.».
2. **Filosofia SSG e M-Z**: unità riscritte al livello di Filosofia A-L (SSG da circa 200 a 320 parole di sintesi per
   pagina, M-Z da 285 a 418), 75 voci e 308 domande nuove, poi verificate da revisori indipendenti.
3. **Errori di fatto** riportati tra Originali e unità in tutte le materie; dubbi sulle norme recenti verificati in rete.
4. **Cronologia di privato**: da 70 a 197 eventi.
5. **Glossario e approfondimenti** ricontrollati: completo per Filosofia A-L, SSG, M-Z e privato (con 156
   approfondimenti di privato riscritti con casi concreti); parziale per costituzionale e romano (vedi sotto).
6. **Parole collegate al glossario negli Originali**: voci curate da 27/54/63/0 a 399/376/351/525 (Filosofia A-L, SSG,
   M-Z, Romano); 3–4 collegamenti ogni 100 parole in tutte le materie.
7. **Mappa dalle sottolineature**: provata con 724 segni, due difetti corretti (righe di tabella, pagina dei segni
   «da ricollocare»), controllo su iPad reso stabile.
8. **Romano, età regia**: unità nuova scritta e verificata («pronta»), **non ancora pubblicata**: è in `in-attesa/`.

## Da fare alla ripresa (in ordine)

1. **Collaudo e push.** Rilanciare da `studio/`: `npm run build && npm run check:build` (node predefinito arm64).
   L'ultimo collaudo completo riuscito è precedente al secondo giro (glossari, cronologia, mappa); quello lanciato
   dopo era in corso al momento del punto. Se è verde: push su `main`.
2. **Pubblicare l'unità di Romano sull'età regia** (`in-attesa/u16.json`, `romano-eta-regia.txt` pp. 236–250,
   `oltre-06.json`, `u16-raccordi.json`, glossario): copiare `u16.json` in `Diritto Romano /05 - Contenuti/` con
   `ordine` 2 (+1 alle altre unità), applicare i raccordi a `u01`, `u02-l3`, `esame.json` (traccia
   `esame-starace-03`), aggiungere le 15 pagine in coda a `studio/letture-src/testi/romano-iuris.txt`, rigenerare
   l'Originale (procedura in `originali-rigenerati.md`), aggiornare i conteggi attesi dei controlli (235 → 250 pagine,
   15 → 16 unità, sezioni e lezioni), aggiungere le etichette nuove (re, curie, tribù) al glossario dei testi.
   Le citazioni di Livio II–X e di Gellio in u16 sono state fatte a memoria: rileggerle. Il revisore ha anche
   elencato punti sbagliati in `u01`, `u02` e nel testo vecchio (`verifica-romano-u16.md`): correggerli.
3. **Correzioni rimaste nei testi degli Originali** (richiedono di rigenerare il documento): M-Z, Alexy *Teoria dei
   diritti fondamentali* 1985 (il testo dice 1986); privato pp. 50, 132, 182 (dubbi in `privato-cronologia.md`).
4. **Costituzionale**: la rilettura voce per voce delle unità u01–u28 è stata interrotta a metà (fatte in parte
   u01–u10 e l'inizio di u15–u28, senza resoconto); 34 voci centrali senza approfondimento; preferenze nella l.
   180/2026 da verificare sul testo ufficiale; dubbi su u03, u27, u28 in `audit-costituzionale-4.md`.
5. **Romano**: controllo di glossario e approfondimenti interrotto senza resoconto: rifarlo (schede inverse al 30%).
6. **Glossario dei testi**: il campione di capoversi non è stato letto per costituzionale e privato; i controlli
   `check:letture`, `check-originali`, `check-segni-migrati` sono da rilanciare dopo l'ampliamento (punto 1).
7. Minori: u17 di SSG (fuori programma, 13 domande per lezione); 6 coppie di voci doppie in Filosofia A-L; punti
   lasciati con formulazione prudente (elenco in `consegne-prossimi-passi.md`); le cartelle `testo-iuris/` in
   `00 - Appunti e fonti/` non sono aggiornate (vale il testo unico in `studio/letture-src/testi/`).

## Idee per migliorare ancora

- Portare **costituzionale e privato** allo stesso trattamento delle filosofie (riscrittura delle sintesi più corte e
  verifica indipendente unità per unità): finora sono stati riletti i testi e corretti gli errori, non riscritte le unità.
- **Altri temi spiegati a lezione e assenti dagli appunti** (come l'età regia): chiedere a Carlo un elenco per materia.
- Cronologia: stesso arricchimento di privato per le filosofie (44–83 eventi) dove il testo cita date.
- Tracce d'esame mancanti (Martines/Rodio/Bonomi, Mangini, Siniscalchi) da collegare quando disponibili.
- Proposte non applicate sulla mappa personale in `mappa.md`.
