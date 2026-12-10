import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";

// Projects are edited in the admin panel. The site reads them through a cache that the admin actions clear.
export const PROJECTS_TAG = "projects";

export const CATEGORY_LABEL = { RESIDENTIAL: "Residential", HOSPITALITY: "Hospitality", WORKSPACE: "Workspace" } as const;
export type Category = keyof typeof CATEGORY_LABEL;

export type Project = {
  slug: string;
  title: string;
  category: Category;
  location: string;
  year: number;
  area: string;
  scope: string;
  summary: string;
  story: string;
  cover: string;
  gallery: string[];
};

/** Published projects in the studio's order. */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheTag(PROJECTS_TAG);
  cacheLife("max");
  return db.project.findMany({
    where: { published: true },
    orderBy: [{ position: "asc" }, { createdAt: "desc" }],
    select: { slug: true, title: true, category: true, location: true, year: true, area: true, scope: true, summary: true, story: true, cover: true, gallery: true },
  });
}

export async function getProject(slug: string) {
  const all = await getProjects();
  const i = all.findIndex((p) => p.slug === slug);
  if (i < 0) return null;
  return { project: all[i], next: all[(i + 1) % all.length] };
}

export const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
