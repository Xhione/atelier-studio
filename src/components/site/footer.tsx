import Link from "next/link";
import { STUDIO } from "@/lib/studio";
import { Arrow } from "@/components/site/rail";
import { Reveal } from "@/components/site/reveal";

/** Dark closing section: invitation to talk, studio details and credits. */
export function Footer({ invite = true }: { invite?: boolean }) {
  return (
    <footer className="bg-ink text-paper">
      {invite && (
        <section className="mx-auto max-w-[1500px] px-5 pt-28 pb-20 md:px-12 md:pt-40">
          <p className="font-mono text-[11px] tracking-[0.18em] text-paper/50 uppercase">(05) Contact</p>
          <Reveal>
            <h2 className="mt-6 font-serif text-[clamp(56px,9vw,150px)] leading-[0.92] tracking-tight">
              Let&apos;s make
              <br />
              <em>a quiet room.</em>
            </h2>
          </Reveal>
          <div className="mt-14 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-lg leading-relaxed text-paper/70">
              Tell us about your space. We reply within two working days and the first conversation is always free.
            </p>
            <Link href="/contact" className="group flex items-center gap-5">
              <span className="grid size-24 place-items-center rounded-full bg-paper text-ink transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-110">
                <Arrow className="size-6 transition-transform duration-700 group-hover:rotate-45" />
              </span>
              <span className="text-xl">Book a consultation</span>
            </Link>
          </div>
        </section>
      )}

      <div className="mx-auto grid max-w-[1500px] gap-10 border-t border-paper/15 px-5 py-14 text-[15px] md:grid-cols-4 md:px-12">
        {STUDIO.offices.map((o) => (
          <div key={o.city}>
            <p className="font-mono text-[11px] tracking-[0.18em] text-paper/45 uppercase">{o.city}</p>
            <p className="mt-3 leading-relaxed text-paper/80">
              {o.lines[0]}
              <br />
              {o.lines[1]}
            </p>
          </div>
        ))}
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-paper/45 uppercase">Contact</p>
          <p className="mt-3 leading-relaxed text-paper/80">
            {STUDIO.email}
            <br />
            {STUDIO.phone}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-paper/45 uppercase">Follow</p>
          <p className="mt-3 leading-relaxed text-paper/80">
            Instagram {STUDIO.instagram}
            <br />
            Pinterest
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1500px] flex-col gap-3 border-t border-paper/15 px-5 py-6 font-mono text-[11px] tracking-wide text-paper/45 uppercase md:flex-row md:justify-between md:px-12">
        <span>Demo project for a fictional studio · Photos: Unsplash</span>
        <Link href="/admin" className="hover:text-paper">
          Studio login
        </Link>
      </div>
    </footer>
  );
}
