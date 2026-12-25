#!/usr/bin/env python3
"""Scarica da Normattiva il testo VIGENTE di un atto e lo scrive in «Norme/<id>/» nel formato di norme.json.

Generico per URN (codice-normattiva.py resta lo strumento del solo Codice civile). Gli atti conosciuti sono nel
catalogo ATTI qui sotto: id della raccolta, URN, sigla, citazioni (le forme con cui l'atto viene citato), tipo di
articolo da prendere (flagTipoArticolo: 0 articolato della legge, 1 allegato, 2 allegato 1 del c.c. e del c.p.a.,
3-9 altri allegati) e divisione in libri per gli atti lunghi.

Uso (dalla radice del progetto o da studio/, con /usr/bin/python3):
  python3 studio/scripts/norme-normattiva.py --elenco              atti del catalogo e stato degli scarichi
  python3 studio/scripts/norme-normattiva.py <id> [<id> …]          scarica (riprende senza riscaricare) e scrive
  python3 studio/scripts/norme-normattiva.py <id> --solo-scrivi     riscrive norme.json dalle pagine già scaricate
  python3 studio/scripts/norme-normattiva.py <id> --rifai           riscarica indice e «atto intero» (le pagine
                                                                    dei singoli articoli restano)
Strategia: indice dell'atto (sempre una richiesta viva, che apre la sessione: senza il cookie caricaArticolo risponde
500) → «atto intero» in una richiesta (si tronca intorno a 1,1 MB) → un articolo per richiesta solo per quelli che
mancano. Richieste in sequenza con pausa di almeno 0,7 s, user-agent generico, nessun dato personale. Se il server
risponde con una verifica anti-robot o rifiuta, lo script si ferma su quell'atto e passa al successivo.

Le pagine restano in «Norme/<id>/fonte/» (fuori da git); «fonte/indice.json» è l'elenco atteso degli articoli,
che studio/scripts/check-norme.mjs confronta con il risultato.
"""
import html, json, re, sys, time, urllib.request, urllib.error, http.cookiejar
from datetime import date
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]
NORME = RADICE / 'Norme'
BASE = 'https://www.normattiva.it'
PAUSA = 0.8
OGGI = date.today().isoformat()
MESI = 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split()
def leggibile(iso):
    a, m, g = (int(x) for x in iso.split('-'))
    return f"{'1°' if g == 1 else g} {MESI[m - 1]} {a}"
UA = 'Mozilla/5.0 (compatible; norme-studio/1.0)'

SUFFISSI = ('bis ter quater quinquies sexies septies octies novies nonies decies undecies duodecies terdecies '
            'quaterdecies quinquiesdecies quindecies sexiesdecies septiesdecies octiesdecies noviesdecies duodevicies '
            'undevicies vicies semelvicies unvicies bisvicies duovicies tervicies quatervicies semel').split()
RE_SUFF = '|'.join(sorted(SUFFISSI, key=len, reverse=True))
MESI = 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split()

D, L, G, R = 'decreto.del.presidente.della.repubblica', 'legge', 'decreto.legislativo', 'regio.decreto'


def forme(tipo, num, data, extra=()):
    """Le forme con cui un atto viene citato: «l. 300/1970», «l. n. 300/1970», «legge 20 maggio 1970, n. 300»…"""
    a, m, g = data.split('-')
    lungo = f'{int(g)} {MESI[int(m) - 1]} {a}'
    brevi = {'legge': ['l.', 'legge', 'L.'], 'dlgs': ['d.lgs.', 'D.Lgs.', 'd. lgs.', 'decreto legislativo'],
             'dpr': ['d.P.R.', 'D.P.R.', 'DPR', 'decreto del Presidente della Repubblica'],
             'rd': ['r.d.', 'R.D.', 'regio decreto']}[tipo]
    out = list(extra)
    for b in brevi:
        out += [f'{b} n. {num}/{a}', f'{b} {num}/{a}', f'{b} n. {num} del {a}', f'{b} {num} del {a}', f'{b} {lungo}, n. {num}']
    visti, res = set(), []
    for x in out:
        if x.lower() not in visti: visti.add(x.lower()); res.append(x)
    return res


