# Misure di una o più materie sul corso generato dal sync (studio/public/content/<slug>/corso.json): serve dopo l'integrazione.
#   /usr/bin/python3 piani/strumenti/misure-materia.py ["<Cartella>" …] [--out=<file.json>]   (senza cartelle: le sette del 1° anno)
# Per le materie non ancora integrate usare piani/strumenti/cancello.mjs, che lavora sui file delle unità.
import json,re,statistics as st,sys,os,glob
R='/Users/carlogalli/Desktop/IURIS'
M=[('Diritto Costituzionale','diritto-costituzionale'),('Diritto Privato','diritto-privato'),('Diritto Romano ','diritto-romano'),('Filosofia del Diritto','filosofia-del-diritto'),('Filosofia del Diritto MZ','filosofia-del-diritto-mz'),('Filosofia del Diritto SSG','filosofia-del-diritto-ssg'),('Storia del Diritto Italiano','storia-del-diritto-italiano')]
_sel=[a for a in sys.argv[1:] if not a.startswith('--')]
if _sel: M=[(c, c.strip().lower().replace(' ','-')) for c in _sel]
OUT=next((a.split('=',1)[1] for a in sys.argv[1:] if a.startswith('--out=')), '/private/tmp/claude-501/s/439719576151/scratchpad/misure.json')
W=lambda s: len(re.findall(r'\w+', s or '', re.U))
med=lambda a: round(st.median(a)) if a else 0
def q(a,p):
    a=sorted(a); return a[int(p*(len(a)-1))] if a else 0
