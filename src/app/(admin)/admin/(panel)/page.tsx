import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { requireViewer } from "@/lib/admin";
import { db } from "@/lib/db";
import { CATEGORY_LABEL } from "@/lib/projects";
import { Badge, Card, PageTitle, fmtDate, Skeleton } from "@/components/admin/ui";

export const metadata = { title: "Overview" };

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000);

async function OverviewContent() {
  const viewer = await requireViewer();
  const [projects, drafts, newCount, monthCount, recent, latest] = await Promise.all([
    db.project.count({ where: { published: true } }),
    db.project.count({ where: { published: false } }),
    db.inquiry.count({ where: { status: "NEW" } }),
    db.inquiry.count({ where: { createdAt: { gte: daysAgo(30) } } }),
    db.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 4 }),
    db.project.findMany({ orderBy: { updatedAt: "desc" }, take: 3, select: { id: true, title: true, cover: true, category: true, updatedAt: true, published: true } }),
  ]);
  const first = viewer.name.split(" ")[0];

  return (
    <>
      <PageTitle kicker="Overview" title={<>Good day, <em>{first}.</em></>}>
        <Link href="/admin/projects/new" className="rounded-full bg-ink px-5 py-2.5 text-paper hover:bg-clay">
          + New project
        </Link>
      </PageTitle>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Projects online", value: projects, href: "/admin/projects" },
          { label: "Drafts", value: drafts, href: "/admin/projects" },
          { label: "New requests", value: newCount, href: "/admin/inquiries", accent: newCount > 0 },
          { label: "Requests, last 30 days", value: monthCount, href: "/admin/inquiries" },
        ].map((s) => (
          <Link key={s.label} href={s.href} className="group">
            <Card className="p-5 transition group-hover:border-ink">
              <p className="font-mono text-[10px] tracking-[0.16em] text-ink-soft uppercase">{s.label}</p>
              <p className={`mt-4 font-serif text-6xl leading-none ${s.accent ? "text-clay" : ""}`}>{s.value}</p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <section className="min-w-0">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="font-serif text-3xl">Latest requests</h2>
            <Link href="/admin/inquiries" className="text-sm text-ink-soft hover:text-ink">
              All requests →
            </Link>
          </div>
          <Card className="divide-y divide-line">
            {recent.length === 0 && <p className="p-5 text-ink-soft">No requests yet.</p>}
            {recent.map((q) => (
              <Link key={q.id} href={`/admin/inquiries#${q.id}`} className="flex items-start justify-between gap-4 p-5 hover:bg-paper-2/60">
                <div className="min-w-0">
                  <p className="flex items-center gap-2">
                    {q.name} {q.status === "NEW" && <Badge tone="clay">New</Badge>}
                  </p>
                  <p className="mt-1 truncate text-sm text-ink-soft">
                    {q.projectType} · {q.budget} · {q.message}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-ink-soft">{fmtDate(q.createdAt)}</span>
              </Link>
            ))}
          </Card>
        </section>

        <section className="min-w-0">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="font-serif text-3xl">Recently edited</h2>
            <Link href="/admin/projects" className="text-sm text-ink-soft hover:text-ink">
              All projects →
            </Link>
          </div>
          <div className="space-y-3">
            {latest.map((p) => (
              <Link key={p.id} href={`/admin/projects/${p.id}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-white/70 p-3 hover:border-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.cover.replace(/w=\d+/, "w=200")} alt="" className="size-16 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-serif text-2xl leading-tight">{p.title}</p>
                  <p className="font-mono text-[10px] tracking-wide text-ink-soft uppercase">
                    {CATEGORY_LABEL[p.category]} · {p.published ? "Online" : "Draft"}
                  </p>
                </div>
                <ArrowUpRight className="size-4 text-ink-soft transition group-hover:rotate-45 group-hover:text-ink" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default function Overview() {
  return (
    <Suspense fallback={<Skeleton rows={5} />}>
      <OverviewContent />
    </Suspense>
  );
}
