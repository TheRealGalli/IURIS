import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { MateriaInfo } from '../lib/types';
import { cercaNelCorso, preparaRicerca, useRitardato, useStatoRicerca, type EsitoRicerca } from '../lib/cerca-client';
import { interpreta, TIPI_CERCA, type GruppoRisultati, type Pezzi, type TipoCerca, type VoceRisultato } from '../lib/cerca-motore';
import { evidenziaDopo, type Destinazione } from '../lib/evidenzia';
import { href, vai } from '../lib/router';
import { ricordaScroll } from '../lib/ritorno';
import { leggiPref, scriviPref } from '../lib/store';
import { Icon } from './ui';
import { iconaMateria } from './GrigliaMaterie';
import './Cerca.css';

const TIPI: Record<TipoCerca, { nome: string; icona: string }> = {
  lezioni: { nome: 'Lezioni', icona: 'percorso' },
  glossario: { nome: 'Glossario', icona: 'glossario' },
  originali: { nome: 'Originali', icona: 'libro' },
  domande: { nome: 'Domande', icona: 'allena' },
  cronologia: { nome: 'Cronologia', icona: 'cronologia' },
  norme: { nome: 'Norme', icona: 'materia-costituzionale' },
};
const INIZIALI = 3, PASSO = 10;
const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
export const SCORCIATOIA = mac ? '⌘K' : 'Ctrl K';

type Opzione = { id: string; tipo: 'voce'; materia: string; voce: VoceRisultato; gruppo: GruppoRisultati }
  | { id: string; tipo: 'altri'; chiave: string; resto: number };

