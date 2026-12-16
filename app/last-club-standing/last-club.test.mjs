import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const clubs = read("./lib/clubs.ts");
const rows = [...clubs.matchAll(/^  \["([a-z-]+)", "([^"]+)", "([^"]+)", "([^"]+)", \{ base: /gm)];

test("all 92 clubs are there, once each, 20 + 24 + 24 + 24", () => {
  assert.equal(rows.length, 92);
  for (const column of [1, 2, 3]) assert.equal(new Set(rows.map((row) => row[column])).size, 92);
  const sizes = ["pl", "ch", "l1", "l2"].map((id) => clubs.split(`const ${id}: Row[] = [`)[1].split("\n];")[0].match(/^  \[/gm).length);
  assert.deepEqual(sizes, [20, 24, 24, 24]);
});

test("the poster shirts exist", () => {
  const poster = read("./opengraph-image.tsx").match(/const POSTER = \[([^\]]+)\]/)[1].match(/[a-z-]+/g);
  const ids = new Set(rows.map((row) => row[1]));
  for (const id of poster) assert.ok(ids.has(id), id);
});

test("the project is listed and the reminder covers every reveal", () => {
  assert.match(read("../verkefni/projects.ts"), /number: "07",\s*slug: "last-club-standing"/);
  assert.ok(existsSync(new URL("../../public/projects/last-club-standing/preview.png", import.meta.url)));
  const ics = read("../../public/projects/last-club-standing/reveal.ics");
  const at = (key) => ics.match(new RegExp(`${key}(\\d{4})(\\d\\d)(\\d\\d)T200000Z`)).slice(1).join("-");
  const nights = (Date.parse(at("UNTIL=")) - Date.parse(at("DTSTART:"))) / 86_400_000 + 1;
  assert.equal(nights, 92);
});

test("only the public key is in the browser bundle", () => {
  assert.match(read("./lib/api.ts"), /sb_publishable_/);
  assert.doesNotMatch(read("./lib/api.ts"), /service_role|sb_secret/);
});
