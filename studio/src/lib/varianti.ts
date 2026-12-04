// Varianti di presentazione delle domande a risposta multipla.
//
// Le opzioni sono già mescolate fra loro (Domande.tsx), ma quando un'opzione è un ELENCO di nomi o
// termini («Publio Mucio Scevola, Manio Manilio, Marco Giunio Bruto») l'ordine interno resta sempre
// lo stesso e chi studia finisce per riconoscere la forma («Bruto è l'ultimo») invece del contenuto.
// Qui si rimescolano gli elementi dentro ciascuna opzione-elenco, SOLO quando è sicuro farlo:
// nel dubbio il testo resta identico. Modulo puro (niente React), il caso è iniettabile per le prove.

/** Il minimo di una domanda multipla che serve qui (compatibile con il tipo `Domanda`). */
export interface MultiplaBase {
  domanda: string;
  opzioni: string[];
  spiegazione?: string;
}

/** Un'opzione riconosciuta come elenco non ordinato. */
export interface Elenco {
  elementi: string[];
  /** true se gli elementi sono uniti da « e »/« ed » finale; false se solo da virgole. */
  congiunzione: boolean;
  /**
   * Che cosa fare dell'iniziale maiuscola del primo elemento:
   * - 'inizio': è maiuscola solo perché apre l'opzione (si abbassa se l'elemento va in mezzo);
   * - 'propria': è un nome proprio (resta com'è ovunque vada);
   * - 'minuscola': l'opzione comincia in minuscolo (completa la frase della domanda);
   * - 'incerta': non si sa → il primo elemento resta al suo posto, si mescolano solo gli altri.
   */
  iniziale: 'inizio' | 'propria' | 'minuscola' | 'incerta';
  /** Punto finale da rimettere. */
  punto: boolean;
}

export interface Analisi {
  /** true se almeno un'opzione può essere variata davvero. */
  variabile: boolean;
  /** Per ogni opzione l'elenco riconosciuto, o null se l'opzione resta com'è. */
  elenchi: (Elenco | null)[];
  /** Perché la domanda non si varia (o, per opzione, perché un'opzione non è un elenco). */
  motivo?: string;
  motivi: (string | null)[];
}

// Parole che indicano sequenza, gerarchia o corrispondenza di posizione: con queste l'ordine conta.
const ORDINE_DOMANDA = new RegExp([
  // «ordine», «ordinati», «nell'ordine» (non «straordinario», «ordinamento», «ordinario»).
  '\\bordine\\b', '\\bordini\\b', '\\bordinat[aoie]\\b', '\\bordinare\\b', '\\bordina\\b', 'rispettiv', 'sequenz', 'succession', 'successiv', 'cronolog', 'gerarch', 'crescent', 'decrescent',
  'fasi\\b', 'fase\\b', 'tapp[ae]\\b', 'passagg', 'evoluz', 'graduat', '\\bgrado\\b', '\\bgradi\\b', 'scala\\b',
  '\\bprima\\b', '\\bpoi\\b', '\\bdopo\\b', '\\binfine\\b', '\\bquindi\\b', 'precede', '\\bsegu[eio]', 'seguit',
  // «secondo» da solo è quasi sempre «secondo Cicerone»: ordinale solo se preceduto da articolo.
  '\\bprim[oaie]\\b', '\\bsecond[aie]\\b', "\\b(il|al|del|nel|dal|sul|un|lo)\\s+secondo\\b", '\\bterz[oaie]\\b',
  '\\bultim[oaie]\\b', '\\bpenultim',
  'dal più', 'dal meno', 'dalla più', 'dalla meno', "dall'alto", 'dal basso', 'più antic', 'più recent',
  'nell.ordine', 'in fila', 'in serie', 'catena', 'progressiv', '\\bda chi a chi\\b', 'corrispond', '\\bcoppi[ae]\\b',
  'abbin', 'a partire',
].join('|'), 'i');

