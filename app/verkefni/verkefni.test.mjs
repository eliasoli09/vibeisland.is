import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";

const here = import.meta.url;
const fileUrl = (path) => new URL(path, here);
const readIfPresent = (path) => {
  const url = fileUrl(path);
  return existsSync(url) ? readFileSync(url, "utf8") : "";
};

const projectsSource = readIfPresent("./projects.ts");
const indexSource = readIfPresent("./page.tsx");
const detailSource = readIfPresent("./vallaeyjar/page.tsx");
const viewerSource = readIfPresent("./vallaeyjar/vallaeyjar-viewer.tsx");
const staticViewerUrl = fileUrl("../../public/projects/vallaeyjar/viewer.html");
const staticViewerSource = existsSync(staticViewerUrl)
  ? readFileSync(staticViewerUrl, "utf8")
  : "";

test("projects are defined in one reusable data source", () => {
  assert.match(projectsSource, /export type Project/);
  assert.match(projectsSource, /export const projects/);
  assert.match(projectsSource, /export function getProjectBySlug/);
  assert.match(projectsSource, /title: "Vallaeyjar"/);
  assert.match(projectsSource, /href: "\/verkefni\/vallaeyjar"/);
  assert.match(projectsSource, /viewerPath: "\/projects\/vallaeyjar\/viewer\.html"/);
});

test("projects index renders reusable cards for Vallaeyjar", () => {
  assert.match(indexSource, /projects\.map/);
  assert.match(indexSource, />Verkefni</);
  assert.match(indexSource, /Opna verkefni/);
  assert.match(indexSource, /href=\{project\.href\}/);
});

test("Vallaeyjar detail page explains local stadium sharing", () => {
  assert.match(detailSource, /Til baka í verkefni/);
  assert.match(detailSource, /<VallaeyjarViewer/);
  assert.match(detailSource, /\.stadium/);
  assert.match(detailSource, /vafra/);
  assert.match(detailSource, /aðgengileg öllum/);
  assert.match(detailSource, /Eyjur sem þú bætir við vistast aðeins í þínum vafra/);
});

test("viewer iframe preserves required capabilities and stops on unmount", () => {
  assert.match(viewerSource, /src=\{viewerPath\}/);
  assert.match(viewerSource, /allowFullScreen/);
  assert.match(viewerSource, /clipboard-read; clipboard-write; fullscreen/);
  assert.match(viewerSource, /title="Vallaeyjar - gagnvirkur þrívíddarskoðari"/);
  assert.match(viewerSource, /frame\.src = "about:blank"/);
  assert.doesNotMatch(viewerSource, /sandbox=/);
});

test("static viewer keeps the complete Vallaeyjar feature set", () => {
  assert.ok(existsSync(staticViewerUrl), "expected the static viewer to exist");
  assert.match(staticViewerSource, /Kaplakriki/);
  assert.match(staticViewerSource, /Auðar/);
  assert.match(staticViewerSource, /data-view="top"/);
  assert.match(staticViewerSource, /data-view="main"/);
  assert.match(staticViewerSource, /id="tour-button"/);
  assert.match(staticViewerSource, /id="drone-button"/);
  assert.match(staticViewerSource, /id="stadium-file"/);
  assert.match(staticViewerSource, /id="export-island"/);
  assert.match(staticViewerSource, /id="copy-prompt"/);
  assert.match(staticViewerSource, /id="fullscreen"/);
  assert.match(staticViewerSource, /indexedDB/);
  assert.match(staticViewerSource, /id="quality"/);
});

const pongDetailSource = readIfPresent("./pixel-pong/page.tsx");
const embedSource = readIfPresent("./project-embed.tsx");
const playSource = readIfPresent("./project-play.tsx");
const staticPongUrl = fileUrl("../../public/projects/pixel-pong/game.html");
const staticPongSource = existsSync(staticPongUrl) ? readFileSync(staticPongUrl, "utf8") : "";

