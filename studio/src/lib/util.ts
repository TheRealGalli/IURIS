const pad = (n: number) => String(n).padStart(2, '0');

export function isoDi(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export const oggiISO = () => isoDi(new Date());

export function giorniTra(daISO: string, aISO: string): number {
  const [a, b] = [daISO, aISO].map((s) => {
    const [y, m, d] = s.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  });
  return Math.round((b - a) / 86400000);
}

export function fmtData(iso: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('it-IT', opts);
}

export const intervallo = ([a, b]: [number, number]) => (a === b ? `${a}` : `${a}–${b}`);

/** "pp. 165–169" (appunti), "Incampo pp. 3–5" (materie con più testi), "manuale pp. 287–289" (unità ricostruite) */
export function rifPagine(x: { pagine?: [number, number]; manuale?: [number, number]; fonteNome?: string }): string {
  const parti: string[] = [];
  if (x.pagine) parti.push(`${x.fonteNome ? `${x.fonteNome} ` : ''}pp. ${intervallo(x.pagine)}`);
  if (x.manuale) parti.push(`manuale pp. ${intervallo(x.manuale)}`);
  return parti.join(' · ');
}

export function fmtAnno(anno: number): string {
  return anno < 0 ? `${-anno} a.C.` : `${anno} d.C.`;
}

export function fmtMinuti(sec: number): string {
  const m = Math.round(sec / 60);
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h ${pad(m % 60)}`;
}

/**
 * Indici 0…n-1 mescolati in modo che nessuno resti al proprio posto (da 6 in su se ne tollera uno):
 * l'ordine di partenza di «Ordina» non regala posizioni già giuste e non è mai la soluzione, né il suo rovescio fisso.
 */
export function mescolaSenzaPuntiFissi(n: number, rnd: () => number = Math.random): number[] {
  const base = Array.from({ length: n }, (_, i) => i);
  if (n < 2) return base;
  const fissi = (a: number[]) => a.filter((x, i) => x === i).length;
  const ammessi = n >= 6 ? 1 : 0;
  for (let t = 0; t < 50; t++) {
    const a = [...base];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (fissi(a) <= ammessi) return a;
  }
  const passo = 1 + Math.floor(rnd() * (n - 1)); // ripiego: una rotazione non lascia nessuno al suo posto
  return base.map((_, i) => (i + passo) % n);
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function plurale(n: number, uno: string, molti: string) {
  return `${n} ${n === 1 ? uno : molti}`;
}

/**
 * Ultimo puntatore usato: con dito o Pencil i browser mandano anche mouseenter "finti" al tocco,
 * e su iOS un effetto al passaggio che cambia la pagina può mangiarsi il primo tocco. `soloMouse`
 * lascia passare l'effetto solo per il mouse vero; su touch decide il tocco (clic) esplicito.
 */
let tocco = false;
if (typeof document !== 'undefined') document.addEventListener('pointerdown', (e) => { tocco = e.pointerType !== 'mouse'; }, { capture: true, passive: true });
export const ultimoTocco = () => tocco;
export const soloMouse = <A extends unknown[]>(f: (...a: A) => void) => (...a: A) => { if (!tocco) f(...a); };
