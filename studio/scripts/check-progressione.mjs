// Controllo leggero sulle sorgenti, senza generare il sito. Node >= 24.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { lezioniDellaVoce } from '../src/lib/progressione.ts';
import { creaSchedeInverse, nomiAlternativi } from '../src/lib/inverse.ts';
const radice = fileURLToPath(new URL('../../', import.meta.url));
const json = f => JSON.parse(readFileSync(radice + f, 'utf8'));
const voce = { id: 'istituto', nome: 'Conventio in manum', latino: 'conventio in manum', alias: ['Conventio  in manum', 'Nome diverso', 'NOME DIVERSO'],
  unita: ['u2'], pagine: [{ unita: 'u2', pagine: [8, 9] }], lezioni: ['prima', 'dopo'] };
assert.deepEqual(nomiAlternativi(voce).tutti, ['Nome diverso']);
const lezioni = [
  { id: 'prima', unita: 'u1', pagine: [8, 9], concetti: ['istituto'] },
  { id: 'cenno', unita: 'u2', pagine: [6, 7], concetti: ['istituto'] },
  { id: 'dopo', unita: 'u2', pagine: [8, 9], concetti: ['istituto'] },
];
const riferimenti = new Set(lezioni.map(l => l.id));
assert.deepEqual(lezioniDellaVoce(voce, lezioni, riferimenti, []), ['dopo']);
assert.deepEqual(lezioniDellaVoce({ ...voce, pagine: [] }, lezioni, riferimenti,
  [{ lezione: 'dopo', essenziale: true }]), ['dopo']);
assert.deepEqual(lezioniDellaVoce({ ...voce, lezioni: [], pagine: [] }, lezioni.map(l => ({ ...l, concetti: [] })), riferimenti, []), []);
let materie = 0, n = 0, base = 0, filtrate = 0, attesa = 0, voci = 0, alias = 0;
for (const m of json('studio/src/data/catalogo-materie.json').materie.filter(m => m.stato === 'pronta')) {
  const dir = m.cartella + '/05 - Contenuti/';
  const unita = readdirSync(radice + dir).filter(f => /^u\d+\.json$/.test(f)).map(f => json(dir + f)).sort((a,b) => a.ordine - b.ordine);
  const ls = unita.flatMap(u => u.lezioni.map(l => ({ ...l, unita: u.id })));
  const programma = json(dir + 'programma.json');
  const extra = new Set(programma.facoltative), principali = new Set(programma.essenziali);
  const qs = unita.flatMap(u => u.domande.map(q => ({...q, essenziale: principali.has(q.id), facoltativa: extra.has(q.id)})));
  const ids = new Set(qs.map(q=>q.id));
  for (const id of [...extra,...principali]) assert(ids.has(id), m.slug+' '+id);
  for (const q of qs) if(q.essenziale || q.esame?.length) assert(!q.facoltativa, m.slug+' '+q.id);
  const cs = new Map();
  for (const u of unita) for (const c of u.concetti) {
    if (!cs.has(c.id)) cs.set(c.id,{ ...c, alias: c.alias ?? [], unita: [], pagine: [], lezioni: [] });
    const v = cs.get(c.id);
    v.unita.push(u.id);
    if(c.pagine) v.pagine.push({ unita: u.id, pagine: c.pagine });
  }
  const riferite = new Map([...cs.keys()].map(id => [id, []]));
  for (const q of qs) for (const id of q.concetti ?? []) riferite.get(id)?.push(q);
  for (const l of ls) {
    const citati = [...l.sintesi.matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)].map(m=>m[1]);
    for (const id of new Set([...l.concetti, ...citati])) cs.get(id)?.lezioni.push(l.id);
  }
  for(const c of cs.values()) {
    const domande = riferite.get(c.id);
    const prima = new Set([...c.lezioni,...domande.map(q=>q.lezione)]);
    const dopo = lezioniDellaVoce(c, ls, prima, domande);
    const pos = ids => ls.findIndex(l=>ids.has(l.id));
    if(pos(prima)>=0 && pos(new Set(dopo))>pos(prima)) filtrate++;
    assert(dopo.every(id=>prima.has(id)));
    if(!dopo.length && prima.size) attesa++;
    if(nomiAlternativi(c).tutti.length < new Set([c.latino,...c.alias].filter(a=>a && a!==c.nome)).size) alias++;
    if(m.slug==='diritto-romano' && c.id==='conventio-in-manum') {
      assert.deepEqual(dopo,['u04-l3']);
      assert.equal(creaSchedeInverse({concetti:[{...c,schedaInversa:'Prova'}]})[0].risposta,'**Conventio in manum**');
    }
  }
  materie++; n+=ls.length; base+=qs.length-extra.size; voci+=cs.size;
}
console.log({materie,lezioni:n,base,voci,primoRichiamoPosticipato:filtrate,attesaUnita:attesa,nomiRipetuti:alias});
