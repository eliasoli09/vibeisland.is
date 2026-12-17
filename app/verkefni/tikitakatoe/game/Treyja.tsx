import { useId } from "react";
import type { Munstur } from "../lib/spjald";

const BOLUR = "M33 9 L11 20 L2 45 L19 51 L23 43 L23 95 L77 95 L77 43 L81 51 L98 45 L89 20 L67 9 Q50 20 33 9Z";

/** Ljósir litir fá dökkt letur og öfugt. */
export function letur(a: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? "#10183a" : "#ffffff";
}

/** Treyja séð aftan frá: nafn og númer, eins og á límmiðanum. */
export function Treyja({ snid, nafn, nr }: { snid: [Munstur, string, string]; nafn?: string; nr?: number }) {
  const id = useId();
  const [m, a, b] = snid;
  // Rendur og þverrendur gera texta ólæsilegan, svo þar fær bakið heilan flöt.
  const flotur = nr !== undefined && (m === "rendur" || m === "thver" || m === "mid" || m === "helm" || m === "kross");
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs><clipPath id={id}><path d={BOLUR} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect width="100" height="100" fill={a} />
        {m === "rendur" && [10, 30, 50, 70, 90].map((x) => <rect key={x} x={x - 5} width="10" height="100" fill={b} />)}
        {m === "thver" && [20, 44, 68, 92].map((y) => <rect key={y} y={y} width="100" height="12" fill={b} />)}
        {m === "ermar" && <><rect width="23" height="100" fill={b} /><rect x="77" width="23" height="100" fill={b} /></>}
        {m === "mid" && <rect x="36" width="28" height="100" fill={b} />}
        {m === "helm" && <rect x="50" width="50" height="100" fill={b} />}
        {m === "kross" && <><rect x="34" width="10" height="100" fill={b} /><rect y="46" width="100" height="10" fill={b} /></>}
        {m === "heil" && <><path d="M33 9 Q50 20 67 9 L63 5 H37Z" fill={b} stroke={b} strokeWidth="5" /><path d="M0 43 L21 51" stroke={b} strokeWidth="7" /><path d="M100 43 L79 51" stroke={b} strokeWidth="7" /></>}
        {flotur && <rect x="25" y="26" width="50" height="52" rx="3" fill={a} />}
      </g>
      <path d={BOLUR} fill="none" stroke="#10183a" strokeWidth="2.6" strokeLinejoin="round" />
      {nr !== undefined && (
        <text x="50" y="72" textAnchor="middle" fontSize="40" fill={letur(a)} style={{ fontFamily: "var(--font-ttt-display)" }}>{nr}</text>
      )}
      {nafn && (
        <text x="50" y="37" textAnchor="middle" fontSize="11" fontWeight="800" fill={letur(a)} textLength={nafn.length > 9 ? 46 : undefined} lengthAdjust="spacingAndGlyphs" style={{ fontFamily: "var(--font-ttt-mjo)", textTransform: "uppercase" }}>{nafn}</text>
      )}
    </svg>
  );
}
