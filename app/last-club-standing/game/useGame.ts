"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { rpc, type ActionResult, type GameState, type Me } from "../lib/api";

const store = {
  get(key: string) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key: string, value: string) { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
};

let memoryDevice = "";
function deviceId() {
  const saved = store.get("lcs-device") ?? memoryDevice;
  if (saved) return saved;
  memoryDevice = crypto.randomUUID();
  store.set("lcs-device", memoryDevice);
  return memoryDevice;
}

const POLL = 20_000;

export function useGame(initial: GameState | null) {
  const [state, setState] = useState(initial);
  const [me, setMe] = useState<Me | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const [unseen, setUnseen] = useState(false);
  const busy = useRef(false);
  const day = useRef(initial?.day ?? 1);

  const refresh = useCallback(async (wantDay: number) => {
    if (busy.current) return;
    busy.current = true;
    try {
      const res = await fetch(`/api/last-club?day=${wantDay}`);
      if (!res.ok) return;
      const next: GameState = await res.json();
      // A cached copy from just before the reveal must not undo a newer one.
      if (next.day < day.current) return;
      const newDay = next.day > day.current;
      day.current = next.day;
      setState(next);
      const latest = next.reveals[0]?.day ?? 0;
      const seen = store.get("lcs-seen");
      // First visit: show the game, not last night's result.
      if (seen === null) store.set("lcs-seen", String(latest));
      else if (latest > Number(seen)) setUnseen(true);
      if (newDay) setMe(await rpc<Me>("lastclub_me", { p_device: deviceId() }));
    } catch { /* offline: the next poll tries again */ } finally {
      busy.current = false;
    }
  }, []);

  useEffect(() => {
    rpc<Me>("lastclub_me", { p_device: deviceId() }).then(setMe, () => {});
    refresh(day.current);
  }, [refresh]);

  const endsAt = state?.endsAt ?? 0;
  const over = Boolean(state?.winner);
  useEffect(() => {
    let last = Date.now();
    const tick = () => {
      const t = Date.now();
      setNow(t);
      if (document.hidden || over) return;
      const due = endsAt > 0 && t >= endsAt;
      if (t - last >= (due ? 2500 : POLL)) {
        last = t;
        refresh(due ? day.current + 1 : day.current);
      }
    };
    const id = setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", tick); };
  }, [endsAt, over, refresh]);

  const vote = useCallback(async (club: string, fan: string | null, reason: string | null): Promise<string | null> => {
    const device = deviceId();
    try {
      const result = await rpc<ActionResult>("lastclub_vote", { p_device: device, p_club: club, p_fan: fan, p_reason: reason });
      setMe(await rpc<Me>("lastclub_me", { p_device: device }));
      if (!result.ok) return result.error;
      setState((prev) => prev && {
        ...prev,
        votesToday: prev.votesToday + 1,
        votesTotal: (prev.votesTotal ?? prev.votesToday) + 1,
        feed: [{ fan, club, reason, at: Date.now() }, ...prev.feed].slice(0, 20),
      });
      return null;
    } catch { return "network"; }
  }, []);

  const guess = useCallback(async (club: string): Promise<string | null> => {
    const device = deviceId();
    try {
      const result = await rpc<ActionResult>("lastclub_guess", { p_device: device, p_club: club });
      setMe(await rpc<Me>("lastclub_me", { p_device: device }));
      return result.ok ? null : result.error;
    } catch { return "network"; }
  }, []);

  const markSeen = useCallback(() => {
    setUnseen(false);
    const latest = state?.reveals[0]?.day;
    if (latest) store.set("lcs-seen", String(latest));
  }, [state]);

  return { state, me, now, unseen, markSeen, vote, guess };
}

export const savedFan = {
  get: () => store.get("lcs-fan"),
  set: (value: string) => store.set("lcs-fan", value),
};
