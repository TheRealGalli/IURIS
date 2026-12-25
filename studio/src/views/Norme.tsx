import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { norm, useCorso, type Indice } from '../lib/data';
import { href, vai } from '../lib/router';
import type { Articolo, GruppoNorme, Norme as NormeDati, RaccoltaMateria } from '../lib/types';
import { attoById, caricaLibroRaccolta, caricaProgramma, caricaRaccolta, dataLeggibile, etichettaVoce, nonAncoraInVigore } from '../lib/atti';
import { Icon } from '../components/ui';
import NoteArticolo from '../components/NoteArticolo';
import './Norme.css';

const chiave = (a: Articolo) => `${a.disposizione ? 'd' : a.serie ? 'p' : ''}${a.n}`;
const ancora = (a: Articolo) => `norma-${chiave(a)}`;
const porta = (k: string) => requestAnimationFrame(() => document.getElementById(`norma-${k}`)?.scrollIntoView({ block: 'start' }));
/** Voci d'elenco dentro un articolo («a)», «1)», «1°», «b-bis)», «—»): rientrate e senza numero di comma. */
const LETTERA = /^(?:[a-z]{1,2}(?:-[a-z]+)?\)|\d{1,3}(?:-[a-z]+)?\)|\d{1,2}°|[—–] )/;
/** Comma che porta già il suo numero nel testo («1.», «1-bis.»): l'elenco non lo numera di nuovo. */
const NUMERATO = /^\d{1,3}(?:-[a-z]+)?\.\s/;

/** Come si mostra e dove porta una raccolta: l'atto della materia (`/norme/<n>`) o una raccolta condivisa (`/norme/<id>/<n>`). */
interface Vista {
  raccolta?: string;
  prefisso: string;
  unita?: 'comma';
  /** domande sull'articolo in Allenamento (`?art=`): «575» per l'atto della materia, «codice-penale:575» per le raccolte */
  allena: (n: string) => string;
  libro: (file: string) => Promise<GruppoNorme[]>;
  testa?: ReactNode;
}

/** Testo di un atto normativo, articolo per articolo: ricerca per numero o parola, rimandi a lezioni e domande.
 *  L'atto della materia (Costituzione, Codice civile) è nel corso; le raccolte condivise (codice penale, TFUE…) si
 *  scaricano da content/_norme/<id>/ quando si aprono, un libro alla volta per i codici lunghi. */
export default function Norme({ id, raccolta }: { id?: string; raccolta?: string }) {
  return raccolta ? <NormeRaccolta raccolta={raccolta} id={id} /> : <NormeMateria id={id} />;
}

function NormeMateria({ id }: { id?: string }) {
  const idx = useCorso();
  const norme = idx.corso.norme!;
  const slug = idx.corso.materia.slug;
  const vista: Vista = useMemo(() => ({ prefisso: '/norme/', allena: (n: string) => n, libro: (file: string) => caricaLibroMateria(slug, file), testa: <Raccolte attiva={null} /> }), [slug]);
  return norme.libri ? <NormeDivise norme={norme} id={id} vista={vista} /> : <NormeIntere norme={norme} id={id} vista={vista} />;
}

/** Fila per passare dall'atto della materia alle raccolte dichiarate (e a quella aperta da una citazione). */
function Raccolte({ attiva }: { attiva: string | null }) {
  const idx = useCorso();
  const voci: { k: string | null; nome: string; to: string }[] = [];
  if (idx.corso.norme) voci.push({ k: null, nome: idx.corso.norme.nome ?? idx.corso.norme.atto, to: '/norme' });
  for (const r of idx.corso.raccolte ?? []) voci.push({ k: r.id, nome: r.nome, to: `/norme/${r.id}` });
  if (attiva && !voci.some((v) => v.k === attiva)) voci.push({ k: attiva, nome: attoById.get(attiva)?.nome ?? attiva, to: `/norme/${attiva}` });
  if (voci.length < 2) return null;
  return (
    <nav className="norme-raccolte" aria-label="Testi normativi">
      {voci.map((v) => <a key={v.k ?? '_'} className={`chip ${v.k === attiva ? 'on' : ''}`} aria-current={v.k === attiva ? 'page' : undefined} href={href(v.to)}>{v.nome}</a>)}
    </nav>
  );
}

