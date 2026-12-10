import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORY_LABEL, getProject, getProjects, paragraphs } from "@/lib/projects";
import { Reveal } from "@/components/site/reveal";
import { Arrow } from "@/components/site/rail";
import { Footer } from "@/components/site/footer";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) return {};
  const { project } = found;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: `${project.title} — Atelier`, description: project.summary, images: [{ url: project.cover }] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) notFound();
  const { project, next } = found;
  const facts = [
    ["Location", project.location],
    ["Year", String(project.year)],
    ["Size", project.area],
    ["Scope", project.scope],
  ].filter(([, v]) => v);
  // Gallery rhythm: one wide photo, then two side by side, and again.
  const rows: string[][] = [];
  for (let i = 0; i < project.gallery.length; ) {
    const wide = rows.length % 2 === 0;
    rows.push(project.gallery.slice(i, i + (wide ? 1 : 2)));
    i += wide ? 1 : 2;
  }

  return (
    <>
      <main>
        <header className="mx-auto max-w-[1500px] px-5 pt-12 md:px-12 md:pt-20">
          <Link href="/work" className="fade-in group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase hover:text-ink">
            <span className="transition-transform duration-500 group-hover:-translate-x-1">←</span> All work
          </Link>
          <p className="fade-in mt-10 font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase" style={{ "--d": "80ms" } as React.CSSProperties}>
            {CATEGORY_LABEL[project.category]} · {project.year}
          </p>
          <h1 className="mt-4 font-serif text-[clamp(60px,10vw,170px)] leading-[0.9]">
            <span className="line">
              <span style={{ "--d": "120ms" } as React.CSSProperties}>{project.title}</span>
            </span>
          </h1>
          <p className="fade-in mt-8 max-w-2xl text-xl leading-relaxed text-ink-soft" style={{ "--d": "400ms" } as React.CSSProperties}>
            {project.summary}
          </p>
        </header>

        <div className="fade-in relative mx-auto mt-16 aspect-[4/3] max-w-[1500px] overflow-hidden bg-sand md:aspect-[16/9] md:px-12" style={{ "--d": "300ms" } as React.CSSProperties}>
          <div className="relative h-full w-full overflow-hidden">
            <Image src={project.cover} alt={`${project.title}, ${project.location}`} fill priority sizes="100vw" className="settle object-cover" />
          </div>
        </div>

        <section className="mx-auto grid max-w-[1500px] gap-16 px-5 py-24 md:px-12 md:py-32 lg:grid-cols-12">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 self-start lg:col-span-4 lg:grid-cols-1">
            {facts.map(([k, v]) => (
              <div key={k} className="border-t border-line pt-4">
                <dt className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">{k}</dt>
                <dd className="mt-2 text-lg">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-8 lg:col-span-7 lg:col-start-6">
            {paragraphs(project.story).map((p, i) => (
              <Reveal key={i} delay={i * 60}>
                <p className={i === 0 ? "font-serif text-[clamp(28px,2.6vw,40px)] leading-[1.18]" : "text-lg leading-relaxed text-ink-soft"}>{p}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {rows.length > 0 && (
          <section aria-label="Photos" className="mx-auto max-w-[1500px] space-y-4 px-5 md:space-y-6 md:px-12">
            {rows.map((row, r) => (
              <div key={r} className={`grid gap-4 md:gap-6 ${row.length === 2 ? "md:grid-cols-2" : ""}`}>
                {row.map((src, i) => (
                  <Reveal key={src} image delay={i * 120} className={`relative overflow-hidden bg-sand ${row.length === 2 ? "aspect-[4/5]" : "aspect-[16/10]"}`}>
                    <Image src={src} alt={`${project.title}: photo ${r * 2 + i + 1}`} fill sizes={row.length === 2 ? "(min-width:768px) 45vw, 100vw" : "100vw"} className="object-cover" />
                  </Reveal>
                ))}
              </div>
            ))}
          </section>
        )}

        {next && next.slug !== project.slug && (
          <section className="mx-auto max-w-[1500px] px-5 py-28 md:px-12 md:py-40">
            <Link href={`/work/${next.slug}`} className="group grid items-end gap-8 border-t border-line pt-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">Next project</p>
                <p className="mt-4 flex items-center gap-5 font-serif text-[clamp(52px,7vw,120px)] leading-none">
                  {next.title}
                  <Arrow className="size-10 shrink-0 transition-transform duration-700 group-hover:rotate-45 md:size-14" />
                </p>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-sand md:col-span-4 md:col-start-9">
                <Image src={next.cover} alt={next.title} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-soft)] group-hover:scale-105" />
              </div>
            </Link>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
