import { Suspense } from "react";
import Link from "next/link";
import { requireViewer } from "@/lib/admin";
import { ProjectForm } from "@/components/admin/project-form";
import { PageTitle, Skeleton } from "@/components/admin/ui";

export const metadata = { title: "New project" };

async function NewProjectPageContent() {
  await requireViewer();
  return (
    <>
      <Link href="/admin/projects" className="text-sm text-ink-soft hover:text-ink">
        ← Projects
      </Link>
      <div className="mt-4">
        <PageTitle kicker="New project" title="Add a project" />
      </div>
      <ProjectForm projectId={null} />
    </>
  );
}

export default function NewProjectPage() {
  return (
    <Suspense fallback={<Skeleton rows={5} />}>
      <NewProjectPageContent />
    </Suspense>
  );
}
