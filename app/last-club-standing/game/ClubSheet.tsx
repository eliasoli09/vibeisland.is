"use client";

import { useState } from "react";
import { CLUBS, DIVISIONS, clubName, findClub, type Club } from "../lib/clubs";
import { PATH, REASONS, SITE, errorText, votePost, type GameState, type Me } from "../lib/api";
import { Count, plural } from "./Count";
import { Kit } from "./Kit";
import { Modal } from "./Modal";
import { Share } from "./Share";
import { savedFan } from "./useGame";
import s from "./lcs.module.css";

type Props = {
  club: Club;
  state: GameState;
  /** Voting has not opened yet. */
  early: boolean;
  me: Me | null;
  supports: string;
  onVote: (club: string, fan: string | null, reason: string | null) => Promise<string | null>;
  onGuess: (club: string) => Promise<string | null>;
  onPickGuess: () => void;
  onClose: () => void;
};

const NONE = "none";

export function ClubSheet({ club, state, early, me, supports, onVote, onGuess, onPickGuess, onClose }: Props) {
  const [fan, setFan] = useState(() => savedFan.get() ?? supports);
  const [reason, setReason] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const outDay = state.out[club.id];
  const reveal = outDay ? state.reveals.find((r) => r.day === outDay) : undefined;
  const left = CLUBS.length - Object.keys(state.out).length;
  const division = DIVISIONS.find((d) => d.id === club.division)?.name;

  const run = async (action: () => Promise<string | null>) => {
    setSending(true);
    setError(null);
    const failed = await action();
    setSending(false);
    if (failed) setError(errorText(failed));
  };

  const castVote = () => run(() => {
    savedFan.set(fan || NONE);
    return onVote(club.id, fan && fan !== NONE ? fan : null, reason);
  });

  let body: React.ReactNode;
  if (state.winner) {
    body = reveal
      ? <><p className={s.lead}>Voted out on day {outDay}.</p><Count reveal={reveal} /></>
      : <p className={s.lead}>The last club standing. Nobody managed to vote them out.</p>;
  } else if (reveal) {
    body = (
      <>
        <p className={s.lead}>Voted out on day {outDay}, with {plural(left, "club")} still standing today.</p>
        <Count reveal={reveal} />
      </>
    );
  } else if (early && !me?.vote) {
    body = (
      <>
        <p className={s.lead}>Voting opens at midnight UK time. The first club goes on Thursday 17 December at 8pm.</p>
        <p className={s.ask}>Want {club.name} out first? Start rounding people up.</p>
        <Share label="Tell your mates" url={`${SITE}${PATH}`}
          text={`Voting opens at midnight: 92 English clubs, and the most-voted one is out every night at 8pm. I'm going for ${club.name} first. Who are you voting out?`} />
        <Reminder />
      </>
    );
  } else if (!me?.vote) {
    body = (
      <form onSubmit={(event) => { event.preventDefault(); castVote(); }}>
        <label className={s.field}>
          <span>Who do you support?</span>
          <select value={fan} onChange={(event) => setFan(event.target.value)} required>
            <option value="" disabled>Pick your club</option>
            <option value={NONE}>None of the 92</option>
            {DIVISIONS.map((d) => (
              <optgroup key={d.id} label={d.name}>
                {CLUBS.filter((c) => c.division === d.id).map((c) => <option key={c.id} value={c.id}>{c.full}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <fieldset className={s.reasons}>
          <legend>What is it about them? <small>Optional</small></legend>
          {REASONS.map((r) => (
            <button key={r.id} type="button" aria-pressed={reason === r.id} onClick={() => setReason(reason === r.id ? null : r.id)}>{r.label}</button>
          ))}
        </fieldset>
        {fan === club.id && <p className={s.note}>That is your own club. Bold.</p>}
        <button type="submit" className={s.btnRed} disabled={sending}>{sending ? "Voting…" : `Vote out ${club.name}`}</button>
        <p className={s.note}>One vote a day, and you can&apos;t change it. Totals stay secret until 8pm UK time.</p>
      </form>
    );
  } else if (!me.guess) {
    const own = me.vote === club.id;
    body = (
      <>
        <p className={s.lead}>{own ? `Your vote against ${club.name} is in.` : `You voted out ${clubName(me.vote)} today.`}</p>
        <p className={s.ask}>Who do you think actually goes next?</p>
        <button type="button" className={s.btnTape} disabled={sending} onClick={() => run(() => onGuess(club.id))}>
          {sending ? "Saving…" : `${club.name} go next`}
        </button>
        <button type="button" className={s.btnLine} onClick={onPickGuess}>Pick a different club</button>
        <p className={s.note}>Guess right night after night to build a streak.</p>
      </>
    );
  } else {
    const voted = clubName(me.vote);
    body = (
      <>
        <p className={s.lead}>You&apos;re in. The count is read out at 8pm UK time.</p>
        <dl className={s.slip}>
          <div><dt>Voted out</dt><dd>{voted}</dd></div>
          <div><dt>Going next</dt><dd>{clubName(me.guess)}</dd></div>
        </dl>
        <p className={s.ask}>One vote won&apos;t shift them. Get your mates in before the reveal.</p>
        <Share label="Share your vote" url={`${SITE}${PATH}?d=${state.day}`} post={votePost(voted)}
          text={`I just voted ${voted} out of English football. ${left > 2 ? `${left} clubs left, the most-voted one goes every night at 8pm.` : "Two clubs left, one final."} Who are you voting out?`} />
        <Reminder />
      </>
    );
  }

  return (
    <Modal label={club.full} onClose={onClose}>
      <header className={s.sheetHead} data-out={outDay ? true : undefined}>
        <Kit club={club} />
        <div>
          <h2>{club.full}</h2>
          <p>{club.nickname === club.name ? division : `${club.nickname}, ${division}`}</p>
        </div>
      </header>
      {body}
      {error && <p className={s.error} role="alert">{error}</p>}
      {!outDay && !state.winner && (
        <p className={s.saveLink}>
          <a href={`${PATH}/${club.id}`}>{me?.guess ? `Support ${club.name}? Rally the fans` : `${club.name} fan? Get your club's page`}</a>
        </p>
      )}
    </Modal>
  );
}

export function Reminder() {
  const google = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Last%20Club%20Standing%3A%20who%20is%20out%3F"
    + "&dates=20261217T200000Z/20261217T201000Z&recur=RRULE:FREQ%3DDAILY%3BUNTIL%3D20270318T200000Z"
    + `&details=${encodeURIComponent(`${SITE}${PATH}`)}`;
  return (
    <p className={s.remind}>
      Never miss a reveal: <a href="/projects/last-club-standing/reveal.ics">add 8pm to your calendar</a> or <a href={google} target="_blank" rel="noopener">Google Calendar</a>
    </p>
  );
}

export const supportedClub = (id: string | null) => findClub(id === NONE ? null : id);