function Commi({ a }: { a: Articolo }) {
  if (a.commi.length <= 1) return <p className="norma-comma">{a.commi[0] ?? a.nota}</p>;
  const numerati = a.commi.some((c) => NUMERATO.test(c));
  if (numerati) return <ul className="norma-commi norma-numerati">{a.commi.map((c, i) => <li key={i} className={LETTERA.test(c) ? 'norma-lettera' : undefined}>{c}</li>)}</ul>;
  // i commi si contano da soli; le voci d'elenco non spostano il numero del comma che segue
  let k = 0;
  return <ol className="norma-commi">{a.commi.map((c, i) => LETTERA.test(c) ? <li key={i} className="norma-lettera">{c}</li> : <li key={i} value={++k}>{c}</li>)}</ol>;
}

function Scheda({ a, idx, sel, vista }: { a: Articolo; idx: Indice; sel: boolean; vista: Vista }) {
  const etichetta = a.disposizione ? `Disp. ${a.n}` : a.serie ? `Art. ${a.n} ${a.serie}` : etichettaVoce(a.n, vista.unita);
  return (
    <article id={ancora(a)} className={`card norma${a.abrogato ? ' norma-abrogata' : ''}${sel ? ' norma-sel' : ''}`}>
      <header className="norma-testa">
        <h3 className="title-s">{etichetta}</h3>
        {a.tema && <span className="norma-tema">{a.tema}</span>}
        {a.abrogato && <span className="chip">abrogato</span>}
        {a.modificato && !a.abrogato && <span className="chip chip-gold" title="Il testo originario è stato modificato">modificato</span>}
      </header>
      <NoteArticolo raccolta={vista.raccolta ?? (idx.corso.norme?.sigla === 'c.c.' ? 'codice-civile' : undefined)} numero={a.n} />
      {a.commi.length ? <Commi a={a} /> : a.nota ? <p className="norma-comma faint">{a.nota}</p> : null}
      {a.ex && <p className="faint small norma-ex">{a.ex}</p>}
      {a.abrogato && a.precedente?.length ? (
        <details className="norma-precedente">
          <summary>Leggi il testo prima dell’abrogazione</summary>
          {a.precedente.map((c, i) => <p key={i}>{c}</p>)}
        </details>
      ) : null}
      {(a.lezioni?.length || a.domande?.length) ? (
        <footer className="norma-rimandi">
          {a.lezioni?.map((l) => {
            const lez = idx.lezioneById.get(l);
            return lez && <a key={l} className="chip" href={href(`/lezione/${l}`)}><Icon n="percorso" size={13} /> {lez.titolo}</a>;
          })}
          {!!a.domande?.length && <a className="chip chip-accent" href={href(`/allena?art=${encodeURIComponent(vista.allena(a.n))}`)}><Icon n="allena" size={13} /> {a.domande.length} {a.domande.length === 1 ? 'domanda' : 'domande'}</a>}
        </footer>
      ) : null}
    </article>
  );
}

function Gruppi({ gruppi, idx, sel, vista }: { gruppi: GruppoNorme[]; idx: Indice; sel?: string; vista: Vista }) {
  return <>{gruppi.map((g, i) => (
    <section key={`${i}-${g.titolo}`} className="norme-gruppo">
      {g.titolo && <h2 className="norme-titolo">{g.titolo}</h2>}
      {g.articoli.map((a) => <Scheda key={ancora(a)} a={a} idx={idx} sel={sel === chiave(a)} vista={vista} />)}
    </section>
  ))}</>;
}

const Piede = ({ norme }: { norme: NormeDati }) => norme.fonte
  ? <p className="faint small" style={{ marginTop: 28 }}>Testo: <a href={norme.fonte.url} target="_blank" rel="noopener noreferrer">{norme.fonte.titolo}</a>{norme.titolo ? ` · ${norme.titolo}` : ''}.</p> : null;

/** Titolo, data del testo e avvisi sulla vigenza (un testo unico che si applica dal 2027 non si scambia per vigente). */
function Intestazione({ norme, vista, altro }: { norme: NormeDati; vista: Vista; altro?: string }) {
  const futuro = nonAncoraInVigore(norme.inVigoreDal);
  return <>
    {vista.testa}
    <div className="eyebrow">{norme.nome ?? 'Norme'}</div>
    <h1 className="title-xl" style={{ margin: '6px 0 6px' }}>{norme.atto}</h1>
    {futuro && <p className="norme-avviso" role="note"><b>In vigore dal {dataLeggibile(norme.inVigoreDal!)}.</b> {norme.avviso ?? ''}</p>}
    {!futuro && norme.avviso && <p className="norme-avviso" role="note">{norme.avviso}</p>}
    <p className="muted" style={{ marginTop: 0 }}>{norme.aggiornamento}{altro ? ` ${altro}` : ''}</p>
    {norme.nota && <p className="faint small" style={{ marginTop: 0 }}>{norme.nota}</p>}
  </>;
}