# id: (urn senza «urn:nir:stato:», nome nel menu, nome dell'atto, sigla, tipo, numero, data, citazioni in più, opzioni)
CATALOGO = [
    # 2° anno: lavoro, internazionale privato, ecclesiastico
    ('statuto-lavoratori', f'{L}:1970-05-20;300', 'Statuto dei lavoratori', 'Statuto dei lavoratori (l. 20 maggio 1970, n. 300)',
     'St. lav.', 'legge', 300, '1970-05-20', ['St. lav.', 'Stat. lav.', 'Statuto dei lavoratori', 'S.L.'], {}),
    ('l-604-1966', f'{L}:1966-07-15;604', 'Licenziamenti individuali', 'Legge 15 luglio 1966, n. 604 (licenziamenti individuali)',
     'l. 604/1966', 'legge', 604, '1966-07-15', [], {}),
    ('dlgs-23-2015', f'{G}:2015-03-04;23', 'Tutele crescenti', 'Decreto legislativo 4 marzo 2015, n. 23 (contratto a tutele crescenti)',
     'd.lgs. 23/2015', 'dlgs', 23, '2015-03-04', ['Jobs Act (tutele crescenti)', 'decreto sulle tutele crescenti'], {}),
    ('dlgs-81-2015', f'{G}:2015-06-15;81', 'Contratti di lavoro', 'Decreto legislativo 15 giugno 2015, n. 81 (disciplina organica dei contratti di lavoro)',
     'd.lgs. 81/2015', 'dlgs', 81, '2015-06-15', ['codice dei contratti di lavoro'], {}),
    ('l-146-1990', f'{L}:1990-06-12;146', 'Sciopero nei servizi essenziali', 'Legge 12 giugno 1990, n. 146 (sciopero nei servizi pubblici essenziali)',
     'l. 146/1990', 'legge', 146, '1990-06-12', [], {}),
    ('l-218-1995', f'{L}:1995-05-31;218', 'Diritto internazionale privato', 'Legge 31 maggio 1995, n. 218 (riforma del sistema italiano di diritto internazionale privato)',
     'l. 218/1995', 'legge', 218, '1995-05-31', ['legge di diritto internazionale privato', 'l. dip'], {}),
    ('accordo-villa-madama', f'{L}:1985-03-25;121', 'Accordo di Villa Madama', 'Accordo del 18 febbraio 1984 tra la Repubblica italiana e la Santa Sede (l. 25 marzo 1985, n. 121)',
     'Accordo 1984', 'legge', 121, '1985-03-25', ['Accordo di Villa Madama', 'Accordo 1984', 'Accordo del 1984', 'Accordo di revisione del Concordato', 'nuovo Concordato'], {'tipo': '1'}),
    # amministrativo, tributario, costituzionale, famiglia
    ('l-241-1990', f'{L}:1990-08-07;241', 'Procedimento amministrativo', 'Legge 7 agosto 1990, n. 241 (procedimento amministrativo e accesso ai documenti)',
     'l. 241/1990', 'legge', 241, '1990-08-07', ['legge sul procedimento amministrativo', 'legge sul procedimento'], {}),
    ('cpa', f'{G}:2010-07-02;104', 'Codice del processo amministrativo', 'Codice del processo amministrativo (allegato 1 al d.lgs. 2 luglio 2010, n. 104)',
     'c.p.a.', 'dlgs', 104, '2010-07-02', ['c.p.a.', 'cod. proc. amm.', 'codice del processo amministrativo', 'CPA'], {'tipo': '2'}),
    ('statuto-contribuente', f'{L}:2000-07-27;212', 'Statuto del contribuente', 'Statuto dei diritti del contribuente (l. 27 luglio 2000, n. 212)',
     'l. 212/2000', 'legge', 212, '2000-07-27', ['Statuto del contribuente', 'Statuto dei diritti del contribuente'], {}),
    ('dlgs-546-1992', f'{G}:1992-12-31;546', 'Processo tributario (d.lgs. 546/1992)', 'Decreto legislativo 31 dicembre 1992, n. 546 (processo tributario)',
     'd.lgs. 546/1992', 'dlgs', 546, '1992-12-31', [],
     {'avviso': 'Si applica fino al 31 dicembre 2026: dal 1° gennaio 2027 è abrogato e sostituito dal Testo unico '
                'della giustizia tributaria (d.lgs. n. 175/2024, artt. 130 e 131).'}),
    ('tu-giustizia-tributaria', f'{G}:2024-11-14;175', 'Testo unico della giustizia tributaria', 'Testo unico della giustizia tributaria (d.lgs. 14 novembre 2024, n. 175)',
     'TU giust. trib.', 'dlgs', 175, '2024-11-14', ['TU giustizia tributaria', 'testo unico della giustizia tributaria', 'T.U. giustizia tributaria'],
     {'tipo': '1', 'inVigoreDal': '2027-01-01',
      'avviso': 'Fino al 31 dicembre 2026 si applica ancora il d.lgs. n. 546/1992 (art. 131 del testo unico).'}),
    ('l-87-1953', f'{L}:1953-03-11;87', 'Corte costituzionale (l. 87/1953)', 'Legge 11 marzo 1953, n. 87 (costituzione e funzionamento della Corte costituzionale)',
     'l. 87/1953', 'legge', 87, '1953-03-11', [], {'tipo': '0'}),
    ('l-898-1970', f'{L}:1970-12-01;898', 'Divorzio', 'Legge 1 dicembre 1970, n. 898 (scioglimento del matrimonio)',
     'l. 898/1970', 'legge', 898, '1970-12-01', ['legge sul divorzio', 'l. div.', 'legge div.'], {}),
    ('l-184-1983', f'{L}:1983-05-04;184', 'Adozione', 'Legge 4 maggio 1983, n. 184 (diritto del minore a una famiglia)',
     'l. 184/1983', 'legge', 184, '1983-05-04', ['legge sull’adozione', "legge sull'adozione"], {}),
    ('l-76-2016', f'{L}:2016-05-20;76', 'Unioni civili e convivenze', 'Legge 20 maggio 2016, n. 76 (unioni civili e convivenze, «legge Cirinnà»)',
     'l. 76/2016', 'legge', 76, '2016-05-20', ['legge Cirinnà', 'legge sulle unioni civili'], {'perCommi': True}),
    # codici
    ('codice-penale', f'{R}:1930-10-19;1398', 'Codice penale', 'Codice penale (r.d. 19 ottobre 1930, n. 1398)',
     'c.p.', 'rd', 1398, '1930-10-19', ['c.p.', 'cod. pen.', 'codice penale', 'C.p.'], {'tipo': '1', 'libri': True}),
    ('codice-procedura-civile', f'{R}:1940-10-28;1443', 'Codice di procedura civile', 'Codice di procedura civile (r.d. 28 ottobre 1940, n. 1443)',
     'c.p.c.', 'rd', 1443, '1940-10-28', ['c.p.c.', 'cod. proc. civ.', 'codice di procedura civile', 'C.p.c.'], {'tipo': '1', 'libri': True}),
    ('disp-att-cpc', f'{R}:1941-12-18;1368', 'Disposizioni di attuazione del c.p.c.', 'Disposizioni per l’attuazione del codice di procedura civile e disposizioni transitorie (r.d. 18 dicembre 1941, n. 1368)',
     'disp. att. c.p.c.', 'rd', 1368, '1941-12-18', ['disp. att. c.p.c.', 'disp. att. cod. proc. civ.', 'disposizioni di attuazione del c.p.c.'], {'tipo': '1'}),
    ('codice-procedura-penale', f'{D}:1988-09-22;447', 'Codice di procedura penale', 'Codice di procedura penale (d.P.R. 22 settembre 1988, n. 447)',
     'c.p.p.', 'dpr', 447, '1988-09-22', ['c.p.p.', 'cod. proc. pen.', 'codice di procedura penale', 'C.p.p.'], {'tipo': '0', 'libri': True}),
    ('codice-crisi', f'{G}:2019-01-12;14', 'Codice della crisi d’impresa', 'Codice della crisi d’impresa e dell’insolvenza (d.lgs. 12 gennaio 2019, n. 14)',
     'CCII', 'dlgs', 14, '2019-01-12', ['CCII', 'c.c.i.i.', 'CCI', 'codice della crisi', 'codice della crisi d’impresa', 'codice della crisi d’impresa e dell’insolvenza'], {'tipo': '0', 'libri': True}),
    # se resta tempo
    ('dlgs-165-2001', f'{G}:2001-03-30;165', 'Pubblico impiego', 'Decreto legislativo 30 marzo 2001, n. 165 (lavoro alle dipendenze delle amministrazioni pubbliche)',
     'd.lgs. 165/2001', 'dlgs', 165, '2001-03-30', ['TUPI', 'testo unico del pubblico impiego', 'T.U.P.I.'], {'tipo': '0'}),
    ('codice-contratti-pubblici', f'{G}:2023-03-31;36', 'Codice dei contratti pubblici', 'Codice dei contratti pubblici (d.lgs. 31 marzo 2023, n. 36)',
     'd.lgs. 36/2023', 'dlgs', 36, '2023-03-31', ['codice dei contratti pubblici', 'codice degli appalti', 'nuovo codice dei contratti pubblici'], {'tipo': '0', 'libri': True}),
    ('tuir', f'{D}:1986-12-22;917', 'TUIR', 'Testo unico delle imposte sui redditi (d.P.R. 22 dicembre 1986, n. 917)',
     'TUIR', 'dpr', 917, '1986-12-22', ['TUIR', 't.u.i.r.', 'T.U.I.R.', 'testo unico delle imposte sui redditi'], {'tipo': '0', 'libri': True}),
    ('dpr-600-1973', f'{D}:1973-09-29;600', 'Accertamento delle imposte sui redditi', 'D.P.R. 29 settembre 1973, n. 600 (accertamento delle imposte sui redditi)',
     'd.P.R. 600/1973', 'dpr', 600, '1973-09-29', ['decreto sull’accertamento'], {'tipo': '0'}),
    ('dpr-633-1972', f'{D}:1972-10-26;633', 'IVA (d.P.R. 633/1972)', 'D.P.R. 26 ottobre 1972, n. 633 (imposta sul valore aggiunto)',
     'd.P.R. 633/1972', 'dpr', 633, '1972-10-26', ['decreto IVA', 'legge IVA'], {'tipo': '0'}),
    ('ordinamento-giudiziario', f'{R}:1941-01-30;12', 'Ordinamento giudiziario', 'Ordinamento giudiziario (r.d. 30 gennaio 1941, n. 12)',
     'ord. giud.', 'rd', 12, '1941-01-30', ['ord. giud.', 'ordinamento giudiziario', 'o.g.'], {'tipo': '1'}),
    ('tuf', f'{G}:1998-02-24;58', 'TUF', 'Testo unico della finanza (d.lgs. 24 febbraio 1998, n. 58)',
     'TUF', 'dlgs', 58, '1998-02-24', ['TUF', 't.u.f.', 'T.U.F.', 'testo unico della finanza'], {'tipo': '0', 'libri': True}),
    ('tub', f'{G}:1993-09-01;385', 'TUB', 'Testo unico bancario (d.lgs. 1 settembre 1993, n. 385)',
     'TUB', 'dlgs', 385, '1993-09-01', ['TUB', 't.u.b.', 'T.U.B.', 'testo unico bancario'], {'tipo': '0', 'libri': True}),
    ('dlgs-231-2001', f'{G}:2001-06-08;231', 'Responsabilità degli enti', 'Decreto legislativo 8 giugno 2001, n. 231 (responsabilità amministrativa degli enti)',
     'd.lgs. 231/2001', 'dlgs', 231, '2001-06-08', ['decreto 231'], {'tipo': '0'}),
]
# rubriche che la pagina non distingue dal testo (inserite da una modifica, lunghe e con un verbo): prima riga = rubrica
RUBRICA_NEL_TESTO = {('codice-penale', '583-quater')}