test("Pixel Pong is registered as the second project", () => {
  assert.match(projectsSource, /title: "Pixel Pong"/);
  assert.match(projectsSource, /href: "\/verkefni\/pixel-pong"/);
  assert.match(projectsSource, /viewerPath: "\/projects\/pixel-pong\/game\.html"/);
  assert.match(projectsSource, /preview: "\/projects\/pixel-pong\/preview\.png"/);
  assert.ok(existsSync(fileUrl("../../public/projects/pixel-pong/preview.png")), "expected a preview image");
});

test("project cards use per-project preview alt text", () => {
  assert.match(indexSource, /alt=\{project\.previewAlt\}/);
  assert.match(projectsSource, /previewAlt: string/);
});

test("Pixel Pong detail page embeds the game and explains controls", () => {
  assert.match(pongDetailSource, /Til baka í verkefni/);
  assert.match(pongDetailSource, /<ProjectEmbed/);
  assert.match(pongDetailSource, /músina/);
  assert.match(embedSource, /src=\{src\}/);
  assert.match(embedSource, /frame\.src = "about:blank"/);
  assert.doesNotMatch(embedSource, /sandbox=/);
});

test("Pixel Pong is playable directly on the projects index", () => {
  assert.match(projectsSource, /playInline\?: boolean/);
  assert.match(projectsSource, /slug: "pixel-pong",[\s\S]*playInline: true/);
  assert.match(indexSource, /project\.playInline \?/);
  assert.match(indexSource, /<ProjectPlay/);
  assert.match(playSource, /<ProjectEmbed/);
  assert.match(playSource, /loading="lazy"/);
  assert.match(indexSource, /<Image/);
});

test("static Pixel Pong game is a complete document with both fighters", () => {
  assert.ok(existsSync(staticPongUrl), "expected the static game to exist");
  assert.match(staticPongSource, /^<!DOCTYPE html>/);
  assert.match(staticPongSource, /three\.js\/r128\/three\.min\.js/);
  assert.match(staticPongSource, /name: 'CLAUDE'/);
  assert.match(staticPongSource, /name: 'CODEX'/);
  assert.match(staticPongSource, /id="btnStart"/);
  assert.match(staticPongSource, /\[hidden\] \{ display: none !important; \}/);
  assert.match(staticPongSource, /WIN = 7/);
});

