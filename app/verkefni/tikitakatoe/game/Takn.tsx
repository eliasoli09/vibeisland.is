import type { ReactNode } from "react";
import type { Skilyrdi } from "../lib/spjald";
import { Treyja } from "./Treyja";

const lodrett = (...l: string[]) => l.map((c, i) => <rect key={i} x={(40 / l.length) * i} width={40 / l.length + 0.2} height="30" fill={c} />);
const larett = (...l: string[]) => l.map((c, i) => <rect key={i} y={(30 / l.length) * i} width="40" height={30 / l.length + 0.2} fill={c} />);
const norraen = (grunnur: string, ytri: string, innri?: string) => (
  <>
    <rect width="40" height="30" fill={grunnur} />
    <path d="M14 0V30M0 15H40" stroke={ytri} strokeWidth={innri ? 8 : 5} />
    {innri && <path d="M14 0V30M0 15H40" stroke={innri} strokeWidth="4" />}
  </>
);
const stjarna = (x: number, y: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const h = (Math.PI / 5) * i - Math.PI / 2, d = i % 2 ? r * 0.4 : r;
    return `${(x + Math.cos(h) * d).toFixed(2)},${(y + Math.sin(h) * d).toFixed(2)}`;
  }).join(" ");

/** Fánar, teiknaðir einfalt svo þeir sjáist vel í 30 punkta stærð. */
const FANAR: Record<string, ReactNode> = {
  is: norraen("#02529c", "#fff", "#dc1e35"),
  no: norraen("#ba0c2f", "#fff", "#00205b"),
  se: norraen("#006aa7", "#fecc02"),
  dk: norraen("#c8102e", "#fff"),
  "gb-eng": <><rect width="40" height="30" fill="#fff" /><path d="M20 0V30M0 15H40" stroke="#ce1124" strokeWidth="6" /></>,
  "gb-sct": <><rect width="40" height="30" fill="#005eb8" /><path d="M0 0L40 30M40 0L0 30" stroke="#fff" strokeWidth="6" /></>,
  es: <><rect width="40" height="30" fill="#c60b1e" /><rect y="7.5" width="40" height="15" fill="#ffc400" /><rect x="9" y="11" width="6" height="8" rx="1.5" fill="#c60b1e" /></>,
  it: lodrett("#008c45", "#fff", "#cd212a"),
  fr: lodrett("#1b3a8c", "#fff", "#e1000f"),
  be: lodrett("#111", "#fdda24", "#ef3340"),
  de: larett("#111", "#dd0000", "#ffce00"),
  nl: larett("#ae1c28", "#fff", "#21468b"),
  ru: larett("#fff", "#0039a6", "#d52b1e"),
  pt: <><rect width="40" height="30" fill="#da291c" /><rect width="16" height="30" fill="#046a38" /><circle cx="16" cy="15" r="5.5" fill="#ffe900" /><rect x="13.4" y="12" width="5.2" height="6" rx="1.6" fill="#da291c" stroke="#fff" /></>,
  gr: <><rect width="40" height="30" fill="#0d5eaf" />{[1, 3, 5, 7].map((i) => <rect key={i} y={(30 / 9) * i} width="40" height={30 / 9} fill="#fff" />)}<rect width="16.7" height="16.7" fill="#0d5eaf" /><path d="M8.3 0V16.7M0 8.3H16.7" stroke="#fff" strokeWidth="3.3" /></>,
  ch: <><rect width="40" height="30" fill="#da291c" /><path d="M20 6V24M11 15H29" stroke="#fff" strokeWidth="5.6" /></>,
  tr: <><rect width="40" height="30" fill="#e30a17" /><circle cx="15" cy="15" r="7.5" fill="#fff" /><circle cx="17" cy="15" r="6" fill="#e30a17" /><polygon points={stjarna(25, 15, 4)} fill="#fff" /></>,
  us: <>{larett(...Array.from({ length: 13 }, (_, i) => (i % 2 ? "#fff" : "#b22234")))}<rect width="18" height="16.2" fill="#3c3b6e" />{[3, 9, 15].flatMap((x) => [3, 8, 13].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.2" fill="#fff" />))}</>,
  sa: <><rect width="40" height="30" fill="#006c35" /><path d="M10 20H30M27 17.5V22.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></>,
  qa: <><rect width="40" height="30" fill="#8a1538" /><path d="M0 0H12L16 1.7 12 3.4 16 5 12 6.7 16 8.4 12 10 16 11.7 12 13.4 16 15 12 16.7 16 18.4 12 20 16 21.7 12 23.4 16 25 12 26.7 16 28.4 12 30H0Z" fill="#fff" /></>,
  cn: <><rect width="40" height="30" fill="#ee1c25" /><polygon points={stjarna(9, 9, 5.5)} fill="#ffff00" />{[[18, 4], [22, 8], [22, 13], [18, 17]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="1.4" fill="#ffff00" />)}</>,
};

const BLEK = "#10183a";
/** Titlar, tölur og annað sem er hvorki lið né land. */
const MERKI: Record<string, ReactNode> = {
  flauta: <><circle cx="17" cy="25" r="11" fill="#fff" stroke={BLEK} strokeWidth="2.4" /><path d="M14 14H37V21H27" fill="#fff" stroke={BLEK} strokeWidth="2.4" strokeLinejoin="round" /><circle cx="17" cy="25" r="4" fill={BLEK} /><path d="M9 9L6 4M15 7V2M21 9L24 5" stroke={BLEK} strokeWidth="2.4" strokeLinecap="round" /></>,
  bikar: <><path d="M11 12H5Q5 22 14 23M29 12H35Q35 22 26 23" fill="none" stroke={BLEK} strokeWidth="2.4" /><path d="M10 5H30V16Q30 26 20 27 10 26 10 16Z" fill="#ffcf33" stroke={BLEK} strokeWidth="2.4" strokeLinejoin="round" /><path d="M20 27V32M12 36H28L26 32H14Z" fill="#ffcf33" stroke={BLEK} strokeWidth="2.4" strokeLinejoin="round" /></>,
  skjoldur: <><path d="M6 6H34V18Q34 31 20 37 6 31 6 18Z" fill="#dfe6ee" stroke={BLEK} strokeWidth="2.4" strokeLinejoin="round" /><polygon points={stjarna(20, 19, 9)} fill="#ffcf33" stroke={BLEK} strokeWidth="1.6" strokeLinejoin="round" /></>,
  gullbolti: <><circle cx="20" cy="18" r="13" fill="#ffcf33" stroke={BLEK} strokeWidth="2.4" /><path d="M20 12L26 16.5 23.7 23.5H16.3L14 16.5ZM20 12V5M26 16.5L32.5 14M23.7 23.5L27.5 29M16.3 23.5L12.5 29M14 16.5L7.5 14" fill="none" stroke={BLEK} strokeWidth="1.8" /><path d="M11 37H29L27 31H13Z" fill="#8a5a1f" stroke={BLEK} strokeWidth="2.2" strokeLinejoin="round" /></>,
  bolti: <><circle cx="20" cy="20" r="15" fill="#fff" stroke={BLEK} strokeWidth="2.4" /><path d="M20 13L27 18 24.3 26H15.7L13 18Z" fill={BLEK} /><path d="M20 13V5M27 18L34.5 15.5M24.3 26L29 32.5M15.7 26L11 32.5M13 18L5.5 15.5" stroke={BLEK} strokeWidth="2" /></>,
  hundrad: <><rect x="3" y="8" width="34" height="24" rx="3" fill={BLEK} /><text x="20" y="26" textAnchor="middle" fontSize="16" fill="#ffcf33" style={{ fontFamily: "var(--font-ttt-display)" }}>100</text></>,
  mot: <><path d="M8 4V37" stroke={BLEK} strokeWidth="3" strokeLinecap="round" /><path d="M9 6H35L29 14 35 22H9Z" fill="#fff" stroke={BLEK} strokeWidth="2.4" strokeLinejoin="round" /><circle cx="19" cy="14" r="4" fill={BLEK} /></>,
  flugvel: <path d="M36 5Q32 2 28 6L22 12 6 8 3 11 16 18 10 25 5 24 3 26 10 30 14 37 16 35 15 30 22 24 29 37 32 34 28 18 34 12Q38 8 36 5Z" fill="#fff" stroke={BLEK} strokeWidth="2.2" strokeLinejoin="round" />,
  hanski: <path d="M11 37V27L5 20Q4 16 8 17L12 21V8Q14 5 16 8V17 5Q18 2 20 5V17 6Q22 3 24 6V18 9Q26 6 28 9V25Q28 30 26 32V37Z" fill="#b9f26b" stroke={BLEK} strokeWidth="2.2" strokeLinejoin="round" transform="translate(3)" />,
  kaka: <><path d="M6 20H34V35H6Z" fill="#fff" stroke={BLEK} strokeWidth="2.4" strokeLinejoin="round" /><path d="M6 25Q10.600 31 15.300 25 20 31 24.700 25 29.300 31 34 25V20H6Z" fill="#ff7aa8" stroke={BLEK} strokeWidth="2" strokeLinejoin="round" /><path d="M20 19V11" stroke={BLEK} strokeWidth="3" /><path d="M20 3Q24 7 20 10 16 7 20 3Z" fill="#ffcf33" stroke={BLEK} strokeWidth="1.6" /></>,
};

/** Lið og landslið eru treyjur, lönd og deildir fánar, annað fær sitt merki. */
export function Takn({ s }: { s: Skilyrdi }) {
  if (s.treyja) return <Treyja snid={s.treyja} />;
  if (s.fani) {
    return (
      <svg viewBox="-1.5 -1.5 43 33" aria-hidden="true" focusable="false">
        {FANAR[s.fani]}
        <rect width="40" height="30" fill="none" stroke={BLEK} strokeWidth="2.4" />
      </svg>
    );
  }
  return <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">{MERKI[s.takn ?? ""]}</svg>;
}
