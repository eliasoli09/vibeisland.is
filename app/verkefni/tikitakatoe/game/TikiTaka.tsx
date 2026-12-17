"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Check, Lightbulb, Plus, Search, Share2, X } from "lucide-react";
import {
  LEVELS, einfalda, leita, lesaGogn, lifIByrjun, lykill, reitaskilyrdi, smidaSpjald, svorIReit,
  type Gogn, type Level, type Skilyrdi, type Spjald,
} from "../lib/spjald";
import {
  LINUR, TOMT_SAFN, dagarIRod, dagnumer, deilitexti, giska, nyrLeikur, thrautnumer, visbending,
  type Domur, type Leikur, type Limmidi, type Safn,
} from "../lib/leikur";
import { Takn } from "./Takn";
import { Treyja } from "./Treyja";
import s from "./TikiTaka.module.css";

const SLOD = "https://www.vibeisland.is/verkefni/tikitakatoe";
const GEYMSLA = "ttt1:";

type Hamur = "dagur" | "endalaust";
interface Vistad { leikur: Leikur; sida: number }

function lesa<T>(k: string): T | null {
  try { return JSON.parse(localStorage.getItem(GEYMSLA + k) ?? "null") as T | null; } catch { return null; }
}
function vista(k: string, v: unknown) {
  try { localStorage.setItem(GEYMSLA + k, JSON.stringify(v)); } catch { /* spilað án vistunar */ }
}

const erLevel = (x: unknown): x is Level => LEVELS.some((l) => l.id === x);
const an = (t: string) => t.replace(/­/g, "");
const snua = (texti: string) => {
  let h = 7;
  for (const c of texti) h = (h * 31 + c.charCodeAt(0)) % 997;
  return `${((h % 50) - 25) / 10}deg`;
};
const MANUDIR = ["janúar", "febrúar", "mars", "apríl", "maí", "júní", "júlí", "ágúst", "september", "október", "nóvember", "desember"];
const dagsetning = (dagur: number) => { const d = new Date(dagur * 86_400_000); return `${d.getUTCDate()}. ${MANUDIR[d.getUTCMonth()]}`; };

function lesaSpjald(t: string): Spjald {
  const [r, d] = t.split("|");
  return { radir: r.split(","), dalkar: d.split(",") };
}

/** Óskemmd vistun af sama spjaldi, annars null. */
function gilt(v: Vistad | null, g: Gogn, level: Level, spjald?: Spjald): Vistad | null {
  if (!v?.leikur || v.leikur.level !== level || v.leikur.reitir?.length !== 9) return null;
  const { radir, dalkar } = v.leikur.spjald;
  if (![...radir, ...dalkar].every((id) => g.nr.has(id))) return null;
  if (spjald && (radir.join() !== spjald.radir.join() || dalkar.join() !== spjald.dalkar.join())) return null;
  return v;
}

export function TikiTaka() {
  const [gogn, setGogn] = useState<{ g: Gogn; spjold: Record<Level, string[]> } | null>(null);
  const [bilun, setBilun] = useState(false);
  const [tilraun, setTilraun] = useState(0);

  useEffect(() => {
    let lifandi = true;
    const na = async (f: string) => {
      const r = await fetch(`/projects/tikitakatoe/${f}`);
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    };
    Promise.all([na("leikmenn.json"), na("spjold.json")]).then(
      ([l, spjold]) => { if (lifandi) setGogn({ g: lesaGogn(l), spjold }); },
      () => { if (lifandi) setBilun(true); },
    );
    return () => { lifandi = false; };
  }, [tilraun]);

  if (gogn) return <Bord g={gogn.g} spjold={gogn.spjold} />;
  return (
    <div className={`${s.sida} ${s.medium}`}>
      <div className={s.innra}>
        <h1 className={s.titill}>Tiki Taka Toe</h1>
        {bilun ? (
          <div className={s.hledsla}>
            <p>Leikmennirnir hlóðust ekki. Athugaðu netið og reyndu aftur.</p>
            <button className={s.adal} onClick={() => { setBilun(false); setTilraun(tilraun + 1); }}>Reyna aftur</button>
          </div>
        ) : <p className={s.hledsla} role="status">Opna albúmið…</p>}
      </div>
    </div>
  );
}

