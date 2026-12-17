/** Reglur leiksins: gisk, líf, þrír í röð, vistun og deiling. */
import type { Gogn, Level, Skilyrdi, Spjald } from "./spjald";

const DAGUR = 86_400_000;
/** 16. desember 2026. Ísland er á UTC allt árið, svo dagurinn skiptir á miðnætti hjá öllum. */
export const FYRSTI_DAGUR = 20803;
export const dagnumer = (d: Date) => Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / DAGUR);
export const thrautnumer = (dagur: number) => dagur - FYRSTI_DAGUR + 1;

export interface Limmidi {
  /** Lykill leikmanns: "nafn|fæðingarár". */
  p: string;
  /** Hvenær hann fannst, 1 til 9. Það er númerið á treyjunni. */
  nr: number;
  perla: boolean;
}
export interface Leikur {
  spjald: Spjald;
  level: Level;
  lif: number;
  reitir: (Limmidi | null)[];
  /** Línur sem eru fullar, sem vísar í LINUR. */
  linur: number[];
  rong: number;
  vis: Record<number, string>;
  stada: "spilar" | "fullt" | "buid";
}

export const LINUR: readonly (readonly number[])[] = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6],
];

export function nyrLeikur(spjald: Spjald, level: Level, lif: number): Leikur {
  return { spjald, level, lif, reitir: Array(9).fill(null), linur: [], rong: 0, vis: {}, stada: "spilar" };
}

export type Domur =
  | { teg: "rett"; perla: boolean; nyjarLinur: number[] }
  | { teg: "rangt"; vantar: Skilyrdi[] }
  | { teg: "notadur" }
  | { teg: "ovist"; vantar: Skilyrdi[] };

const reitaskilyrdi = (s: Spjald, r: number) => [s.radir[Math.floor(r / 3)], s.dalkar[r % 3]];
const lykill = (p: { nafn: string; born: number }) => `${p.nafn}|${p.born}`;

/** Það sem skýrslur KSÍ geta ekki svarað um mann sem við þekkjum aðeins þaðan. */
const OTHEKKT = new Set<Skilyrdi["kind"]>(["felag", "land", "deild", "thjalfari"]);
const getumEkkiSvarad = (s: Skilyrdi, born: number) => (OTHEKKT.has(s.kind) && s.id !== "besta") || (s.id === "f2000" && !born);

/** Falin perla: meirihluti svaranna í reitnum er þekktari en þessi. */
export function erPerla(svor: readonly number[], p: number): boolean {
  const saeti = svor.indexOf(p);
  return svor.length >= 8 && saeti >= svor.length * 0.6;
}

export function giska(g: Gogn, l: Leikur, reitur: number, p: number, svor: readonly number[]): { leikur: Leikur; domur: Domur } {
  const m = g.leikmenn[p];
  const k = lykill(m);
  if (l.reitir.some((r) => r?.p === k)) return { leikur: l, domur: { teg: "notadur" } };
  const vantar = reitaskilyrdi(l.spjald, reitur)
    .map((id) => g.nr.get(id)!)
    .filter((i) => !m.ja.has(i) && !m.kannski.has(i))
    .map((i) => g.skilyrdi[i]);
  if (vantar.length) {
    if (m.adeinsKsi && vantar.every((s) => getumEkkiSvarad(s, m.born))) return { leikur: l, domur: { teg: "ovist", vantar } };
    const lif = l.lif - 1;
    return { leikur: { ...l, lif, rong: l.rong + 1, stada: lif <= 0 ? "buid" : "spilar" }, domur: { teg: "rangt", vantar } };
  }
  const perla = erPerla(svor, p);
  const reitir = l.reitir.slice();
  reitir[reitur] = { p: k, nr: reitir.filter(Boolean).length + 1, perla };
  const nyjarLinur = LINUR.flatMap((lina, i) => (!l.linur.includes(i) && lina.every((r) => reitir[r]) ? [i] : []));
  return {
    leikur: { ...l, reitir, linur: [...l.linur, ...nyjarLinur], lif: l.lif + (nyjarLinur.length ? 1 : 0), stada: reitir.every(Boolean) ? "fullt" : "spilar" },
    domur: { teg: "rett", perla, nyjarLinur },
  };
}

/** Upphafsstafir og fæðingarár þekktasta ónotaða svarsins. Kostar eitt líf. */
export function visbending(g: Gogn, l: Leikur, reitur: number, svor: readonly number[]): Leikur {
  if (l.lif < 2 || l.vis[reitur]) return l;
  const notadir = new Set(l.reitir.map((r) => r?.p));
  const p = svor.find((i) => !notadir.has(lykill(g.leikmenn[i])));
  if (p === undefined) return l;
  const m = g.leikmenn[p];
  const stafir = m.nafn.split(/\s+/).map((o) => `${o[0]}.`).join(" ");
  return { ...l, lif: l.lif - 1, vis: { ...l.vis, [reitur]: m.born ? `${stafir} fæddur ${m.born}` : stafir } };
}

// ── það sem safnast upp ───────────────────────────────────────────────

export interface Safn {
  /** Fyllt spjöld alls, dagleg og endalaus. */
  full: number;
  /** Dagar þar sem að minnsta kosti eitt dagsspjald fylltist. */
  dagar: number[];
  /** Allir leikmenn sem hafa verið límdir inn. Gildið er 1 fyrir glansmiða. */
  midar: Record<string, 0 | 1>;
  /** Flest spjöld í einni endalausri lotu. */
  met: Partial<Record<Level, number>>;
}
export const TOMT_SAFN: Safn = { full: 0, dagar: [], midar: {}, met: {} };

/** Dagar í röð sem enda í dag eða í gær. */
export function dagarIRod(dagar: readonly number[], idag: number): number {
  const s = new Set(dagar);
  let d = s.has(idag) ? idag : idag - 1;
  let n = 0;
  while (s.has(d)) { n++; d--; }
  return n;
}

export function deilitexti(l: Leikur, haus: string, slod: string): string {
  const tafla = [0, 3, 6].map((r) => l.reitir.slice(r, r + 3).map((x) => (x ? (x.perla ? "✨" : "🟩") : "⬜")).join("")).join("\n");
  const n = l.reitir.filter(Boolean).length;
  return `${haus}\n${tafla}\n${n}/9 límmiðar, ${l.rong === 0 ? "ekkert rangt" : l.rong === 1 ? "1 rangt" : `${l.rong} röng`}\n${slod}`;
}