ATTI = {c[0]: dict(zip(('id', 'urn', 'nome', 'atto', 'sigla', 'tipoAtto', 'numero', 'data', 'extra', 'opz'), c)) for c in CATALOGO}

jar = http.cookiejar.CookieJar()
apri = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
apri.addheaders = [('User-Agent', UA), ('Accept-Language', 'it-IT,it;q=0.9')]
stato = {'richieste': 0, 'ultima': 0.0}


class Bloccato(Exception):
    pass


def leggi_url(url, tentativi=3):
    """Una richiesta alla volta, con pausa. Verifiche anti-robot o rifiuti (202 vuoto, 403, 429) fermano l'atto."""
    for k in range(tentativi):
        attesa = PAUSA - (time.time() - stato['ultima'])
        if attesa > 0: time.sleep(attesa)
        stato['richieste'] += 1
        try:
            with apri.open(url, timeout=90) as r:
                corpo = r.read().decode('utf8', 'ignore')
                stato['ultima'] = time.time()
                if r.status == 202 or r.headers.get('x-amzn-waf-action') or re.search(r'captcha|challenge-platform', corpo[:5000], re.I):
                    raise Bloccato(f'verifica anti-robot su {url}')
                return corpo
        except urllib.error.HTTPError as e:
            stato['ultima'] = time.time()
            if e.code in (403, 429): raise Bloccato(f'HTTP {e.code} su {url}')
            if k == tentativi - 1: raise
            time.sleep(4 + 6 * k)
        except Bloccato:
            raise
        except Exception:
            stato['ultima'] = time.time()
            if k == tentativi - 1: raise
            time.sleep(4 + 6 * k)


# ---------------------------------------------------------------- testo

def a_testo(t):
    t = re.sub(r'\s+', ' ', t)                       # gli a capo del sorgente HTML non contano: contano i <br>
    t = re.sub(r'<br\s*/?>', '\n', t)
    t = html.unescape(re.sub(r'<[^>]+>', '', t)).replace('\xa0', ' ')
    return t


def togli_doppie(t):
    """Toglie i segni di modifica «((…))» lasciando le parentesi vere («lettera a))» = «lettera a)» + «)»).
    Una «))» senza «((» davanti (capita nelle pagine di Normattiva) si toglie se non chiude parentesi aperte."""
    out, aperte, singole, i = [], 0, 0, 0
    while i < len(t):
        if t.startswith('((', i):
            aperte += 1; i += 2; continue
        if t[i] == '(':
            singole += 1; out.append('('); i += 1; continue
        if t[i] == ')':
            j = i
            while j < len(t) and t[j] == ')': j += 1
            k = j - i
            if aperte and k >= 2: k -= 2; aperte -= 1
            elif not aperte and k >= 2:
                segno = 1 if re.search(r'(?:^|[\s(])(?:[a-z]{1,2}|\d{1,3})(?:-[a-z]+)?$', ''.join(out[-12:])) else 0   # «lettera a)»
                if k - segno >= 2 and k - segno > singole: k -= 2
            chiuse = min(k, singole) if k else 0
            singole -= chiuse
            out.append(')' * k); i = j; continue
        out.append(t[i]); i += 1
    return ''.join(out)


def pulisci(t):
    """Segni redazionali di Normattiva: «((…))» delle modifiche, richiami alle note «((12))» e «(12)», «...»."""
    t = re.sub(r'\(\(\s*\d+[a-z]?\s*\)\)', '', t)
    t = togli_doppie(t)
    t = re.sub(r'\.\s\.\s\.', '...', t)
    t = re.sub(r'\s*\.\.\.\s*(?=[.,;:)]|$)', '', t, flags=re.M)
    t = re.sub(r'\s*\.\.\.\s*', ' ', t)
    for _ in range(3): t = re.sub(r'(?<=[.;,:a-zàèéìòù)»])[ \t]*\(\d{1,3}[a-z]?\)(?=[\s.;,:]|$)', '', t)
    t = re.sub(r'[ \t]+', ' ', t)
    t = re.sub(r' +([.,;:])', r'\1', t)
    t = re.sub(r'(?<!\.)\.\.(?!\.)', '.', t)
    return t.replace("'", '’').replace('`', '’')


MAIUSC = lambda r: sum(c.isupper() for c in r) > 0.8 * max(1, sum(c.isalpha() for c in r))


def nota_minuscola(r):
    """«ARTICOLO ABROGATO DALLA L. 5 AGOSTO 1981, N. 442» → «Articolo abrogato dalla l. 5 agosto 1981, n. 442»."""
    r = re.sub(r'\bARICOLO\b', 'ARTICOLO', r.strip()).lower()
    r = re.sub(r'\bd\.p\.r\.', 'd.P.R.', r)
    r = re.sub(r'\bd\.p\.c\.m\.', 'd.P.C.M.', r)
    r = re.sub(r'\b(ue|cee|ce)\b', lambda m: m.group(1).upper(), r)
    r = re.sub(r'\bcorte costituzionale\b', 'Corte costituzionale', r)
    return r[:1].upper() + r[1:]


VOCI_ELENCO = re.compile(r'(?:\d{1,2}°|\d{1,3}(?:-(?:' + RE_SUFF + r'))?\)|[a-z]{1,2}(?:-(?:' + RE_SUFF + r'))?\)|[a-z]{1,2}\.\d\)|[—–-] )\s')


def righe_comma(t):
    """Un capoverso con i suoi a capo singoli: le voci d'elenco («a)», «1)», «1°», «b-bis)»), i commi numerati e le
    righe che cominciano un periodo nuovo vanno in righe a sé; il resto (righe spezzate) si ricuce."""
    righe = []
    for r in t.split('\n'):
        r = r.strip()
        if not r: continue
        if righe:
            p = righe[-1]
            a_se = (VOCI_ELENCO.match(r + ' ') or re.match(r'\d+(?:-[a-z]+)?\.\s', r) or r.startswith('(')
                    or re.match(r'Dat[oa] a Roma|(?:Capo|Titolo|Sezione|CAPO|TITOLO|SEZIONE) [IVXLC]+\b', r)
                    or (re.search(r'[.;:!?»”"]$', p) and not r[:1].islower())
                    or (MAIUSC(p) and RE_ABR.search(p) and not MAIUSC(r)))
            # prima riga senza punto, breve e senza verbo, seguita da una frase: è una rubrica («Pronuncia in udienza…»)
            if not a_se and len(righe) == 1 and len(p) < 150 and not re.search(r'[.;:,]$', p) and not VERBO.search(p) \
                    and p[:1].isupper() and r[:1].isupper():
                a_se = True
            if not a_se:
                righe[-1] = p + ' ' + r; continue
        righe.append(r)
    return [re.sub(r'\s+', ' ', r).strip() for r in righe]


