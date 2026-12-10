import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const projects = await getProjects();
  return [
    { url: `${site}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site}/work`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site}/contact`, changeFrequency: "yearly", priority: 0.7 },
    ...projects.map((p) => ({ url: `${site}/work/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.8 })),
  ];
}
