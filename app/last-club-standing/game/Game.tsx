"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { CLUBS, DIVISIONS, clubName, findClub, type Club } from "../lib/clubs";
import { PATH, SITE, reasonLabel, type GameState } from "../lib/api";
import { ClubSheet, Reminder } from "./ClubSheet";
import { Count, num, plural } from "./Count";
import { Kit } from "./Kit";
import { Led } from "./Led";
import { RevealModal } from "./RevealModal";
import { Share } from "./Share";
import { useGame } from "./useGame";
import s from "./lcs.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

function clock(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(t % 60)}`;
}

function ago(ms: number) {
  const m = Math.floor(ms / 60_000);
  return m < 1 ? "now" : m < 60 ? `${m}m` : `${Math.floor(m / 60)}h`;
}

export function Game({ initial, focus }: { initial: GameState | null; focus?: string }) {
  const { state, me, now, unseen, markSeen, vote, guess } = useGame(initial);
  const [picked, setPicked] = useState<string | null>(null);
  const [showReveal, setShowReveal] = useState(false);
  const [query, setQuery] = useState("");
  const racks = useRef<HTMLElement>(null);

  const home = findClub(focus);
  const out = useMemo(() => state?.out ?? {}, [state]);
  const left = CLUBS.length - Object.keys(out).length;
  const last = state?.reveals[0];
  const winner = findClub(state?.winner);
  const isFinal = state ? state.day >= state.days - 1 : false;
  const early = now !== null && now < (state?.opensAt ?? 0);
  const remaining = state && now !== null ? (early && state.opensAt ? state.opensAt : state.endsAt) - now : null;
  const votes = state ? state.votesTotal ?? state.votesToday : null;
  const counting = remaining !== null && remaining <= 0 && !winner;

  const needle = query.trim().toLowerCase();
  const matches = (club: Club) => !needle || `${club.name} ${club.full} ${club.nickname}`.toLowerCase().includes(needle);
  const anyMatch = CLUBS.some(matches);

  const toRacks = () => {
    setPicked(null);
    racks.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const pickedClub = findClub(picked);

  return (
    <div className={s.page}>
      <header className={s.wall}>
        <div className={s.wrap}>
          <nav className={s.nav}>
            {home ? <Link href={PATH}>Last Club Standing</Link> : <span>92 clubs, 92 days</span>}
            <Link href="/verkefni">Made at Vibe Ísland</Link>
          </nav>

          <div className={s.hero}>
            <div className={s.sign}>
              {home && <Kit club={home} className={out[home.id] ? s.heroKitOut : s.heroKit} />}
              <div>
                <h1>{winner ? `${winner.full} win it` : home ? (out[home.id] ? `${home.full} are out` : `Keep ${home.full} standing`) : "Last Club Standing"}</h1>
                <p>
                  {winner
                    ? "92 clubs, 92 days of voting, one shirt left on the pegs."
                    : home
                      ? out[home.id]
                        ? `Voted out on day ${out[home.id]}. You can still decide who follows them.`
                        : `One club is voted out every night at 8pm. Every ${home.name} fan who votes for somebody else keeps this shirt on the peg.`
                      : isFinal
                        ? "The final, over two legs. Whoever has the most votes after both days is out."
                        : early
                          ? "Voting opens at midnight UK time. The first of the 92 clubs is gone on Thursday 17 December at 8pm."
                          : "Vote one club out of English football. Every night at 8pm, the one with the most votes is gone."}
                </p>
                {home && !winner && (
                  <div className={s.heroActions}>
                    <button type="button" className={s.btnTape} onClick={toRacks}>Vote out a rival</button>
                    <Share label={`Rally ${home.name} fans`} url={`${SITE}${PATH}/${home.id}`}
                      text={out[home.id]
                        ? `${home.full} have been voted out of Last Club Standing. Time to take someone with us.`
                        : `${home.full} are still standing. One club is voted out every night at 8pm, so get your vote in and make sure it isn't us.`} />
                  </div>
                )}
              </div>
            </div>

            <div className={s.board} role="timer" aria-label={state ? `Day ${state.day} of ${state.days}` : "Loading"}>
              <div className={s.boardFace}>
                <Led text={state ? pad(Math.min(state.day, state.days)) : "--"} color="#ff4a3d" className={s.ledDay} />
                <Led text={remaining === null || winner ? "--:--:--" : clock(remaining)} color="#5dff8f" className={s.ledClock} />
              </div>
              <div className={s.boardLabels}>
                <span>Day</span>
                <span aria-live="polite">{winner ? "Full time" : counting ? "Counting the votes" : early ? "Until voting opens" : "Until the reveal"}</span>
              </div>
              <div className={s.boardVotes} role="img" aria-label={votes === null ? "Votes cast: loading" : `${plural(votes, "vote")} cast so far`}>
                <span>Votes cast</span>
                <Led text={votes === null ? "------" : String(votes).padStart(6, " ")} color="#ffc23d" className={s.ledVotes} />
              </div>
            </div>
          </div>

          <dl className={s.stats}>
            <div><dt>still standing</dt><dd>{left}</dd></div>
            {state && !early && state.votesToday > 0 && <div><dt>secret {state.votesToday === 1 ? "vote" : "votes"} today</dt><dd>{num(state.votesToday)}</dd></div>}
            {me && me.streak > 0 && <div><dt>in a row for you</dt><dd>{me.streak}</dd></div>}
            {last && (
              <div className={s.statLast}>
                <dt>{last.out ? "last one out" : "behind in the final"}</dt>
                <dd><button type="button" onClick={() => setShowReveal(true)}>{clubName(last.lead)}</button></dd>
              </div>
            )}
          </dl>
        </div>
      </header>

      <div className={`${s.wrap} ${s.main}`}>
        <main ref={racks} className={s.racks}>
          <label className={s.search}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a club" aria-label="Find a club" autoComplete="off" />
          </label>

          {!anyMatch && <p className={s.lead}>No club called &ldquo;{query}&rdquo; in the top four divisions.</p>}

          {DIVISIONS.map((division) => {
            const all = CLUBS.filter((club) => club.division === division.id);
            const clubs = all.filter(matches);
            if (!clubs.length) return null;
            return (
              <section key={division.id} aria-label={division.name}>
                <h2 className={s.rackName}>{division.name} <small>{all.filter((c) => !out[c.id]).length} of {all.length} left</small></h2>
                <ul className={s.rack}>
                  {clubs.map((club) => {
                    const day = out[club.id];
                    const voted = me?.vote === club.id;
                    const guessed = me?.guess === club.id;
                    return (
                      <li key={club.id}>
                        <button type="button" className={s.peg} data-out={day ? true : undefined} data-home={focus === club.id || undefined}
                          onClick={() => setPicked(club.id)} disabled={!state}
                          aria-label={day ? `${club.full}, voted out on day ${day}` : `${club.full}${voted ? ", your vote today" : ""}${guessed ? ", your guess" : ""}`}>
                          {day ? <span className={s.tapeOut}>Day {day}</span> : <Kit club={club} className={s.kit} />}
                          {(voted || guessed) && !day && (
                            <span className={voted ? s.tagVote : s.tagGuess}>{voted && guessed ? "Vote + guess" : voted ? "Your vote" : "Your guess"}</span>
                          )}
                          <span className={s.name}>{club.name}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </main>

        <aside className={s.side}>
          {last && (
            <section>
              <h2>Day {last.day}: {clubName(last.lead)} {last.out ? "out" : "behind"}</h2>
              <Count reveal={last} />
            </section>
          )}

          {!winner && (
            <section>
              <h2>Loudest fans today</h2>
              {state?.fans.length ? (
                <ol className={s.fans}>
                  {state.fans.map(([id, votes]) => (
                    <li key={id}>
                      {findClub(id) && <Kit club={findClub(id) as Club} />}
                      <span>{clubName(id)}</span><b>{plural(votes, "vote")}</b>
                    </li>
                  ))}
                </ol>
              ) : <p className={s.note}>{early ? "Voting opens at midnight UK time. Be first and put your club at the top." : "No fans have voted yet today. Put your club at the top."}</p>}
            </section>
          )}

          {!winner && (
            <section>
              <h2>Votes coming in</h2>
              {state?.feed.length ? (
                <ul className={s.feed}>
                  {state.feed.map((row, i) => (
                    <li key={`${row.at}-${i}`}>
                      <span>{row.fan ? `${/^[AEIO]/.test(clubName(row.fan)) ? "An" : "A"} ${clubName(row.fan)} fan` : "A neutral"} voted out <b>{clubName(row.club)}</b>{row.reason && <i> {reasonLabel(row.reason)}</i>}</span>
                      <time>{now === null ? "" : ago(now - row.at)}</time>
                    </li>
                  ))}
                </ul>
              ) : <p className={s.note}>{early ? "Every vote shows up here from midnight." : "The first vote of the day is still there for the taking."}</p>}
            </section>
          )}

          <section className={s.rules}>
            <h2>The rules</h2>
            <ul>
              <li>You get one vote a day to send a club out, and one guess at who goes.</li>
              <li>The count is secret until 8pm UK time. The club with the most votes is out for good.</li>
              <li>Level on votes? The club with more votes across the whole game goes. Still level, we toss a coin.</li>
              <li>When two clubs are left they play a final over two legs, on days 91 and 92. The champions are crowned on 18 March 2027.</li>
            </ul>
            {!winner && <Reminder />}
          </section>
        </aside>
      </div>

      <footer className={s.foot}>
        <div className={s.wrap}>
          <p>A fan-made game from <Link href="/verkefni">Vibe Ísland</Link>, not connected to any club or league. Divisions are from the 2026-27 season.</p>
          <p>We store a random ID from your browser with your votes. Your network address is scrambled, used only to stop vote stuffing, and deleted at each reveal.</p>
        </div>
      </footer>

      {state && !winner && (
        <div className={s.dock}>
          <div className={s.wrap}>
            {early && !me?.vote ? (
              <p><b>Voting opens at midnight</b> UK time. Choose your target.</p>
            ) : !me?.vote ? (
              <p><b>Tap a shirt</b> to vote that club out</p>
            ) : !me.guess ? (
              <>
                <p>You voted out <b>{clubName(me.vote)}</b>. Tap the shirt you think goes next.</p>
                <button type="button" className={s.btnTape} onClick={() => setPicked(me.vote)}>Guess {clubName(me.vote)}</button>
              </>
            ) : (
              <>
                <p>Voted out <b>{clubName(me.vote)}</b>, guessed <b>{clubName(me.guess)}</b></p>
                <button type="button" className={s.btnTape} onClick={() => setPicked(me.vote)}>Share</button>
              </>
            )}
          </div>
        </div>
      )}

      {pickedClub && state && (
        <ClubSheet key={pickedClub.id} club={pickedClub} state={state} early={early} me={me} supports={focus ?? ""}
          onVote={vote} onGuess={guess} onPickGuess={toRacks} onClose={() => setPicked(null)} />
      )}
      {state && !pickedClub && (showReveal || unseen) && last && (
        <RevealModal state={state} me={me} onClose={() => { setShowReveal(false); markSeen(); }} />
      )}
    </div>
  );
}
