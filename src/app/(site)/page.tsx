import Image from "next/image";
import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { DETAIL_IMAGES, HERO_IMAGE, STUDIO_IMAGE } from "@/lib/sample-projects";
import { STUDIO } from "@/lib/studio";
import { ProjectCard } from "@/components/site/project-card";
import { Reveal } from "@/components/site/reveal";
import { Arrow } from "@/components/site/rail";
import { Footer } from "@/components/site/footer";

const SERVICES = [
  { n: "01", title: "Interior architecture", text: "Plans, light and materials for a whole home or a single floor. We start from how you live, not from a style." },
  { n: "02", title: "Renovation & joinery", text: "We draw every cabinet, door and shelf and work with local makers, so storage disappears into the walls." },
  { n: "03", title: "Furniture & styling", text: "Custom pieces, vintage finds and the last cushion. Delivered and placed, ready to live in." },
  { n: "04", title: "Hotels, cafés & offices", text: "Spaces for guests and teams that stay calm on a busy day and are easy to maintain." },
];

const STEPS = [
  { n: "01", title: "Conversation", time: "Week 1", text: "We visit, listen and measure. You get a short proposal with a fixed fee." },
  { n: "02", title: "Concept", time: "3–4 weeks", text: "Plans, materials and a clear budget. Nothing is ordered until you are sure." },
  { n: "03", title: "Details", time: "4–8 weeks", text: "Drawings, joinery and sourcing. Every handle and lamp is chosen." },
  { n: "04", title: "Delivery", time: "On site", text: "We manage the work with your builder until the last cushion is in place." },
];

const STATS = [
  { value: "12", label: "years of practice" },
  { value: "86", label: "finished projects" },
  { value: "4", label: "countries" },
  { value: "2", label: "studios" },
];

