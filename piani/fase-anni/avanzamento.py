#!/usr/bin/python3
"""Avanzamento della notte: per ogni materia nuova, stato dei blocchi dal cancello (lavoro/stato.json)."""
import json, os, glob, time
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
print(time.strftime('%H:%M'))
for L in sorted(glob.glob(os.path.join(R, '*', '00 - Appunti e fonti', 'lavoro'))):
    m = L.split(os.sep)[-3]
    try: st = json.load(open(os.path.join(L, 'stato.json'), encoding='utf-8'))
    except Exception: st = {}
    try: piano = json.load(open(os.path.join(L, 'piano.json'), encoding='utf-8'))
    except Exception: piano = {}
    tot = [b['id'] for b in piano.get('blocchi', [])]
    bl = st.get('blocchi', {})
    def n(s): return sum(1 for k in tot if bl.get(k, {}).get(s, {}).get('esito') == 'verde')
    ti = len(glob.glob(os.path.join(L, 'testo-iuris', 'g*.txt')))
    un = len(glob.glob(os.path.join(R, m, '05 - Contenuti', 'u*.json')))
    ch = st.get('chiusura', {}).get('esito', '-')
    rossi = [k for k in tot if any(isinstance(v, dict) and v.get('esito') == 'rosso' for v in bl.get(k, {}).values())]
    print(f"{m:34s} blocchi {len(tot):2d} | testi {ti:2d} | scritti {n('scrittura'):2d} | verificati {n('verifica'):2d} | oltre {n('oltre'):2d} | unità {un:2d}/{len(piano.get('unita', []))} | chiusura {ch}" + (f" | rossi: {','.join(rossi)}" if rossi else ''))
