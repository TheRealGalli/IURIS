// Corsi di studio (classi): LMG A-L, LMG M-Z, SSG. Ogni classe vede gli esami di tutti i suoi anni, raggruppati
// per anno. Le materie, i docenti, gli anni, i CFU e i semestri stanno nella tabella unica `catalogo-materie.json`
// (la leggono anche gli script): qui restano a mano solo le classi. Tutto il resto (percorso, domande, statistiche,
// mappa, originali) è già per materia: scegliere la classe significa mostrare e usare solo le sue materie.
import catalogo from './catalogo-materie.json';

export interface CorsoDiStudio {
  /** Identificativo stabile: finisce nelle preferenze e nei backup, non cambiarlo (e resta scritto `id: '…'`, letterale:
   *  validate-content.mjs lo legge con una regex). Contiene «-1-» per ragioni storiche: vale per tutti gli anni. */
  id: string;
  /** Etichetta completa, usata nell'elenco dei corsi e nei messaggi. */
  breve: string;
  /** Etichetta del riquadro, senza la classe (es. «LMG»). */
  sigla: string;
  /** Classe mostrata accanto alla sigla (es. «A-L»), se il corso è sdoppiato. */
  lettere?: string;
  universita: string;
  laurea: string;
  /** Anni di corso (LMG 5, SSG 3). */
  durata: number;
  /** Classe o lettere dei cognomi, se il corso è sdoppiato. */
  classe?: string;
  /** Slug delle materie pronte della classe, per anno e poi nell'ordine della tabella (derivato). */
  materie: string[];
  /** `false`: il corso si vede nell'elenco ma non si può scegliere (contenuti in arrivo). */
  disponibile?: boolean;
  /** Materie annunciate ma non ancora pronte: si vedono nell'elenco, non si aprono (derivato). */
  inArrivo?: MateriaInArrivo[];
  /** Docente di ogni materia in questo corso (slug → nome): una materia condivisa può avere docenti diversi (derivato). */
  docenti?: Record<string, string>;
}

export type Semestre = 'I' | 'II' | 'Annuale';
export interface MateriaInArrivo { slug: string; nome: string; colore: string; docente?: string; cfu?: number; semestre?: Semestre }

/** Dati di una materia in una classe (riga `classi` della tabella). */
export interface DatiMateria { anno?: number; opzionale?: boolean; semestre?: Semestre; cfu?: number; docente?: string }
/** Riga della tabella unica delle materie. */
export interface RigaCatalogo {
  slug: string; cartella: string; nome: string; breve: string; area: string; colore: string; icona?: string;
  stato: 'pronta' | 'in-arrivo'; originali?: boolean; classi: Record<string, DatiMateria>;
  /** raccolte di norme della sezione Norme (id delle cartelle Norme/<id>/: «codice-penale», «tfue»…) */
  norme?: string[];
}
export const CATALOGO = catalogo.materie as RigaCatalogo[];
export const rigaCatalogo = (slug: string) => CATALOGO.find((m) => m.slug === slug);

/** Classi scritte a mano; materie, docenti e materie in arrivo vengono dalla tabella. Ordine e id non cambiano:
 *  `CORSO_PREDEFINITO = CORSI[0]` e gli id sono nei backup. */
const CLASSI: Omit<CorsoDiStudio, 'materie' | 'inArrivo' | 'docenti'>[] = [
  {
    id: 'uniba-lmg-1-al',
    breve: 'LMG · A-L',
    sigla: 'LMG',
    lettere: 'A-L',
    universita: 'Università di Bari Aldo Moro',
    laurea: 'Giurisprudenza (magistrale a ciclo unico, LMG/01)',
    durata: 5,
    classe: 'cognomi A-L',
  },
  // M-Z: filosofia propria (Barberis + Schauer); Diritto costituzionale (impianto Martines, una sola materia per le tre
  // classi), Diritto romano, Diritto privato e Storia del diritto italiano sono comuni alle tre classi.
  {
    id: 'uniba-lmg-1-mz',
    breve: 'LMG · M-Z',
    sigla: 'LMG',
    lettere: 'M-Z',
    universita: 'Università di Bari Aldo Moro',
    laurea: 'Giurisprudenza (magistrale a ciclo unico, LMG/01)',
    durata: 5,
    classe: 'cognomi M-Z',
  },
  {
    id: 'uniba-ssg-1',
    breve: 'SSG',
    sigla: 'SSG',
    universita: 'Università di Bari Aldo Moro',
    laurea: 'Scienze dei servizi giuridici (L-14)',
    durata: 3,
  },
];

/** Chiave d'ordine di una materia nella classe: anni in ordine, poi le opzionali. */
const rango = (d: DatiMateria, durata: number) => (d.opzionale ? durata + 1 : d.anno ?? durata + 1);
const righeDellaClasse = (id: string, durata: number) => CATALOGO
  .map((m, i) => ({ m, i, d: m.classi[id] }))
  .filter((x): x is { m: RigaCatalogo; i: number; d: DatiMateria } => !!x.d)
  .sort((a, b) => rango(a.d, durata) - rango(b.d, durata) || a.i - b.i);

