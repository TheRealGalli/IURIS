#!/usr/bin/env python3
"""TUE, TFUE e Carta dei diritti fondamentali UE dal Cellar dell'Ufficio delle pubblicazioni dell'Unione europea.

EUR-Lex risponde agli script con una verifica anti-robot (HTTP 202 e intestazione x-amzn-waf-action): non si aggira.
Lo stesso testo (versione consolidata in GU C 202 del 7 giugno 2016, tuttora vigente) si prende dal Cellar con una
richiesta per trattato: http://publications.europa.eu/resource/celex/<CELEX> con Accept: application/xhtml+xml e
Accept-Language: it. Scrive «Norme/<id>/norme.json» nello stesso formato di norme-normattiva.py; la pagina resta in
«Norme/<id>/fonte/cellar.xhtml» (fuori da git).

Uso: python3 studio/scripts/norme-ue.py [tue] [tfue] [carta-ue] [--solo-scrivi]
"""
import html, json, re, sys, time, urllib.request
from datetime import date
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]
NORME = RADICE / 'Norme'
OGGI = date.today().isoformat()
MESI = 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split()
def leggibile(iso):
    a, m, g = (int(x) for x in iso.split('-'))
    return f"{'1°' if g == 1 else g} {MESI[m - 1]} {a}"
UA = 'Mozilla/5.0 (compatible; norme-studio/1.0)'

ATTI = {
    'tue': {'celex': '12016M/TXT', 'nome': 'TUE', 'atto': 'Trattato sull’Unione europea (versione consolidata)', 'sigla': 'TUE',
            'citazioni': ['TUE', 'Trattato UE', 'Trattato sull’Unione europea', "Trattato sull'Unione europea", 'trattato di Maastricht (TUE)']},
    'tfue': {'celex': '12016E/TXT', 'nome': 'TFUE', 'atto': 'Trattato sul funzionamento dell’Unione europea (versione consolidata)', 'sigla': 'TFUE',
             'citazioni': ['TFUE', 'Trattato FUE', 'Trattato sul funzionamento dell’Unione europea', "Trattato sul funzionamento dell'Unione europea"]},
    'carta-ue': {'celex': '12016P/TXT', 'nome': 'Carta dei diritti UE', 'atto': 'Carta dei diritti fondamentali dell’Unione europea', 'sigla': 'CDFUE',
                 'citazioni': ['CDFUE', 'Carta di Nizza', 'Carta dei diritti fondamentali', 'Carta dei diritti fondamentali dell’Unione europea',
                               "Carta dei diritti fondamentali dell'Unione europea", 'Carta UE', 'Carta dei diritti UE']},
}
RANGO = {'parte': 1, 'titolo': 2, 'capo': 3, 'sezione': 4}
ORD = {w: i + 1 for i, w in enumerate('prima seconda terza quarta quinta sesta settima ottava nona decima'.split())}
ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX',
       'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV']
MAIUSCOLE = ['Unione europea', 'Unione', 'Stati membri', 'Parlamento europeo', 'Consiglio europeo', 'Consiglio', 'Commissione',
             'Corte di giustizia', 'Banca centrale europea', 'Corte dei conti', 'Banca europea per gli investimenti', 'Europol', 'Eurojust']


def testo(x):
    x = re.sub(r'<span class="super note-tag">[\s\S]*?</span>', '', x)
    x = re.sub(r'<a [^>]*class="[^"]*note[^"]*"[\s\S]*?</a>', '', x)
    x = html.unescape(re.sub(r'<[^>]+>', ' ', x)).replace('\xa0', ' ')
    x = re.sub(r'\s+', ' ', x).strip()
    x = re.sub(r' +([.,;:)])', r'\1', x).replace('( ', '(')
    return x.replace("'", '’')


def frase(t):
    t = t.strip()
    if sum(c.isupper() for c in t) > 0.8 * max(1, sum(c.isalpha() for c in t)):
        t = t[:1] + t[1:].lower()
        for p in MAIUSCOLE: t = re.sub(r'\b' + re.escape(p.lower()) + r'\b', p, t)
    return t


def etichetta(t):
    m = re.match(r'(PARTE|TITOLO|CAPO|SEZIONE)\s+(\S+)$', t.strip(), re.I)
    if not m: return None
    tipo, v = m.group(1).lower(), m.group(2).lower()
    val = ROM[ORD[v]] if v in ORD else ROM[int(v)] if v.isdigit() and int(v) < len(ROM) else v.upper()
    return RANGO[tipo], f'{tipo.capitalize()} {val}'