/* ───────── raccolta condivisa: testo da content/_norme/<id>/, rimandi della materia da corso.raccolte ───────── */
function NormeRaccolta({ raccolta, id }: { raccolta: string; id?: string }) {
  const idx = useCorso();
  const slug = idx.corso.materia.slug;
  const rm: RaccoltaMateria | undefined = idx.corso.raccolte?.find((r) => r.id === raccolta);
  const [dati, setDati] = useState<NormeDati | null>(null);
  const [errore, setErrore] = useState(false);
  useEffect(() => {
    let vivo = true;
    setDati(null); setErrore(false);
    Promise.all([caricaRaccolta(raccolta), rm ? caricaProgramma(slug, raccolta).catch(() => []) : Promise.resolve([])]).then(([n, programma]) => {
      if (!vivo) return;
      const rimandi = (a: Articolo): Articolo => (rm && (rm.lezioni[a.n] || rm.domande[a.n]) ? { ...a, lezioni: rm.lezioni[a.n] ?? [], domande: rm.domande[a.n] ?? [] } : a);
      setDati(n.gruppi ? { ...n, gruppi: n.gruppi.map((g) => ({ ...g, articoli: g.articoli.map(rimandi) })) } : { ...n, programma });
    }).catch(() => vivo && setErrore(true));
    return () => { vivo = false; };
  }, [raccolta, slug, rm]);
  const vista: Vista = useMemo(() => ({
    raccolta, prefisso: `/norme/${raccolta}/`, unita: dati?.unita, allena: (n: string) => `${raccolta}:${n}`,
    libro: (file: string) => caricaLibroRaccolta(raccolta, file), testa: <Raccolte attiva={raccolta} />,
  }), [raccolta, dati?.unita]);
  if (errore) return <div className="page-narrow norme"><Raccolte attiva={raccolta} /><div className="empty">Non riesco a caricare questo testo. Controlla la connessione e riprova.</div></div>;
  if (!dati) return <div className="page-narrow norme"><Raccolte attiva={raccolta} /><div className="empty faint" role="status">Apertura di {attoById.get(raccolta)?.nome ?? 'questo testo'}…</div></div>;
  return dati.libri ? <NormeDivise norme={dati} id={id} vista={vista} /> : <NormeIntere norme={dati} id={id} vista={vista} />;
}

