"use client";

import { useState, type ReactNode } from "react";
import type { Category } from "@/lib/projects";

const FILTERS: { key: Category | "ALL"; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "RESIDENTIAL", label: "Residential" },
  { key: "HOSPITALITY", label: "Hospitality" },
  { key: "WORKSPACE", label: "Workspace" },
];

/** Category filter for the work page. Cards are rendered on the server and passed in. */
export function WorkGrid({ items }: { items: { key: string; category: Category; node: ReactNode }[] }) {
  const [filter, setFilter] = useState<Category | "ALL">("ALL");
  const counts = Object.fromEntries(FILTERS.map((f) => [f.key, f.key === "ALL" ? items.length : items.filter((i) => i.category === f.key).length]));
  const shown = items.filter((i) => filter === "ALL" || i.category === filter);

  return (
    <>
      <div role="tablist" aria-label="Filter projects" className="mb-12 flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-5">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={`text-[15px] transition-colors ${filter === f.key ? "text-ink" : "text-ink-soft hover:text-ink"}`}
          >
            {f.label}
            <sup className="ml-1 font-mono text-[10px]">{counts[f.key]}</sup>
          </button>
        ))}
      </div>
      <div className="grid gap-x-10 gap-y-20 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((i, n) => (
          <div key={i.key} className="fade-in" style={{ "--d": `${(n % 3) * 90}ms` } as React.CSSProperties}>
            {i.node}
          </div>
        ))}
      </div>
    </>
  );
}