// Parole con cui un elemento di un elenco «di termini» non può cominciare: preposizioni, congiunzioni,
// avverbi, negazioni. Se un pezzo comincia così, la virgola apre un inciso, non separa termini.
const ATTACCHI_VIETATI = new Set((
  'a ad al allo alla ai agli alle all da dal dallo dalla dai dagli dalle dall di del dello della dei degli delle dell ' +
  'in nel nello nella nei negli nelle nell su sul sullo sulla sui sugli sulle sull con col coi per tra fra senza ' +
  'verso contro presso sotto sopra entro oltre mediante tramite secondo dopo prima durante ' +
  'se che ma perché poiché quando come purché salvo tranne eccetto anche pure solo soltanto sempre mai non né ' +
  'cioè ossia ovvero oppure o od pur mentre dove ove quale quali cui chi già ancora più meno molto poco ' +
  'tutti tutte tutto tutta ciascuno ciascuna nessuno nessuna ecc eccetera etc'
).split(/\s+/));

// Forme verbali e parole che rivelano una frase (non un termine) dentro un elemento.
const PAROLE_DA_FRASE = new Set((
  'è e\' era erano sono fu furono sarà sia siano essere stato stata stati state ha hanno aveva avevano ebbe ebbero ' +
  'avere può possono deve devono doveva serve servono basta occorre spetta spettano vale valgono resta restano ' +
  'diventa diventano decide decidono prevale prevalgono si ne ci vi lo li gli le la ' +
  'perché poiché se che quando purché salvo tranne mentre come cioè ossia ovvero oppure né non anche solo soltanto sempre mai ' +
  'secolo secoli sec anno anni'
).split(/\s+/));
// «lo», «la», «le», «gli» come articoli sono ammessi a inizio elemento (vedi sotto): qui contano solo in mezzo.

