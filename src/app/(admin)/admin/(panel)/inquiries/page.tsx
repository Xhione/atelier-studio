import { Suspense } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { requireViewer } from "@/lib/admin";
import { db } from "@/lib/db";
import { setInquiryStatus } from "../../project-actions";
import { Badge, PageTitle, fmtDate, Skeleton } from "@/components/admin/ui";

export const metadata = { title: "Requests" };

const TABS = [
  { key: "NEW", label: "New" },
  { key: "REPLIED", label: "Replied" },
  { key: "ARCHIVED", label: "Archived" },
] as const;
type Status = (typeof TABS)[number]["key"];

async function InquiriesPageContent({ searchParams }: PageProps<"/admin/inquiries">) {
  await requireViewer();
  const { status: raw } = await searchParams;
  const status: Status = TABS.some((t) => t.key === raw) ? (raw as Status) : "NEW";
  const [items, counts] = await Promise.all([
    db.inquiry.findMany({ where: { status }, orderBy: { createdAt: "desc" }, take: 100 }),
    db.inquiry.groupBy({ by: ["status"], _count: true }),
  ]);
  const count = (s: Status) => counts.find((c) => c.status === s)?._count ?? 0;

  return (
    <>
      <PageTitle kicker="Consultation form" title="Requests" />
      <nav className="mb-8 flex gap-6 border-b border-line" aria-label="Filter requests">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={`/admin/inquiries?status=${t.key}`}
            aria-current={status === t.key ? "page" : undefined}
            className={`-mb-px border-b-2 pb-3 transition ${status === t.key ? "border-ink" : "border-transparent text-ink-soft hover:text-ink"}`}
          >
            {t.label} <sup className="font-mono text-[10px]">{count(t.key)}</sup>
          </Link>
        ))}
      </nav>

      {items.length === 0 && <p className="py-16 text-center text-ink-soft">Nothing here.</p>}
      <ul className="space-y-4">
        {items.map((q) => (
          <li key={q.id} id={q.id} className="scroll-mt-8 rounded-2xl border border-line bg-white/70 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-serif text-3xl leading-tight">{q.name}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {q.email} · {fmtDate(q.createdAt)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>{q.projectType}</Badge>
                <Badge tone="clay">{q.budget}</Badge>
                {q.timeline && <Badge tone="muted">{q.timeline}</Badge>}
              </div>
            </div>
            <p className="mt-4 max-w-3xl leading-relaxed whitespace-pre-line">{q.message}</p>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
              <a
                href={`mailto:${q.email}?subject=${encodeURIComponent("Your project with Atelier")}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-paper hover:bg-clay"
              >
                <Mail className="size-4" strokeWidth={1.6} /> Reply by email
              </a>
              {TABS.filter((t) => t.key !== q.status).map((t) => (
                <form key={t.key} action={setInquiryStatus}>
                  <input type="hidden" name="id" value={q.id} />
                  <input type="hidden" name="status" value={t.key} />
                  <button className="rounded-full border border-line px-4 py-2 text-sm hover:border-ink">
                    {t.key === "NEW" ? "Mark as new" : t.key === "REPLIED" ? "Mark as replied" : "Archive"}
                  </button>
                </form>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function InquiriesPage(props: PageProps<"/admin/inquiries">) {
  return (
    <Suspense fallback={<Skeleton rows={5} />}>
      <InquiriesPageContent {...props} />
    </Suspense>
  );
}