export default async function HomePage() {
  const projects = await getProjects();
  const featured = projects.slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Atelier",
    description: "Interior architecture studio in Copenhagen and Lisbon.",
    email: STUDIO.email,
    telephone: STUDIO.phone,
    address: { "@type": "PostalAddress", streetAddress: "Bredgade 21", postalCode: "1260", addressLocality: "Copenhagen", addressCountry: "DK" },
    foundingDate: String(STUDIO.founded),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        {/* ---------- hero ---------- */}
        <section className="mx-auto grid max-w-[1500px] gap-12 px-5 pt-10 pb-20 md:px-12 lg:min-h-svh lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-16">
          <div className="lg:col-span-6">
            <p className="fade-in font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase" style={{ "--d": "100ms" } as React.CSSProperties}>
              (01) {STUDIO.tagline} · {STUDIO.cities}
            </p>
            <h1 className="mt-8 font-serif text-[clamp(64px,8.4vw,160px)] leading-[0.9] tracking-[-0.02em]">
              <span className="line">
                <span style={{ "--d": "150ms" } as React.CSSProperties}>Quiet rooms,</span>
              </span>
              <span className="line">
                <span style={{ "--d": "300ms" } as React.CSSProperties}>
                  <em>made to last.</em>
                </span>
              </span>
            </h1>
            <p className="fade-in mt-10 max-w-md text-lg leading-relaxed text-ink-soft" style={{ "--d": "650ms" } as React.CSSProperties}>
              We design homes, hotels and workplaces with calm light, honest materials and details that age well.
            </p>
            <div className="fade-in mt-10 flex flex-wrap items-center gap-6" style={{ "--d": "800ms" } as React.CSSProperties}>
              <Link href="/work" className="group inline-flex items-center gap-3 rounded-full bg-ink py-4 pr-5 pl-7 text-paper transition-colors hover:bg-clay">
                View our work
                <Arrow className="size-4 transition-transform duration-500 group-hover:rotate-45" />
              </Link>
              <Link href="/contact" className="border-b border-ink pb-0.5 transition-colors hover:border-clay hover:text-clay">
                Book a consultation
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="fade-in relative mx-auto aspect-[4/5] max-h-[82svh] overflow-hidden rounded-t-[999px] bg-sand" style={{ "--d": "200ms" } as React.CSSProperties}>
              <Image src={HERO_IMAGE} alt="Living room with tall windows onto a garden, oak floor and linen sofa" fill priority sizes="(min-width:1024px) 45vw, 100vw" className="settle object-cover" />
            </div>
            <Hotspot className="top-[58%] left-[34%]" delay={1300} title="Linen sofa" text="Custom, made in Porto" />
            <Hotspot className="top-[28%] right-[6%]" delay={1500} title="Floor-to-ceiling glass" text="Oak frames, slim profiles" right />
            <p className="fade-in mt-4 flex justify-between font-mono text-[11px] tracking-wide text-ink-soft uppercase" style={{ "--d": "900ms" } as React.CSSProperties}>
              <span>Hillside House</span>
              <span>Sintra, 2025</span>
            </p>
          </div>
        </section>

        {/* ---------- numbers ---------- */}
        <section className="mx-auto grid max-w-[1500px] grid-cols-2 border-y border-line md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className={`px-5 py-10 md:px-12 ${i ? "md:border-l md:border-line" : ""} ${i % 2 ? "border-l border-line md:border-l" : ""} ${i < 2 ? "border-b border-line md:border-b-0" : ""}`}>
              <p className="font-serif text-6xl leading-none md:text-7xl">{s.value}</p>
              <p className="mt-3 font-mono text-[11px] tracking-wide text-ink-soft uppercase">{s.label}</p>
            </Reveal>
          ))}
        </section>

        {/* ---------- selected work ---------- */}
        <section id="work" className="mx-auto max-w-[1500px] scroll-mt-20 px-5 py-28 md:px-12 md:py-40">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">(02) Selected work</p>
              <h2 className="mt-4 font-serif text-[clamp(48px,6vw,96px)] leading-none">
                Rooms we are <em>proud of</em>
              </h2>
            </Reveal>
            <Link href="/work" className="group inline-flex items-center gap-2 border-b border-ink pb-0.5">
              All {projects.length} projects <Arrow className="size-3.5 transition-transform duration-500 group-hover:rotate-45" />
            </Link>
          </div>
          <div className="grid gap-x-12 gap-y-20 md:grid-cols-2">
            {featured.map((p, i) => (
              <div key={p.slug} className={i % 2 ? "md:mt-40" : ""}>
                <ProjectCard project={p} ratio={i % 3 ? "aspect-[4/5]" : "aspect-[5/6]"} sizes="(min-width:768px) 40vw, 100vw" />
              </div>
            ))}
          </div>
        </section>

        {/* ---------- studio ---------- */}
        <section id="studio" className="scroll-mt-20 bg-paper-2">
          <div className="mx-auto grid max-w-[1500px] gap-16 px-5 py-28 md:px-12 md:py-40 lg:grid-cols-12 lg:items-center">
            <div className="relative lg:col-span-5">
              <Reveal image className="relative mx-auto aspect-square max-w-[520px] overflow-hidden rounded-full bg-sand">
                <Image src={STUDIO_IMAGE} alt="White flowers in a ceramic vase on a white table" fill sizes="(min-width:1024px) 35vw, 90vw" className="object-cover" />
              </Reveal>
              {/* thin diagonal line, a quiet nod to architectural drawings */}
              <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-px w-[120%] -translate-x-1/2 -rotate-[32deg] bg-ink/25" />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">(03) Studio</p>
              <Reveal>
                <h2 className="mt-6 font-serif text-[clamp(40px,4.4vw,72px)] leading-[1.02]">
                  We remove until only <em>what matters</em> is left.
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <div className="mt-10 grid gap-6 text-[17px] leading-relaxed text-ink-soft md:grid-cols-2">
                  <p>Atelier was founded in {STUDIO.founded} by an architect and a furniture maker. Today we are nine people in two cities.</p>
                  <p>We take on a small number of projects each year, so every client works directly with the founders from the first sketch to the last cushion.</p>
                </div>
              </Reveal>
              <div className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-6">
                {[
                  ["Ida Marlow", "Founder, architect"],
                  ["Jonas Vik", "Design director"],
                ].map(([name, role]) => (
                  <div key={name}>
                    <p className="font-serif text-2xl">{name}</p>
                    <p className="mt-1 font-mono text-[11px] tracking-wide text-ink-soft uppercase">{role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- services ---------- */}
        <section className="mx-auto max-w-[1500px] px-5 py-28 md:px-12 md:py-40">
          <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">What we do</p>
          <ul className="mt-10 border-t border-line">
            {SERVICES.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={i * 60} className="group grid gap-4 border-b border-line py-9 transition-colors duration-500 md:grid-cols-12 md:items-baseline">
                  <span className="font-mono text-xs text-ink-soft md:col-span-1">{s.n}</span>
                  <h3 className="font-serif text-4xl transition-transform duration-700 ease-[var(--ease-soft)] group-hover:translate-x-3 md:col-span-5 md:text-5xl">{s.title}</h3>
                  <p className="text-[17px] leading-relaxed text-ink-soft md:col-span-5">{s.text}</p>
                  <Arrow className="hidden size-5 justify-self-end opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100 md:col-span-1 md:block" />
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- materials strip ---------- */}
        <section aria-label="Materials" className="mx-auto grid max-w-[1500px] grid-cols-3 gap-3 px-5 md:gap-5 md:px-12">
          {DETAIL_IMAGES.map((src, i) => (
            <Reveal key={src} image delay={i * 120} className={`relative overflow-hidden bg-sand ${i === 1 ? "aspect-[3/4] md:translate-y-16" : "aspect-[3/4]"}`}>
              <Image src={src} alt={["Afternoon light through a window", "Linen curtain in soft light", "Oak shelf with a ceramic vase"][i]} fill sizes="33vw" className="object-cover" />
            </Reveal>
          ))}
        </section>

        {/* ---------- process ---------- */}
        <section id="process" className="mx-auto max-w-[1500px] scroll-mt-20 px-5 pt-40 pb-28 md:px-12 md:pb-40">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">(04) Process</p>
              <Reveal>
                <h2 className="mt-6 font-serif text-[clamp(44px,5vw,80px)] leading-none">
                  Four steps, <em>no surprises.</em>
                </h2>
              </Reveal>
            </div>
            <ol className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-8">
              {STEPS.map((s, i) => (
                <li key={s.n} className="bg-paper">
                  <Reveal delay={i * 90} className="flex h-full flex-col p-8 md:p-10">
                    <div className="flex items-baseline justify-between font-mono text-[11px] tracking-wide text-ink-soft uppercase">
                      <span>{s.n}</span>
                      <span>{s.time}</span>
                    </div>
                    <h3 className="mt-16 font-serif text-4xl">{s.title}</h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- testimonial ---------- */}
        <section className="mx-auto max-w-[1100px] px-5 pb-32 text-center md:px-12 md:pb-44">
          <Reveal>
            <p className="font-serif text-[clamp(32px,3.6vw,56px)] leading-[1.12]">
              <em>“They listened more than they talked. Two years later, our home still feels like the first morning.”</em>
            </p>
            <p className="mt-8 font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">Sofia & Rui · Hillside House, Sintra</p>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Hotspot({ className, title, text, delay, right = false }: { className: string; title: string; text: string; delay: number; right?: boolean }) {
  // right: the label sits to the left of the dot, so it stays inside the photo
  return (
    <div className={`fade-in absolute hidden items-center gap-3 md:flex ${right ? "flex-row-reverse" : ""} ${className}`} style={{ "--d": `${delay}ms` } as React.CSSProperties}>
      <span className="relative grid size-6 place-items-center">
        <span className="ping-soft absolute inset-0 rounded-full bg-paper" />
        <span className="relative size-3 rounded-full border-2 border-paper bg-paper/40 backdrop-blur" />
      </span>
      <span className="rounded-2xl bg-paper/85 px-4 whitespace-nowrap py-2.5 shadow-[0_10px_30px_-12px_rgb(27_25_21/0.35)] backdrop-blur-md">
        <span className="block text-[14px] leading-tight">{title}</span>
        <span className="block font-mono text-[10px] tracking-wide text-ink-soft uppercase">{text}</span>
      </span>
    </div>
  );
}
