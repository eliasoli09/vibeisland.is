import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Game } from "../game/Game";
import { PATH, SITE, loadState } from "../lib/api";
import { CLUBS, findClub } from "../lib/clubs";

export const revalidate = 30;
export const dynamicParams = false;

type Props = { params: Promise<{ club: string }> };

export const generateStaticParams = () => CLUBS.map((club) => ({ club: club.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const club = findClub((await params).club);
  if (!club) return {};
  const title = `Keep ${club.full} standing | Last Club Standing`;
  const description = `One English club is voted out every night at 8pm until one is left. Vote for somebody else and keep ${club.full} in it.`;
  const url = `${PATH}/${club.id}`;
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Last Club Standing", type: "website", locale: "en_GB" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ClubPage({ params }: Props) {
  const club = findClub((await params).club);
  if (!club) notFound();
  return <Game initial={await loadState()} focus={club.id} />;
}
