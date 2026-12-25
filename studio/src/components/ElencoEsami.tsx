import { useState } from 'react';
import { datiMateria, gruppiDelCorso, type CorsoDiStudio } from '../data/corsi';
import type { MateriaInfo } from '../lib/types';
import { filtriEsami, ricordaEsami } from '../lib/ritorno';
import { iconaMateria } from './GrigliaMaterie';
import { Icon } from './ui';
import './ElencoEsami.css';

const normalizza = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/['’]/g, ' ');

export default function ElencoEsami({ corso, materie, scegli }: {
  corso: CorsoDiStudio; materie: MateriaInfo[]; scegli: (slug: string) => void;
}) {
  const [anno, setAnno] = useState(() => filtriEsami(corso.id).anno);
  const [cerca, setCerca] = useState(() => filtriEsami(corso.id).cerca);
  function apri(slug: string) {
    ricordaEsami({ corso: corso.id, anno, cerca });
    scegli(slug);
  }
  const gruppi = gruppiDelCorso(corso, materie).map(g => ({
    ...g, voci: g.voci.map(v => ({ ...v, nota: v.pronta && datiMateria(corso, v.slug)?.notaProgramma })),
  }));
  const parole = normalizza(cerca).trim().split(/\s+/);
  const visibili = gruppi.filter(g => !anno || anno === g.chiave).map(g => ({
    ...g, voci: g.voci.filter(v => parole.every(p => normalizza([v.nome, v.dettagli, v.nota || ''].join(' ')).includes(p))),
  })).filter(g => g.voci.length);
  const voci = visibili.flatMap(g => g.voci);
  const disponibili = voci.filter(v => v.pronta).length;
  return <section className="elenco-esami">
    <div className="esami-corso">{corso.breve} · {corso.universita}</div>
    <div className="esami-intro"><h1>Tutti gli esami</h1>
      <label><Icon n="cerca" size={18}/><input aria-label="Cerca esame o docente" type="search" value={cerca}
        placeholder="Cerca esame o docente" onChange={e => setCerca(e.target.value)}/></label>
    </div>
    <div className="esami-filtri" role="group" aria-label="Filtra per anno">
      {[{ chiave: '', titolo: 'Tutti' }, ...gruppi].map(g => <button key={g.chiave} type="button"
        aria-pressed={anno === g.chiave} onClick={() => setAnno(g.chiave)}>{g.titolo}</button>)}
    </div>
    <p role="status">{voci.length ? <>{disponibili} {disponibili === 1 ? 'disponibile' : 'disponibili'} su {voci.length}{disponibili < voci.length && ' · In grigio gli esami in preparazione'}</> :
      <>Nessun esame trovato. <button className="btn btn-sm" onClick={() => {setAnno(''); setCerca('');}}>Cancella filtri</button></>}</p>
    {visibili.map(g => <section key={g.chiave}>
      <h2>{g.titolo}<small>{g.voci.filter(v => v.pronta).length} / {g.voci.length}</small></h2>
      <div className="esami-griglia">{g.voci.map(v =>
        <button type="button" key={v.slug} disabled={!v.pronta} onClick={() => apri(v.slug)}>
          <span className="esami-icona" style={{ color: v.pronta ? v.colore ?? undefined : undefined }}><Icon n={iconaMateria(v.nome,v.slug)} size={24}/></span>
          <span><strong>{v.nome}</strong>{v.dettagli && <small>{v.dettagli}</small>}
            {v.nota && <small className="esami-nota">{v.nota}</small>}</span>
          {v.pronta && <Icon n="freccia" size={16}/>}
        </button>)}</div>
    </section>)}
  </section>;
}
