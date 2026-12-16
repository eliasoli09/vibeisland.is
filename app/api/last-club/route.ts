import { NextResponse } from "next/server";
import { rpc, type GameState } from "../../last-club-standing/lib/api";

// Everyone polls this, so the CDN answers and the database sees one request every few seconds.
// The page adds ?day=N, which gives every new day a fresh cache entry at the reveal.
export async function GET() {
  try {
    const state = await rpc<GameState>("lastclub_state", {}, { cache: "no-store", signal: AbortSignal.timeout(8000) });
    return NextResponse.json(state, { headers: { "cache-control": "public, max-age=0, s-maxage=8, stale-while-revalidate=20" } });
  } catch (error) {
    console.error("Last Club Standing state failed", error);
    return NextResponse.json({ error: "State unavailable" }, { status: 503, headers: { "cache-control": "no-store" } });
  }
}
