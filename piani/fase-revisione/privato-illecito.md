# Revisione «privato-illecito»: fatto illecito (pp. 208–210, u24)

## Testo IURIS (`studio/letture-src/testi/privato-iuris.txt`)

Ho fatto solo Edit puntuali sulle pp. 208–210. I marcatori e le prime righe di pagina sono invariati, come i capoversi
già presenti.

| Pagina | Parole prima | Parole dopo | Lezione |
|---|---|---|---|
| 208 | 730 | ≈ 1.370 | u24-l1 |
| 209 | 980 | ≈ 1.430 (comprese due tabelle) | u24-l2 |
| 210 | 411 | ≈ 1.250 | u24-l3 (e coda di l2) |

La p. 209 supera di poco le 1.300 parole per via delle due tabelle. Nessun capoverso supera le 200 parole.

Controllo `controlla-iuris.py` contro la dispensa (fonte ed extra): **0 sequenze copiate, 0 riferimenti mancanti**.

### Temi aggiunti
- **p. 208**:
  - funzioni della responsabilità civile;
  - evoluzione del danno ingiusto: clausola generale, caso Meroni, S.U. 500/1999, art. 30 c.p.a.;
  - danno-evento e danno-conseguenza;
  - colpa generica e specifica, con metro oggettivo;
  - causalità materiale (artt. 40–41 c.p., regolarità causale) e causalità giuridica (art. 1223 tramite art. 2056);
  - «più probabile che non» (S.U. 576/2008);
  - esercizio di un diritto e consenso dell'avente diritto.
- **p. 209**:
  - quadro in tabella degli artt. 2047–2054: chi risponde, criterio, prova liberatoria;
  - responsabilità aggravata e responsabilità oggettiva;
  - aggiornamento sul produttore (d.lgs. 211/2026);
  - tabella delle differenze fra responsabilità contrattuale ed extracontrattuale (prova, danni, prescrizione, mora);
  - concorso delle due responsabilità;
  - numeri delle sentenze del 2003 e del 2008.
- **p. 210**:
  - voci descrittive del danno non patrimoniale;
  - tabelle: art. 139 Cod. ass., d.P.R. 12/2025, tabelle di Milano;
  - danno da morte: iure proprio, terminale e catastrofale, tanatologico (S.U. 15350/2015);
  - perdita di chance;
  - debito di valore e mora;
  - art. 1227, secondo comma;
  - art. 2055;
  - interruzione e decorrenza della prescrizione (artt. 2943 e 2935);
  - responsabilità sanitaria (l. 24/2017, art. 7, commi 1, 3 e 4).
- **Errore corretto (p. 210)**: la regola sull'amnistia non è nell'art. 2947. Ora il testo dice che l'amnistia è una
  causa di estinzione diversa dalla prescrizione e che il termine decorre dall'estinzione del reato.

## Verifiche (fonte)

