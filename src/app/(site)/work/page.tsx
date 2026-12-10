import type { Metadata } from "next";
import { getProjects } from "@/lib/projects";
import { ProjectCard } from "@/components/site/project-card";
import { WorkGrid } from "@/components/site/work-grid";
import { Footer } from "@/components/site/footer";

export const metadata: Metadata = {
  title: "Work",
  description: "Homes, hotels, cafés and offices designed by Atelier in Denmark, Portugal and Germany.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getProjects();
  return (
    <>
      <main className="mx-auto max-w-[1500px] px-5 pt-16 pb-32 md:px-12 md:pt-24">
        <p className="fade-in font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">(01) Work</p>
        <h1 className="mt-6 font-serif text-[clamp(64px,9vw,150px)] leading-[0.9]">
          <span className="line">
            <span style={{ "--d": "100ms" } as React.CSSProperties}>Every room</span>
          </span>
          <span className="line">
            <span style={{ "--d": "250ms" } as React.CSSProperties}>
              <em>tells its own story.</em>
            </span>
          </span>
        </h1>
        <p className="fade-in mt-8 mb-20 max-w-lg text-lg leading-relaxed text-ink-soft" style={{ "--d": "500ms" } as React.CSSProperties}>
          A selection of homes, hotels, cafés and workplaces from the last few years.
        </p>
        <WorkGrid
          items={projects.map((p, i) => ({
            key: p.slug,
            category: p.category,
            node: <ProjectCard project={p} priority={i < 3} sizes="(min-width:1280px) 30vw, (min-width:768px) 45vw, 100vw" />,
          }))}
        />
      </main>
      <Footer />
    </>
  );
}