/** Dove arriva un risultato, e che cosa illuminare una volta lì. */
function destinazione(v: VoceRisultato, tipo: TipoCerca): Destinazione {
  const esc = (s: string) => (typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(s) : s.replace(/["\\]/g, '\\$&'));
  if (tipo === 'originali' && v.blocco) return { radici: [`[data-lettura-block="${esc(v.blocco)}"]`], scorri: true };
  if (tipo === 'cronologia') { const e = new URLSearchParams(v.to.split('?')[1]).get('e'); return { radici: e ? [`[id="${esc(e)}"]`] : ['main'], scorri: false }; }
  if (tipo === 'norme') return { radici: [`#norma-${esc(v.to.split('/').pop() ?? '')}`], scorri: false };
  if (tipo === 'lezioni' && v.etichetta === 'Lezione') return { radici: ['main article.prose', 'main'], scorri: true };
  return { radici: ['main'], scorri: tipo !== 'domande' };
}

function Testo({ p }: { p: Pezzi }) {
  return <>{p.map(([t, m], i) => (m ? <mark key={i}>{t}</mark> : <Fragment key={i}>{t}</Fragment>))}</>;
}

/**
 * Ricerca generale in lezioni, glossario, Originali, domande, cronologia e norme. Ambito iniziale: la materia aperta e
 * le materie dello stesso anno (`ambito`); le altre materie del corso solo su richiesta («Cerca in tutte le materie»),
 * perché ogni materia scarica il suo indice. Si apre da «Cerca» nella barra laterale, dalla lente sul telefono,
 * con ⌘K / Ctrl+K o «/».
 */
export default function Cerca({ materie, corrente, ambito, nomeAmbito, onClose }: {
  materie: MateriaInfo[]; corrente: string; ambito?: string[]; nomeAmbito?: string; onClose: () => void;
}) {
  const [tutte, setTutte] = useState(false);
  const vicine = useMemo(() => new Set([corrente, ...(ambito ?? materie.map((m) => m.slug))]), [ambito, materie, corrente]);
  const fuoriAmbito = materie.filter((m) => !vicine.has(m.slug)).length;
  const ordinate = useMemo(() => [...materie.filter((m) => m.slug === corrente), ...materie.filter((m) => m.slug !== corrente && vicine.has(m.slug)),
    ...(tutte ? materie.filter((m) => !vicine.has(m.slug)) : [])], [materie, corrente, vicine, tutte]);
  const slugs = useMemo(() => ordinate.map((m) => m.slug), [ordinate]);
  const ristretta = !tutte && fuoriAmbito > 0;
  const stato = useStatoRicerca();
  const [q, setQ] = useState('');
  const qr = useRitardato(q, 110);
  const [esito, setEsito] = useState<EsitoRicerca | null>(null);
  const [visibili, setVisibili] = useState<Record<string, number>>({});
  const [limiti, setLimiti] = useState<Record<string, number>>({});
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const elenco = useRef<HTMLDivElement>(null);
  const ultima = useRef(0);
  const lasciata = useRef(false);
  const chiudi = useRef<HTMLButtonElement>(null);
  const allarga = useRef<HTMLButtonElement>(null);
  const pronte = slugs.filter((s) => stato[s] === 'pronta').length;
  const errori = slugs.filter((s) => stato[s] === 'errore');
  const interrogazione = useMemo(() => interpreta(qr), [qr]);

  useEffect(() => { preparaRicerca(slugs); }, [slugs.join(','), Object.keys(stato).length === 0]);
  useLayoutEffect(() => {
    const prima = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    input.current?.focus();
    document.documentElement.classList.add('cerca-aperta');
    return () => { document.documentElement.classList.remove('cerca-aperta'); if (prima?.isConnected && !lasciata.current) prima.focus({ preventScroll: true }); };
  }, []);

  // nuova ricerca a ogni testo (dopo la breve pausa di battitura), a ogni materia arrivata e a ogni «mostra altri»
  useEffect(() => { setVisibili({}); setLimiti({}); setSel(0); }, [qr]);
  useEffect(() => {
    if (!interrogazione.valida || !pronte) { setEsito(null); return; }
    const mia = ++ultima.current;
    cercaNelCorso(qr, slugs, limiti).then((e) => { if (mia === ultima.current) setEsito(e); });
  }, [qr, pronte, limiti, interrogazione.valida, slugs.length]);

  const gruppi = useMemo(() => {
    const per = new Map<string, GruppoRisultati[]>();
    for (const g of esito?.gruppi ?? []) per.set(g.materia, [...(per.get(g.materia) ?? []), g]);
    return ordinate.map((m) => ({ m, gruppi: (per.get(m.slug) ?? []).sort((a, b) => TIPI_CERCA.indexOf(a.tipo) - TIPI_CERCA.indexOf(b.tipo)) }))
      .filter((x) => x.gruppi.length);
  }, [esito, ordinate]);

  const opzioni = useMemo(() => {
    const out: Opzione[] = [];
    for (const { m, gruppi: gg } of gruppi) for (const g of gg) {
      const chiave = `${m.slug}:${g.tipo}`;
      const n = Math.min(visibili[chiave] ?? INIZIALI, g.voci.length);
      g.voci.slice(0, n).forEach((v, i) => out.push({ id: `cerca-${chiave.replace(/[^a-z0-9]+/gi, '-')}-${i}`, tipo: 'voce', materia: m.slug, voce: v, gruppo: g }));
      if (g.totale > n) out.push({ id: `cerca-${chiave.replace(/[^a-z0-9]+/gi, '-')}-altri`, tipo: 'altri', chiave, resto: g.totale - n });
    }
    return out;
  }, [gruppi, visibili]);
  const attiva = opzioni[Math.min(sel, opzioni.length - 1)];
  const puntatore = useRef<{ x: number; y: number } | null>(null);
  const selezionaConMouse = (x: number, y: number, i: number) => {
    // Scorrendo con le frecce il browser può emettere un mousemove a puntatore fermo.
    // Solo uno spostamento reale deve sostituire la selezione da tastiera.
    if (puntatore.current?.x === x && puntatore.current.y === y) return;
    puntatore.current = { x, y };
    if (sel !== i) setSel(i);
  };
  useEffect(() => {
    if (!attiva) return;
    document.getElementById(attiva.id)?.scrollIntoView({ block: 'nearest' });
  }, [attiva?.id]);

  const mostraAltri = (chiave: string) => {
    const g = esito?.gruppi.find((x) => `${x.materia}:${x.tipo}` === chiave);
    if (!g) return;
    const n = (visibili[chiave] ?? INIZIALI) + PASSO;
    setVisibili((v) => ({ ...v, [chiave]: n }));
    if (n > g.voci.length && g.voci.length < g.totale) setLimiti((l) => ({ ...l, [chiave]: n }));
  };

  const apri = (o: Opzione) => {
    if (o.tipo === 'altri') { mostraAltri(o.chiave); return; }
    const { voce, materia, gruppo } = o;
    const aghi = voce.etichetta === 'Unità' ? interpreta(`"${voce.titolo.map((p) => p[0]).join('').replace(/^Unità \d+ · /, '')}"`).aghi : interrogazione.aghi;
    lasciata.current = true;
    onClose();
    // stesso meccanismo dei rimandi tra materie: «indietro» riporta alla pagina, alla materia e al punto di partenza
    ricordaScroll();
    if (materia !== leggiPref().materia) { scriviPref({ materia }); location.hash = href(voce.to); }
    else vai(voce.to);
    evidenziaDopo(aghi, destinazione(voce, gruppo.tipo));
  };

  const tasti = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); return; }
    if (e.key === 'Tab') {
      // il fuoco resta nella finestra: campo, «Cerca in tutte le materie» (se c'è) e pulsante di chiusura
      e.preventDefault();
      const giro = [input.current, allarga.current, chiudi.current].filter((x): x is HTMLInputElement | HTMLButtonElement => !!x);
      const i = giro.indexOf(document.activeElement as HTMLInputElement);
      giro[(i + (e.shiftKey ? giro.length - 1 : 1)) % giro.length]?.focus();
      return;
    }
    if (e.target !== input.current || !opzioni.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, opzioni.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Home' && e.ctrlKey) { e.preventDefault(); setSel(0); }
    else if (e.key === 'End' && e.ctrlKey) { e.preventDefault(); setSel(opzioni.length - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); if (attiva) apri(attiva); }
  };

  const totale = esito?.gruppi.reduce((s, g) => s + g.totale, 0) ?? 0;
  // in attesa anche quando è appena arrivata un'altra materia e la ricerca si sta rifacendo
  const inAttesa = qr !== q || (interrogazione.valida && pronte > 0 && (esito?.q !== qr || (esito?.pronte.length ?? 0) < pronte));
  const preparando = pronte < slugs.length && errori.length < slugs.length - pronte;
  let messaggio: string;
  const dove = ristretta && nomeAmbito ? (nomeAmbito === 'Opzionali' ? 'tra le opzionali' : `del ${nomeAmbito.toLocaleLowerCase('it')}`) : 'del tuo corso';
  if (!q.trim()) messaggio = preparando ? `Sto preparando la ricerca… ${pronte} di ${slugs.length} materie pronte` : `Cerca in ${slugs.length === 1 ? 'una materia' : `${slugs.length} materie`} ${dove}`;
  else if (!interrogazione.valida) messaggio = 'Scrivi almeno due lettere';
  else if (!pronte) messaggio = errori.length === slugs.length ? 'La ricerca non è disponibile: controlla la connessione e riprova' : 'Sto preparando la ricerca…';
  else if (inAttesa && !esito) messaggio = 'Cerco…';
  else messaggio = `${totale ? `${totale.toLocaleString('it')} ${totale === 1 ? 'risultato' : 'risultati'}` : 'Nessun risultato'}${preparando ? ` · sto ancora preparando ${slugs.length - pronte} ${slugs.length - pronte === 1 ? 'materia' : 'materie'}` : ''}`;

  return (
    <div className="cerca-bg" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cerca fade-in" role="dialog" aria-modal="true" aria-label="Cerca nel corso" onKeyDown={tasti}>
        <div className="cerca-testa">
          <Icon n="cerca" size={19} />
          <input ref={input} className="cerca-campo" type="search" enterKeyHint="search" autoComplete="off" autoCorrect="off" spellCheck={false}
            placeholder="Cerca in lezioni, glossario, Originali, domande…" aria-label="Cerca nelle materie del corso"
            role="combobox" aria-expanded={opzioni.length > 0} aria-controls="cerca-elenco" aria-autocomplete="list"
            aria-activedescendant={attiva?.id} value={q} onChange={(e) => setQ(e.target.value)} />
          <button ref={chiudi} type="button" className="cerca-chiudi" onClick={onClose} aria-label="Chiudi la ricerca"><span className="cerca-esc">Esc</span><Icon n="x" size={18} /></button>
        </div>
        <div className="cerca-stato-riga">
          <div className={`cerca-stato${preparando ? ' cerca-preparo' : ''}`} role="status" aria-live="polite">
            {preparando && <span className="cerca-rotella" aria-hidden="true" />}{messaggio}
          </div>
          {ristretta && <button ref={allarga} type="button" className="cerca-tutte" onClick={() => { setTutte(true); input.current?.focus(); }}>
            Cerca in tutte le materie <span className="faint">· altre {fuoriAmbito}</span>
          </button>}
        </div>
        <div id="cerca-elenco" ref={elenco} className={`cerca-elenco${inAttesa && esito ? ' cerca-vecchi' : ''}`} role="listbox" aria-label="Risultati della ricerca">
          {!q.trim() && <Suggerimenti />}
          {gruppi.map(({ m, gruppi: gg }) => {
            const tot = gg.reduce((s, g) => s + g.totale, 0);
            return (
              <div key={m.slug} role="group" aria-label={`${m.breve ?? m.nome}: ${tot} risultati`} className="cerca-materia" style={{ '--materia': m.colore ?? 'var(--ink-3)' } as CSSProperties}>
                <div className="cerca-materia-testa" aria-hidden="true">
                  <span className="cerca-materia-icona"><Icon n={iconaMateria(m.nome, m.slug)} size={16} /></span>
                  <b>{m.nome}</b>{m.slug === corrente && <span className="cerca-aperta-qui">aperta</span>}
                  <span className="cerca-conta">{tot.toLocaleString('it')}</span>
                </div>
                {gg.map((g) => (
                  <div key={g.tipo} role="group" aria-label={`${TIPI[g.tipo].nome}: ${g.totale}`} className="cerca-gruppo">
                    <div className="cerca-tipo" aria-hidden="true"><Icon n={TIPI[g.tipo].icona} size={14} /> {TIPI[g.tipo].nome} <span>{g.totale.toLocaleString('it')}</span></div>
                    {opzioni.filter((o) => (o.tipo === 'voce' ? o.gruppo === g : o.chiave === `${g.materia}:${g.tipo}`)).map((o) => {
                      const i = opzioni.indexOf(o);
                      const on = attiva?.id === o.id;
                      if (o.tipo === 'altri') return (
                        <div key={o.id} id={o.id} role="option" aria-selected={on} className={`cerca-altri${on ? ' on' : ''}`}
                          onMouseMove={(e) => selezionaConMouse(e.clientX, e.clientY, i)} onClick={() => apri(o)}>
                          Mostra altri {Math.min(PASSO, o.resto)} <span className="faint">· ne restano {o.resto.toLocaleString('it')}</span>
                        </div>
                      );
                      const v = o.voce;
                      return (
                        <a key={o.id} id={o.id} role="option" aria-selected={on} href={href(v.to)} className={`cerca-voce${on ? ' on' : ''}`} tabIndex={-1}
                          onMouseMove={(e) => selezionaConMouse(e.clientX, e.clientY, i)} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); apri(o); }}>
                          <span className="cerca-etichetta">{v.etichetta}</span>
                          <span className="cerca-corpo">
                            <span className="cerca-titolo"><Testo p={v.titolo} /></span>
                            {v.frammento.some(([t]) => t.trim()) && <span className="cerca-frammento"><Testo p={v.frammento} /></span>}
                            {v.sotto && <span className="cerca-sotto">{v.sotto}</span>}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
        <div className="cerca-piede" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> scegli</span><span><kbd>Invio</kbd> apri</span><span><kbd>Esc</kbd> chiudi</span><span className="cerca-piede-dx"><kbd>{SCORCIATOIA}</kbd> o <kbd>/</kbd> per cercare</span></div>
      </div>
    </div>
  );
}

function Suggerimenti() {
  return (
    <div className="cerca-aiuto">
      <p>Trova una parola o una frase <b>nelle materie del corso</b>: lezioni, glossario e approfondimenti, testo degli Originali, domande e tracce d'esame, cronologia, Costituzione e Codice civile.</p>
      <ul>
        <li><b>Accenti e maiuscole</b> non contano: <i>proprieta</i> trova «proprietà».</li>
        <li><b>Più parole</b> devono esserci tutte: <i>buona fede possesso</i>.</li>
        <li><b>Tra virgolette</b> cerchi la frase esatta: <i>"norma fondamentale"</i>.</li>
      </ul>
    </div>
  );
}
