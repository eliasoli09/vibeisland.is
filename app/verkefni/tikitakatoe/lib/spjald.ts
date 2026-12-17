/** Gögnin og spjöldin: hver stenst hvaða skilyrði og hvaða 3x3 spjöld er hægt að leysa. */

export type Level = "easy" | "medium" | "hard";
export const LEVELS: readonly { id: Level; label: string; lif: number; lysing: string }[] = [
  { id: "easy", label: "Létt", lif: 6, lysing: "Þekkt lið og stjörnur. Sex líf." },
  { id: "medium", label: "Miðlungs", lif: 4, lysing: "Meira íslenskt og færri svör. Fjögur líf." },
  { id: "hard", label: "Erfitt", lif: 3, lysing: "Þjálfarar og þröng skilyrði. Þrjú líf." },
];
export const lifIByrjun = (level: Level) => LEVELS.find((l) => l.id === level)!.lif;

export type Munstur = "heil" | "rendur" | "thver" | "ermar" | "mid" | "helm" | "kross";
export interface Skilyrdi {
  id: string;
  kind: "felag" | "deild" | "land" | "landslid" | "thjalfari" | "titill" | "tala" | "stada";
  titill: string;
  /** Framhald af nafni leikmanns þegar gisk stenst ekki: "hefur ekki spilað með FH". */
  nei: string;
  tier: 1 | 2 | 3;
  isl: 0 | 1;
  treyja?: [Munstur, string, string];
  fani?: string;
  takn?: string;
}
export interface Leikmadur {
  nafn: string;
  born: number;
  fraegd: number;
  /** Staðfest skilyrði. */
  ja: Set<number>;
  /** Ferillinn skarast á jaðri: gisk er tekið gilt en nafnið er aldrei sýnt sem svar. */
  kannski: Set<number>;
  /** Aðeins þekktur úr leikskýrslum KSÍ, ferillinn þar fyrir utan er óþekktur. */
  adeinsKsi: boolean;
  leit: string[];
}
export interface Gogn {
  skilyrdi: Skilyrdi[];
  leikmenn: Leikmadur[];
  /** Svör við hverju skilyrði, þekktustu fyrst. */
  svor: number[][];
  nr: Map<string, number>;
  eftirLykli: Map<string, number>;
}
/** Þrjár raðir og þrír dálkar, sem auðkenni skilyrða. */
export interface Spjald { radir: string[]; dalkar: string[] }

