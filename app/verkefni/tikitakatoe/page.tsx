import type { Metadata } from "next";
import Link from "next/link";
import { Bowlby_One, Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug } from "../projects";
import { TikiTaka } from "./game/TikiTaka";

const display = Bowlby_One({ variable: "--font-ttt-display", subsets: ["latin"], weight: "400" });
const texti = Sofia_Sans({ variable: "--font-ttt-texti", subsets: ["latin", "latin-ext"] });
const mjo = Sofia_Sans_Extra_Condensed({ variable: "--font-ttt-mjo", subsets: ["latin", "latin-ext"] });

const project = getProjectBySlug("tikitakatoe");
const title = "Tiki Taka Toe | Verkefni | Vibe Ísland";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vibeisland.is"),
  title,
  description: project.description,
  openGraph: {
    title: "Tiki Taka Toe",
    description: project.description,
    url: project.href,
    siteName: "Vibe Ísland",
    type: "website",
    images: [{ url: project.preview, width: 1440, height: 900, alt: project.previewAlt }],
  },
  twitter: { card: "summary_large_image", title: "Tiki Taka Toe", description: project.description, images: [project.preview] },
};

export default function TikiTakaToePage() {
  return (
    <main lang="is" className="flex min-h-dvh flex-col bg-black text-white">
      <header className="shrink-0 border-b border-mint/15 bg-black px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[112rem] items-center gap-5">
          <Link
            href="/verkefni"
            className="group inline-flex shrink-0 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/65 transition hover:text-mint"
          >
            <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
            Til baka í verkefni
          </Link>
          <span className="h-7 w-px bg-mint/20" />
          <p className="text-lg font-semibold leading-none">{project.title}</p>
        </div>
      </header>
      <section aria-label="Tiki Taka Toe leikur" className={`${display.variable} ${texti.variable} ${mjo.variable} grid flex-1`}>
        <TikiTaka />
      </section>
    </main>
  );
}
