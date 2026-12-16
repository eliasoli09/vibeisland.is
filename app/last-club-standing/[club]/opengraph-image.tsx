import { shareCard } from "../lib/card";
import { loadState } from "../lib/api";
import { CLUBS, findClub } from "../lib/clubs";

export { size } from "../lib/card";
export const alt = "A football shirt on a changing-room peg";
export const contentType = "image/png";
export const revalidate = 300;

export default async function Image({ params }: { params: Promise<{ club: string }> }) {
  const club = findClub((await params).club) ?? CLUBS[0];
  const out = (await loadState())?.out ?? {};
  const day = out[club.id];
  return shareCard({
    title: day ? `${club.full} are out` : `Keep ${club.full} standing`,
    line: day ? `Voted out on day ${day}. Who goes next?` : "One club is voted out every night at 8pm. Don't let it be us.",
    clubs: [club],
    out,
    big: true,
  });
}