RE_ABR = re.compile(r'\b(?:ABROGAT[OAIE]|SOPPRESS[OAIE])\b')


def tratta_note(righe):
    """Avvisi redazionali in maiuscolo: «COMMA ABROGATO DAL …» diventa «(Comma abrogato dal ….)»; gli altri si tolgono."""
    out = []
    # «… è ricevuto. COMMA ABROGATO DAL D.LGS. …»: avviso attaccato al testo (Normattiva lascia il testo e aggiunge
    # l'avviso quando l'abrogazione ha effetto differito): l'avviso va in una riga a sé
    sciolte = []
    for r in righe:
        m = re.search(r'(?<=[.;:])\s+((?:COMMA|COMMI|ARTICOLO)\s+(?:ABROGAT|SOPPRESS)[A-Z]*\s+[^a-zà-ù]*)$', r)
        sciolte += [r[:m.start()], m.group(1)] if m and re.search(r'[a-zà-ù]', r[:m.start()]) else [r]
    righe = sciolte
    for r in righe:
        num = re.match(r'(\d+(?:-[a-z]+)?\.\s*|[a-z]{1,2}(?:-[a-z]+)?\)\s*|\d{1,3}(?:-[a-z]+)?\)\s*)?(.*)$', r)
        pref, corpo = num.group(1) or '', num.group(2)
        if pref: corpo = re.sub(r'^\d+(?:-[a-z]+)?\.\s*(?=[A-Z])', '', corpo)
        if MAIUSC(corpo) and len(corpo) > 12:
            corpo = re.sub(r'\s*\(\d{1,3}[a-z]?\)', '', corpo)
            if RE_ABR.search(corpo):
                out.append((pref.strip() + ' ' if pref else '') + f'({nota_minuscola(corpo).rstrip(" .;,")}.)')
            continue
        # avvisi in maiuscolo dentro una frase («… variazioni. PERIODO SOPPRESSO DALLA L. 24 DICEMBRE 2007, N.244;»,
        # «c) LETTERA ABROGATA DAL D.LGS. …;»): i periodi e le parole soppressi si tolgono, lettere/numeri/commi
        # restano come nota in minuscolo
        def _nota(m):
            tipo = m.group(1).upper()
            if tipo.startswith(('PERIOD', 'PAROL', 'CAPOVERS', 'ALINEA')): return ' '
            x = nota_minuscola(m.group(0)).strip(' .;,')
            return ' (' + x[:1].lower() + x[1:] + ')' + (';' if m.group(0).rstrip().endswith(';') else '') + ' '
        corpo = re.sub(r"\b(PERIODO|PERIODI|PAROLE|PAROLA|NUMERO|NUMERI|LETTERA|LETTERE|CAPOVERSO|ALINEA|COMMA|COMMI)\s+"
                       r"(?:SOPPRESS|ABROGAT)[A-Z]*\s+(?:[A-Z0-9 .,'’/()-]|\s)*?N\.\s*\d+"
                       r"(?:\s*,?\s*CONVERTIT[A-Z]*(?:[A-Z0-9 .,'’/()-]|\s)*?N\.\s*\d+)?(?:\s*\))?\s*[.;,]?",
                       _nota, corpo)
        corpo = re.sub(r'\s{2,}', ' ', corpo).replace(' ;', ';').replace(' .', '.').strip()
        if corpo and re.search(r'[A-Za-zÀ-ÿ]{2}', corpo): out.append(pref + corpo)
    return out


VERBO = re.compile(r'\b(?:è|sono|ha|hanno|può|possono|deve|devono|si|sia|siano|viene|vengono|chiunque|punito|puniti)\b', re.I)


def pulisci_rubrica(r):
    r = re.sub(r'\s+', ' ', pulisci(a_testo(r))).strip()
    r = re.sub(r'^\((.*)\)\s*\.?$', r'\1', r).strip()
    r = r.strip(' .').rstrip(')').lstrip('(') if r.count('(') != r.count(')') else r.strip(' .')
    if MAIUSC(r) and len(r) > 3: r = r[:1] + r[1:].lower()
    return r


def fine_div(s):
    """Il blocco che segue «<div class="bodyTesto">» fino al suo </div> (non le intestazioni di capo che seguono)."""
    livello = 1
    for m in re.finditer(r'<div\b|</div>', s):
        livello += 1 if m.group(0) == '<div' else -1
        if livello == 0: return s[:m.start()]
    return s


def div_bilanciato(s, apertura):
    """Contenuto del primo <div> che comincia con `apertura`, con i <div> annidati (le inserzioni «ins-akn»)."""
    i = s.find(apertura)
    if i < 0: return None
    k, livello = i + len(apertura), 1
    for m in re.finditer(r'<div\b|</div>', s[k:]):
        livello += 1 if m.group(0) == '<div' else -1
        if livello == 0: return s[k:k + m.start()], k + m.end()
    return None


