import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { MateriaInfo } from '../lib/types';
import { dettagliMateria, gruppiDelCorso, rigaCatalogo, type CorsoDiStudio } from '../data/corsi';
import { Icon, iconaEsiste } from './ui';

/** Icona della materia: quella della tabella (`icona`), se esiste; poi quella dell'area (`materia-<area>`);
 *  altrimenti dal nome. */
export function iconaMateria(nome: string, slug?: string) {
  const riga = slug ? rigaCatalogo(slug) : undefined;
  for (const scelta of [riga?.icona, riga?.area && `materia-${riga.area}`]) if (scelta && iconaEsiste(scelta)) return scelta;
  const n = nome.toLocaleLowerCase('it');
  if (n.includes('filosofia')) return 'materia-filosofia';
  if (n.includes('istituzioni di diritto romano')) return 'materia-istituzioni';
  if (n.includes('romano')) return 'materia-romano';
  if (n.includes('storia del diritto italiano')) return 'materia-storia';
  if (n.includes('informatic')) return 'materia-informatica';
  if (n.includes('inglese')) return 'materia-inglese';
  if (n.includes('costituzionale')) return 'materia-costituzionale';
  if (n.includes('privato')) return 'materia-privato';
  return 'libro';
}

/** L'accenno di scorrimento si vede una volta per ogni apertura dell'app e per ogni corso (ricordo di sessione,
 *  fuori dall'archivio di studio e dai backup). */
const ACCENNO = 'iuris-ui:griglia-materie-accenno:';

/** Griglia delle materie: se ne vedono quattro, le altre si scorrono. Con più anni le materie sono raggruppate sotto
 *  titoletti fissi («Primo anno» … «Opzionali») e all'apertura è in vista il gruppo della materia aperta.
 *  Il nome compare al passaggio del puntatore o con il fuoco della tastiera, in un fumetto fuori dall'area che scorre,
 *  così lo scorrimento non lo taglia. Ogni riquadro ha lo slug come chiave, anche quelli in arrivo. */
