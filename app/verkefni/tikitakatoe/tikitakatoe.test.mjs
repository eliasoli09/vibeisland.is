import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { LEVELS, einfalda, leita, lesaGogn, leysanlegt, lykill, reitaskilyrdi, slembi, smidaSpjald, svorIReit } from "./lib/spjald.ts";
import { dagarIRod, dagnumer, deilitexti, FYRSTI_DAGUR, giska, nyrLeikur, thrautnumer, visbending } from "./lib/leikur.ts";

const mappa = new URL("../../../public/projects/tikitakatoe/", import.meta.url);
const g = lesaGogn(JSON.parse(readFileSync(new URL("leikmenn.json", mappa), "utf8")));
const spjold = JSON.parse(readFileSync(new URL("spjold.json", mappa), "utf8"));
const lesaSpjald = (t) => { const [r, d] = t.split("|"); return { radir: r.split(","), dalkar: d.split(",") }; };
const finna = (nafn, born) => { const i = g.leikmenn.findIndex((p) => p.nafn === nafn && (!born || p.born === born)); assert.notEqual(i, -1, `${nafn} vantar`); return i; };
const stenst = (nafn, id, born) => { const p = g.leikmenn[finna(nafn, born)], k = g.nr.get(id); return p.ja.has(k) || p.kannski.has(k); };

test("þekktir ferlar standast, í báðar áttir", () => {
  for (const [nafn, ids] of [
    ["Eiður Smári Guðjohnsen", ["chelsea", "barca", "valur", "kr", "l-island", "cl", "mourinho", "pep", "eredivisie", "pl", "allardyce", "lars"]],
    ["Gylfi Þór Sigurðsson", ["spurs", "everton", "reading", "valur", "l-island", "danmork", "heimirh", "em2016", "hm2018"]],
    ["Lionel Messi", ["barca", "psg", "mls", "l-argentina", "hm", "gull", "pep"]],
    ["Cristiano Ronaldo", ["manutd", "real", "juventus", "l-portugal", "ferguson", "mourinho", "sadi"]],
  ]) for (const id of ids) assert.ok(stenst(nafn, id), `${nafn} ætti að standast ${id}`);
  assert.ok(!stenst("Lionel Messi", "real"));
  assert.ok(!stenst("Eiður Smári Guðjohnsen", "fh"));
  assert.ok(!stenst("Cristiano Ronaldo", "barca"));
});

test("hvert dagsspjald er 3x3, leysanlegt og ekkert endurtekið innan stigs", () => {
  for (const { id } of LEVELS) {
    assert.ok(spjold[id].length >= 365, `${id}: ${spjold[id].length} spjöld`);
    assert.equal(new Set(spjold[id]).size, spjold[id].length);
    for (const t of spjold[id]) {
      const s = lesaSpjald(t);
      assert.equal(new Set([...s.radir, ...s.dalkar]).size, 6, t);
      assert.ok(leysanlegt(Array.from({ length: 9 }, (_, r) => svorIReit(g, ...reitaskilyrdi(s, r)))), t);
    }
  }
});

test("létt er léttara en erfitt", () => {
  const midgildi = (id) => { const n = spjold[id].flatMap((t) => Array.from({ length: 9 }, (_, r) => svorIReit(g, ...reitaskilyrdi(lesaSpjald(t), r)).length)).sort((a, b) => a - b); return n[n.length >> 1]; };
  assert.ok(midgildi("easy") > midgildi("medium") && midgildi("medium") > midgildi("hard"));
});

test("endalaus leikur smíðar gild spjöld á öllum stigum", () => {
  for (const { id } of LEVELS) for (let i = 0; i < 5; i++) assert.equal(smidaSpjald(g, id, slembi(i)).radir.length, 3);
});

