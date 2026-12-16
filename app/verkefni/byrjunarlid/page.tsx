import type { Metadata } from "next";
import Link from "next/link";
import { Archivo, Geist, Playfair_Display } from "next/font/google";
import { ArrowLeft, Shirt } from "lucide-react";
import { getProjectBySlug } from "../projects";
import { XiGame } from "./game/XiGame";

// The game keeps its own typefaces; only this page loads them.
const geist = Geist({ variable: "--font-xi-sans", subsets: ["latin", "latin-ext"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["800"] });
const serif = Playfair_Display({ variable: "--font-xi-serif", subsets: ["latin", "latin-ext"], weight: ["700"], display: "swap" });

const project = getProjectBySlug("byrjunarlid");
const title = "Byrjunarliðið | Verkefni | Vibe Ísland";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vibeisland.is"),
  title,
  description: project.description,
  openGraph: {
    title: "Byrjunarliðið",
    description: project.description,
    url: project.href,
    siteName: "Vibe Ísland",
    type: "website",
    images: [{ url: project.preview, width: 1440, height: 900, alt: project.previewAlt }],
  },
  twitter: { card: "summary_large_image", title: "Byrjunarliðið", description: project.description, images: [project.preview] },
};

export default function ByrjunarlidPage() {
  return (
    <main lang="is" className="flex min-h-dvh flex-col bg-black text-white">
      <header className="shrink-0 border-b border-mint/15 bg-black px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[112rem] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
              <p className="text-lg font-semibold leading-none">{project.title}</p>
              <p className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-mint/70 sm:block">{project.status}</p>
            </div>
          </div>

          <p className="hidden max-w-xl items-start gap-3 text-xs leading-5 text-white/52 sm:flex sm:text-right">
            <Shirt className="mt-0.5 size-4 shrink-0 text-mint" />
            <span>Veldu treyju, skrifaðu eftirnafnið og finndu alla ellefu. Nýr leikur á hverjum degi í þremur erfiðleikastigum.</span>
          </p>
        </div>
      </header>

      {/* isolate keeps the game's night-sky backdrop (z-index -1) above the page's black */}
      <section
        aria-label="Byrjunarliðið leikur"
        className={`${geist.variable} ${archivo.variable} ${serif.variable} relative isolate flex-1 overflow-x-clip bg-[#030a1c] px-4 pb-11 pt-[34px]`}
        style={{ fontFamily: "var(--font-xi-sans), system-ui, sans-serif" }}
      >
        <XiGame />
      </section>
    </main>
  );
}