/* ───────── atto breve: tutto il testo è già qui ───────── */
function NormeIntere({ norme, id, vista }: { norme: NormeDati; id?: string; vista: Vista }) {
  const idx = useCorso();
  const [q, setQ] = useState('');
  const [soloStudio, setSoloStudio] = useState(false);
  const filtro = norm(q.trim());
  const numero = /^\d{1,4}(?:[- ]?[a-z]+)?(?:\.\d{1,2})?$/i.test(q.trim()) ? q.trim().toLowerCase().replace(/^(\d+)[- ]?([a-z]+)/, '$1-$2') : null;
  const conLezioni = (norme.gruppi ?? []).some((g) => g.articoli.some((a) => a.lezioni?.length));
  const gruppi = useMemo(() => (norme.gruppi ?? []).map((g) => ({
    ...g,
    articoli: g.articoli.filter((a) => {
      if (soloStudio && !a.lezioni?.length) return false;
      if (!filtro) return true;
      if (numero) return !a.disposizione && a.n === numero;
      return norm(`${a.tema ?? ''} ${a.commi.join(' ')}`).includes(filtro);
    }),
  })).filter((g) => g.articoli.length), [norme, filtro, numero, soloStudio]);
  const trovati = gruppi.reduce((s, g) => s + g.articoli.length, 0);
  useEffect(() => { if (id) porta(id); }, [id]);
  // indice delle parti: per l'atto della materia l'ultimo livello (come sempre); per le raccolte, con più livelli
  // (Titolo › Capo › Sezione), il primo livello, una volta sola: «Sezione I» ripetuta in capi diversi non orienta
  const parti = useMemo(() => {
    const con = (norme.gruppi ?? []).filter((g) => g.titolo);
    if (vista.prefisso === '/norme/') return con.map((g) => ({ titolo: g.titolo.split(' › ').pop()!, primo: g.articoli[0] }));
    const out: { titolo: string; primo: Articolo }[] = [];
    for (const g of con) { const t = g.titolo.split(' › ')[0]; if (!out.some((x) => x.titolo === t)) out.push({ titolo: t, primo: g.articoli[0] }); }
    return out;
  }, [norme, vista.prefisso]);

  return (
    <div className="page-narrow fade-in norme">
      <Intestazione norme={norme} vista={vista} altro={conLezioni ? 'Accanto a ogni articolo trovi le lezioni che lo spiegano e le domande che lo citano.' : undefined} />
      <div className="norme-barra">
        <input className="input input-lg" type="search" inputMode="search" placeholder={vista.unita === 'comma' ? 'Numero del comma o parola' : vista.prefisso === '/norme/' ? "Numero dell'articolo o parola (77, decreto, fiducia…)" : "Numero dell'articolo o parola"}
          aria-label="Cerca negli articoli" value={q} onChange={(e) => setQ(e.target.value)} />
        {conLezioni && (
          <label className="row small" style={{ gap: 6, cursor: 'pointer' }}>
            <input type="checkbox" checked={soloStudio} onChange={(e) => setSoloStudio(e.target.checked)} /> Solo gli articoli spiegati nelle lezioni
          </label>
        )}
        {(filtro || soloStudio) && <span className="faint small" role="status">{trovati} {trovati === 1 ? 'articolo' : 'articoli'}</span>}
      </div>
      {!filtro && !soloStudio && parti.length > 1 && (
        <nav className="norme-indice" aria-label="Parti dell'atto">
          {parti.map((g, i) => <a key={i} className="chip" href={href(`${vista.prefisso}${chiave(g.primo)}`)}>{g.titolo}</a>)}
        </nav>
      )}
      {trovati === 0 && <div className="empty">Nessun articolo trovato.</div>}
      <Gruppi gruppi={gruppi} idx={idx} sel={id} vista={vista} />
      <Piede norme={norme} />
      <p className="faint small">I titoletti accanto al numero non fanno parte del testo ufficiale: servono a orientarsi.</p>
    </div>
  );
}

/* ───────── atto lungo: indice qui, testo in un file per libro ───────── */
const cache = new Map<string, Promise<GruppoNorme[]>>();
function caricaLibroMateria(slug: string, file: string): Promise<GruppoNorme[]> {
  const k = `${slug}/${file}`;
  if (!cache.has(k)) cache.set(k, fetch(`content/${slug}/${file}`).then((r) => { if (!r.ok) throw new Error('libro non trovato'); return r.json(); }).then((d) => d.gruppi)
    .catch((e) => { cache.delete(k); throw e; }));
  return cache.get(k)!;
}