links=lambda s: len(re.findall(r'\[\[[^\]]+\]\]', s or ''))
def clean(s): return re.sub(r'\[\[([^\]|]+)\|([^\]]*)\]\]', r'\2', re.sub(r'\[\[([^\]|]+)\]\]', r'\1', s or ''))
out={}
for cart,slug in M:
    c=json.load(open(f'{R}/studio/public/content/{slug}/corso.json'))
    d=f'{R}/{cart}/05 - Contenuti'
    us=[json.load(open(f)) for f in sorted(glob.glob(d+'/u[0-9]*.json'))]
    r={}
    lez=[l for u in us for l in u['lezioni']]
    r['unita']=len(us); r['lezioni']=len(lez)
    r['pagine']=c['materia']['fonte'].get('pagine') if 'fonte' in c['materia'] else sum(f['pagine'] for f in c['materia']['fonti'])
    ws=[W(clean(l['sintesi'])) for l in lez]
    pp=[(l['pagine'][1]-l['pagine'][0]+1) for l in lez if l.get('pagine')]
    r['lez_per_unita']=round(len(lez)/len(us),1)
    r['pag_per_lez_med']=med(pp)
    r['sintesi_tot']=sum(ws); r['sintesi_per_pag']=round(sum(ws)/r['pagine']); r['sintesi_med_lez']=med(ws); r['sintesi_p10']=q(ws,.1); r['sintesi_p90']=q(ws,.9)
    r['link_100']=round(100*sum(links(l['sintesi']) for l in lez)/sum(ws),2)
    r['puntiChiave_med']=med([len(l.get('puntiChiave') or []) for l in lez]); r['memoria_med']=med([len(l.get('memoria') or []) for l in lez])
    r['concetti_per_lez']=med([len(l.get('concetti') or []) for l in lez]); r['minuti_med']=med([l.get('minuti') or 0 for l in lez])
    r['tabelle_lez%']=round(100*sum(1 for l in lez if re.search(r'^\|.*\|\s*$',l['sintesi'],re.M))/len(lez))
    r['h3_per_lez']=round(sum(len(re.findall(r'^###',l['sintesi'],re.M)) for l in lez)/len(lez),1)
    r['abstract_med']=med([W(u.get('abstract')) for u in us]); r['note%']=round(100*sum(1 for u in us if u.get('note'))/len(us)); r['noteRed%']=round(100*sum(1 for u in us if u.get('noteRedazione'))/len(us))
    co=c['concetti']; r['voci']=len(co); r['voci_per_pag']=round(len(co)/r['pagine'],2); r['voci_per_lez']=round(len(co)/len(lez),1)
    dw=[W(clean(x['definizione'])) for x in co]; r['def_med']=med(dw); r['def_p10']=q(dw,.1); r['def_sotto40%']=round(100*sum(1 for x in dw if x<40)/len(dw))
    r['breve_med_car']=med([len(x.get('breve') or '') for x in co])
    r['rel']=len(c['relazioni']); r['rel_per_voce']=round(len(c['relazioni'])/len(co),2)
    r['rel_etichetta%']=round(100*sum(1 for x in c['relazioni'] if x.get('etichetta'))/len(c['relazioni']))
    ol=[x for x in co if x.get('oltre')]; r['oltre%']=round(100*len(ol)/len(co))
    def ow(x):
        o=x['oltre']; return W(o if isinstance(o,str) else o.get('oltre') or o.get('testo') or '')
    r['oltre_med']=med([ow(x) for x in ol]) if ol else 0
    r['inverse%']=round(100*sum(1 for x in co if x.get('schedaInversa'))/len(co))
    r['voci_secondarie']=sum(1 for x in co if x.get('secondaria'))
    tipi={}
    for x in co: tipi[x['tipo']]=tipi.get(x['tipo'],0)+1
    r['tipi_voci']=dict(sorted(tipi.items(),key=lambda t:-t[1]))
    ev=c['eventi']; r['eventi_pubblicati']=len(ev); r['eventi_file']=sum(len(u['eventi']) for u in us); r['ev_desc_med']=med([W(e.get('descrizione')) for e in ev])
    r['eventi_per_unita']=round(len(ev)/len(us),1)
    dm=c['domande']; r['domande']=len(dm)
    fac=[x for x in dm if x.get('facoltativa')]; ess=[x for x in dm if x.get('essenziale')]; es=[x for x in dm if x.get('esame')]
    rip=[x for x in dm if not x.get('facoltativa')]
    r['facoltative']=len(fac); r['ripasso']=len(rip); r['essenziali']=len(ess); r['esame_dom']=len(es)
    r['dom_per_lez']=round(len(dm)/len(lez),1); r['rip_per_lez']=round(len(rip)/len(lez),1); r['ess_per_lez']=round(len(ess)/len(lez),1)
    per={}
    for x in dm: per.setdefault(x['lezione'],[]).append(x)
    r['dom_min_lez']=min(len(v) for v in per.values()); r['rip_min_lez']=min(len([y for y in v if not y.get('facoltativa')]) for v in per.values()); r['rip_med_lez']=med([len([y for y in v if not y.get('facoltativa')]) for v in per.values()])
    T=['flashcard','multipla','verofalso','completa','aperta','ordina','abbina']
    r['tipo_tot']={t:round(sum(1 for x in dm if x['tipo']==t)/len(lez),1) for t in T}
    r['tipo_rip']={t:round(sum(1 for x in rip if x['tipo']==t)/len(lez),1) for t in T}
    L={}
    def g(t,f,src=rip): return [f(x) for x in src if x['tipo']==t]
    L['FL dom']=med(g('flashcard',lambda x:W(x['domanda']))); L['FL risp']=med(g('flashcard',lambda x:W(x['risposta']))); L['FL risp p10']=q(g('flashcard',lambda x:W(x['risposta'])),.1)
    L['MU dom']=med(g('multipla',lambda x:W(x['domanda']))); L['MU opz']=med([W(o) for x in rip if x['tipo']=='multipla' for o in x['opzioni']]); L['MU spieg']=med(g('multipla',lambda x:W(x.get('spiegazione'))))
    L['VF aff']=med(g('verofalso',lambda x:W(x['affermazione']))); L['VF spieg']=med(g('verofalso',lambda x:W(x.get('spiegazione'))))
    L['CO testo']=med(g('completa',lambda x:W(x['testo']))); L['CO spieg']=med(g('completa',lambda x:W(x.get('spiegazione'))))
    L['AP dom']=med(g('aperta',lambda x:W(x['domanda']))); L['AP traccia']=med(g('aperta',lambda x:W(x['traccia']))); L['AP traccia p10']=q(g('aperta',lambda x:W(x['traccia'])),.1); L['AP punti']=med(g('aperta',lambda x:len(x['punti']))); L['AP punto parole']=med([W(p['testo']) for x in rip if x['tipo']=='aperta' for p in x['punti']])
    L['OR consegna']=med(g('ordina',lambda x:W(x['consegna']))); L['OR elem']=med(g('ordina',lambda x:len(x['elementi'])))
    L['AB consegna']=med(g('abbina',lambda x:W(x['consegna']))); L['AB coppie']=med(g('abbina',lambda x:len(x['coppie'])))
    r['lung']=L
    # facoltative
    r['FL risp fac']=med(g('flashcard',lambda x:W(x['risposta']),fac))
    vf=[x for x in rip if x['tipo']=='verofalso']; r['VF falsi%']=round(100*sum(1 for x in vf if not x['vero'])/len(vf))
    mu=[x for x in rip if x['tipo']=='multipla']; r['MU giusta piu lunga%']=round(100*sum(1 for x in mu if len(x['opzioni'][x['corretta']])==max(map(len,x['opzioni'])))/len(mu))
    r['livelli']={k:round(100*sum(1 for x in rip if x.get('livello')==k)/len(rip)) for k in ['base','medio','avanzato']}
    r['dom_con_concetti%']=round(100*sum(1 for x in dm if x.get('concetti'))/len(dm)); r['dom_con_pagine%']=round(100*sum(1 for x in dm if x.get('pagine'))/len(dm))
    cq=set(i for x in dm for i in (x.get('concetti') or [])); r['voci_con_domande%']=round(100*sum(1 for x in co if x['id'] in cq)/len(co))
    r['voci_in_lezione%']=round(100*sum(1 for x in co if x.get('lezioni'))/len(co))
    e=c.get('esame') or {}; r['tracce']=len(e.get('tracce') or []); r['fonti_esame']=[f['docente'] for f in e.get('fonti') or []]
    n=c.get('norme'); r['norme']=(n.get('atto'),(n.get('articoli') if isinstance(n.get('articoli'),int) else len(n.get('articoli') or [])), 'libri' if n.get('libri') else 'gruppi') if n else None
    r['quadro']=len((c.get('quadro') or {}).get('schemi') or [])
    # mappa
    def nodi(n): return 1+sum(nodi(f) for f in n.get('figli') or [])
    def prof(n): return 1+max([prof(f) for f in n.get('figli') or []] or [0])
    r['mappa_nodi_med']=med([nodi(u['mappa']) for u in us]); r['mappa_prof_med']=med([prof(u['mappa']) for u in us])
    r['file_extra']=sorted(os.path.basename(f) for f in glob.glob(d+'/*') if not re.search(r'/u\d+\.json$',f) and not re.search(r'oltre',f)); r['oltre_file']=len(glob.glob(d+'/oltre*.json'))
    out[slug]=r
json.dump(out,open(OUT,'w'),ensure_ascii=False,indent=1)
P=M[0][1] if 'diritto-privato' not in out else 'diritto-privato'
keys=[k for k in out[P] if k not in('tipi_voci','tipo_tot','tipo_rip','lung','livelli','fonti_esame','file_extra','norme')]
print('|misura|'+'|'.join(s.replace('diritto-','').replace('filosofia-del','fil')[:10] for _,s in M)+'|')
for k in keys: print('|'+k+'|'+'|'.join(str(out[s][k]) for _,s in M)+'|')
for k in ['tipo_tot','tipo_rip','lung','livelli']:
    for kk in out[P][k]: print('|'+k+':'+kk+'|'+'|'.join(str(out[s][k].get(kk)) for _,s in M)+'|')
for _,s in M: print(s, out[s]['norme'], out[s]['fonti_esame'], out[s]['tipi_voci'])
