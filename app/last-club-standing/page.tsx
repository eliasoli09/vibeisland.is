import type { Metadata } from "next";
import { Game } from "./game/Game";
import { PATH, SITE, loadState } from "./lib/api";

export const revalidate = 30;

const title = "Last Club Standing: vote one English club out every day";
const description =
  "All 92 Premier League and EFL clubs. You get one secret vote a day, and every night at 8pm the club with the most votes is out. Guess who goes, keep your streak and save your club.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: { title, description, url: PATH, siteName: "Last Club Standing", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image", title, description },
};

export default async function LastClubPage() {
  return <Game initial={await loadState()} />;
}
