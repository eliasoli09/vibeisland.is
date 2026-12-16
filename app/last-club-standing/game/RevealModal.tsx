"use client";

import { CLUBS, clubName, findClub } from "../lib/clubs";
import { PATH, SITE, type GameState, type Me } from "../lib/api";
import { Count } from "./Count";
import { Kit } from "./Kit";
import { Led } from "./Led";
import { Modal } from "./Modal";
import { Share } from "./Share";
import s from "./lcs.module.css";

export function RevealModal({ state, me, onClose }: { state: GameState; me: Me | null; onClose: () => void }) {
  const reveal = state.reveals[0];
  const club = findClub(reveal?.lead);
  if (!reveal || !club) return null;

  const left = CLUBS.length - Object.keys(state.out).length;
  const right = me?.lastGuess === reveal.lead;
  const winner = state.winner ? findClub(state.winner) : undefined;

  const headline = winner
    ? `${winner.full} are the last club standing`
    : reveal.out ? `${club.full} are out` : `${club.full} trail after the first leg`;
  const result = !me?.lastGuess
    ? "You didn't guess this one."
    : right
      ? me.streak > 1 ? `You called it. That's ${me.streak} nights in a row.` : "You called it."
      : `You went for ${clubName(me.lastGuess)}. Not this time.`;
  const text = winner
    ? `It's over. 92 clubs, 92 days, and ${winner.full} are the last club standing.`
    : `${club.name} ${reveal.out ? "have been voted out of English football" : "trail after the first leg of the final"}. ${left > 2 ? `${left} clubs left, one goes every night at 8pm.` : "Two clubs left, one final."}${right ? ` I called it${me && me.streak > 1 ? ` (${me.streak} in a row)` : ""}.` : ""} Who's next?`;

  return (
    <Modal label={`Day ${reveal.day} result`} onClose={onClose}>
      <div className={s.revealTop}>
        <div className={s.revealBoard}><Led text={String(reveal.day)} color="#ff4a3d" /><span>Day {reveal.day}</span></div>
        <div className={s.revealPeg}><Kit club={winner ?? club} className={reveal.out && !winner ? s.drop : undefined} /></div>
      </div>
      <h2 className={s.revealTitle}>{headline}</h2>
      <p className={s.verdict} data-right={right || undefined}>{result}</p>
      <Count reveal={reveal} />
      <Share label="Share the result" text={text} url={`${SITE}${PATH}?d=${state.day}`} />
      {!state.winner && <button type="button" className={s.btnRed} onClick={onClose}>Vote on day {state.day}</button>}
    </Modal>
  );
}
