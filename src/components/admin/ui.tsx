import type { ReactNode } from "react";

export const input =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[15px] outline-none transition placeholder:text-ink-soft/50 focus:border-ink focus:ring-4 focus:ring-ink/5 aria-[invalid=true]:border-clay";

export function PageTitle({ kicker, title, children }: { kicker?: string; title: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {kicker && <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">{kicker}</p>}
        <h1 className="mt-2 font-serif text-5xl leading-none">{title}</h1>
      </div>
      {children}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-white/70 ${className}`}>{children}</div>;
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "dark" | "clay" | "muted" }) {
  const tones = {
    neutral: "bg-paper-2 text-ink",
    dark: "bg-ink text-paper",
    clay: "bg-clay/15 text-clay",
    muted: "bg-paper-2 text-ink-soft",
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase ${tones[tone]}`}>{children}</span>;
}

export function Skeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="animate-pulse space-y-3" aria-hidden>
      <div className="h-10 w-56 rounded-lg bg-sand/60" />
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-16 rounded-xl bg-sand/40" />
      ))}
    </div>
  );
}

export const fmtDate = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Copenhagen" });
