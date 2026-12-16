#!/usr/bin/python3
"""Stampa gli args JSON per lanciare il workflow di una materia dal suo piano: args-materia.py "<Cartella>" [da a]"""
import json, sys, os
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
cart = sys.argv[1]
cat = json.load(open(os.path.join(R, 'studio/src/data/catalogo-materie.json'), encoding='utf-8'))
ms = cat['materie'] if isinstance(cat, dict) else cat
m = next(x for x in ms if x['cartella'] == cart)
p = json.load(open(os.path.join(R, cart, '00 - Appunti e fonti/lavoro/piano.json'), encoding='utf-8'))
bl = [{"id": b["id"], "unita": b.get("unita"), "pagine": b.get("pagine")} for b in p['blocchi']]
if len(sys.argv) > 3: bl = bl[int(sys.argv[2]) - 1:int(sys.argv[3])]
anni = sorted({str(c.get('anno') or 'opzionale') for c in m['classi'].values()})
print(json.dumps({"slug": m['slug'], "cartella": cart, "nome": m['nome'], "breve": m.get('breve'), "colore": m['colore'],
                  "anno": '/'.join(anni) + '° anno' if anni != ['opzionale'] else 'opzionale', "paralleli": 5, "blocchi": bl}, ensure_ascii=False))