const ARTICOLI = new Set(['il', 'lo', 'la', 'i', 'gli', 'le', 'un', 'una']);
const haArticolo = (e: string) => ARTICOLI.has(e.split(/\s+/)[0].toLowerCase()) || /^(l|un)['’]/i.test(e);

// Parole che rimandano a un altro elemento («un Consiglio dei Cinquecento e uno degli Anziani»,
// «la legge e quella regionale»): spostate prima di ciò a cui rimandano, non si capirebbero più.
const ANAFORE = /(^|\s)(uno|una|quello|quella|quelli|quelle|altro|altra|altri|altre|stesso|stessa|stessi|stesse|medesim[oaie]|entramb[ie]|ambedue|rispettiv[oaie]|suo|sua|suoi|sue|loro|esso|essa|essi|esse)(\s|$)/i;
const ARTICOLI_APOSTROFO = /^(l|un|dell|dall|nell|sull|all)['’]/i;

const MAX_PAROLE = 4;

const parole = (s: string) => s.split(/\s+/).filter(Boolean);
const minuscola = (s: string) => s.charAt(0).toLocaleLowerCase('it') + s.slice(1);
const maiuscola = (s: string) => s.charAt(0).toLocaleUpperCase('it') + s.slice(1);
const iniziaMaiuscola = (s: string) => /^\p{Lu}/u.test(s);
const iniziaMinuscola = (s: string) => /^\p{Ll}/u.test(s);
/** Prima parola senza articolo («L'eguaglianza» → «eguaglianza», «Il Senato» → «Senato»). */
function parolaPiena(el: string): string {
  const p = parole(el);
  if (p.length > 1 && ARTICOLI.has(p[0].toLowerCase())) return p[1];
  return p[0].replace(ARTICOLI_APOSTROFO, '');
}

/** Parole «piene» di un elemento, senza l'articolo iniziale («la colpa del debitore» → 3). */
function paroleDiContenuto(el: string): number {
  const p = parole(el);
  return ARTICOLI.has(p[0].toLowerCase()) ? p.length - 1 : p.length;
}

/** Spezza un'opzione in elementi, o restituisce il motivo per cui non è un elenco sicuro. */
export function leggiElenco(opzione: string): { elementi: string[]; congiunzione: boolean; punto: boolean } | string {
  let t = opzione.trim();
  const punto = /[^.]\.$/.test(t) && !/\b(ecc|etc|a\.C|d\.C)\.$/.test(t);
  if (punto) t = t.slice(0, -1);
  if (!t.includes(',') && !/ ed? /.test(t)) return 'non è un elenco';
  if (/[()[\]{}«»"“”:;!?/–—…]|\s-\s/.test(t)) return 'parentesi, virgolette o punteggiatura forte';
  if (/\d/.test(t)) return 'contiene cifre (numeri, date, articoli)';
  if (/\.\S|\S\.\s|\S\.$/.test(t)) return 'contiene abbreviazioni';
  if (/,\s*ed?\s/.test(t)) return 'virgola prima di « e » (inciso)';
  if (/\b(o|od|oppure|ovvero|ossia|né|ma|però)\b/i.test(t)) return 'contiene o/né/ma (alternativa o contrapposizione)';
  // «tra finzione e prova», «fra Stato e Chiesa»: la « e » appartiene al «tra», non separa elementi.
  if (/(^|\s)(tra|fra)\s/i.test(t)) return '« tra … e … » (la « e » non separa elementi)';
  if (ANAFORE.test(t)) return 'contiene un rimando a un altro elemento (uno, quello, altro, entrambi…)';
  // Solo l'ultima « e »/« ed » può unire due elementi; altre « e » prima renderebbero ambiguo l'elenco.
  const congiunzioni = [...t.matchAll(/ (ed?) /g)];
  if (congiunzioni.length > 1) return 'più di una « e »';
  const pezziVirgola = t.split(/\s*,\s*/);
  if (pezziVirgola.some((p) => !p)) return 'virgola vuota';
  let elementi: string[];
  let congiunzione = false;
  if (congiunzioni.length === 1) {
    const ultimo = pezziVirgola[pezziVirgola.length - 1];
    const m = ultimo.match(/^(.+?) ed? (.+)$/);
    if (!m) return '« e » non nell\'ultimo pezzo';
    elementi = [...pezziVirgola.slice(0, -1), m[1], m[2]];
    congiunzione = true;
  } else {
    elementi = pezziVirgola;
    // «Gaio, il giurista» o «Il Parlamento, con legge»: due pezzi senza « e » sono quasi sempre un inciso.
    if (elementi.length < 3) return 'due pezzi senza « e » (probabile inciso)';
  }
  if (elementi.length < 2) return 'un solo elemento';
  for (const el of elementi) {
    const p = parole(el);
    if (p.length > MAX_PAROLE) return `elemento lungo: «${el}»`;
    const primo = p[0].toLowerCase().replace(/['’].*$/, '');
    if (ATTACCHI_VIETATI.has(primo) && !/^(l|un)['’]/i.test(p[0])) return `elemento che comincia con «${p[0]}»`;
    // Solo le parole scritte in minuscolo: «Stato» maiuscolo è un nome, «stato» un participio.
    const interne = p.slice(ARTICOLI.has(p[0].toLowerCase()) ? 1 : 0).filter((w) => !iniziaMaiuscola(w));
    const frase = interne.find((w) => PAROLE_DA_FRASE.has(w) || PAROLE_DA_FRASE.has(w.replace(/['’].*$/, '')));
    if (frase) return `elemento con «${frase}» (sembra una frase)`;
    // Ordinali in minuscolo («primo grado», «seconda fase»); «Quinto», «Secondo» maiuscoli sono prenomi.
    if (/(^|\s)(prim|second|terz|quart|quint|sest|ultim|penultim)[oaie](\s|$)|(^|\s)(prima|poi|infine|quindi)(\s|$)/.test(el)) return 'ordinale o avverbio di sequenza';
  }
  if (new Set(elementi.map((e) => e.toLowerCase())).size !== elementi.length) return 'elementi ripetuti';
  // Ellissi: «illegittimità formale, materiale e conseguenziale» (il nome del primo vale per tutti) o
  // «residenza e domicilio entrambi a Bari» (la coda dell'ultimo vale per tutti). Se un solo elemento,
  // il primo o l'ultimo, ha più parole e gli altri una sola, spostarlo cambierebbe il senso.
  // Non vale per gli elenchi di nomi propri («Quinto Mucio, Servio, Trebazio»).
  const lunghezze = elementi.map(paroleDiContenuto);
  const altri = (i: number) => lunghezze.filter((_, j) => j !== i);
  // Nomi propri: la parola piena (dopo l'eventuale articolo) di ogni elemento è maiuscola.
  const tuttiPropri = elementi.every((e) => iniziaMaiuscola(parolaPiena(e)));
  if (!tuttiPropri) {
    // «I gruppi parlamentari e le commissioni»: con l'articolo l'elemento breve è un sintagma a sé.
    if (lunghezze[0] > 1 && elementi.slice(1).every((e, j) => lunghezze[j + 1] === 1 && !haArticolo(e))) return 'ellissi: il primo elemento regge gli altri';
    const u = lunghezze.length - 1;
    if (lunghezze[u] > 1 && altri(u).every((n) => n === 1)) return "ellissi: la coda dell'ultimo vale per tutti";
    // «Il programma costituzionale e settario della Carboneria»: se solo alcuni elementi hanno l'articolo,
    // quelli senza sono aggettivi o complementi che dipendono dal primo.
    const articoli = elementi.filter(haArticolo).length;
    if (articoli && articoli !== elementi.length) return 'articolo solo in alcuni elementi (coordinazione di aggettivi)';
    // Due sintagmi lunghi uniti da « e » sono spesso una relazione («l'etica dei calvinisti e lo sviluppo
    // del capitalismo»: causa ed effetto), non un insieme: per le coppie, solo termini brevi.
    if (elementi.length === 2 && lunghezze.some((n) => n > 2)) return 'coppia di sintagmi lunghi (possibile relazione)';
  }
  return { elementi, congiunzione, punto };
}

/**
 * Come si scrivono le parole a metà frase: minuscole (nomi comuni) o maiuscole (nomi propri, istituzioni).
 * Serve a capire se la maiuscola d'inizio di un'opzione («Regolamenti e direttive») è solo d'inizio.
 */
export interface Lessico { minuscole: Set<string>; maiuscole: Set<string> }

/** Raccoglie il lessico da testi qualsiasi (anche markdown con collegamenti [[id|testo]]). */
export function lessicoDaTesti(testi: Iterable<string>): Lessico {
  const minuscole = new Set<string>();
  const maiuscole = new Set<string>();
  for (const grezzo of testi) {
    if (!grezzo) continue;
    const t = grezzo.replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, '$1').replace(/\[\[[^\]]*\]\]/g, '').replace(/[*_#`>|]/g, ' ');
    // Spezza in frasi: la prima parola di una frase non dice nulla.
    for (const frase of t.split(/(?<=[.!?:;])\s+|\n+|\s-\s/)) {
      const ws = frase.split(/[\s,()«»"“”]+/).filter(Boolean);
      ws.forEach((w, i) => {
        const pulita = w.replace(/^['’]+|[.'’]+$/g, '').replace(ARTICOLI_APOSTROFO, '');
        if (!pulita) return;
        const chiave = pulita.toLocaleLowerCase('it');
        if (iniziaMinuscola(pulita)) minuscole.add(chiave);
        else if (i > 0 && iniziaMaiuscola(pulita) && !/^['’]/.test(w)) maiuscole.add(chiave);
      });
    }
  }
  return { minuscole, maiuscole };
}

/** Il minimo di un corso che serve per il lessico (compatibile con `Corso`). */
export interface CorsoPerLessico {
  unita?: { lezioni?: { sintesi?: string }[] }[];
  concetti?: { definizione?: string }[];
  domande?: object[];
}

const lessiciDeiCorsi = new WeakMap<object, Lessico>();
/** Lessico di tutto il corso (sintesi, definizioni, domande), calcolato una volta e tenuto in memoria. */
export function lessicoDelCorso(corso: CorsoPerLessico): Lessico {
  let l = lessiciDeiCorsi.get(corso);
  if (l) return l;
  function* testi() {
    for (const u of corso.unita ?? []) for (const lz of u.lezioni ?? []) if (lz.sintesi) yield lz.sintesi;
    for (const c of corso.concetti ?? []) if (c.definizione) yield c.definizione;
    for (const d of corso.domande ?? []) {
      for (const v of Object.values(d as Record<string, unknown>)) {
        if (typeof v === 'string' && v.includes(' ')) yield v;
        else if (Array.isArray(v)) for (const x of v) if (typeof x === 'string' && x.includes(' ')) yield x;
      }
    }
  }
  l = lessicoDaTesti(testi());
  lessiciDeiCorsi.set(corso, l);
  return l;
}

function classificaIniziale(elementi: string[], locale: Lessico, corso?: Lessico): Elenco['iniziale'] {
  const primo = elementi[0];
  if (iniziaMinuscola(primo)) return 'minuscola';
  if (!iniziaMaiuscola(primo)) return 'incerta';
  const prima = parole(primo)[0];
  // «Il …», «La …», «L'…», «Un …»: la maiuscola è dell'articolo, quindi solo d'inizio.
  if (ARTICOLI.has(prima.toLowerCase()) || /^(L|Un)['’]/.test(prima)) {
    // …ma solo se dopo l'articolo non c'è un nome proprio scritto sempre maiuscolo («La Spezia»).
    return 'inizio';
  }
  // Tutti gli elementi maiuscoli («Logica, Estetica, Etica»; «Gaio, Paolo e Ulpiano»): nomi o titoli,
  // la maiuscola del primo non va toccata anche se la parola compare minuscola altrove.
  if (elementi.slice(1).every(iniziaMaiuscola)) return 'propria';
  const chiave = parolaPiena(primo).replace(/[.'’]+$/, '').toLocaleLowerCase('it');
  // Prima gli indizi della domanda stessa, poi quelli di tutto il corso; indizi contrastanti → incerta.
  for (const lessico of [locale, corso]) {
    if (!lessico) continue;
    const min = lessico.minuscole.has(chiave), mai = lessico.maiuscole.has(chiave);
    if (min && !mai) return 'inizio';
    if (mai && !min) return 'propria';
    if (min && mai) return 'incerta';
  }
  return 'incerta';
}

/** Decide se e come si possono variare le opzioni di una domanda multipla. */
export function analizzaMultipla(q: MultiplaBase, lessico?: Lessico): Analisi {
  const nessuno = (motivo: string): Analisi => ({
    variabile: false, elenchi: q.opzioni.map(() => null), motivo, motivi: q.opzioni.map(() => motivo),
  });
  if (ORDINE_DOMANDA.test(q.domanda)) return nessuno('la domanda parla di ordine, sequenza o corrispondenza');
  // Una domanda che nomina due ruoli («il fondatore e il successore», «chi … e chi …») può
  // aspettarsi le risposte nello stesso ordine: niente varianti.
  // («Chi furono il fondatore e il successore?», «Dove ha residenza e domicilio?»). Se la domanda
  // contiene una « e » e le opzioni sono coppie, la coppia può rispondere ai due termini in ordine.
  if (/ ed? /.test(q.domanda.replace(/«[^»]*»/g, ''))) {
    const coppie = q.opzioni.map(leggiElenco).filter((e) => typeof e !== 'string' && e.elementi.length === 2).length;
    if (coppie >= 2) return nessuno('la domanda coordina due termini e le opzioni sono coppie (possibile corrispondenza)');
  }
  for (const o of q.opzioni) if (ORDINE_DOMANDA.test(o)) return nessuno(`un'opzione parla di ordine: «${o}»`);

  const letti = q.opzioni.map(leggiElenco);
  const validi = letti.filter((e) => typeof e !== 'string').length;
  // La domanda deve essere davvero «a elenchi»: tutte le opzioni tranne al più una (e almeno due).
  // Un elenco isolato tra frasi è spesso una « e » dentro un sintagma che l'euristica non riconosce.
  const servono = Math.max(2, q.opzioni.length - 1);
  if (validi < servono) return { ...nessuno(`solo ${validi} opzioni su ${q.opzioni.length} sono elenchi`), motivi: letti.map((e) => (typeof e === 'string' ? e : 'elenco, ma isolato')) };
  const locale = lessicoDaTesti([q.domanda, ...q.opzioni, q.spiegazione ?? '']);
  const elenchi: (Elenco | null)[] = [];
  const motivi: (string | null)[] = [];
  let variabili = 0;
  letti.forEach((e) => {
    if (typeof e === 'string') { elenchi.push(null); motivi.push(e); return; }
    const iniziale = classificaIniziale(e.elementi, locale, lessico);
    // Con il primo elemento fermo, due soli elementi non possono cambiare ordine.
    if (iniziale === 'incerta' && e.elementi.length < 3) { elenchi.push(null); motivi.push('maiuscola iniziale incerta'); return; }
    elenchi.push({ ...e, iniziale });
    motivi.push(null);
    variabili++;
  });
  if (!variabili) return { variabile: false, elenchi, motivo: 'nessun elenco variabile', motivi };
  return { variabile: true, elenchi, motivi };
}

/** Ricompone l'elenco in un nuovo ordine (indici degli elementi originali). */
export function componiElenco(el: Elenco, ordine: number[]): string {
  const voci = ordine.map((idx, pos) => {
    let v = el.elementi[idx];
    if (idx === 0 && pos !== 0 && el.iniziale === 'inizio') v = minuscola(v);
    return v;
  });
  // Se l'opzione cominciava maiuscola, la nuova prima voce comincia maiuscola.
  if (el.iniziale !== 'minuscola' && ordine[0] !== 0) voci[0] = maiuscola(voci[0]);
  let testo: string;
  if (el.congiunzione) {
    const ultimo = voci[voci.length - 1];
    const e = /^[eèé]/i.test(ultimo) ? 'ed' : 'e';
    testo = `${voci.slice(0, -1).join(', ')} ${e} ${ultimo}`;
  } else {
    testo = voci.join(', ');
  }
  return el.punto ? `${testo}.` : testo;
}

function mescola(n: number, rnd: () => number, primoFermo: boolean): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  const da = primoFermo ? 1 : 0;
  for (let i = n - 1; i > da; i--) {
    const j = da + Math.floor(rnd() * (i - da + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * I testi delle opzioni come vanno mostrati in questa presentazione: per le domande «a elenchi non
 * ordinati» gli elementi di ciascun elenco sono rimescolati, altrimenti i testi sono identici.
 * Gli indici restano quelli di `q.opzioni` (quindi `q.corretta` vale ancora). `lessico` (facoltativo,
 * vedi `lessicoDelCorso`) aiuta a capire le maiuscole: senza, nel dubbio il primo elemento resta fermo.
 */
export function opzioniVariate(q: MultiplaBase, rnd: () => number = Math.random, lessico?: Lessico): string[] {
  const a = analizzaMultipla(q, lessico);
  if (!a.variabile) return [...q.opzioni];
  return q.opzioni.map((o, i) => {
    const el = a.elenchi[i];
    if (!el) return o;
    return componiElenco(el, mescola(el.elementi.length, rnd, el.iniziale === 'incerta'));
  });
}