function NormeDivise({ norme, id, vista }: { norme: NormeDati; id?: string; vista: Vista }) {
  const idx = useCorso();
  const libri = norme.libri!, indice = norme.indice!, programma = norme.programma ?? [];
  // dove si trova un articolo: «1321» nel codice, «p12» nelle preleggi
  const trova = (k: string) => indice.find((r) => (r[5] ? `p${r[0]}` : r[0]) === k);
  const iniziale = id ? trova(id) : undefined;
  const [libro, setLibro] = useState<number | null>(iniziale && !programma.some((a) => chiave(a) === id) ? iniziale[2] : programma.length ? null : 0); // null = programma
  const [titolo, setTitolo] = useState(iniziale ? iniziale[3] : 0);
  const [gruppi, setGruppi] = useState<GruppoNorme[] | null>(null);
  const [errore, setErrore] = useState(false);
  const [q, setQ] = useState('');

  useEffect(() => {
    if (libro == null) return;
    let vivo = true;
    setGruppi(null); setErrore(false);
    vista.libro(libri[libro].file).then((g) => vivo && setGruppi(g)).catch(() => vivo && setErrore(true));
    return () => { vivo = false; };
  }, [vista, libro]);

  // #/norme/1321 apre il libro e il titolo che contengono l'articolo
  useEffect(() => {
    if (!id) return;
    const r = trova(id);
    if (!r) return;
    if (libro == null && programma.some((a) => chiave(a) === id)) { porta(id); return; }
    setLibro(r[2]); setTitolo(r[3]);
  }, [id]);
  useEffect(() => { if (id && (gruppi || libro == null)) porta(id); }, [gruppi, titolo, id]);

  const testo = q.trim();
  const risultati = useMemo(() => {
    if (testo.length < 2 && !/^\d/.test(testo)) return [];
    const n = norm(testo).replace(/^(\d+)\s*([a-z])/, '$1-$2').replace(/\s+/g, '-');
    const perNumero = /^\d/.test(testo);
    return indice.filter((r) => (perNumero ? r[0] === n || r[0].startsWith(`${n}-`) || r[0].startsWith(`${n}.`) : norm(r[1]).includes(norm(testo)))).slice(0, 80);
  }, [testo, indice]);

  const delTitolo = libro != null && gruppi ? gruppi.filter((g) => g.titolo.split(' › ')[0] === libri[libro].titoli[titolo]) : [];
  const delProgramma = useMemo(() => {
    const out: GruppoNorme[] = [];
    for (const a of programma) {
      const t = `${libri[a.libro].titolo} › ${a.gruppo}`;
      if (out[out.length - 1]?.titolo !== t) out.push({ titolo: t, articoli: [] });
      out[out.length - 1].articoli.push(a);
    }
    return out;
  }, [programma]);

  return (
    <div className="page-narrow fade-in norme">
      <Intestazione norme={norme} vista={vista} />

      <div className="norme-barra">
        <input className="input input-lg" type="search" inputMode="search" placeholder={vista.prefisso === '/norme/' ? "Numero dell'articolo o parola della rubrica (1321, usucapione…)" : "Numero dell'articolo o parola della rubrica"}
          aria-label="Cerca negli articoli" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {testo && (
        <div className="norme-risultati" role="status">
          {risultati.length === 0 && <span className="faint small">Nessun articolo trovato. La ricerca guarda il numero e la rubrica di tutti gli articoli.</span>}
          {risultati.map((r) => {
            const k = r[5] ? `p${r[0]}` : r[0];
            return <button key={k} className={`chip${r[4] ? ' norme-ris-abrogato' : ''}`} onClick={() => { setQ(''); vai(`${vista.prefisso}${k}`); }}>
              <b>{r[5] ? `Prel. ${r[0]}` : r[0]}</b> {r[1] || (r[4] ? 'abrogato' : '')}
            </button>;
          })}
        </div>
      )}

      <nav className="norme-indice" aria-label="Libri">
        {programma.length > 0 && <button className={`chip ${libro == null ? 'on' : ''}`} onClick={() => setLibro(null)}>Nel programma · {programma.length}</button>}
        {libri.map((l, i) => <button key={l.id} className={`chip ${libro === i ? 'on' : ''}`} title={l.titolo} onClick={() => { setLibro(i); setTitolo(0); }}>{l.titolo.split(' · ')[0].replace('Disposizioni sulla legge in generale', 'Preleggi')}</button>)}
      </nav>

      {libro == null ? (
        programma.length
          ? <><p className="muted small" style={{ margin: '4px 0 0' }}>Gli articoli citati nelle lezioni studiate finora, con le lezioni e le domande collegate. Per tutti gli altri apri un libro o cerca per numero.</p><Gruppi gruppi={delProgramma} idx={idx} sel={id} vista={vista} /></>
          : <div className="empty">Le lezioni non citano ancora articoli. Apri un libro o cerca per numero.</div>
      ) : (
        <>
          <div className="norme-libro">
            <b>{libri[libro].titolo}</b>
            {libri[libro].titoli.length > 1 && (
              <select className="select" aria-label="Titolo del libro" value={titolo} onChange={(e) => setTitolo(Number(e.target.value))}>
                {libri[libro].titoli.map((t, i) => <option key={i} value={i}>{t}</option>)}
              </select>
            )}
          </div>
          {errore && <div className="empty">Non riesco a caricare questo libro. Controlla la connessione e riprova.</div>}
          {!gruppi && !errore && <div className="empty faint" role="status">Apertura del libro…</div>}
          {gruppi && <Gruppi gruppi={delTitolo} idx={idx} sel={id} vista={vista} />}
        </>
      )}
      <Piede norme={norme} />
    </div>
  );
}
