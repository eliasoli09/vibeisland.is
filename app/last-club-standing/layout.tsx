import type { Viewport } from "next";
import { Cabin } from "next/font/google";
import localFont from "next/font/local";

// Hammersmith One and Cabin both descend from Johnston's lettering: English station and stadium signs.
// The sign file has no digits (its 1 reads as an I), so they fall through to Cabin. See fonts/README.md.
const sign = localFont({ src: "./fonts/sign.ttf", variable: "--font-lcs-sign", weight: "400", display: "swap", adjustFontFallback: false });
const body = Cabin({ variable: "--font-lcs-body", subsets: ["latin", "latin-ext"], weight: ["400", "600", "700"], display: "swap" });

export const viewport: Viewport = { themeColor: "#0e4b3c" };

export default function LastClubLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${sign.variable} ${body.variable}`}>{children}</div>;
}