function Bord({ g, spjold }: { g: Gogn; spjold: Record<Level, string[]> }) {
  const [level, setLevel] = useState<Level>(() => { const l = lesa<string>("level"); return erLevel(l) ? l : "easy"; });
  const [hamur, setHamur] = useState<Hamur>("dagur");
  const [dagur, setDagur] = useState(() => dagnumer(new Date()));
  const [safn, setSafn] = useState<Safn>(() => ({ ...TOMT_SAFN, ...lesa<Safn>("safn") }));

  const geymt = hamur === "dagur" ? `dagur:${dagur}:${level}` : `lota:${level}`;
  const opna = useCallback((h: Hamur, l: Level, d: number): Vistad => {
    if (h === "dagur") {
      const listi = spjold[l], n = thrautnumer(d) - 1;
      const spjald = lesaSpjald(listi[((n % listi.length) + listi.length) % listi.length]);
      return gilt(lesa<Vistad>(`dagur:${d}:${l}`), g, l, spjald) ?? { leikur: nyrLeikur(spjald, l, lifIByrjun(l)), sida: 1 };
    }
    return gilt(lesa<Vistad>(`lota:${l}`), g, l) ?? { leikur: nyrLeikur(smidaSpjald(g, l, Math.random), l, lifIByrjun(l)), sida: 1 };
  }, [g, spjold]);
  const [{ leikur, sida }, setStada] = useState<Vistad>(() => opna("dagur", level, dagur));

  const [opinn, setOpinn] = useState<number | null>(null);
  const [synaSafn, setSynaSafn] = useState(false);
  const [bod, setBod] = useState<{ texti: string; teg: "gott" | "vont" | "hlutlaust" } | null>(null);
  const [fallandi, setFallandi] = useState<{ reitur: number; p: number; lota: number } | null>(null);
  const [lina, setLina] = useState<{ i: number; lota: number } | null>(null);
  const [nyr, setNyr] = useState<number | null>(null);
  const [afritad, setAfritad] = useState(false);
  const nidurstada = useRef<HTMLDivElement>(null);

  const svor = useMemo(() => Array.from({ length: 9 }, (_, r) => svorIReit(g, ...reitaskilyrdi(leikur.spjald, r))), [g, leikur.spjald]);
  const skil = (id: string) => g.skilyrdi[g.nr.get(id)!];

  const fara = (h: Hamur, l: Level, d = dagur) => {
    setHamur(h); setLevel(l); setDagur(d); vista("level", l);
    setStada(opna(h, l, d));
    setOpinn(null); setBod(null); setFallandi(null); setLina(null); setNyr(null); setAfritad(false);
  };

  // Síða sem stendur opin yfir miðnætti fær nýja spjaldið þegar litið er á hana aftur.
  useEffect(() => {
    const athuga = () => {
      const d = dagnumer(new Date());
      if (document.visibilityState === "visible" && d !== dagur) {
        setDagur(d);
        if (hamur === "dagur") { setStada(opna("dagur", level, d)); setBod(null); setOpinn(null); }
      }
    };
    document.addEventListener("visibilitychange", athuga);
    return () => document.removeEventListener("visibilitychange", athuga);
  }, [dagur, hamur, level, opna]);

  const uppfaera = (l: Leikur, n = sida) => { setStada({ leikur: l, sida: n }); vista(geymt, { leikur: l, sida: n }); };

  const gisk = (reitur: number, p: number) => {
    const { leikur: nyi, domur } = giska(g, leikur, reitur, p, svor[reitur]);
    const nafn = g.leikmenn[p].nafn;
    setBod(skilabod(domur, nafn, level, nyi));
    if (domur.teg === "notadur" || domur.teg === "ovist") return false;
    uppfaera(nyi);
    setOpinn(null);
    if (domur.teg === "rangt") {
      setFallandi({ reitur, p, lota: nyi.rong });
      setNyr(null);
    } else {
      setFallandi(null); setNyr(reitur);
      if (domur.nyjarLinur.length) setLina({ i: domur.nyjarLinur[0], lota: nyi.linur.length });
      const midar = { ...safn.midar, [lykill(g.leikmenn[p])]: (domur.perla || safn.midar[lykill(g.leikmenn[p])] ? 1 : 0) as 0 | 1 };
      const fullt = nyi.stada === "fullt";
      const n: Safn = {
        midar,
        full: safn.full + (fullt ? 1 : 0),
        dagar: fullt && hamur === "dagur" && !safn.dagar.includes(dagur) ? [...safn.dagar, dagur].slice(-400) : safn.dagar,
        met: fullt && hamur === "endalaust" ? { ...safn.met, [level]: Math.max(safn.met[level] ?? 0, sida) } : safn.met,
      };
      setSafn(n); vista("safn", n);
    }
    if (nyi.stada !== "spilar") setTimeout(() => nidurstada.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }), 900);
    return true;
  };

  const naestaSida = () => {
    const nylegt = new Set([...leikur.spjald.radir, ...leikur.spjald.dalkar]);
    uppfaera(nyrLeikur(smidaSpjald(g, level, Math.random, nylegt), level, leikur.lif + 2), sida + 1);
    setBod(null); setNyr(null); setLina(null); setAfritad(false);
  };
  const nyLota = () => {
    uppfaera(nyrLeikur(smidaSpjald(g, level, Math.random), level, lifIByrjun(level)), 1);
    setBod(null); setNyr(null); setLina(null); setFallandi(null); setAfritad(false);
  };

  const stig = LEVELS.find((l) => l.id === level)!;
  const deila = async () => {
    const haus = hamur === "dagur" ? `Tiki Taka Toe nr. ${thrautnumer(dagur)} (${stig.label})` : `Tiki Taka Toe, endalaust (${stig.label}): spjald ${sida}`;
    const texti = deilitexti(leikur, haus, SLOD);
    if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ text: texti }); } catch { /* hætt við */ } return; }
    try { await navigator.clipboard.writeText(texti); setAfritad(true); } catch { setBod({ texti: "Vafrinn leyfði ekki afritun.", teg: "hlutlaust" }); }
  };

  const fyllt = leikur.reitir.filter(Boolean).length;
  const buid = leikur.stada !== "spilar";
  const midar = Object.keys(safn.midar).length;
  const glans = Object.values(safn.midar).filter(Boolean).length;
  const rod = dagarIRod(safn.dagar, dagur);
  const naestaStig = LEVELS[LEVELS.findIndex((l) => l.id === level) + 1];

  return (
    <div className={`${s.sida} ${s[level]}`}>
      <div className={s.innra}>
        <header className={s.haus}>
          <div>
            <h1 className={s.titill}>Tiki Taka Toe</h1>
            <p className={s.inngangur}>Finndu leikmann sem passar bæði við röðina og dálkinn. Níu límmiðar fylla spjaldið.</p>
          </div>
          <div className={s.val}>
            <div className={s.flipar} role="group" aria-label="Tegund leiks">
              <button aria-pressed={hamur === "dagur"} onClick={() => fara("dagur", level)}>Spjald dagsins</button>
              <button aria-pressed={hamur === "endalaust"} onClick={() => fara("endalaust", level)}>Endalaust</button>
            </div>
            <div className={s.flipar} role="group" aria-label="Erfiðleikastig">
              {LEVELS.map((l) => (
                <button key={l.id} aria-pressed={level === l.id} onClick={() => fara(hamur, l.id)}>{l.label}</button>
              ))}
            </div>
          </div>
        </header>

        <div className={s.bord}>
          <div className={s.album}>
            <div className={s.net}>
              <div className={s.horn}>
                {hamur === "dagur"
                  ? <><b>Nr. {thrautnumer(dagur)}</b><span>{dagsetning(dagur)}</span></>
                  : <><b>Spjald {sida}</b><span>Met: {safn.met[level] ?? 0}</span></>}
              </div>
              {leikur.spjald.dalkar.map((id) => <Haus key={id} skilyrdi={skil(id)} stefna="dalkur" />)}
              {leikur.spjald.radir.map((rad, y) => (
                <Rod key={rad}>
                  <Haus skilyrdi={skil(rad)} stefna="rod" />
                  {leikur.spjald.dalkar.map((dalkur, x) => {
                    const r = y * 3 + x, midi = leikur.reitir[r];
                    const par = [skil(rad), skil(dalkur)];
                    const heiti = `${an(par[0].titill)} og ${an(par[1].titill)}`;
                    return (
                      <button
                        key={dalkur}
                        className={s.reitur}
                        data-buid={buid || undefined}
                        aria-label={midi ? `${heiti}: ${midi.p.split("|")[0]}` : `${heiti}: auður reitur`}
                        onClick={() => (midi && !buid ? setBod({ texti: `${midi.p.split("|")[0]} er límdur hér.`, teg: "hlutlaust" }) : setOpinn(r))}
                      >
                        {midi ? <Midi midi={midi} par={par} nyr={nyr === r} /> : (
                          <span className={s.autt}>
                            {buid ? <Search aria-hidden /> : <Plus aria-hidden />}
                            <small>{buid ? "Sjá svör" : level === "hard" ? "" : `${svor[r].length} svör`}</small>
                          </span>
                        )}
                        {fallandi?.reitur === r && (
                          <span key={fallandi.lota} className={s.fellur} onAnimationEnd={() => setFallandi(null)}>
                            <Midi midi={{ p: lykill(g.leikmenn[fallandi.p]), nr: fyllt + 1, perla: false }} par={par} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </Rod>
              ))}
              {lina && <TikiLina key={lina.lota} lina={LINUR[lina.i]} buin={() => setLina(null)} />}
            </div>
            <p className={s.bod} data-teg={bod?.teg} role="status" aria-live="polite">
              {bod?.texti ?? (buid ? "Smelltu á reit til að sjá hverjir pössuðu." : "Veldu reit til að byrja.")}
            </p>
          </div>

          <aside className={s.hlid}>
            <div className={s.mal}>
              <div>
                <span>Líf</span>
                <strong key={leikur.lif} className={s.lif}>{Math.max(0, leikur.lif)}</strong>
              </div>
              <div><span>Límt inn</span><strong>{fyllt}/9</strong></div>
              <div><span>Tiki-taka</span><strong>{leikur.linur.length}</strong></div>
            </div>

            {buid && (
              <div className={s.lok} ref={nidurstada}>
                <h2>{leikur.stada === "fullt" ? "Fullt spjald!" : "Lífin eru búin"}</h2>
                <p>
                  {leikur.stada === "fullt"
                    ? leikur.rong === 0 ? "Allir níu án þess að gera villu." : `Allir níu, með ${leikur.rong} ${leikur.rong === 1 ? "röngu gisk" : "röngum giskum"}.`
                    : hamur === "endalaust" ? `Þú fylltir ${sida - 1} ${sida - 1 === 1 ? "spjald" : "spjöld"} í þessari lotu.` : `Þú límdir inn ${fyllt} af 9.`}
                  {hamur === "dagur" && " Nýtt spjald kemur á miðnætti."}
                </p>
                <div className={s.takkar}>
                  {hamur === "endalaust" && leikur.stada === "fullt" && <button className={s.adal} onClick={naestaSida}>Næsta spjald, +2 líf</button>}
                  {hamur === "endalaust" && leikur.stada === "buid" && <button className={s.adal} onClick={nyLota}>Byrja nýja lotu</button>}
                  {hamur === "dagur" && naestaStig && <button className={s.adal} onClick={() => fara("dagur", naestaStig.id)}>Prófa {naestaStig.label.toLowerCase()}</button>}
                  {hamur === "dagur" && !naestaStig && <button className={s.adal} onClick={() => fara("endalaust", level)}>Spila endalaust</button>}
                  <button className={s.auka} onClick={deila}>{afritad ? <Check aria-hidden /> : <Share2 aria-hidden />}{afritad ? "Afritað" : "Deila"}</button>
                </div>
              </div>
            )}

            <div className={s.safn}>
              <h2>Albúmið þitt</h2>
              <dl>
                <div><dt>Fyllt spjöld</dt><dd>{safn.full}</dd></div>
                <div><dt>Dagar í röð</dt><dd>{rod}</dd></div>
                <div><dt>Límmiðar</dt><dd>{midar}</dd></div>
                <div><dt>Glansmiðar</dt><dd>{glans}</dd></div>
              </dl>
              {midar > 0 && <button className={s.auka} onClick={() => setSynaSafn(true)}>Skoða límmiðana</button>}
            </div>

            <details className={s.reglur}>
              <summary>Svona er spilað</summary>
              <ul>
                <li><b>{stig.label}:</b> {stig.lysing}</li>
                <li>Rangt gisk kostar eitt líf. Sama leikmann má aðeins nota einu sinni á hverju spjaldi.</li>
                <li>Þrír í röð, lóðrétt, lárétt eða á ská, er tiki-taka og gefur aukalíf.</li>
                <li>Glansmiði kemur þegar svarið þitt er minna þekkt en flest hin í reitnum.</li>
                <li>Í endalausum leik færðu nýtt spjald í hvert sinn sem þú fyllir það gamla. Reyndu að fylla sem flest.</li>
                <li>Treyja þýðir að hann spilaði með liðinu eða landsliðinu, flauta að hann var undir stjórn þjálfarans.</li>
                <li>Leikir á Íslandi eru úr skýrslum KSÍ: efsta deild frá 1985 og Lengjudeildin frá 2019. Ferlar erlendis eru af Wikidata, Wikipediu og Transfermarkt-safninu og geta verið ófullkomnir.</li>
              </ul>
            </details>
          </aside>
        </div>
      </div>

      {opinn !== null && !buid && (
        <Leit
          key={opinn} g={g} par={reitaskilyrdi(leikur.spjald, opinn).map(skil)} leikur={leikur} reitur={opinn} bod={bod}
          loka={() => setOpinn(null)} velja={(p) => gisk(opinn, p)}
          hjalp={() => uppfaera(visbending(g, leikur, opinn, svor[opinn]))}
        />
      )}
      {opinn !== null && buid && (
        <Gluggi loka={() => setOpinn(null)} titill={reitaskilyrdi(leikur.spjald, opinn).map((id) => an(skil(id).titill)).join(" + ")}>
          <p className={s.glugga}>{svor[opinn].length} svör eru staðfest. {svor[opinn].length > 14 ? "Þau þekktustu:" : ""}</p>
          <ul className={s.svor}>
            {svor[opinn].slice(0, 14).map((p) => <li key={p}>{g.leikmenn[p].nafn}{g.leikmenn[p].born ? <small>{g.leikmenn[p].born}</small> : null}</li>)}
          </ul>
        </Gluggi>
      )}
      {synaSafn && (
        <Gluggi loka={() => setSynaSafn(false)} titill={`${midar} límmiðar`}>
          <ul className={s.svor}>
            {Object.entries(safn.midar).reverse().slice(0, 300).map(([k, gl]) => <li key={k} data-glans={gl || undefined}>{k.split("|")[0]}{k.split("|")[1] !== "0" && <small>{k.split("|")[1]}</small>}</li>)}
          </ul>
        </Gluggi>
      )}
    </div>
  );
}

function skilabod(d: Domur, nafn: string, level: Level, l: Leikur): { texti: string; teg: "gott" | "vont" | "hlutlaust" } {
  if (d.teg === "notadur") return { texti: `${nafn} er þegar á spjaldinu.`, teg: "hlutlaust" };
  if (d.teg === "ovist") return { texti: `Við þekkjum ${nafn} aðeins úr skýrslum KSÍ og getum ekki staðfest þetta. Það kostar ekkert.`, teg: "hlutlaust" };
  if (d.teg === "rangt") {
    return { texti: level === "hard" ? `${nafn} passar ekki í þennan reit.` : `${nafn} ${neitun(d.vantar.map((v) => v.nei))}.`, teg: "vont" };
  }
  if (l.stada === "fullt") return { texti: `${nafn} var sá síðasti. Spjaldið er fullt!`, teg: "gott" };
  if (d.nyjarLinur.length) return { texti: `Tiki-taka! ${nafn} gerir þrjá í röð og þú færð aukalíf.`, teg: "gott" };
  if (d.perla) return { texti: `Glansmiði! ${nafn} er minna þekktur en flest svörin í reitnum.`, teg: "gott" };
  return { texti: `${nafn} er kominn í albúmið.`, teg: "gott" };
}

/** "hefur hvorki spilað með KR né orðið heimsmeistari" þegar bæði vantar. */
function neitun(nei: string[]): string {
  const h = "hefur ekki ";
  if (nei.length === 2 && nei.every((n) => n.startsWith(h))) return `hefur hvorki ${nei[0].slice(h.length)} né ${nei[1].slice(h.length)}`;
  return nei.join(" og ");
}

const Rod = ({ children }: { children: React.ReactNode }) => <>{children}</>;

function Haus({ skilyrdi, stefna }: { skilyrdi: Skilyrdi; stefna: "rod" | "dalkur" }) {
  return (
    <div className={`${s.skilyrdi} ${s[stefna]}`}>
      <span className={s.takn}><Takn s={skilyrdi} /></span>
      <span className={s.heiti}>{skilyrdi.titill}</span>
      {skilyrdi.kind === "landslid" && <span className={s.undir}>landslið</span>}
      {skilyrdi.kind === "thjalfari" && <span className={s.undir}>þjálfari</span>}
    </div>
  );
}

/** Límmiðinn: treyja félagsins, númerið segir hvenær hann fannst. */
function Midi({ midi, par, nyr }: { midi: Limmidi; par: Skilyrdi[]; nyr?: boolean }) {
  const [nafn] = midi.p.split("|");
  const ord = nafn.split(" ");
  const eftir = ord[ord.length - 1], fyrra = ord.slice(0, -1).join(" ");
  const snid = (par.find((x) => x.kind === "felag") ?? par.find((x) => x.treyja))?.treyja ?? (["heil", "#ffffff", "#10183a"] as const);
  return (
    <span className={s.midi} data-perla={midi.perla || undefined} data-nyr={nyr || undefined} style={{ "--snua": snua(nafn) } as CSSProperties}>
      <span className={s.mynd}><Treyja snid={[...snid]} nafn={eftir} nr={midi.nr} /></span>
      <span className={s.nafn} data-langt={eftir.length > 11 || undefined}><small>{fyrra}</small>{eftir}</span>
    </span>
  );
}

/** Boltinn rúllar í gegnum þrjá í röð. */
function TikiLina({ lina, buin }: { lina: readonly number[]; buin: () => void }) {
  const p = (r: number) => ({ x: ((r % 3) + 0.5) * (100 / 3), y: (Math.floor(r / 3) + 0.5) * (100 / 3) });
  const a = p(lina[0]), b = p(lina[2]);
  return (
    <span className={s.lina} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" data-lodrett={a.x === b.x || undefined}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} vectorEffect="non-scaling-stroke" /></svg>
      <i style={{ "--x0": `${a.x}%`, "--y0": `${a.y}%`, "--x1": `${b.x}%`, "--y1": `${b.y}%` } as CSSProperties} onAnimationEnd={buin} />
    </span>
  );
}

function Gluggi({ titill, loka, children }: { titill: string; loka: () => void; children: React.ReactNode }) {
  const d = useRef<HTMLDialogElement>(null);
  useEffect(() => { const el = d.current; if (el && !el.open) el.showModal(); }, []);
  return (
    <dialog ref={d} className={s.gluggi} aria-label={titill} onClose={loka} onClick={(e) => { if (e.target === d.current) loka(); }}>
      <div className={s.gluggaInnra}>
        <div className={s.gluggaHaus}><h2>{titill}</h2><button className={s.loka} onClick={loka} aria-label="Loka"><X aria-hidden /></button></div>
        {children}
      </div>
    </dialog>
  );
}

function Leit({ g, par, leikur, reitur, bod, loka, velja, hjalp }: {
  g: Gogn; par: Skilyrdi[]; leikur: Leikur; reitur: number; bod: { texti: string; teg: string } | null;
  loka: () => void; velja: (p: number) => boolean; hjalp: () => void;
}) {
  const [texti, setTexti] = useState("");
  const [merkt, setMerkt] = useState(0);
  const [hafnad, setHafnad] = useState(false);
  const inn = useRef<HTMLInputElement>(null);
  const tillogur = useMemo(() => leita(g, texti), [g, texti]);
  const notadir = new Set(leikur.reitir.map((r) => r?.p));
  useEffect(() => { inn.current?.focus(); }, []);

  const senda = (p: number | undefined) => { if (p !== undefined && !velja(p)) setHafnad(true); };
  const vis = leikur.vis[reitur];
  return (
    <Gluggi loka={loka} titill="Hver passar hér?">
      <div className={s.par}>
        {par.map((x) => <span key={x.id}><i><Takn s={x} /></i>{an(x.titill)}{x.kind === "landslid" ? " (landslið)" : ""}</span>)}
      </div>
      <div className={s.inntak}>
        <Search aria-hidden />
        <input
          ref={inn} value={texti} type="text" autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="done"
          placeholder="Skrifaðu nafn leikmanns" aria-label="Nafn leikmanns" role="combobox" aria-expanded={tillogur.length > 0} aria-controls="ttt-tillogur" aria-autocomplete="list"
          aria-activedescendant={tillogur.length ? `ttt-t${merkt}` : undefined}
          onChange={(e) => { setTexti(e.target.value); setMerkt(0); setHafnad(false); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setMerkt((m) => Math.min(m + 1, tillogur.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setMerkt((m) => Math.max(m - 1, 0)); }
            else if (e.key === "Enter") { e.preventDefault(); senda(tillogur[merkt]); }
          }}
        />
      </div>
      {hafnad && bod && <p className={s.hafnad} role="status">{bod.texti}</p>}
      <ul id="ttt-tillogur" role="listbox" aria-label="Leikmenn" className={s.tillogur}>
        {tillogur.map((p, i) => {
          const m = g.leikmenn[p], not = notadir.has(lykill(m));
          return (
            <li key={p} id={`ttt-t${i}`} role="option" aria-selected={i === merkt} aria-disabled={not || undefined} onPointerEnter={() => setMerkt(i)} onClick={() => senda(p)}>
              <span>{m.nafn}</span><small>{not ? "á spjaldinu" : m.born || ""}</small>
            </li>
          );
        })}
      </ul>
      {einfalda(texti).length >= 3 && !tillogur.length && <p className={s.glugga}>Enginn með þessu nafni er á skrá. Athugaðu stafsetninguna eða prófaðu eftirnafnið.</p>}
      <div className={s.hjalp}>
        {vis ? <p><Lightbulb aria-hidden /> {vis}</p>
          : <button className={s.auka} disabled={leikur.lif < 2} onClick={() => { hjalp(); inn.current?.focus(); }}><Lightbulb aria-hidden />Vísbending fyrir eitt líf</button>}
      </div>
    </Gluggi>
  );
}
