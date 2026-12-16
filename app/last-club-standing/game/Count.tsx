import { clubName } from "../lib/clubs";
import { reasonLabel, type RevealRow } from "../lib/api";
import s from "./lcs.module.css";

export const num = (n: number) => n.toLocaleString("en-GB");
export const plural = (n: number, one: string, many = `${one}s`) => `${num(n)} ${n === 1 ? one : many}`;

/** The top five of one night, with who voted for them. */
export function Count({ reveal }: { reveal: RevealRow }) {
  const max = reveal.top[0]?.votes ?? 1;
  if (!reveal.top.length) return <p className={s.note}>Nobody voted that day, so a name was drawn out of a hat.</p>;
  return (
    <>
      <ol className={s.count}>
        {reveal.top.map((row) => (
          <li key={row.club} data-lead={row.club === reveal.lead || undefined}>
            <span className={s.countName}>{clubName(row.club)}</span>
            <span className={s.countVotes}>{num(row.votes)}</span>
            <span className={s.bar}><i style={{ width: `${Math.max(2, (row.votes / max) * 100)}%` }} /></span>
            {row.fans.length > 0 && (
              <span className={s.countFans}>
                Mostly from fans of {row.fans.map(([id, n]) => `${clubName(id)} ${num(n)}`).join(", ")}
                {row.reason ? `. Top reason: ${reasonLabel(row.reason)?.toLowerCase().replace("var", "VAR")}` : ""}
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className={s.note}>
        {plural(reveal.total, "vote")} on the day
        {reveal.guessers > 0 && `. ${Math.round((reveal.right / reveal.guessers) * 100)}% of guesses were right`}
        {reveal.level && ". It finished level, so votes from earlier days decided it, then a coin toss"}.
      </p>
    </>
  );
}