def leggi(s):
    # le voci d'elenco stanno in tabelle a due celle («a)» | testo): ogni riga diventa un paragrafo solo
    def riga(m):
        celle = [testo(c) for c in re.findall(r'<td[^>]*>([\s\S]*?)</td>', m.group(0))]
        return '<p class="normal">' + html.escape(' '.join(c for c in celle if c)) + '</p>'
    s = re.sub(r'<tr[^>]*>[\s\S]*?</tr>', riga, s)
    out, cur, percorso, attesa = [], None, [], None
    for m in re.finditer(r'<p\b[^>]*\bclass="(doc-ti|ti-art|sti-art|ti-section-1|ti-section-2|normal)"[^>]*>([\s\S]*?)</p>', s):
        c, t = m.group(1), testo(m.group(2))
        if c == 'doc-ti':
            if out and re.match(r'PROTOCOLL|ALLEGAT|DICHIARAZION|TAVOLE', t): break
        elif c == 'ti-section-1':
            e = etichetta(t)
            if e:
                percorso = [p for p in percorso if p[0] < e[0]] + [[e[0], e[1], '']]
                attesa = percorso[-1]
            cur = None
        elif c == 'ti-section-2':
            if attesa is not None: attesa[2] = frase(t); attesa = None
            cur = None
        elif c == 'ti-art':
            a = re.match(r'Articolo (\d+)(?: ([a-z]+))?$', t)
            cur = None
            if a:
                cur = {'n': a.group(1) + (f'-{a.group(2)}' if a.group(2) else ''), 'commi': [],
                       '_g': ' › '.join(f'{e} · {r}' if r else e for _, e, r in percorso)}
                out.append(cur)
        elif c == 'sti-art' and cur:
            if t.startswith('(ex'): cur['ex'] = t.strip('()').replace('ex articolo', 'ex art.').replace('ex articoli', 'ex artt.')
            else: cur['tema'] = t.strip(' .')
        elif c == 'normal' and cur and t:
            t = re.sub(r'^(\d+)\.\s+', r'\1. ', t)
            if cur['commi'] and re.fullmatch(r'(?:[a-z]|\d{1,2}|[ivx]+)\)|—|-', cur['commi'][-1]): cur['commi'][-1] += ' ' + t
            else: cur['commi'].append(t)
    return out


def scarica(i, solo_scrivi=False):
    a = ATTI[i]
    fonte = NORME / i / 'fonte'
    fonte.mkdir(parents=True, exist_ok=True)
    f = fonte / 'cellar.xhtml'
    url = 'http://publications.europa.eu/resource/celex/' + a['celex'].replace('/', '%2F')
    if not solo_scrivi and not f.exists():
        req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'application/xhtml+xml', 'Accept-Language': 'it'})
        with urllib.request.urlopen(req, timeout=120) as r:
            corpo = r.read().decode('utf8', 'ignore')
        if 'ti-art' not in corpo: raise RuntimeError('risposta senza articoli (verifica o formato diverso): fermo')
        f.write_text(corpo, encoding='utf8')
        time.sleep(1)
    arts = leggi(f.read_text(encoding='utf8'))
    gruppi = []
    for x in arts:
        g = x.pop('_g')
        if not gruppi or gruppi[-1]['titolo'] != g: gruppi.append({'titolo': g, 'articoli': []})
        gruppi[-1]['articoli'].append(x)
    eurlex = 'https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:' + a['celex'].replace('/TXT', '')
    norme = {'id': i, 'nome': a['nome'], 'atto': a['atto'], 'titolo': a['atto'] + ' (GU C 202 del 7 giugno 2016)', 'sigla': a['sigla'],
             'citazioni': a['citazioni'],
             'aggiornamento': f'Versione consolidata (GU C 202 del 7 giugno 2016), verificata al {leggibile(OGGI)}; dal Cellar dell’Ufficio delle pubblicazioni dell’Unione europea.',
             'vigenzaAl': OGGI,
             'fonte': {'titolo': 'EUR-Lex / Ufficio delle pubblicazioni dell’Unione europea', 'url': eurlex, 'cellar': url},
             'articoli': len(arts), 'gruppi': gruppi}
    if sum(1 for x in arts if x['commi'] and re.match(r'\d+\. ', x['commi'][0])) > 0.4 * len(arts): norme['commiNumerati'] = True
    (NORME / i / 'norme.json').write_text(json.dumps(norme, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
    (fonte / 'indice.json').write_text(json.dumps({'celex': a['celex'], 'scaricato': OGGI, 'articoli': [{'n': x['n']} for x in arts]}, ensure_ascii=False, indent=1), encoding='utf8')
    print(f'[{i}] {len(arts)} articoli, {len(gruppi)} gruppi; senza testo {[x["n"] for x in arts if not x["commi"]]}')


if __name__ == '__main__':
    ids = [x for x in sys.argv[1:] if not x.startswith('--')] or list(ATTI)
    for i in ids:
        try: scarica(i, '--solo-scrivi' in sys.argv)
        except Exception as e: print(f'[{i}] ERRORE: {e!r}')
