import { shareCard } from "./lib/card";
import { loadState } from "./lib/api";
import { CLUBS, clubName, findClub, type Club } from "./lib/clubs";

export { size } from "./lib/card";
export const alt = "Last Club Standing: football shirts hanging on changing-room pegs";
export const contentType = "image/png";
export const revalidate = 300;

const POSTER = ["arsenal", "newcastle", "west-ham", "norwich", "qpr", "wolves", "sheffield-wednesday"];

export default async function Image() {
  const state = await loadState();
  const out = state?.out ?? {};
  const left = CLUBS.length - Object.keys(out).length;
  const last = state?.reveals[0]?.out;
  // The newest empty peg goes in the middle of the poster.
  const ids = last && !POSTER.includes(last) ? [...POSTER.slice(0, 3), last, ...POSTER.slice(4)] : POSTER;
  const winner = findClub(state?.winner);
  return shareCard({
    title: "Last Club Standing",
    line: winner
      ? `${winner.full} are the champions`
      : last ? `${clubName(last)} are out. ${left} left. Who goes next?` : "92 clubs. One is voted out every night at 8pm.",
    clubs: ids.map(findClub).filter((club): club is Club => Boolean(club)),
    out,
  });
}
