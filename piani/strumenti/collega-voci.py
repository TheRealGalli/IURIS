#!/usr/bin/env python3
"""Collega nelle sintesi la prima occorrenza di ogni voce del glossario non ancora collegata nella lezione.

Uso: python3 piani/strumenti/collega-voci.py "<Materia>" [--scrivi]
Regola (la stessa applicata l'11 novembre 2026): in ogni lezione, per ogni voce della materia non ancora collegata
in quella sintesi, si collega la prima occorrenza del nome o di un alias, se è un nome composto (almeno due parole)
o un termine tecnico di almeno 9 lettere, escluse le parole comuni; per le persone vale anche il solo cognome. Non si tocca il testo dei titoli, dei
collegamenti già presenti, del codice. Senza --scrivi stampa soltanto quanti collegamenti aggiungerebbe.
"""
import json, re, sys, glob
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
COMUNI = set('''assenza interessi potere diritto norma legge stato giudice regola validita ordinamento giustizia
liberta societa ragione volonta verita linguaggio sanzione dovere soggetto oggetto autorita decisione filosofia
politica morale natura storia scienza teoria principio principi comunita individuo coscienza esperienza conoscenza
istituzione istituzioni legislatore sentenza processo tribunale costituzione democrazia sovranita cittadino
interpretazione applicazione obbligazione responsabilita precedente precedenti congresso parlamento competenza
autonomia convergenza modernita lineamenti interpretare rappresentazione identificazione montaggio efficienza'''.split())

COGNOMI = set()

def senza_accenti(s):
    return s.translate(str.maketrans('àèéìòùÀÈÉÌÒÙ', 'aeeiouAEEIOU'))

def adatto(nome):
    parole = re.findall(r'\w+', nome)
    if len(parole) >= 2:
        return len(nome) >= 8
    return len(nome) >= 9 and senza_accenti(nome.lower()) not in COMUNI

def main():
    materia = sys.argv[1]; scrivi = '--scrivi' in sys.argv
    cart = ROOT / materia / '05 - Contenuti'
    files = sorted(glob.glob(str(cart / 'u[0-9]*.json')))
    unita = {f: json.loads(Path(f).read_text()) for f in files}
    voci = {}
    for j in unita.values():
        for c in j.get('concetti', []):
            forme = voci.setdefault(c['id'], set())
            for n in [c.get('nome', '')] + list(c.get('alias') or []):
                n = n.strip()
                if n and adatto(n):
                    forme.add(n)
            # persone: anche il solo cognome (ultima parola, almeno 5 lettere), con la maiuscola
            if c.get('tipo') == 'persona':
                cog = re.findall(r"[\w'’-]+", c.get('nome', ''))
                if len(cog) >= 2 and len(cog[-1]) >= 5 and cog[-1][0].isupper():
                    forme.add(cog[-1])
                    COGNOMI.add(cog[-1])
    # una forma che appartiene a più voci è ambigua: non si usa
    conta = {}
    for i, fs in voci.items():
        for n in fs:
            conta.setdefault(n.lower(), set()).add(i)
    forme = sorted(((n, i) for i, fs in voci.items() for n in fs if len(conta[n.lower()]) == 1),
                   key=lambda x: -len(x[0]))
    tot = 0
    for f, j in unita.items():
        agg = 0
        for l in j.get('lezioni', []):
            s = l.get('sintesi', '')
            gia = set(re.findall(r'\[\[([^\]|]+)', s))
            # zone protette: collegamenti, titoli, codice, righe separatrici delle tabelle
            def zone(t):
                z = [m.span() for m in re.finditer(r'\[\[.*?\]\]|^#{1,6} .*$|`[^`]*`|^\|[\s:|-]+\|\s*$', t, re.M)]
                # gli esempi non si collegano: dalla parola «esempio» (o «caso») fino alla fine della riga
                z += [m.span() for m in re.finditer(r'(?i)(\*{0,2}\b(per esempio|ad esempio|esempio|esempi|es\.|caso pratico|caso tipico|si pensi|poniamo)\b)[^\n]*', t)]
                return z
            for nome, vid in forme:
                if vid in gia:
                    continue
                pat = re.compile(r'(?<![\w\[|])' + re.escape(nome) + r'(?![\w\]|])', 0 if nome in COGNOMI else re.I)
                z = zone(s)
                for m in pat.finditer(s):
                    a, b = m.span()
                    if any(x < b and a < y for x, y in z):
                        continue
                    s = s[:a] + f'[[{vid}|{m.group(0)}]]' + s[b:]
                    gia.add(vid); agg += 1
                    break
            l['sintesi'] = s
        tot += agg
        if scrivi and agg:
            raw = Path(f).read_text()
            ind = 4 if raw.startswith('{\n    "') else 2
            Path(f).write_text(json.dumps(j, ensure_ascii=False, indent=ind) + '\n')
        print(Path(f).name, '+', agg)
    print('totale collegamenti aggiunti:', tot, '(scritti)' if scrivi else '(prova)')

main()
