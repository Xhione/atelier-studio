import Image from "next/image";
import Link from "next/link";
import { CATEGORY_LABEL, type Project } from "@/lib/projects";
import { Reveal } from "@/components/site/reveal";

/** A project in a grid: photo that opens on scroll and slowly zooms on hover, then title and facts. */
export function ProjectCard({ project, ratio = "aspect-[4/5]", sizes, priority = false }: { project: Project; ratio?: string; sizes: string; priority?: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <Reveal image className={`relative overflow-hidden bg-sand ${ratio}`}>
        <Image
          src={project.cover}
          alt={`${project.title}, ${project.location}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover !transition-transform !duration-[1600ms] ease-[var(--ease-soft)] group-hover:!scale-[1.04]"
        />
      </Reveal>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-[28px] leading-none md:text-[34px]">{project.title}</h3>
        <span className="shrink-0 font-mono text-[11px] tracking-wide text-ink-soft uppercase">
          {CATEGORY_LABEL[project.category]} · {project.year}
        </span>
      </div>
      <p className="mt-2 text-[15px] text-ink-soft">{project.location}</p>
    </Link>
  );
}
