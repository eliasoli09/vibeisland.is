import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Club } from "./clubs";
import { kitDataUri } from "./kit";

export const size = { width: 1200, height: 630 };

/** Share image: shirts hanging on the peg rail against the green tiles. Voted-out clubs leave an empty peg. */
export async function shareCard({ title, line, clubs, out = {}, big }: { title: string; line: string; clubs: Club[]; out?: Record<string, number>; big?: boolean }) {
  const [sign, digits] = await Promise.all([
    readFile(join(process.cwd(), "app/last-club-standing/fonts/sign.ttf")),
    readFile(join(process.cwd(), "app/last-club-standing/fonts/digits.ttf")),
  ]);
  const shirt = big ? 330 : 150;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#0e4b3c", color: "#fff", fontFamily: "Sign, Digits", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(#17594a 3px, transparent 3px), linear-gradient(90deg, #17594a 3px, transparent 3px)", backgroundSize: "100px 50px" }} />
        <div style={{ position: "absolute", top: 44, left: 0, width: 1200, height: 26, background: "#bd8145", borderBottom: "6px solid #8f5c2b", display: "flex" }} />
        <div style={{ display: "flex", justifyContent: big ? "center" : "space-between", padding: "50px 34px 0", height: big ? 372 : 206 }}>
          {clubs.map((club) => (
            <div key={club.id} style={{ display: "flex", position: "relative", width: shirt, justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              {(big || !out[club.id]) && <img src={kitDataUri(club.id, club.kit)} width={shirt} height={shirt} style={{ opacity: out[club.id] ? 0.28 : 1 }} />}
              {out[club.id] && (
                <div style={{ position: "absolute", top: big ? 130 : 46, display: "flex", padding: big ? "8px 34px" : "4px 16px", background: "#fff", color: "#cf1f2b", fontSize: big ? 60 : 28, transform: "rotate(-4deg)" }}>{`Day ${out[club.id]}`}</div>
              )}
              <div style={{ position: "absolute", top: -4, left: shirt / 2 - 9, width: 18, height: 18, borderRadius: 9, background: "#ecc063", display: "flex" }} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: big ? "8px 60px 0" : "52px 60px 0", alignItems: big ? "center" : "flex-start", textAlign: big ? "center" : "left" }}>
          <div style={{ display: "flex", fontSize: big ? (title.length > 33 ? 56 : title.length > 28 ? 62 : 76) : 124, lineHeight: 1, letterSpacing: "-0.015em" }}>{title}</div>
          <div style={{ display: "flex", fontSize: big ? 36 : 42, marginTop: 18, color: "#ffd94d", lineHeight: 1.2 }}>{line}</div>
        </div>
        {!big && <div style={{ position: "absolute", bottom: 38, left: 60, display: "flex", fontSize: 30, color: "#bfd9d0" }}>vibeisland.is/last-club-standing</div>}
      </div>
    ),
    { ...size, headers: { "cache-control": "public, max-age=300, s-maxage=300, stale-while-revalidate=3600" }, fonts: [{ name: "Sign", data: sign, weight: 400, style: "normal" }, { name: "Digits", data: digits, weight: 400, style: "normal" }] },
  );
}
