import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("there is no front page and the domain root opens the projects", () => {
  assert.equal(existsSync(new URL("./page.tsx", import.meta.url)), false);
  assert.match(read("../next.config.ts"), /source: "\/", destination: "\/verkefni"/);
});

test("no page links to the removed front page", () => {
  for (const path of ["./verkefni/page.tsx", "./apply/page.tsx", "./partner/page.tsx", "./guide-content.tsx"]) {
    assert.doesNotMatch(read(path), /href="\/"/, path);
  }
});