def articolo(corpo):
    """Da un blocco bodyTesto: numero, rubrica, commi, abrogato. Due formati: AKN (leggi recenti: numero, rubrica e
    commi in elementi propri) e testo libero dei codici storici («Art. 52. (Difesa legittima)» in un riquadro centrato)."""
    corpo = re.split(r'<div class="art_aggiornamento-akn"|<div class="art_aggiornamento', corpo)[0]
    corpo = re.split(r'-{5,}|\bAGGIOR\w*\s*\(\d', corpo)[0]          # note di aggiornamento in coda, anche senza riquadro
    # formula finale e firme dell'ultimo articolo («La presente legge, munita del sigillo…», «Data a Roma…»)
    corpo = re.split(r'<h2 class="conclusion-formula-akn"|<h3 class="conclusion-text-akn"|<p class="signature', corpo)[0]
    num = re.search(r'class="article-num-akn"[^>]*>([\s\S]*?)</h2>', corpo)
    rub = re.search(r'class="article-heading-akn">([\s\S]*?)</div>', corpo)
    n, tema = '', ''
    if num: n = a_testo(num.group(1)).strip()
    if rub: tema = pulisci_rubrica(rub.group(1))
    righe = []
    if num or 'art-commi-div-akn' in corpo:
        resto = re.sub(r'<h2[^>]*>[\s\S]*?</h2>', '', corpo)
        resto = re.sub(r'<div class="article-heading-akn">[\s\S]*?</div>', '', resto)
        pezzi = re.split(r'<div class="art-comma-div-akn">', resto)
        testa = pulisci(a_testo(pezzi[0])).strip()                  # testo prima dei commi (rubrica o articolo senza commi)
        for p in re.split(r'\n\s*\n', testa):
            if p.strip() and not re.fullmatch(r'[\d\s().]*', p): righe += righe_comma(p)
        # i commi si puliscono insieme: «((» e «))» di una modifica possono stare in commi diversi
        SEP = '\u2029'
        tutti = SEP.join(a_testo(c) for c in pezzi[1:])
        for t in pulisci(tutti).split(SEP):
            t = t.strip()
            if not t or re.fullmatch(r'[\d\s().]*', t): continue
            righe += righe_comma(t)
    else:
        testa = div_bilanciato(corpo, '<div style="text-align:center;">')
        resto = corpo
        if testa:
            h = pulisci(a_testo(testa[0]))
            m = re.match(r'\s*(?:(?:Art(?:icolo)?\.?\s*)?([0-9]+(?:[ -]?(?:' + RE_SUFF + r'))?(?:\.\d+)?|unico)\.?)?\s*([\s\S]*)$', h, re.I)
            prima = ''
            if m:
                if m.group(1): n = m.group(1)
                r = m.group(2).strip()
                # nel riquadro centrato la rubrica è tra parentesi; altro testo («ALLEGATO 1», un comma) resta testo
                if re.fullmatch(r'\([\s\S]+\)\s*\.?', r): tema = pulisci_rubrica(r)
                elif r: prima = r + '\n\n'
            resto = corpo[testa[1]:]
        # rubrica inserita da una modifica e subito seguita dal testo, anch'esso inserito: si separano
        resto = re.sub(r'^((?:\s|<br\s*/?>)*<div class="ins-akn"[^>]*>\(\([^<]{2,400}?\)\)</div>)(?=(?:\s|<br\s*/?>)*<div class="ins-akn")',
                       r'\1<br><br>', resto)
        t = (prima if testa else '') + pulisci(a_testo(resto))
        t = re.sub(r'\n[ \t]*\n[ \t\n]*', '\n\n', t).strip()
        if not testa:
            m = re.match(r'\s*Art(?:icolo)?\.?\s*([0-9]+(?:[ -]?(?:' + RE_SUFF + r'))?(?:\.\d+)?)\.?\s*', t, re.I) \
                or re.match(r'\s*([0-9]+(?:[ -]?(?:' + RE_SUFF + r'))?(?:\.\d+)?)\.?[ \t]*\n\s*', t)     # «149-bis.» senza «Art.»
            if m: n = n or m.group(1); t = t[m.end():]
        for p in re.split(r'\n\s*\n', t):
            if not p.strip(): continue
            nuove = righe_comma(p)
            # testo a righe spezzate (una riga per capoverso, come nel Protocollo addizionale del 1984): si ricuce
            forse_rubrica = not tema and (len(righe) <= 1 or re.fullmatch(r'Art(?:icolo)?\.?\s*\S+?\.?', righe[-2]))
            if righe and nuove and not forse_rubrica and len(righe[-1]) > 50 and not re.search(r'[.;:!?»”")’]$', righe[-1]) \
                    and not VOCI_ELENCO.match(nuove[0] + ' ') and not re.match(r'\d+(?:-[a-z]+)?\.\s|\(', nuove[0]):
                righe[-1] += ' ' + nuove.pop(0)
            righe += nuove
    # intestazioni ripetute nel testo («ALLEGATO 1», «Codice del processo amministrativo», «Art. 1»; il preambolo
    # di un accordo prima dell'«Art. 1.»): si taglia fino alla riga «Art. N»
    for k, r in enumerate(righe[:40]):
        m = re.fullmatch(r'Art(?:icolo)?\.?\s*(\d+(?:[ -]?(?:' + RE_SUFF + r'))?(?:\.\d+)?)\s*\.?', r.strip(), re.I)
        if m:
            righe = righe[k + 1:]; n = n or m.group(1); break
    # rubrica tra parentesi in testa al testo: «(Conflitto di interessi).», «( Effetti del silenzio … pubblici).»
    if righe:
        m = re.match(r'\(\s*([^()]{2,300}(?:\([^()]*\)[^()]*)?)\)\s*\.?\s*', righe[0])
        if m and not RE_ABR.search(m.group(1)) and not re.match(r'(?:articol[oi]|artt?\.)\s', m.group(1)):
            if not tema: tema = pulisci_rubrica(m.group(1))
            righe[0] = righe[0][m.end():].strip()
            if not righe[0]: righe = righe[1:]
    for k, r in enumerate(righe):
        if (re.match(r'(?:La presente legge|Il presente decreto(?: legislativo)?|Il presente codice|Il presente testo unico), munit[oa] del sigillo', r)
                or re.match(r'Dat[oa] a Roma, add|Roma, [a-z]+ [a-z]+ mille|Visto, il (?:Guardasigilli|Ministro)', r)):
            righe = righe[:k]; break
    # rubrica senza parentesi su un capoverso a sé («Provocazione.», «Circostanze aggravanti»)
    if not tema and len(righe) > 1:
        r0 = righe[0].rstrip()
        if (len(r0) <= 420 and (not r0.endswith('.') or len(r0) <= 100) and not VERBO.search(r0) and not RE_ABR.search(r0) and not re.search(r'[;:,]$', r0)
                and r0.count('.') <= 3 and not re.match(r'\d+(?:-[a-z]+)?\.\s|[a-z]\)', r0) and r0[:1].isupper()):
            tema = pulisci_rubrica(r0); righe = righe[1:]
        elif re.fullmatch(r'([A-ZÀ-Ý][^()]{2,120})\)\.?', r0):            # «Compromesso).»: parentesi aperta persa
            tema = r0.rstrip('.').rstrip(')'); righe = righe[1:]
    # formula di promulgazione e preambolo finiti nel primo articolo («… hanno approvato; … promulga la seguente legge:»)
    fine = [k for k, r in enumerate(righe[:80]) if re.search(r'seguente (?:legge|decreto|regolamento|codice|testo)[^.]{0,60}:\s*$|^(?:emana|promulga)\b.{0,60}$', r, re.I)]
    if fine: righe = righe[fine[-1] + 1:]
    for k, r in enumerate(righe):
        if (re.match(r'(?:La presente legge|Il presente decreto(?: legislativo)?|Il presente codice|Il presente testo unico), munit[oa] del sigillo', r)
                or re.match(r'Dat[oa] a Roma, add|Roma, [a-z]+ [a-z]+ mille|Visto, il (?:Guardasigilli|Ministro)', r)):
            righe = righe[:k]; break
    # intestazioni di capo o titolo finite in coda all'articolo precedente («Capo III Il Consiglio di presidenza…»)
    while righe and re.match(r'(?:Capo|Titolo|Sezione|Parte|Libro|CAPO|TITOLO|SEZIONE|PARTE|LIBRO) [IVXLC]+(?:[- ](?:' + RE_SUFF + r'))?\b(?:\s|$)', righe[-1]) and len(righe[-1]) < 200:
        righe.pop()
    # testi unici: «(articolo 56 del decreto legislativo n. 546 del 1992)» = disposizione di provenienza
    ex = ''
    if righe and re.fullmatch(r'\((?:articol[oi]|art\.|artt\.)[^()]*(?:\([^()]*\)[^()]*)*\)\.?', righe[0]):
        ex = righe.pop(0).strip('(). ')
    righe = tratta_note(righe)
    n = re.sub(r'\s+', ' ', n).strip().rstrip('.').strip()
    n = chiave_n(n) or n
    out = {'n': n, 'commi': righe}
    # «Ordinamento giudiziario-art. 21»: segnaposto di Normattiva per gli articoli senza testo, non una rubrica
    if tema and re.fullmatch(r'.{3,80}-art\.\s*\S+', tema): tema = None
    if tema and not RE_ABR.search(tema.upper()): out['tema'] = tema.replace("'", '’')
    if ex: out['ex'] = ex
    # abrogato solo se non resta altro testo che l'avviso di abrogazione
    vivi = [r for r in righe if not re.fullmatch(r'(?:\d+(?:-[a-z]+)?\.\s*)?\((?:articolo|comma|capo|il presente articolo)?[^()]*(?:abrogat|soppress)[^()]*\)', r, re.I)]
    if not vivi:
        out['abrogato'] = True
        nota = next((r for r in righe if re.search(r'abrogat|soppress', r, re.I)), '')
        out['commi'] = []
        if nota: out['nota'] = re.sub(r'^\(|\)$', '', re.sub(r'^\d+(?:-[a-z]+)?\.\s*', '', nota)).replace('Comma abrogato', 'Abrogato')
    return out