export function einfalda(texti: string): string {
  return texti
    .toLowerCase()
    .replace(/ð/g, "d").replace(/þ/g, "th").replace(/æ/g, "ae").replace(/ø/g, "o")
    .replace(/ß/g, "ss").replace(/ł/g, "l").replace(/đ/g, "d").replace(/ı/g, "i")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

export const lykill = (p: { nafn: string; born: number }) => `${p.nafn}|${p.born}`;

export function lesaGogn(hratt: { skilyrdi: Skilyrdi[]; leikmenn: string[] }): Gogn {
  const tolur = (s: string | undefined) => (s ? s.split(".").map((x) => parseInt(x, 36)) : []);
  const svor: number[][] = hratt.skilyrdi.map(() => []);
  const eftirLykli = new Map<string, number>();
  const leikmenn = hratt.leikmenn.map((lina, i) => {
    const [nafn, born, fraegd, ja, kannski, ksi, alias] = lina.split("|");
    const p: Leikmadur = {
      nafn, born: Number(born || 0), fraegd: Number(fraegd || 0),
      ja: new Set(tolur(ja)), kannski: new Set(tolur(kannski)), adeinsKsi: ksi === "1",
      leit: einfalda(alias ? `${nafn} ${alias}` : nafn).split(" "),
    };
    for (const k of p.ja) svor[k].push(i);
    if (!eftirLykli.has(lykill(p))) eftirLykli.set(lykill(p), i);
    return p;
  });
  return { skilyrdi: hratt.skilyrdi, leikmenn, svor, nr: new Map(hratt.skilyrdi.map((s, i) => [s.id, i])), eftirLykli };
}

/** Öll staðfest svör í reit, þekktustu fyrst. */
export function svorIReit(g: Gogn, a: string, b: string): number[] {
  const x = g.nr.get(a), y = g.nr.get(b);
  if (x === undefined || y === undefined) return [];
  const [minni, staerra] = g.svor[x].length < g.svor[y].length ? [x, y] : [y, x];
  return g.svor[minni].filter((i) => g.leikmenn[i].ja.has(staerra));
}

export const reitaskilyrdi = (s: Spjald, reitur: number): [string, string] => [s.radir[Math.floor(reitur / 3)], s.dalkar[reitur % 3]];

// ── leit ──────────────────────────────────────────────────────────────

/** Nöfn þar sem hvert orð í leitinni er upphaf á orði í nafninu. Listinn er þegar í frægðarröð. */
export function leita(g: Gogn, texti: string, hamark = 7): number[] {
  const ord = einfalda(texti).split(" ").filter(Boolean);
  if (ord.join("").length < 2) return [];
  const ut: number[] = [];
  for (let i = 0; i < g.leikmenn.length && ut.length < hamark; i++) {
    const l = g.leikmenn[i].leit;
    if (ord.every((o) => l.some((n) => n.startsWith(o)))) ut.push(i);
  }
  return ut;
}

// ── spjaldasmiðurinn ──────────────────────────────────────────────────

/** Fræ → sama talnaruna alls staðar, svo allir fái sama spjald. */
export function slembi(frae: number): () => number {
  let a = frae >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Reglur { svor: number; thekktir: number; fraegd: number; tiers: Record<1 | 2 | 3, number>; isl: [number, number]; hamarkSvara: number }
/**
 * Hvað gerir spjald létt eða erfitt: hve mörg svör eru í hverjum reit, hve
 * margir þeirra eru þekktir, og hve snúin skilyrðin eru.
 */
export const REGLUR: Record<Level, Reglur> = {
  easy: { svor: 8, thekktir: 4, fraegd: 45, tiers: { 1: 1, 2: 0.12, 3: 0 }, isl: [1, 2], hamarkSvara: 100000 },
  medium: { svor: 5, thekktir: 2, fraegd: 34, tiers: { 1: 0.8, 2: 1, 3: 0.12 }, isl: [2, 3], hamarkSvara: 400 },
  hard: { svor: 2, thekktir: 1, fraegd: 24, tiers: { 1: 0.35, 2: 1, 3: 1 }, isl: [2, 4], hamarkSvara: 90 },
};

/** Annað skilyrðið má ekki segja nær allt um hitt (FH og Besta deildin). */
function ofSkylt(g: Gogn, a: number, b: number, n: number): boolean {
  return n > 0.6 * Math.min(g.svor[a].length, g.svor[b].length);
}

/** Níu ólíkir leikmenn verða að geta fyllt reitina (pörun í tvíhlutaneti). */
export function leysanlegt(svor: number[][]): boolean {
  const hja = new Map<number, number>();
  const finna = (r: number, sed: Set<number>): boolean => {
    for (const p of svor[r]) {
      if (sed.has(p)) continue;
      sed.add(p);
      const fyrir = hja.get(p);
      if (fyrir === undefined || finna(fyrir, sed)) { hja.set(p, r); return true; }
    }
    return false;
  };
  return svor.every((_, r) => finna(r, new Set()));
}

export function reiturIlagi(g: Gogn, level: Level, a: string, b: string): boolean {
  const r = REGLUR[level];
  const svor = svorIReit(g, a, b);
  if (svor.length < r.svor || svor.length > r.hamarkSvara) return false;
  if (ofSkylt(g, g.nr.get(a)!, g.nr.get(b)!, svor.length)) return false;
  return svor.filter((i) => g.leikmenn[i].fraegd >= r.fraegd).length >= r.thekktir;
}

/** Eitt gilt spjald. `fordast` er það sem nýlega var á borðinu og `slit` lækkar vægi þess sem oft hefur komið. */
export function smidaSpjald(g: Gogn, level: Level, tilviljun: () => number, fordast: ReadonlySet<string> = new Set(), slit: (id: string) => number = () => 1): Spjald {
  const r = REGLUR[level];
  const minni = new Map<string, boolean>();
  const ilagi = (a: string, b: string) => {
    const k = a < b ? `${a}+${b}` : `${b}+${a}`;
    let v = minni.get(k);
    if (v === undefined) { v = reiturIlagi(g, level, a, b); minni.set(k, v); }
    return v;
  };
  // Dregið er fyrst um flokk og svo skilyrði, annars yrðu landslið og félög allsráðandi.
  const flokkar = new Map<string, Skilyrdi[]>();
  for (const s of g.skilyrdi) if (r.tiers[s.tier] > 0) flokkar.set(s.kind, [...(flokkar.get(s.kind) ?? []), s]);
  const vaegi: Record<Skilyrdi["kind"], number> = { felag: 5, deild: 2, land: 2, landslid: 2, thjalfari: level === "easy" ? 1 : 2.5, titill: 1.6, tala: 0.5, stada: 0.25 };
  const velja = <T,>(l: T[], v: (x: T) => number): T => {
    let x = tilviljun() * l.reduce((n, y) => n + v(y), 0);
    for (const y of l) { x -= v(y); if (x <= 0) return y; }
    return l[l.length - 1];
  };
  const draga = () => velja(flokkar.get(velja([...flokkar.keys()], (k) => vaegi[k as Skilyrdi["kind"]]))!, (s) => r.tiers[s.tier] * slit(s.id));
  // Sum létt spjöld eru alveg erlend, annars kæmust stóru félögin varla að.
  const minnstIsl = level === "easy" && tilviljun() < 0.45 ? 0 : r.isl[0];

  for (let tilraun = 0; tilraun < 60000; tilraun++) {
    const slaka = tilraun > 20000;
    const valin: Skilyrdi[] = [];
    const radir: string[] = [], dalkar: string[] = [];
    // Ein röð og einn dálkur til skiptis, svo ónothæf pör falli snemma.
    for (let skref = 0, tok = 0; skref < 6 && tok < 90; tok++) {
      const s = draga();
      const [minn, hinn] = skref % 2 ? [dalkar, radir] : [radir, dalkar];
      if (valin.includes(s) || (!slaka && fordast.has(s.id))) continue;
      if (valin.filter((v) => v.kind === s.kind).length >= (s.kind === "felag" ? 3 : 2)) continue;
      if ((s.kind === "tala" || s.kind === "stada") && valin.some((v) => v.kind === "tala" || v.kind === "stada")) continue;
      if (valin.filter((v) => v.isl).length + s.isl > r.isl[1]) continue;
      if (!hinn.every((h) => ilagi(h, s.id))) continue;
      minn.push(s.id); valin.push(s); skref++;
    }
    if (valin.length < 6 || valin.filter((v) => v.isl).length < minnstIsl) continue;
    const spjald = { radir, dalkar };
    if (leysanlegt(Array.from({ length: 9 }, (_, i) => svorIReit(g, ...reitaskilyrdi(spjald, i)).slice(0, 40)))) return spjald;
  }
  throw new Error(`Ekkert spjald fannst á stiginu ${level}`);
}