test("fylla spjald: þrír í röð gefa aukalíf, sami maður telur einu sinni, rangt kostar líf", () => {
  const spjald = lesaSpjald(spjold.easy[0]);
  let l = nyrLeikur(spjald, "easy", 6);
  const svor = Array.from({ length: 9 }, (_, r) => svorIReit(g, ...reitaskilyrdi(spjald, r)));
  const rangur = g.leikmenn.findIndex((p) => !p.adeinsKsi && ![0].some((r) => reitaskilyrdi(spjald, r).every((id) => p.ja.has(g.nr.get(id)) || p.kannski.has(g.nr.get(id)))));
  let d = giska(g, l, 0, rangur, svor[0]);
  assert.equal(d.domur.teg, "rangt"); assert.equal(d.leikur.lif, 5); l = d.leikur;
  // Reitirnir eru fylltir þrengstu fyrst svo valið læsist ekki.
  const notadir = new Set();
  for (const r of [...svor.keys()].sort((a, b) => svor[a].length - svor[b].length)) {
    const p = svor[r].findLast((i) => !notadir.has(i)); notadir.add(p);
    const fyrir = l.lif; d = giska(g, l, r, p, svor[r]);
    assert.equal(d.domur.teg, "rett");
    assert.equal(d.leikur.lif, fyrir + (d.domur.nyjarLinur.length ? 1 : 0));
    l = d.leikur;
    if (l.stada === "spilar") { const r2 = l.reitir.indexOf(null); assert.equal(giska(g, l, r2, p, svor[r2]).domur.teg, "notadur"); }
  }
  assert.equal(l.stada, "fullt"); assert.equal(l.linur.length, 8);
  assert.match(deilitexti(l, "x", "y"), /9\/9 límmiðar, 1 rangt/);
});

test("lífin klárast og leikurinn endar", () => {
  const spjald = lesaSpjald(spjold.hard[0]); const svor = svorIReit(g, ...reitaskilyrdi(spjald, 0));
  let l = nyrLeikur(spjald, "hard", 1);
  l = giska(g, l, 0, finna("Lionel Messi"), svor).leikur;
  assert.equal(l.stada, "buid");
});

test("vísbending kostar líf en aldrei það síðasta", () => {
  const spjald = lesaSpjald(spjold.easy[0]); const svor = svorIReit(g, ...reitaskilyrdi(spjald, 0));
  const l = visbending(g, nyrLeikur(spjald, "easy", 2), 0, svor);
  assert.equal(l.lif, 1); assert.ok(l.vis[0]);
  assert.equal(visbending(g, l, 1, svor), l);
});

test("leitin ræður við íslenska stafi og sleppt millinöfn", () => {
  assert.equal(einfalda("Þórður Æ. Øðinsson"), "thordur ae odinsson");
  assert.equal(g.leikmenn[leita(g, "gylfi sig")[0]].nafn, "Gylfi Þór Sigurðsson");
  assert.equal(g.leikmenn[leita(g, "eidur gud")[0]].nafn, "Eiður Smári Guðjohnsen");
  assert.deepEqual(leita(g, "a"), []);
});

test("dagurinn skiptir á miðnætti UTC og röðin telur til dagsins í gær", () => {
  assert.equal(dagnumer(new Date("2026-12-16T23:59:59Z")), FYRSTI_DAGUR);
  assert.equal(thrautnumer(dagnumer(new Date("2026-12-17T00:00:00Z"))), 2);
  assert.equal(dagarIRod([5, 6, 7], 8), 3); assert.equal(dagarIRod([5, 6, 7], 9), 0); assert.equal(dagarIRod([7, 8], 8), 2);
});

test("leikmenn hafa einkvæman lykil að mestu og verkefnið er skráð", () => {
  assert.ok(g.eftirLykli.size / g.leikmenn.length > 0.995);
  assert.ok(lykill(g.leikmenn[0]).includes("|"));
  assert.match(readFileSync(new URL("../projects.ts", import.meta.url), "utf8"), /slug: "tikitakatoe"/);
  assert.ok(existsSync(new URL("preview.png", mappa)), "forsíðumynd vantar");
});