# ---------------------------------------------------------------- indice e gruppi

ORDINALI = {w: i + 1 for i, w in enumerate(
    'primo secondo terzo quarto quinto sesto settimo ottavo nono decimo undecimo duodecimo tredicesimo quattordicesimo '
    'quindicesimo sedicesimo diciassettesimo diciottesimo diciannovesimo ventesimo'.split())}
ORDINALI.update({'unico': 1, 'undicesimo': 11, 'dodicesimo': 12, 'decimoprimo': 11, 'decimosecondo': 12})
RANGO = {'parte': 2, 'libro': 1, 'titolo': 3, 'capo': 4, 'sezione': 5, '§': 6, 'paragrafo': 6, 'par.': 6, 'capitolo': 4}


def romano(k):
    s = ''
    for v, r in ((1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'), (90, 'XC'), (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')):
        while k >= v: s += r; k -= v
    return s


RE_ETICHETTA = re.compile(r'^\s*(LIBRO|PARTE|TITOLO|CAPO|CAPITOLO|SEZIONE|§|PARAGRAFO|PAR\.)(?![A-Za-zÀ-ÿ])\s*(.*?)\.?\s*$', re.I)


def etichetta_gruppo(e):
    """«LIBRO PRIMO» → (1, «Libro I»); «CAPO I-BIS» → (4, «Capo I-bis»); «Sezione 2a» → (5, «Sezione II»)."""
    m = RE_ETICHETTA.match(e.strip())
    if not m: return None
    tipo, resto = m.group(1).lower(), m.group(2).strip().rstrip('.')
    r = resto.lower()
    suff = ''
    ms = re.match(r'(.*?)[\s-]+(' + RE_SUFF + r')$', r)
    if ms: r, suff = ms.group(1), '-' + ms.group(2)
    r = re.sub(r'a$', 'o', r) if r[:-1] + 'o' in ORDINALI else r          # «PARTE PRIMA», «SEZIONE SECONDA»
    if r in ORDINALI: val = romano(ORDINALI[r]) if r != 'unico' else 'unico'
    elif re.fullmatch(r'\d+\s*[aª°]?', r): val = romano(int(re.match(r'\d+', r).group())) if tipo not in ('§', 'paragrafo', 'par.') else re.match(r'\d+', r).group()
    elif re.fullmatch(r'[ivxlc]+', r): val = r.upper()
    else: return None                                            # «CAPO» da solo («((CAPO ABROGATO…))») non è un'etichetta
    nome = {'§': '§', 'paragrafo': '§', 'par.': '§'}.get(tipo, tipo.capitalize())
    return RANGO[tipo], f'{nome} {val}{suff}'.strip()


MAIUSCOLE_PROPRIE = ['Stato', 'Repubblica', 'Unione europea', 'Comunità europea', 'Corte costituzionale', 'Corte dei conti',
                     'Consiglio di Stato', 'Costituzione', 'Presidente della Repubblica', 'Governo', 'Parlamento', 'Regioni',
                     'Consiglio superiore della magistratura', 'Santa Sede', 'Chiesa cattolica', 'Banca d’Italia', 'Consob', 'Italia']


def rubrica_gruppo(r):
    r = re.sub(r'\s+', ' ', pulisci(r)).strip(' .')
    # «Del pretore. CAPO ABROGATO DAL D.LGS. …» → «Del pretore (abrogato dal d.lgs. …)»
    m = re.search(r'[.\s]*\b(?:CAPO|TITOLO|SEZIONE|LIBRO|PARTE|PARAGRAFO)\s+((?:ABROGAT|SOPPRESS)\w*\s.*)$', r, re.I)
    if m and m.start() > 0:
        x = re.sub(r'[\s.]*\)+$', '', nota_minuscola(m.group(1))).strip(' .')
        return rubrica_gruppo(r[:m.start()]) + ' (' + x[:1].lower() + x[1:] + ')'
    if MAIUSC(r) and len(r) > 2:
        r = r[:1] + r[1:].lower()
        r = re.sub(r'([.;]\s+)([a-zàèéìòù])', lambda m: m.group(1) + m.group(2).upper(), r)
        r = re.sub(r'\b(titolo|libro|capo|sezione|parte)\s+([ivxlc]+)\b', lambda m: m.group(1) + ' ' + m.group(2).upper(), r)
        for p in MAIUSCOLE_PROPRIE:
            r = re.sub(r'\b' + re.escape(p.lower()) + r'\b', p, r)
    return r


def chiave_n(et):
    """Etichetta dell'indice → numero dell'articolo: «art. 2 bis» → «2-bis», «416 bis.1» → «416-bis.1», «518.1»."""
    e = html.unescape(et).strip().lower()
    e = re.sub(r'^art(?:icolo)?\.?\s*', '', e)
    # suffissi composti scritti in più modi («vicies semel», «viciessemel», «bis decies»): uniti senza spazi;
    # numerazione dopo il punto con suffisso propria («60 bis.4-bis», «190.1 bis»)
    S = r'(?:' + RE_SUFF + r')(?:\s*(?:' + RE_SUFF + r'))?'
    m = re.fullmatch(r'(\d+)(?:[\s-]*(' + S + r'))?(?:\s*\.\s*(\d+)(?:[\s-]*(' + S + r'))?)?\.?', e)
    if m:
        suf = lambda x: re.sub(r'\s+', '', x)
        return (m.group(1) + (f'-{suf(m.group(2))}' if m.group(2) else '') + (f'.{m.group(3)}' if m.group(3) else '')
                + (f'-{suf(m.group(4))}' if m.group(4) else ''))
    if e in ('unico', 'u'): return 'unico'
    if e in ('protocollo', 'protocollo addizionale'): return 'protocollo'
    m = re.fullmatch(r'([ivxlc]+)', e)               # disposizioni transitorie in numeri romani
    if m: return m.group(1).upper()
    return None


def canon(n):
    return re.sub(r'[\s\-]', '', (n or '').lower()).rstrip('.')


