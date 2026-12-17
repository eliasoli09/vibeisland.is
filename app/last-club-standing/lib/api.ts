export type TopRow = { club: string; votes: number; fans: [club: string, votes: number][]; reason: string | null };

export type RevealRow = {
  day: number;
  /** Most votes that day. Same as `out`, except after the first leg of the final when nobody leaves. */
  lead: string;
  out: string | null;
  level: boolean;
  total: number;
  guessers: number;
  right: number;
  top: TopRow[];
};

export type GameState = {
  day: number;
  days: number;
  /** When the first vote can be cast. */
  opensAt?: number;
  endsAt: number;
  out: Record<string, number>;
  winner: string | null;
  votesToday: number;
  /** Every vote since day 1. */
  votesTotal?: number;
  fans: [club: string, votes: number][];
  feed: { fan: string | null; club: string; reason: string | null; at: number }[];
  reveals: RevealRow[];
};

export type Me = {
  day: number;
  vote: string | null;
  guess: string | null;
  lastGuess: string | null;
  played: number;
  right: number;
  streak: number;
};

export type ActionResult = { ok: true; day: number } | { ok: false; error: string };

// The publishable key only opens the four lastclub_* functions; the tables sit in a schema the API does not expose.
const URL_BASE = "https://imzqngcwykvqxzylhujf.supabase.co/rest/v1/rpc";
const KEY = "sb_publishable_33PGYWKmqvdCDUkwRnthrQ_vgQiQsEE";

export async function rpc<T>(fn: string, args: Record<string, unknown> = {}, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${URL_BASE}/${fn}`, {
    ...init,
    method: "POST",
    headers: { apikey: KEY, "content-type": "application/json" },
    body: JSON.stringify(args),
  });
  if (!res.ok) throw new Error(`${fn} failed: ${res.status}`);
  return res.json() as Promise<T>;
}

/** For server rendering: a missing state must never take the page down, the browser fetches its own right after. */
export async function loadState(): Promise<GameState | null> {
  try {
    return await rpc<GameState>("lastclub_state", {}, { next: { revalidate: 30 }, signal: AbortSignal.timeout(5000) });
  } catch (error) {
    console.error("Last Club Standing state unavailable", error);
    return null;
  }
}

export const REASONS: readonly { id: string; label: string }[] = [
  { id: "rivals", label: "Local rivals" },
  { id: "owners", label: "The owners" },
  { id: "fans", label: "Their fans" },
  { id: "football", label: "The football" },
  { id: "var", label: "VAR helps them" },
  { id: "luck", label: "Jammy" },
  { id: "ticket-prices", label: "Ticket prices" },
  { id: "everything", label: "Everything" },
];

export const reasonLabel = (id: string | null) => REASONS.find((r) => r.id === id)?.label;

export const ERRORS: Record<string, string> = {
  not_open: "Voting opens at midnight UK time, as Thursday 17 December begins. Come back then.",
  already_voted: "You have already voted today. Come back after the 8pm reveal.",
  already_guessed: "Your guess is already in.",
  vote_first: "Vote a club out first, then make your guess.",
  club_out: "That club is already out. Pick one that is still hanging.",
  network_full: "Too many votes from this network today. Switch to mobile data or another wifi and try again.",
  game_over: "The game is over. There is a champion.",
};
export const errorText = (code: string) => ERRORS[code] ?? "Your vote did not go through. Check your connection and try again.";

export const SITE = "https://www.vibeisland.is";
export const PATH = "/last-club-standing";

/** The post X opens with after a vote. Carries its own link, so the line breaks stay as written. */
export const votePost = (club: string) => `I’ve just voted to eliminate ${club} from Last Club Standing. 👋

One club gets voted out every day until we find the most likeable club in English football. 🏆

Think your club can survive? 👀

Cast your vote 👇
${SITE}${PATH}`;
