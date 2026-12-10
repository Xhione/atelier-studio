"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, STUDIO } from "@/lib/studio";

const isActive = (href: string, path: string) => (href.startsWith("/#") ? false : path === href || path.startsWith(`${href}/`));

/** Desktop: a quiet vertical rail with numbered links. Phone: a top bar with a full-screen menu. */
export function Rail() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col justify-between border-r border-line px-9 py-10 lg:flex">
        <div>
          <Link href="/" className="font-serif text-[34px] leading-none tracking-tight">
            {STUDIO.name}
          </Link>
          <p className="mt-3 font-mono text-[11px] leading-relaxed tracking-wide text-ink-soft uppercase">
            {STUDIO.tagline}
            <br />
            {STUDIO.cities}
          </p>
        </div>

        <nav aria-label="Main">
          <ul className="space-y-4">
            {NAV.map(({ n, label, href }) => {
              const active = isActive(href, path);
              return (
                <li key={href}>
                  <Link href={href} className="group flex items-baseline gap-4" aria-current={active ? "page" : undefined}>
                    <span className="font-mono text-[11px] text-ink-soft">{n}</span>
                    <span className="relative text-[17px] transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-x-1.5">
                      {label}
                      <span className={`absolute -bottom-0.5 left-0 h-px bg-ink transition-all duration-500 ease-[var(--ease-soft)] ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div>
          <Link href="/contact" className="group flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-full border border-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-paper">
              <Arrow className="size-4 transition-transform duration-500 group-hover:rotate-45" />
            </span>
            <span className="text-[13px] leading-snug">
              Book a
              <br />
              consultation
            </span>
          </Link>
          <p className="mt-8 font-mono text-[10px] tracking-wide text-ink-soft uppercase">Demo project · Fictional studio</p>
        </div>
      </aside>

      {/* Phone and tablet */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-paper/85 px-5 py-4 backdrop-blur-md lg:hidden">
        <Link href="/" className="font-serif text-[28px] leading-none" onClick={() => setOpen(false)}>
          {STUDIO.name}
        </Link>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" className="font-mono text-xs tracking-widest uppercase">
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <div
        id="mobile-menu"
        className={`fixed inset-0 top-[61px] z-30 flex flex-col justify-between bg-paper px-5 pt-10 pb-8 transition-[opacity,visibility] duration-500 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <ul className="space-y-2">
          {NAV.map(({ n, label, href }, i) => (
            <li key={href} className={open ? "fade-in" : ""} style={{ "--d": `${80 + i * 70}ms` } as React.CSSProperties}>
              <Link href={href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-line py-4">
                <span className="font-mono text-xs text-ink-soft">{n}</span>
                <span className="font-serif text-5xl">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="font-mono text-xs leading-relaxed text-ink-soft">
          {STUDIO.email}
          <br />
          {STUDIO.phone}
        </div>
      </div>
    </>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden>
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}