def leggi_indice(s):
    """Albero dell'indice: intestazioni (con le sottointestazioni nello snippet) e articoli, nell'ordine."""
    albero = s[s.find('id="albero"'):]
    voci, percorso, ignote = [], [], []
    for m in re.finditer(r'aria-controls="coll_\d+">([\s\S]*?)</a></div><span class="snippets"><div[^>]*>([\s\S]*?)</div></span>'
                         r"|showArticle\('(/atto/caricaArticolo\?[^']+)'[^>]*>\s*([^<]{0,60})<", albero):
        if m.group(1) is not None:
            righe = [pulisci(a_testo(x)).strip() for x in re.split(r'<br\s*/?>', m.group(2))]
            righe = [pulisci(a_testo(m.group(1))).strip()] + [x for x in righe if x]
            # «Capo» e «I» su due righe (TUIR): si riuniscono
            unite = []
            for x in righe:
                if unite and re.fullmatch(r'(?i)libro|parte|titolo|capo|sezione', unite[-1]) and re.fullmatch(r'[IVXLC]+(?:[- ]?[a-z]+)?|\d+', x):
                    unite[-1] += ' ' + x
                else: unite.append(x)
            righe = unite
            # «SEZIONE I. - Dei conflitti…»: etichetta e rubrica sulla stessa riga
            sciolte = []
            for x in righe:
                mm = re.match(r'^((?:LIBRO|PARTE|TITOLO|CAPO|SEZIONE|Sezione|Capo|Titolo|Parte|Libro)\s+[IVXLC]+(?:[- ]?[A-Za-z]+)?)\.?\s+-\s+(.*)$', x)
                sciolte += [mm.group(1), mm.group(2)] if mm else [x]
            righe = sciolte
            # righe: etichetta, rubrica (anche su più righe), etichetta, rubrica…
            corrente = None
            for r in righe:
                e = etichetta_gruppo(r)
                if e:
                    if corrente: percorso = metti(percorso, corrente)
                    corrente = [e[0], e[1], '']
                elif corrente is not None:
                    corrente[2] = (corrente[2] + ' ' + r).strip()
                else:
                    corrente = [7, r, '']                   # intestazione senza rango (es. «ALLEGATO»): in coda al percorso
            if corrente: percorso = metti(percorso, corrente)
            continue
        url, et = html.unescape(m.group(3)), m.group(4).strip()
        if 'imUpdate=true' in url: continue
        n = chiave_n(et)
        tipo = (re.search(r'flagTipoArticolo=(\d)', url) or re.search('()', '')).group(1)
        if n is None: ignote.append(et); continue
        voci.append({'n': n, 'etichetta': et, 'url': url.replace(' ', '%20'), 'tipo': tipo,
                     'percorso': [(r, f'{e} · {rubrica_gruppo(t)}' if t else e) for r, e, t in percorso]})
    return voci, ignote


def metti(percorso, voce):
    rango, e, t = voce
    return [p for p in percorso if 0 < p[0] < rango] + [(rango, e, t)]


# ---------------------------------------------------------------- scarico

def scarica(atto, rifai=False, solo_scrivi=False):
    cart = NORME / atto['id']
    fonte = cart / 'fonte'
    (fonte / 'articoli').mkdir(parents=True, exist_ok=True)
    urn = 'urn:nir:stato:' + atto['urn']
    url_atto = f'{BASE}/uri-res/N2Ls?{urn}!vig={OGGI}'
    f_ind = fonte / '_indice.html'
    if not solo_scrivi:
        # sempre una richiesta viva all'indice: apre la sessione; la copia resta per lavorare senza rete
        f_ind.write_text(leggi_url(url_atto), encoding='utf8')
    s = f_ind.read_text(encoding='utf8')
    if 'id="albero"' not in s: raise RuntimeError('indice senza albero degli articoli')
    voci, ignote = leggi_indice(s)
    tipi = {}
    for v in voci: tipi[v['tipo']] = tipi.get(v['tipo'], 0) + 1
    tipo = atto['opz'].get('tipo') or max(tipi, key=tipi.get)
    scelte = [v for v in voci if v['tipo'] == tipo]
    doppi = sorted({v['n'] for v in scelte if sum(1 for w in scelte if w['n'] == v['n']) > 1})
    print(f"[{atto['id']}] indice: {len(scelte)} articoli di tipo {tipo} (tipi {tipi}); etichette non lette {ignote[:10]}; doppi {doppi[:10]}")
    titolo = re.search(r'<title>\s*([^<]*?)\s*-\s*Normattiva\s*</title>', s)
    # atto intero
    f_int = fonte / '_intero.html'
    esporta = re.search(r'href="(/esporta/attoCompleto[^"]+)"', s)
    if not solo_scrivi and (rifai or not f_int.exists()) and esporta:
        f_int.write_text(leggi_url(BASE + html.unescape(esporta.group(1))), encoding='utf8')
    articoli, sottotitolo = {}, ''
    if f_int.exists():
        t = f_int.read_text(encoding='utf8')
        st = re.search(r'<p class="SottoTitoloExp">([\s\S]*?)</p>', t)
        if st: sottotitolo = re.sub(r'\s+', ' ', pulisci(a_testo(st.group(1)))).strip(' .')
        blocchi = [fine_div(b) for b in t.split('<footer')[0].split('<div class="bodyTesto">')[1:]]
        # pagina troncata (sopra ~1,1 MB): ha comunque il piè di pagina, ma meno blocchi delle voci dell'indice e
        # l'ultimo blocco finisce a metà («(Ordinanze per il pagamento di som...»): si scarta, lo si prende a parte
        completo = len(blocchi) >= len(voci)
        if not completo and blocchi: blocchi = blocchi[:-1]
        letti = [articolo(b) for b in blocchi]
        # allineamento in ordine con tutte le voci dell'indice (di ogni tipo): così il «1» del decreto non si
        # confonde con l'art. 1 del codice allegato
        i = 0
        for a in letti:
            j = i
            while j < len(voci) and canon(voci[j]['n']) != canon(a['n']): j += 1
            if j == len(voci): continue
            if voci[j]['tipo'] == tipo: articoli.setdefault(voci[j]['n'], a | {'n': voci[j]['n']})
            i = j + 1
        print(f"[{atto['id']}] atto intero: {len(blocchi)} blocchi{'' if completo else ' (pagina troncata)'}, {len(articoli)} articoli riconosciuti")
    # singoli articoli mancanti
    mancano = [v for v in scelte if v['n'] not in articoli]
    if mancano: print(f"[{atto['id']}] da prendere uno per uno: {len(mancano)}")
    falliti = []
    for k, v in enumerate(mancano):
        f = fonte / 'articoli' / f"{v['n']}.html"
        if not f.exists():
            if solo_scrivi: falliti.append(v['n']); continue
            try:
                p = leggi_url(BASE + v['url'])
                if 'bodyTesto' not in p: falliti.append(v['n']); time.sleep(3); continue
                f.write_text(p, encoding='utf8')
            except Bloccato: raise
            except Exception as e:
                falliti.append(v['n']); continue
            if k % 50 == 49: print(f"[{atto['id']}]   {k + 1}/{len(mancano)} ({stato['richieste']} richieste)"); sys.stdout.flush()
        p = f.read_text(encoding='utf8')
        corpo = re.search(r'<div class="bodyTesto">([\s\S]*?)<div class="d-flex justify-content-between', p)
        if not corpo: falliti.append(v['n']); continue
        a = articolo(corpo.group(1))
        a['n'] = v['n']
        articoli[v['n']] = a
    for (i, n) in RUBRICA_NEL_TESTO:
        a = articoli.get(n)
        if i == atto['id'] and a and not a.get('tema') and len(a['commi']) > 1:
            a['tema'] = a['commi'][0].rstrip(' .'); a['commi'] = a['commi'][1:]
    if falliti: print(f"[{atto['id']}] FALLITI {len(falliti)}: {falliti[:30]}")
    (fonte / 'indice.json').write_text(json.dumps({
        'urn': urn, 'tipo': tipo, 'tipi': tipi, 'scaricato': OGGI, 'etichetteNonLette': ignote,
        'articoli': [{'n': v['n'], 'etichetta': v['etichetta'], 'url': v['url']} for v in scelte]}, ensure_ascii=False, indent=1), encoding='utf8')
    scrivi(atto, scelte, articoli, (titolo.group(1).strip() if titolo else ''), sottotitolo, urn)
    return falliti


