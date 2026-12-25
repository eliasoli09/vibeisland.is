import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { getProjectBySlug } from "../projects";
import { FullscreenButton, SmaralindViewer } from "./smaralind-viewer";

const project = getProjectBySlug("smaralind");

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vibeisland.is"),
  title: `${project.title} | Verkefni | Vibe Ísland`,
  description: project.description,
  openGraph: {
    title: project.title,
    description: project.description,
    url: project.href,
    siteName: "Vibe Ísland",
    type: "website",
    images: [{ url: project.preview, width: 1280, height: 720, alt: project.previewAlt }],
  },
  twitter: { card: "summary_large_image", title: project.title, description: project.description, images: [project.preview] },
};

export default function SmaralindPage() {
  return (
    <main lang="is" className="flex h-dvh flex-col overflow-hidden bg-black text-white">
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
              <h1 className="text-lg font-semibold leading-none">
                Smáralind 3D<span className="hidden xl:inline">: Jólaskotleikur</span>
              </h1>
              <p className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-mint/70 sm:block">{project.status}</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <p className="hidden max-w-md items-start gap-3 text-xs leading-5 text-white/52 lg:flex lg:text-right">
              <Gamepad2 className="mt-0.5 size-4 shrink-0 text-mint" />
              <span>
                Stýrðu með <kbd>WASD</kbd> og músinni eða með stýripinna, til dæmis PS5-stýripinna. Smelltu í leikinn til að byrja og nota músina.
              </span>
            </p>
            <FullscreenButton />
          </div>
        </div>
        {/* the game draws its own touch buttons on phones and tablets */}
        <p className="mt-2 hidden text-xs leading-5 text-white/52 pointer-coarse:block">
          Á síma og spjaldtölvu birtast snertitakkar í leiknum. Best er að snúa tækinu á hlið.
        </p>
      </header>

      <section aria-label="Smáralind 3D: Jólaskotleikur" className="min-h-0 flex-1">
        <SmaralindViewer src={project.viewerPath} title="Smáralind 3D: Jólaskotleikur - þrívíður skotleikur í Smáralind" />
      </section>
    </main>
  );
}
