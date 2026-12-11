import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { requireViewer } from "@/lib/admin";
import { db } from "@/lib/db";
import { deleteProject } from "../../../project-actions";
import { ProjectForm } from "@/components/admin/project-form";
import { PageTitle, Skeleton } from "@/components/admin/ui";
import { ConfirmButton } from "@/components/admin/confirm-button";

export const metadata = { title: "Edit project" };

async function EditProjectPageContent({ params, searchParams }: PageProps<"/admin/projects/[id]">) {
  await requireViewer();
  const [{ id }, { created }] = await Promise.all([params, searchParams]);
  const p = await db.project.findUnique({ where: { id } });
  if (!p) notFound();

  return (
    <>
      <Link href="/admin/projects" className="text-sm text-ink-soft hover:text-ink">
        ← Projects
      </Link>
      <div className="mt-4">
        <PageTitle kicker={p.published ? "Online" : "Draft"} title={p.title}>
          {p.published && (
            <Link href={`/work/${p.slug}`} target="_blank" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-ink">
              View on website <ExternalLink className="size-3.5" />
            </Link>
          )}
        </PageTitle>
      </div>
      {created && <p className="mb-6 rounded-lg bg-ink/5 px-4 py-3 text-sm">Project created{p.published ? " and published" : ""}.</p>}
      <ProjectForm
        projectId={p.id}
        initial={{
          title: p.title,
          slug: p.slug,
          category: p.category,
          location: p.location,
          year: p.year,
          area: p.area,
          scope: p.scope,
          summary: p.summary,
          story: p.story,
          cover: p.cover,
          gallery: p.gallery,
          published: p.published,
        }}
      />
      <form action={deleteProject} className="mt-12 flex items-center justify-between gap-4 rounded-2xl border border-line p-5">
        <input type="hidden" name="id" value={p.id} />
        <div>
          <p>Delete this project</p>
          <p className="text-sm text-ink-soft">It disappears from the website. This cannot be undone.</p>
        </div>
        <ConfirmButton message={`Delete “${p.title}”? This cannot be undone.`}>Delete</ConfirmButton>
      </form>
    </>
  );
}

export default function EditProjectPage(props: PageProps<"/admin/projects/[id]">) {
  return (
    <Suspense fallback={<Skeleton rows={5} />}>
      <EditProjectPageContent {...props} />
    </Suspense>
  );
}