def scrivi(atto, scelte, articoli, titolo_uff, sottotitolo, urn):
    cart = NORME / atto['id']
    opz = atto['opz']
    lista = []
    for v in scelte:
        a = articoli.get(v['n'])
        if not a: continue
        lista.append((v['percorso'], dict(a)))
    for _, a in lista: a.pop('_dal', None)
    titolo = re.sub(r'^[A-Z][A-Z .]+(?= \d)', lambda m: m.group(0)[:1] + m.group(0)[1:].lower(), titolo_uff)
    titolo = titolo.replace('presidente della repubblica', 'Presidente della Repubblica')
    titolo = (titolo + (f' — {sottotitolo}' if sottotitolo else '')).strip()
    numerati = sum(1 for _, a in lista if a['commi'] and re.match(r'\d+(?:-[a-z]+)?\.\s', a['commi'][0])) > 0.4 * max(1, len(lista))
    norme = {
        'id': atto['id'], 'nome': atto['nome'], 'atto': atto['atto'], 'titolo': titolo, 'sigla': atto['sigla'],
        'citazioni': forme(atto['tipoAtto'], atto['numero'], atto['data'], [atto['sigla']] + atto['extra']),
        'aggiornamento': f'Testo aggiornato al {leggibile(OGGI)}, da Normattiva (fonte ufficiale).',
        'vigenzaAl': OGGI,
        'fonte': {'titolo': 'Normattiva, testo vigente', 'url': f'{BASE}/uri-res/N2Ls?{urn}', 'urn': urn},
        'articoli': len(lista),
    }
    if numerati: norme['commiNumerati'] = True
    # atti che non si applicano ancora (o non più): data e avviso per chi studia, verificati sugli articoli finali
    if opz.get('inVigoreDal'): norme['inVigoreDal'] = opz['inVigoreDal']
    if opz.get('avviso'): norme['avviso'] = opz['avviso']
    if opz.get('perCommi'):
        lista = per_commi(lista)
        norme['articoli'] = len(lista)
        norme['unita'] = 'comma'
        norme['articoloUnico'] = '1'
        norme['nota'] = 'Legge di un solo articolo: ogni voce è un comma dell’art. 1 («art. 1, comma 20, l. 76/2016»).'
    # gruppi
    def gruppi_di(elems, salta=0, base=''):
        gr = []
        for perc, a in elems:
            t = ' › '.join(e for _, e in perc[salta:]) or (perc[-1][1] if perc else '') or base
            if not gr or gr[-1]['titolo'] != t: gr.append({'titolo': t, 'articoli': []})
            gr[-1]['articoli'].append(a)
        return gr
    if opz.get('libri'):
        rango = min((p[0][0] for p, _ in lista if p), default=None)
        divisi = {}
        ordine = []
        for perc, a in lista:
            testa = perc[0] if perc and perc[0][0] == rango else (rango, 'Disposizioni iniziali')
            if testa[1] not in divisi: divisi[testa[1]] = []; ordine.append(testa)
            divisi[testa[1]].append((perc[1:] if perc and perc[0][0] == rango else perc, a))
        (cart / 'norme').mkdir(exist_ok=True)
        for f in (cart / 'norme').glob('*.json'): f.unlink()
        libri = []
        for k, (_, t) in enumerate(ordine):
            base = re.match(r'(\w+) ([IVXLC]+(?:-\w+)?)', t)
            fid = (f'{base.group(1).lower()}-{base.group(2).lower()}' if base else f'parte-{k + 1}')
            fid = re.sub(r'[^a-z0-9-]', '', fid)
            (cart / 'norme' / f'{fid}.json').write_text(json.dumps({'gruppi': gruppi_di(divisi[t], base=t)}, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
            libri.append({'id': fid, 'titolo': t, 'file': f'norme/{fid}.json', 'articoli': len(divisi[t])})
        norme['libri'] = libri
    else:
        norme['gruppi'] = gruppi_di(lista)
    (cart / 'norme.json').write_text(json.dumps(norme, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
    tutti = [a for _, a in lista]
    print(f"[{atto['id']}] scritto: {len(tutti)} voci; abrogate {sum(1 for a in tutti if a.get('abrogato'))}; "
          f"senza rubrica {sum(1 for a in tutti if not a.get('tema') and not a.get('abrogato'))}; vuote {sum(1 for a in tutti if not a['commi'] and not a.get('abrogato'))}")


def per_commi(lista):
    """Legge di un articolo solo (l. 76/2016): ogni comma diventa una voce, con i gruppi delle tre parti della legge."""
    (perc, a), = lista
    out, cur = [], None
    for r in a['commi']:
        m = re.match(r'(\d+(?:-[a-z]+)?)\.\s+(.*)$', r)
        atteso = int(re.match(r'\d+', cur['n']).group()) + 1 if cur else 1
        # un nuovo comma solo se il numero segue il precedente (non i commi citati dentro una novella «…»)
        if m and (int(re.match(r'\d+', m.group(1)).group()) == atteso or (cur and m.group(1).startswith(cur['n'].split('-')[0] + '-'))):
            cur = {'n': m.group(1), 'commi': [m.group(2)]}
            out.append(cur)
        elif cur: cur['commi'].append(r)
    def gruppo(n):
        k = int(re.match(r'\d+', n).group())
        return 'Unioni civili (commi 1–35)' if k <= 35 else 'Convivenze di fatto (commi 36–65)' if k <= 65 else 'Disposizioni finali (commi 66–69)'
    res = []
    for c in out:
        if re.fullmatch(r'\((?:comma )?abrogat[^)]*\)', ' '.join(c['commi']), re.I): c['abrogato'] = True
        res.append(([(1, gruppo(c['n']))], c))
    return res


def elenco():
    for a in CATALOGO:
        f = NORME / a[0] / 'norme.json'
        d = json.loads(f.read_text(encoding='utf8')) if f.exists() else None
        print(f"{a[0]:28} {a[4]:18} {'—' if not d else str(d['articoli']) + ' voci, ' + d['vigenzaAl']}")


def main():
    arg = sys.argv[1:]
    if not arg or '--elenco' in arg: elenco() if arg else print(__doc__); return
    ids = [x for x in arg if not x.startswith('--')]
    t0 = time.time()
    esiti = {}
    for i in ids:
        if i not in ATTI: print('atto sconosciuto:', i); continue
        try:
            falliti = scarica(ATTI[i], rifai='--rifai' in arg, solo_scrivi='--solo-scrivi' in arg)
            esiti[i] = 'ok' if not falliti else f'{len(falliti)} articoli non scaricati'
        except Bloccato as e:
            esiti[i] = f'FERMATO: {e}'; print(f'[{i}] FERMATO: {e}')
        except Exception as e:
            esiti[i] = f'ERRORE: {e}'; print(f'[{i}] ERRORE: {e!r}')
        sys.stdout.flush()
    print(f'richieste {stato["richieste"]}; secondi {time.time() - t0:.0f}; esiti {json.dumps(esiti, ensure_ascii=False)}')


if __name__ == '__main__': main()
