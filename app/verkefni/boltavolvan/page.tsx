import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { getProjectBySlug } from "../projects";
import { ProjectEmbed } from "../project-embed";

const project = getProjectBySlug("boltavolvan");

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vibeisland.is"),
  title: "Boltavölvan | Verkefni | Vibe Ísland",
  description: project.description,
  openGraph: {
    title: "Boltavölvan",
    description: project.description,
    url: project.href,
    siteName: "Vibe Ísland",
    type: "website",
    images: [{ url: project.preview, width: 1440, height: 900, alt: project.previewAlt }],
  },
  twitter: { card: "summary_large_image", title: "Boltavölvan", description: project.description, images: [project.preview] },
};

export default function BoltavolvanPage() {
  return (
    <main lang="is" className="flex h-dvh flex-col bg-black text-white">
      <header className="shrink-0 border-b border-mint/15 bg-black px-4 py-2.5 sm:px-6 sm:py-4 lg:px-8">
        <div className="mx-auto flex max-w-[112rem] items-center justify-between gap-5">
          <div className="flex items-center gap-5">
            <Link
              href="/verkefni"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/65 transition hover:text-mint"
            >
              <ArrowLeft className="size-4 transition group-hover:-translate-x-1" />
              Til baka í verkefni
            </Link>
            <span className="h-7 w-px bg-mint/20" />
            <div>
              <h1 className="text-lg font-semibold leading-none">{project.title}</h1>
              <p className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-mint/70 sm:block">{project.status}</p>
            </div>
          </div>

          <p className="hidden max-w-xl items-start gap-3 text-xs leading-5 text-white/52 sm:flex sm:text-right">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-mint" />
            <span>
              Hugsaðu þér mark eða leikmann úr efstu deild karla frá 1985 og svaraðu spurningum völvunnar. <kbd>J</kbd> er já, <kbd>N</kbd> er nei og <kbd>V</kbd> er veit ekki.
            </span>
          </p>
        </div>
      </header>

      {/* on phones the game takes the whole screen below a slim header */}
      <section aria-label="Boltavölvan leikur" className="min-h-0 flex-1">
        <ProjectEmbed src={project.viewerPath} title="Boltavölvan - völvan finnur leikmanninn eða markið sem þú hugsar þér" />
      </section>
    </main>
  );
}
