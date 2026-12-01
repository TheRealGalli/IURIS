# Secondo passaggio (1 dicembre 2026): doppioni ed eventi marginali della cronologia

Carlo ha approvato le proposte dei revisori di materia. Valgono tutte le regole di `brief.md` (mai togliere o cambiare
id già pubblicati, niente cancellazioni, mai inventare, niente sync/build/git, validazione a zero errori).

Due campi nuovi sugli eventi (vedi `studio/CONTENUTI.md`, «Eventi fuori dalla linea del tempo»). L'evento resta nel
file; il sync non lo pubblica (niente pallino, niente scheda «Quando…?»):
- `"minore": true` → data di contorno che affolla la linea del tempo e non serve all'esame;
- `"doppioneDi": "ev-…"` → lo stesso fatto è già raccontato da un altro evento (quello che resta deve avere titolo,
  data e descrizione migliori: se serve, porta lì ciò che di utile diceva il doppione; le voci collegate passano da sole).
Se lo stesso id compare in più unità, metti il campo su **tutte** le copie.

Che cosa fare, partendo dal resoconto `piani/fase-qualita/<materia>-materia.md` (sezioni su doppioni, eventi marginali,
proposte) e dai resoconti `-gNN.md` che segnalano doppioni:
1. Applica le proposte: doppioni veri → `doppioneDi` sul meno utile; eventi marginali → `minore`. Dove il resoconto
   dice «si possono tenere», «fatti distinti», «da tenere», tienili.
2. Giudizio tuo, con misura: rileggi l'elenco completo degli eventi della materia in ordine di anno come lo vede lo
   studente. Una data resta se è una data d'esame, una tappa della materia o serve a orientarsi; diventa `minore` se
   è un esempio, un'opera citata una volta, un dettaglio normativo. Nel dubbio tienila. Non superare circa il 15%
   degli eventi della materia; non toccare i `periodo` che fanno da fasce, salvo proposta esplicita del resoconto.
3. Attenzione alle schede «Ordina» già pubblicate: `studio/src/lib/cronologia-gruppi.json` elenca, per materia (slug) e
   unità, i gruppi di eventi delle schede. Un gruppo deve conservare **almeno 3 eventi pubblicati**: se nascondere un
   evento lo farebbe scendere sotto 3, non nasconderlo (segnalalo nel resoconto).
4. Valida ogni file toccato e aggiungi al resoconto di materia una sezione «Secondo passaggio» con l'elenco di ciò che
   hai nascosto (id, motivo) e ciò che hai lasciato.