export const CORSI: CorsoDiStudio[] = CLASSI.map((c) => {
  const righe = righeDellaClasse(c.id, c.durata);
  const docenti: Record<string, string> = {};
  for (const { m, d } of righe) if (d.docente && m.stato === 'pronta') docenti[m.slug] = d.docente;
  return {
    ...c,
    materie: righe.filter((x) => x.m.stato === 'pronta').map((x) => x.m.slug),
    inArrivo: righe.filter((x) => x.m.stato !== 'pronta').map(({ m, d }) => ({ slug: m.slug, nome: m.nome, colore: m.colore, docente: d.docente, cfu: d.cfu, semestre: d.semestre })),
    docenti,
  };
});

/** Docente della materia nel corso, se noto. */
export const docenteDi = (c: CorsoDiStudio, slug: string) => c.docenti?.[slug];

/** Anno, semestre, CFU e docente della materia nella classe (anche per le materie in arrivo). */
export const datiMateria = (c: CorsoDiStudio, slug: string): DatiMateria | undefined => rigaCatalogo(slug)?.classi[c.id];

/** «docente · 9 CFU · II semestre»: solo i dati noti. */
export function dettagliMateria(c: CorsoDiStudio, slug: string): string {
  const d = datiMateria(c, slug);
  if (!d) return '';
  return [d.docente, d.cfu && `${d.cfu} CFU`, d.semestre && (d.semestre === 'Annuale' ? 'annuale' : `${d.semestre} semestre`)].filter(Boolean).join(' · ');
}

const ANNI = ['Primo anno', 'Secondo anno', 'Terzo anno', 'Quarto anno', 'Quinto anno', 'Sesto anno'];
export const OPZIONALI = 'Opzionali';
export interface VoceGruppo<M> { slug: string; nome: string; colore?: string | null; pronta: boolean; icona?: string; materia?: M; dettagli: string }
export interface GruppoMaterie<M> { chiave: string; titolo: string; voci: VoceGruppo<M>[] }

/**
 * Materie della classe raggruppate per anno («Primo anno» … e in fondo «Opzionali»), nell'ordine della tabella:
 * prima quelle pronte (presenti nel manifest), poi quelle in arrivo. Una riga «pronta» assente dal manifest non compare.
 */
export function gruppiDelCorso<M extends { slug: string; nome: string; colore?: string | null; disponibile: boolean }>(corso: CorsoDiStudio, materieDelManifest: M[]): GruppoMaterie<M>[] {
  const gruppi = new Map<string, GruppoMaterie<M>>();
  for (const { m, d } of righeDellaClasse(corso.id, corso.durata)) {
    const chiave = d.opzionale ? 'opzionali' : `anno-${d.anno}`;
    const titolo = d.opzionale ? OPZIONALI : ANNI[(d.anno ?? 1) - 1] ?? `Anno ${d.anno}`;
    const g = gruppi.get(chiave) ?? { chiave, titolo, voci: [] };
    gruppi.set(chiave, g);
    const vera = m.stato === 'pronta' ? materieDelManifest.find((x) => x.slug === m.slug) : undefined;
    if (m.stato === 'pronta' && !vera) continue;
    g.voci.push({ slug: m.slug, nome: vera?.nome ?? m.nome, colore: vera?.colore ?? m.colore, pronta: !!vera?.disponibile, icona: m.icona, materia: vera,
      dettagli: vera ? dettagliMateria(corso, m.slug) : [dettagliMateria(corso, m.slug), 'in arrivo'].filter(Boolean).join(' · ') });
  }
  // pronte prima delle in arrivo, ciascuna nell'ordine della tabella
  return [...gruppi.values()].filter((g) => g.voci.length).map((g) => ({ ...g, voci: [...g.voci.filter((v) => v.pronta), ...g.voci.filter((v) => !v.pronta)] }));
}

/** Slug delle materie (pronte) dello stesso gruppo-anno di `slug` nella classe; la materia stessa se non è in tabella. */
export function stessoGruppo(corso: CorsoDiStudio, slug: string): string[] {
  const d = datiMateria(corso, slug);
  if (!d) return [slug];
  return corso.materie.filter((s) => { const x = datiMateria(corso, s); return !!x && (d.opzionale ? !!x.opzionale : !x.opzionale && x.anno === d.anno); });
}

/** Corso usato quando non ne è stato scelto nessuno (dati precedenti al selettore) o quello salvato non esiste più. */
export const CORSO_PREDEFINITO = CORSI[0];

export const corsoDisponibile = (c: CorsoDiStudio) => c.disponibile !== false;

/** Corso salvato, se esiste ed è disponibile; altrimenti (mai scelto, tolto, ancora in arrivo) il predefinito. */
export function corsoDi(id: string | undefined): CorsoDiStudio {
  const c = CORSI.find((x) => x.id === id);
  return c && corsoDisponibile(c) ? c : CORSO_PREDEFINITO;
}

export const descriviCorso = (c: CorsoDiStudio) =>
  [c.laurea, c.universita, c.classe].filter(Boolean).join(' · ');

/** Materie del corso nell'ordine del corso; quelle assenti dal manifest vengono ignorate. */
export function materieDelCorso<M extends { slug: string }>(corso: CorsoDiStudio, materie: M[]): M[] {
  return corso.materie.map((s) => materie.find((m) => m.slug === s)).filter((m): m is M => !!m);
}

/** Link WhatsApp per inviare sbobine o materiale: messaggio breve, chi scrive aggiunge che materiale ha. */
export const WHATSAPP_MATERIALE = '393925689596';
export const linkMateriale = (c: CorsoDiStudio) =>
  `https://wa.me/${WHATSAPP_MATERIALE}?text=${encodeURIComponent('Ciao Carlo! Ho del materiale: ')}`;
