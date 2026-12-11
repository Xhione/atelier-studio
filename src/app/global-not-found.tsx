import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Rail } from "@/components/site/rail";
import "./globals.css";

// Shown for any address that matches no page (the site and the admin have separate layouts, so the 404 lives here).
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Page not found — Atelier",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-dvh">
        <Rail />
        <div className="lg:pl-60">
          <main className="mx-auto flex min-h-[70svh] max-w-[1500px] flex-col justify-center px-5 md:px-12">
            <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">404</p>
            <h1 className="mt-6 font-serif text-[clamp(56px,8vw,130px)] leading-none">
              This room is <em>empty.</em>
            </h1>
            <Link href="/work" className="mt-10 self-start border-b border-ink pb-0.5">
              See our work
            </Link>
          </main>
        </div>
      </body>
    </html>
  );
}
