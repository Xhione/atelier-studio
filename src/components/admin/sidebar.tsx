"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Images, Inbox, LayoutDashboard, LogOut } from "lucide-react";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: Images },
  { href: "/admin/inquiries", label: "Requests", icon: Inbox },
];

export function Sidebar({ logoutAction, user, newCount }: { logoutAction: () => Promise<void>; user: { name: string; role: string }; newCount: number }) {
  const path = usePathname();
  const active = (href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));

  return (
    <aside className="flex shrink-0 flex-col border-line lg:sticky lg:top-0 lg:h-dvh lg:w-60 lg:border-r">
      <div className="flex items-center justify-between px-6 py-6">
        <Link href="/admin" className="font-serif text-3xl leading-none">
          Atelier<span className="text-clay">.</span>
        </Link>
        <form action={logoutAction} className="lg:hidden">
          <button className="text-sm text-ink-soft">Sign out</button>
        </form>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:pb-0" aria-label="Admin">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={active(href) ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] transition ${active(href) ? "bg-ink text-paper" : "text-ink-soft hover:bg-paper-2 hover:text-ink"}`}
          >
            <Icon className="size-[17px]" strokeWidth={1.6} aria-hidden />
            {label}
            {href === "/admin/inquiries" && newCount > 0 && (
              <span className={`ml-auto rounded-full px-1.5 font-mono text-[10px] ${active(href) ? "bg-paper text-ink" : "bg-clay text-paper"}`}>{newCount}</span>
            )}
          </Link>
        ))}
        <Link href="/" target="_blank" className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] text-ink-soft hover:bg-paper-2 hover:text-ink lg:mt-auto">
          <ExternalLink className="size-[17px]" strokeWidth={1.6} aria-hidden />
          View website
        </Link>
      </nav>
      <div className="hidden border-t border-line p-4 lg:block">
        <div className="mb-3 flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-sand font-serif text-lg">{user.name.charAt(0)}</span>
          <div className="min-w-0">
            <p className="truncate text-sm">{user.name}</p>
            <p className="font-mono text-[10px] tracking-wide text-ink-soft uppercase">{user.role === "DEMO" ? "Demo access" : "Administrator"}</p>
          </div>
        </div>
        <form action={logoutAction}>
          <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-paper-2 hover:text-ink">
            <LogOut className="size-4" strokeWidth={1.6} aria-hidden /> Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
