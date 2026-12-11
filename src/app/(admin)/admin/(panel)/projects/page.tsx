import { Suspense } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil } from "lucide-react";
import { requireViewer } from "@/lib/admin";
import { db } from "@/lib/db";
import { CATEGORY_LABEL } from "@/lib/projects";
import { moveProject, restoreSamples, togglePublished } from "../../project-actions";
import { Badge, PageTitle, Skeleton } from "@/components/admin/ui";

export const metadata = { title: "Projects" };

async function ProjectsPageContent({ searchParams }: PageProps<"/admin/projects">) {
  const viewer = await requireViewer();
  const { restored } = await searchParams;
  const projects = await db.project.findMany({
    orderBy: [{ position: "asc" }, { createdAt: "desc" }],
    select: { id: true, slug: true, title: true, category: true, location: true, year: true, cover: true, gallery: true, published: true },
  });

  return (
    <>
      <PageTitle kicker={`${projects.length} projects`} title="Projects">
        <Link href="/admin/projects/new" className="rounded-full bg-ink px-5 py-2.5 text-paper hover:bg-clay">
          + New project
        </Link>
      </PageTitle>
      <p className="-mt-4 mb-8 max-w-xl text-ink-soft">The order here is the order on the website. Hidden projects stay saved as drafts.</p>
      {restored && <p className="mb-6 rounded-lg bg-ink/5 px-4 py-3 text-sm">The sample projects are back.</p>}

      <ol className="space-y-3">
        {projects.map((p, i) => (
          <li key={p.id} className={`flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-line bg-white/70 p-3 sm:flex-nowrap sm:pr-4 ${p.published ? "" : "opacity-60"}`}>
            <span className="hidden w-6 text-center font-mono text-xs text-ink-soft sm:block">{String(i + 1).padStart(2, "0")}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.cover.replace(/w=\d+/, "w=240")} alt="" className="h-20 w-16 shrink-0 rounded-lg object-cover" />
            <Link href={`/admin/projects/${p.id}`} className="min-w-0 flex-1">
              <p className="truncate font-serif text-2xl leading-tight hover:text-clay">{p.title}</p>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
                <Badge tone="muted">{CATEGORY_LABEL[p.category]}</Badge>
                {p.location} · {p.year} · {p.gallery.length} photos
                {!p.published && <Badge tone="dark">Draft</Badge>}
              </p>
            </Link>
            <div className="flex w-full shrink-0 items-center justify-end gap-1 border-t border-line pt-2 sm:w-auto sm:border-0 sm:pt-0">
              <form action={moveProject}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="dir" value="up" />
                <Icon label="Move up" disabled={i === 0}>
                  <ArrowUp className="size-4" />
                </Icon>
              </form>
              <form action={moveProject}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="dir" value="down" />
                <Icon label="Move down" disabled={i === projects.length - 1}>
                  <ArrowDown className="size-4" />
                </Icon>
              </form>
              <form action={togglePublished}>
                <input type="hidden" name="id" value={p.id} />
                <Icon label={p.published ? "Hide from website" : "Show on website"}>{p.published ? <Eye className="size-4" /> : <EyeOff className="size-4" />}</Icon>
              </form>
              <Link href={`/admin/projects/${p.id}`} aria-label="Edit" title="Edit" className="grid size-9 place-items-center rounded-full hover:bg-paper-2">
                <Pencil className="size-4" />
              </Link>
            </div>
          </li>
        ))}
      </ol>

      {viewer.role === "DEMO" && process.env.DEMO_MODE === "true" && (
        <form action={restoreSamples} className="mt-10 border-t border-line pt-6 text-sm text-ink-soft">
          Made a mess? <button className="underline underline-offset-4 hover:text-ink">Restore the sample projects</button>
        </form>
      )}
    </>
  );
}

function Icon({ label, disabled, children }: { label: string; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button aria-label={label} title={label} disabled={disabled} className="grid size-9 place-items-center rounded-full hover:bg-paper-2 disabled:opacity-25">
      {children}
    </button>
  );
}

export default function ProjectsPage(props: PageProps<"/admin/projects">) {
  return (
    <Suspense fallback={<Skeleton rows={5} />}>
      <ProjectsPageContent {...props} />
    </Suspense>
  );
}
