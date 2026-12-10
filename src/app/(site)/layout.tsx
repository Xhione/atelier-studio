import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Rail } from "@/components/site/rail";
import { STUDIO } from "@/lib/studio";
import "../globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const description = "Atelier is an interior architecture studio in Copenhagen and Lisbon. Calm homes, hotels and workplaces made with honest materials.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Atelier — Interior architecture studio", template: "%s — Atelier" },
  description,
  openGraph: { title: "Atelier — Quiet rooms, made to last.", description, type: "website", siteName: STUDIO.short },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#f3efe8" };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Scroll animations start hidden only when JavaScript runs, so content is always readable */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">
        <Rail />
        <div className="lg:pl-60">{children}</div>
      </body>
    </html>
  );
}
