# Diritto internazionale · integrazione (stadio e)

## Controllo d'ingresso
- Cancello `--stadio chiusura`: **VERDE**, 0 errori, 83 avvisi (quelli del resoconto di chiusura). Rilanciato dopo le
  correzioni: ancora VERDE.
- Dati personali: `grep` su `05 - Contenuti` e sul testo IURIS unito vuoto. File parziali `g9a…` ignorati come chiesto.
- File dei dubbi già nella forma «Per Carlo / Aperti / Chiusi»: aggiunta solo una riga in «Per Carlo» (docente SSG
  senza nome nella tabella).

## Lettura a campione (u03-l2 e u15-l3 con le loro domande)
Sintesi fedeli e complete, domande autosufficienti: nessuna correzione.

## Correzioni ai contenuti (id invariati)
`check-domande` (non coperto dal cancello) segnalava 4 schede «Ordina» con la data dentro il nome mostrato, che dava
la risposta: u10-q058 (sentenze Frontini, Granital, n. 232/1989, n. 269/2017), u14-q014 (norme di conflitto del
1942), u15-q027 (Bruxelles I e I bis). Riscritte come «Nome (data)».

## Numeri della materia
17 unità, 59 lezioni, 158 pagine IURIS, 333 voci, 859 domande, 133 eventi, 44 tracce d'esame (Castellaneta A-L,
Leandro M-Z), raccolta `l-218-1995` (legge di diritto internazionale privato) nella barra laterale.

## Originale
`internazionale-iuris-v1` (solo testo, 158 pagine, 1074 blocchi, sha256 `d1dc2057…7098`), 59 sezioni, nessun
confine ritoccato. Misure: 358 titoli, 3 tabelle, 703 capoversi e 56 voci, mediana 80 parole.

## Modifiche all'app (valgono per tutte le materie)
- `src/App.tsx`: il docente in testa al Percorso veniva da `materia.json` (uno solo per una materia comune): per M-Z
  si leggeva «Marina Castellaneta». Ora è quello della classe scelta nella tabella delle materie (A-L Castellaneta,
  M-Z Leandro, SSG Ingravallo: provato nel browser per le tre classi).
- `src/lib/md.ts`: le formule brevi («P = 10 − q», fino a 32 caratteri, fuori da tabelle e titoli) non vanno più a capo
  sull'operatore (spazi non divisibili); provato su Economia u02-l2 al telefono, la pagina non si allarga.

## Prova nel browser (porta 7101)
Lezione con il segno «Chiesta all'esame · prof. Leandro · altra classe» (corso A-L); Allenamento → «Domande d'esame»:
«50 domande d'esame: 28 di prof. Castellaneta, 26 di prof. Leandro (di un'altra classe: M-Z)»; citazioni «art. 81
TFUE», «art. 20 TUE», «art. 57 l. n. 218/1995» aperte nelle raccolte giuste; pagina della legge n. 218/1995; al
telefono nessuna lezione allarga la pagina (le tabelle larghe scorrono dentro il loro riquadro, come nelle altre materie).

## Controlli passati
`sync-content` (altre materie invariate nel manifest), `check-corsi`, `check-domande`, `check:letture` intero,
`check-originali`, `check-review-plan` (copertura 1213/1213), `indice-cerca`, `npm run build`, `check-norme --build`.
README: riga aggiunta.