export default function GrigliaMaterie({ corso, materie, selezionata, onSelect, className = '', etichetta }: {
  corso: CorsoDiStudio; materie: MateriaInfo[]; selezionata: string; onSelect: (slug: string) => void; className?: string;
  /** Titolo sopra la griglia («Materie», barra laterale). Con i gruppi entra nei titoletti («Materie · Primo anno»):
   *  una riga sola invece di due, così le sezioni di Studio restano tutte visibili nelle finestre basse. */
  etichetta?: string;
}) {
  const tabella = gruppiDelCorso(corso, materie);
  // materie fuori dalla tabella (manifest senza corso): un gruppo solo, senza titolo
  const gruppi = (tabella.length ? tabella : [{ chiave: 'tutte', titolo: '', voci: materie.map((m) => ({ slug: m.slug, nome: m.nome, colore: m.colore, pronta: m.disponibile, icona: undefined as string | undefined, dettagli: dettagliMateria(corso, m.slug) })) }])
    .map((g) => ({ ...g, voci: g.voci.map((v) => ({ id: v.slug, nome: v.nome, colore: v.colore, pronta: v.pronta, icona: iconaMateria(v.nome, v.slug), dettagli: v.dettagli })) }));
  const conTitoli = gruppi.length > 1;
  const voci = gruppi.flatMap((g) => g.voci);
  const lista = useRef<HTMLDivElement>(null);
  const [fumetto, setFumetto] = useState<{ id: string; x: number; y: number; destra: boolean } | null>(null);
  const [altreSotto, setAltreSotto] = useState(false);
  const mostrata = voci.find((v) => v.id === fumetto?.id);
  const indica = (id: string, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const destra = r.left + r.width / 2 > innerWidth / 2;
    setFumetto({ id, x: destra ? innerWidth - r.right : r.left, y: r.bottom + 5, destra });
  };

  const aggiorna = () => {
    const el = lista.current;
    if (el) setAltreSotto(el.scrollHeight - el.clientHeight - el.scrollTop > 4);
  };
  useEffect(aggiorna, [voci.length]);

  // All'apertura e al cambio di classe: in vista il gruppo della materia aperta (titoletto in alto, la materia visibile).
  const gruppoAperto = gruppi.find((g) => g.voci.some((v) => v.id === selezionata))?.chiave;
  useLayoutEffect(() => {
    const el = lista.current;
    if (!el || el.scrollHeight <= el.clientHeight) return;
    const titolo = conTitoli ? el.querySelector<HTMLElement>(`[data-gruppo="${gruppoAperto}"]`) : null;
    const casella = el.querySelector<HTMLElement>('.materia-btn.on')?.closest<HTMLElement>('.materia-casella');
    const alto = el.getBoundingClientRect().top;
    if (titolo && gruppi[0]?.chiave !== gruppoAperto) el.scrollTop += titolo.getBoundingClientRect().top - alto;
    if (casella) {
      const r = casella.getBoundingClientRect(), basso = el.getBoundingClientRect().bottom;
      if (r.bottom > basso - 6) el.scrollTop += r.bottom - basso + 10;
    }
    aggiorna();
  }, [corso.id, gruppoAperto]);

  // La prima volta la griglia sale un poco e torna giù (animazione CSS): fa capire che sotto ci sono altre materie.
  const [accenno, setAccenno] = useState(false);
  useEffect(() => {
    const el = lista.current;
    if (!el || el.scrollHeight - el.clientHeight < 8) return;
    let visto = false;
    try { visto = sessionStorage.getItem(ACCENNO + corso.id) === '1'; } catch { /* archivio non disponibile */ }
    if (visto) return;
    setAccenno(true);
    const fine = setTimeout(() => {
      setAccenno(false);
      try { sessionStorage.setItem(ACCENNO + corso.id, '1'); } catch { /* archivio non disponibile */ }
    }, 2600);
    return () => clearTimeout(fine);
  }, [voci.length, corso.id]);

  return <>{etichetta && !conTitoli && <div className="nav-label">{etichetta}</div>}<div className={`materia-griglia${altreSotto ? ' altre-sotto' : ''}`}>
    <div ref={lista} className={`materia-lista ${className}${conTitoli ? ' a-gruppi' : ''}${accenno ? ' accenno' : ''}`} role="group" aria-label="Materie" onScroll={() => { aggiorna(); setFumetto(null); }}>
      {gruppi.map((g) => <Fragment key={g.chiave}>
      {conTitoli && <div className="materia-gruppo" data-gruppo={g.chiave} aria-hidden="true">
        {etichetta && <><span>{etichetta}</span><span className="materia-gruppo-sep">·</span></>}<span>{g.titolo}</span></div>}
      {g.voci.map((m) => <span key={m.id} className="materia-casella"
        onPointerEnter={(e) => e.pointerType === 'mouse' && indica(m.id, e.currentTarget)} onPointerLeave={() => setFumetto(null)}
        onFocus={(e) => indica(m.id, e.currentTarget)} onBlur={() => setFumetto(null)}>
        <button className={`materia-btn${m.id === selezionata ? ' on' : ''}`} disabled={!m.pronta}
          aria-label={m.nome} aria-description={conTitoli ? g.titolo : undefined} aria-pressed={m.pronta ? m.id === selezionata : undefined}
          onClick={() => onSelect(m.id)}>
          <span className="materia-dot" style={{ background: m.pronta ? m.colore ?? undefined : undefined }} />
          <Icon n={m.icona} size={32} stroke={1.45} />
        </button>
      </span>)}
      </Fragment>)}
    </div>
    {/* nel body, sopra a tutto: né la barra laterale né il contenuto possono coprirlo */}
    {mostrata && fumetto && createPortal(<span className="materia-nome" aria-hidden="true" style={{ top: fumetto.y, [fumetto.destra ? 'right' : 'left']: fumetto.x }}>
      {mostrata.nome}{mostrata.dettagli && <span className="materia-dettagli">{mostrata.dettagli}</span>}
    </span>, document.body)}
  </div></>;
}