test("Pixel Pong has timed spin shots, streaks and power-ups", () => {
  assert.match(staticPongSource, /const SPIN = \{/);
  assert.match(staticPongSource, /function tapSpin\(\)/);
  assert.match(staticPongSource, /function integrate\(s, dt\)/);
  assert.match(staticPongSource, /'BIG PADDLE'/);
  assert.match(staticPongSource, /'SLOW-MO'/);
  assert.match(staticPongSource, /id="spinPips"/);
  assert.match(staticPongSource, /window\.__pong = \{/);
  assert.match(pongDetailSource, /snúning/);
});

test("Pixel Pong has five fighters, new boosts, table pins and slime", () => {
  for (const name of ["CLAUDE", "CODEX", "MUSE", "GROK", "CLAWD"]) {
    assert.match(staticPongSource, new RegExp(`name: '${name}'`));
  }
  assert.match(staticPongSource, /id="rosterYou"/);
  assert.match(staticPongSource, /id="rosterAi"/);
  assert.match(staticPongSource, /'TRIPLE BALL'/);
  assert.match(staticPongSource, /'FIREBALL'/);
  assert.match(staticPongSource, /function growPins\(\)/);
  assert.match(staticPongSource, /function slimeOn\(/);
  assert.match(staticPongSource, /id="slimeScreen"/);
  assert.match(projectsSource, /Muse, Grok og Clawd/);
});

test("Pixel Pong works on phones", () => {
  // phones get a preview + SPILA button that opens the full-screen game page (no inline scroll trap)
  assert.match(playSource, /pointer: coarse/);
  assert.match(playSource, /data-play=\{slug\}/);
  assert.match(playSource, /Spila/);
  // the game itself: touch drag, a SPIN button and a menu that never gets cut off
  assert.match(staticPongSource, /id="spinBtn"/);
  assert.match(staticPongSource, /class="h-touch"/);
  assert.match(staticPongSource, /\.overlay > \.panel \{ margin: auto; \}/);
  assert.match(staticPongSource, /function fitsView\(cam\)/);
});

test("Pixel Pong can be played online", () => {
  // the game: QR + link invites, a host-run match over Supabase Realtime / WebRTC
  assert.match(staticPongSource, /id="btnOnline"/);
  assert.match(staticPongSource, /function netHost\(\)/);
  assert.match(staticPongSource, /function netJoin\(code\)/);
  assert.match(staticPongSource, /RTCPeerConnection/);
  assert.match(staticPongSource, /sb_publishable_/);
  // the page passes an invite's room code on to the game and escapes in-app browsers
  assert.match(pongDetailSource, /\?join=\$\{code\}/);
  assert.match(pongDetailSource, /<OpenInBrowser \/>/);
  const escape = readIfPresent("./pixel-pong/open-in-browser.tsx");
  assert.match(escape, /intent:\/\//);
  assert.match(escape, /x-safari-https:\/\//);
});

test("Pixel Pong has an Air Hockey mode", () => {
  assert.match(staticPongSource, /data-mode="hockey"/);
  assert.match(staticPongSource, /function hkStep\(dt\)/);
  assert.match(staticPongSource, /function hkIntegrate\(p, dt\)/);
  assert.match(staticPongSource, /'TRIPLE PUCK'/);
  assert.match(staticPongSource, /'WIDE GOAL'/);
  // goals grow with every centre-line crossing and a shot clock hands the puck over
  assert.match(staticPongSource, /id="shotClock"/);
  assert.match(staticPongSource, /const clockFor = /);
  assert.match(staticPongSource, /hkResetServe\(true\)/);
  assert.doesNotMatch(staticPongSource, /function hkGrowPins/);
  assert.match(projectsSource, /lofthokkí/);
  assert.match(pongDetailSource, /lofthokkí/);
});

test("Pixel Pong has a 9-hole mini golf mode", () => {
  assert.match(staticPongSource, /data-mode="golf"/);
  assert.match(staticPongSource, /function gfStepBall\(h, b, t, dt, stats\)/);
  for (const hole of ["DOGLEG", "WINDMILL", "LOOP", "CLOWN", "PINBALL", "GATES", "VOLCANO", "BRIDGE", "ROBOT"]) assert.match(staticPongSource, new RegExp(`name: '${hole}'`));
  assert.match(staticPongSource, /id="overCard"/);
  assert.match(staticPongSource, /golf: 'MINI GOLF'/); // online too
  assert.match(staticPongSource, /function gfApplySnap\(s\)/);
  assert.match(projectsSource, /mínígolf/);
  assert.match(pongDetailSource, /mínígolf/);
});

test("Pixel Pong AIs trash talk", () => {
  assert.match(staticPongSource, /id="bubbles"/);
  assert.match(staticPongSource, /Þetta verður svo EZ😭/);
  assert.match(staticPongSource, /Just stick to roblox lil bro🤏/);
  assert.match(staticPongSource, /function trashTalk\(winSide\)/);
});

test("Pixel Pong has 2 v 2 teams", () => {
  assert.match(staticPongSource, /data-duo="1"/);
  assert.match(staticPongSource, /function setDuo\(on\)/);
  assert.match(staticPongSource, /const nearRig2 = /);
  assert.match(staticPongSource, /K_POINT: /); // Volleyball speeds up as the match goes on
  assert.match(projectsSource, /tveir á móti tveimur/);
  assert.match(pongDetailSource, /tveir á móti tveimur/);
});

test("Pixel Pong has a Volleyball mode", () => {
  assert.match(staticPongSource, /data-mode="volley"/);
  assert.match(staticPongSource, /function vbStep\(dt\)/);
  assert.match(staticPongSource, /function vbIntegrate\(b, dt\)/);
  assert.match(staticPongSource, /id="hintVolley"/);
  // tap to spike (the SPIN button becomes SPIKE on phones) and a landing marker
  assert.match(staticPongSource, /'SPIKE' : 'SPIN'/);
  assert.match(staticPongSource, /const landRing = /);
  assert.match(projectsSource, /blak/);
  assert.match(pongDetailSource, /blak/);
});

const auroraDetailSource = readIfPresent("./nordurljos/page.tsx");
const staticAuroraUrl = fileUrl("../../public/projects/nordurljos/app.html");
const staticAuroraSource = existsSync(staticAuroraUrl) ? readFileSync(staticAuroraUrl, "utf8") : "";

test("Norðurljós is registered as the third project", () => {
  assert.match(projectsSource, /number: "03",\s*slug: "nordurljos"/);
  assert.match(projectsSource, /title: "Norðurljós"/);
  assert.match(projectsSource, /href: "\/verkefni\/nordurljos"/);
  assert.match(projectsSource, /viewerPath: "\/projects\/nordurljos\/app\.html"/);
  assert.match(projectsSource, /preview: "\/projects\/nordurljos\/preview\.png"/);
  assert.ok(existsSync(fileUrl("../../public/projects/nordurljos/preview.png")), "expected a preview image");
});

test("Norðurljós detail page embeds the app", () => {
  assert.match(auroraDetailSource, /Til baka í verkefni/);
  assert.match(auroraDetailSource, /<ProjectEmbed src=\{project\.viewerPath\}/);
});

test("static Norðurljós app is a complete document with all its scripts", () => {
  assert.ok(existsSync(staticAuroraUrl), "expected the static app to exist");
  assert.match(staticAuroraSource, /^<!doctype html>/i);
  assert.match(staticAuroraSource, /<meta name="viewport"/);
  for (const script of ["data/cgm.js", "data/land.js", "data/iceland.js", "js/gl.js", "js/astro.js", "js/sky.js", "js/sun.js", "js/magneto.js", "js/atmos.js", "js/globe.js", "js/iceland.js", "js/app.js"]) {
    assert.match(staticAuroraSource, new RegExp(`src="${script}"`));
    assert.ok(existsSync(fileUrl(`../../public/projects/nordurljos/${script}`)), `expected ${script}`);
  }
});

const xiPageSource = readIfPresent("./byrjunarlid/page.tsx");
const xiGameSource = readIfPresent("./byrjunarlid/game/XiGame.tsx");
const xiMatchesUrl = fileUrl("./byrjunarlid/lib/matches/");

test("Byrjunarliðið is registered as the fifth project", () => {
  assert.match(projectsSource, /number: "05",\s*slug: "byrjunarlid"/);
  assert.match(projectsSource, /href: "\/verkefni\/byrjunarlid"/);
  assert.ok(existsSync(fileUrl("../../public/projects/byrjunarlid/preview.png")), "expected a preview image");
  assert.match(xiPageSource, /Til baka í verkefni/);
  assert.match(xiPageSource, /<XiGame \/>/);
});

test("Byrjunarliðið shares links to this site, not the old one", () => {
  assert.match(xiGameSource, /https:\/\/www\.vibeisland\.is\/verkefni\/byrjunarlid/);
  assert.doesNotMatch(xiGameSource, /vercel\.app|@\/lib/);
});

test("every Byrjunarliðið match is listed and has two full elevens", () => {
  const index = readFileSync(new URL("index.ts", xiMatchesUrl), "utf8");
  const files = readdirSync(xiMatchesUrl).filter((name) => name.endsWith(".json"));
  assert.equal(files.length, 69);
  for (const file of files) {
    assert.ok(index.includes(`'./${file}'`), `${file} is missing from index.ts`);
    const match = JSON.parse(readFileSync(new URL(file, xiMatchesUrl), "utf8"));
    for (const side of ["home", "away"]) {
      const numbers = new Set(match[side].players.map((p) => p.number));
      assert.equal(numbers.size, 11, `${file} ${side}`);
      for (const p of match[side].players) assert.match(p.word, /^[A-ZÞÐÆÖ]+$/, `${file} ${p.name}`);
    }
  }
});

const volvaPageSource = readIfPresent("./boltavolvan/page.tsx");
const volvaUrl = (file) => fileUrl(`../../public/projects/boltavolvan/${file}`);

test("Boltavölvan is registered and complete", () => {
  assert.match(projectsSource, /slug: "boltavolvan",\s*title: "Boltavölvan"/);
  assert.match(volvaPageSource, /Til baka í verkefni/);
  assert.match(volvaPageSource, /<ProjectEmbed src=\{project\.viewerPath\}/);
  for (const file of ["index.html", "still.css", "vel.js", "peysa.js", "leikur.js", "gogn.json", "tolur.json", "preview.png", "letur/Caprasimo-latin.woff2", "letur/SchibstedGrotesk-latin.woff2"]) {
    assert.ok(existsSync(volvaUrl(file)), `expected ${file}`);
  }
});

test("Boltavölvan remembers a mode tapped before its script has loaded", () => {
  assert.match(readFileSync(volvaUrl("index.html"), "utf8"), /window\.__snemma = b\.dataset\.hamur/);
  assert.match(readFileSync(volvaUrl("leikur.js"), "utf8"), /if \(window\.__snemma\) hefja\(window\.__snemma\)/);
});

test("Boltavölvan finds its answers within the published number of questions", async () => {
  await import(volvaUrl("vel.js"));
  const data = JSON.parse(readFileSync(volvaUrl("gogn.json"), "utf8"));
  const stats = JSON.parse(readFileSync(volvaUrl("tolur.json"), "utf8"));
  const { Vel, FRAE } = globalThis.Volva;
  for (const [mode, ranges, step] of [["leikmadur", stats.hl, 97], ["mark", stats.hg, 1201]]) {
    const engine = new Vel(data, mode);
    assert.equal(engine.N, stats[mode].fjoldi);
    for (let i = 0; i < engine.N; i += step) {
      const state = engine.nyr(i % FRAE);
      for (;;) {
        const next = engine.naest(state);
        if (next.gisk === i) break;
        assert.ok(!next.tomt && state.gisk < stats[mode].maxgisk, `${mode} ${i} was not found`);
        if (next.q) engine.svara(state, next.q, engine.satt(next.q, i));
        else engine.rangt(state, next.gisk);
      }
      const [low, high] = [ranges.charCodeAt(2 * i) - 48, ranges.charCodeAt(2 * i + 1) - 48];
      assert.ok(state.n >= low && state.n <= high, `${mode} ${i}: ${state.n} is outside ${low}-${high}`);
      assert.ok(low >= stats[mode].min && high <= stats[mode].max);
    }
  }
});

const skiPageSource = readIfPresent("./skidaleikur/page.tsx");
const skiViewerSource = readIfPresent("./skidaleikur/skidaleikur-viewer.tsx");
const skiUrl = (file) => fileUrl(`../../public/projects/skidaleikur/${file}`);

test("Ísland Skíðaleikur is registered as the ninth project", () => {
  assert.match(projectsSource, /number: "09",\s*slug: "skidaleikur",\s*title: "Ísland Skíðaleikur — Hlíðarfjall & Bláfjöll"/);
  assert.match(projectsSource, /href: "\/verkefni\/skidaleikur"/);
  assert.match(projectsSource, /viewerPath: "\/projects\/skidaleikur\/index\.html"/);
  assert.match(skiPageSource, /Til baka í verkefni/);
  assert.match(skiPageSource, /<SkidaleikurViewer src=\{project\.viewerPath\}/);
});

test("Ísland Skíðaleikur can use full screen, gamepads and the keyboard without trapping focus", () => {
  assert.match(skiViewerSource, /allow="fullscreen; gamepad; autoplay"/);
  assert.match(skiViewerSource, /requestFullscreen\(\)/);
  assert.match(skiViewerSource, /addEventListener\("keydown", releaseTab, true\)/);
  assert.match(skiViewerSource, /frame\.src = "about:blank"/);
});

test("static Ísland Skíðaleikur build is complete and uses relative paths", () => {
  const html = readFileSync(skiUrl("index.html"), "utf8");
  const assets = [...html.matchAll(/(?:src|href)="(\.?\/[^"]+)"/g)].map((match) => match[1]);
  assert.ok(assets.length >= 2, "expected a script and a stylesheet");
  for (const asset of assets) {
    assert.ok(asset.startsWith("./"), `${asset} must be relative`);
    assert.ok(existsSync(skiUrl(asset)), `expected ${asset}`);
  }
  for (const file of ["data/resorts.json", "models/skier.glb", "preview.png"]) {
    assert.ok(existsSync(skiUrl(file)), `expected ${file}`);
  }
});

const smaraPageSource = readIfPresent("./smaralind/page.tsx");
const smaraViewerSource = readIfPresent("./smaralind/smaralind-viewer.tsx");
const smaraUrl = (file) => fileUrl(`../../public/projects/smaralind/${file}`);

test("Smáralind 3D: Jólaskotleikur is registered as the tenth project", () => {
  assert.match(projectsSource, /number: "10",\s*slug: "smaralind",\s*title: "Smáralind 3D: Jólaskotleikur"/);
  assert.match(projectsSource, /href: "\/verkefni\/smaralind"/);
  assert.match(projectsSource, /viewerPath: "\/projects\/smaralind\/index\.html"/);
  assert.match(smaraPageSource, /Til baka í verkefni/);
  assert.match(smaraPageSource, /<SmaralindViewer src=\{project\.viewerPath\}/);
});

test("Smáralind can use full screen, gamepads, pointer lock, the microphone and the keyboard", () => {
  assert.match(smaraViewerSource, /allow="fullscreen; gamepad; autoplay; pointer-lock; microphone"/);
  assert.match(smaraViewerSource, /requestFullscreen\(\)/);
  assert.match(smaraViewerSource, /frame\.focus\(\{ preventScroll: true \}\)/);
  // Tab shows the scoreboard in this game, so the page must not swallow it.
  assert.doesNotMatch(smaraViewerSource, /stopImmediatePropagation/);
  assert.match(smaraViewerSource, /frame\.src = "about:blank"/);
});

test("static Smáralind build is complete and uses paths that work under /projects/smaralind/", () => {
  const html = readFileSync(smaraUrl("index.html"), "utf8");
  const assets = [...html.matchAll(/(?:src|href)="(\.?\/[^"]+)"/g)].map((match) => match[1]);
  assert.ok(assets.length >= 2, "expected a script and a stylesheet");
  for (const asset of assets) {
    assert.ok(asset.startsWith("./"), `${asset} must be relative`);
    assert.ok(existsSync(smaraUrl(asset)), `expected ${asset}`);
  }
  for (const file of ["data/mall_layout.json", "models/astra/metasport.glb", "logos/hagkaup.svg", "preview.png"]) {
    assert.ok(existsSync(smaraUrl(file)), `expected ${file}`);
  }
  const js = readdirSync(smaraUrl("assets")).filter((name) => name.endsWith(".js"));
  assert.ok(js.length >= 1);
  for (const name of js) {
    const code = readFileSync(smaraUrl(`assets/${name}`), "utf8");
    assert.doesNotMatch(code, /["'`]\/(models|logos|data|assets)\//, `${name} must not load files from the site root`);
  }
});
