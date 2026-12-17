/**
 * Dagsspjöldin, smíðuð fyrir fram svo þau breytist ekki þótt leikmannagrunnurinn sé uppfærður.
 * Keyrsla: node scripts/tikitakatoe/spjold.mts [fjöldi daga]
 */
import { readFileSync, writeFileSync } from "node:fs";
// @ts-expect-error: node keyrir skrána beint og þarf .ts-endinguna
import { LEVELS, lesaGogn, leysanlegt, reitaskilyrdi, slembi, smidaSpjald, svorIReit, type Level, type Spjald } from "../../app/verkefni/tikitakatoe/lib/spjald.ts";

const MAPPA = new URL("../../public/projects/tikitakatoe/", import.meta.url);
const DAGAR = Number(process.argv[2] ?? 400);
const g = lesaGogn(JSON.parse(readFileSync(new URL("leikmenn.json", MAPPA), "utf8")));

/** Fyrsta erfiða spjaldið er sett saman úr dæmunum sem leikurinn varð til úr. */
const FYRST: Partial<Record<Level, Spjald>> = {
  hard: { radir: ["fh", "lengja", "heimirh"], dalkar: ["noregur", "erlendis", "eredivisie"] },
};

const ut = {} as Record<Level, string[]>;
for (const { id: level } of LEVELS) {
  const t0 = performance.now();
  const rnd = slembi({ easy: 1101, medium: 2202, hard: 3303 }[level]);
  const spjold: Spjald[] = [], sed = new Set<string>(), notkun = new Map<string, number>();
  const fyrst = FYRST[level];
  if (fyrst) spjold.push(fyrst);
  while (spjold.length < DAGAR) {
    const sidustu = new Set(spjold.slice(-2).flatMap((s) => [...s.radir, ...s.dalkar]));
    const s = smidaSpjald(g, level, rnd, sidustu, (id) => 1 / (1 + (notkun.get(id) ?? 0) / 12) ** 2);
    const k = [...s.radir, ...s.dalkar].sort().join();
    if (sed.has(k)) continue;
    sed.add(k); spjold.push(s);
    for (const id of [...s.radir, ...s.dalkar]) notkun.set(id, (notkun.get(id) ?? 0) + 1);
  }
  // fyrsta létta spjaldið á að vera blandað, ekki alerlent
  if (level === "easy") {
    const i = spjold.findIndex((s) => [...s.radir, ...s.dalkar].filter((id) => g.skilyrdi[g.nr.get(id)!].isl).length === 2);
    spjold.unshift(...spjold.splice(i, 1));
  }
  ut[level] = spjold.map((s) => `${s.radir.join()}|${s.dalkar.join()}`);
  const n = spjold.flatMap((s) => Array.from({ length: 9 }, (_, r) => svorIReit(g, ...reitaskilyrdi(s, r)).length)).sort((a, b) => a - b);
  console.log(`\n${level}: ${((performance.now() - t0) / DAGAR).toFixed(0)} ms á spjald, svör í reit: minnst ${n[0]}, miðgildi ${n[n.length >> 1]}, mest ${n.at(-1)}`);
  console.log([...notkun].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(", "));
  for (const s of spjold.slice(0, 3)) {
    console.log(`  ${s.radir.join(" / ")}  x  ${s.dalkar.join(" / ")}`, leysanlegt(Array.from({ length: 9 }, (_, r) => svorIReit(g, ...reitaskilyrdi(s, r)))) ? "" : "ÓLEYSANLEGT");
    for (let r = 0; r < 9; r++) { const v = svorIReit(g, ...reitaskilyrdi(s, r)); console.log(`    ${reitaskilyrdi(s, r).join("+")} (${v.length}): ${v.slice(0, 4).map((i) => g.leikmenn[i].nafn).join(", ")}`); }
  }
}
writeFileSync(new URL("spjold.json", MAPPA), JSON.stringify(ut));