| Riferimento | Esito | Fonte |
|---|---|---|
| Cass. S.U. 26 gennaio 1971, n. 174 (Meroni) | confermato | dispense moodle2.units.it, elearning.unite.it |
| Cass. S.U. 22 luglio 1999, n. 500 | confermato | brocardi.it/massimario/46367.html; testo su web.unica.it |
| Cass. S.U. 11 gennaio 2008, n. 576 | confermato | brocardi.it/massimario/8989.html; alcune fonti citano la gemella n. 581 dello stesso giorno |
| Cass. 31 maggio 2003, nn. 8827 e 8828; Corte cost. 233/2003 | confermato | unipa.it (testo della 8828); cortecostituzionale.it, massima 19492 |
| Cass. S.U. 11 novembre 2008, n. 26972 | confermato | giurisprudenza.i-learn.unito.it, diritto.it |
| Cass. S.U. 22 luglio 2015, n. 15350 | confermato | studiocataldi.it, diritto.it |
| l. 8 marzo 2017, n. 24, art. 7 (commi 1, 3, 4) | confermato | brocardi.it (testo dell'articolo) |
| d.lgs. 6 novembre 2026, n. 211 (attuazione della direttiva (UE) 2024/2853) | confermato da due fonti concordi | dirittobancario.it, edotto.com |
| d.P.R. 13 gennaio 2025, n. 12 | già verificato su Normattiva in una revisione precedente | — |
| Artt. 1219, 1223, 1225–1228, 2043–2059, 2935, 2943, 2946, 2947 c.c. | controllati | Codice dell'app (`norme/`) |

Dettagli sul d.lgs. 211/2026: pubblicato nella GU n. 272 del 21 novembre 2026, in vigore dal 6 dicembre 2026. Vale per
i prodotti immessi sul mercato dal 9 dicembre 2026; una rettifica della GUUE parla di «dopo l'8 dicembre». Le novità:
- è prodotto anche il software;
- sono risarcibili il danno psicologico accertato e la perdita di dati;
- la franchigia è soppressa;
- l'estinzione arriva a 25 anni per le lesioni latenti.

**Non verificato**: il testo della GU, non ancora consultabile su Normattiva. È da ricontrollare.

**Citati senza numero di sentenza**, perché sono orientamenti consolidati:
- la funzione punitiva è ammessa solo con una previsione di legge;
- la perdita di chance;
- il danno terminale e il danno catastrofale;
- la decorrenza della prescrizione per i danni lungolatenti;
- il concorso delle due responsabilità;
- la lettura oggettiva degli artt. 2051–2052;
- la teoria del contatto sociale.

## `u24.json`

**Sintesi** riscritte con tabelle:
- l1: 1.001 parole;
- l2: 928 parole;
- l3: 958 parole.

Aggiornati anche `puntiChiave`, `memoria`, `abstract`, la mappa (30 nodi) e `noteRedazione`.

**11 voci nuove**, tutte con definizione di almeno 60 parole e almeno una domanda:
- `danno-ingiusto`
- `tutela-aquiliana-del-credito`
- `danno-conseguenza`
- `responsabilita-oggettiva`
- `responsabilita-del-produttore`
- `responsabilita-sanitaria`
- `perdita-di-chance`
- `danno-morale`
- `danno-esistenziale`
- `danno-da-perdita-del-rapporto-parentale`
- `danno-tanatologico`

**Voci riusate**: `interesse-legittimo`, `debito-di-valore`, `diritto-alla-salute`, `concorso-di-colpa-del-creditore`,
`interruzione-della-prescrizione`, `solidarieta`, `regresso`, `consumatore`.

**Relazioni**: 17 nuove, per un totale di 31.

**Eventi nuovi**:
- `ev-caso-meroni-1971`
- `ev-cass-su-576-2008`
- `ev-danno-tanatologico-2015`
- `ev-tabella-unica-2025`
- `ev-dlgs-211-2026`
- `ev-cass-su-500-1999` e `ev-legge-gelli-bianco`, con lo stesso id e lo stesso testo di u03 e u14.

Aggiornata la descrizione di `ev-direttiva-prodotti-2024`.

**Domande** q055–q081 (27 nuove): da 19/18/17 a **27/27/27** per lezione. Comprendono:
- casi pratici: Meroni, danno in re ipsa, franchigia di 387 euro, clinica dopo sette anni, morte immediata, tabella
  unica, prescrizione dopo la sentenza penale;
- tre `aperta` con `traccia` e `punti`/`chiavi`;
- un `abbina` sulle prove liberatorie;
- un `ordina` cronologico.

La traccia d'esame Lobuono 28 («Danno extracontrattuale») puntava già a u24: le ho collegato anche q080 (`esame: ["lobuono"]`).

**Validazione**: `u24.json` ed `esame.json` con 0 errori e 0 avvisi. Non ho lanciato `check-domande`, perché legge il
contenuto generato dal sync.
