import type { Metadata } from "next";
import { STUDIO } from "@/lib/studio";
import { ContactForm } from "@/components/site/contact-form";
import { Footer } from "@/components/site/footer";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free first consultation with Atelier. We reply within two working days.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <main className="mx-auto grid max-w-[1500px] gap-16 px-5 pt-16 pb-32 md:px-12 md:pt-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="fade-in font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">(04) Contact</p>
          <h1 className="mt-6 font-serif text-[clamp(60px,7vw,120px)] leading-[0.92]">
            <span className="line">
              <span style={{ "--d": "100ms" } as React.CSSProperties}>Tell us</span>
            </span>
            <span className="line">
              <span style={{ "--d": "220ms" } as React.CSSProperties}>
                <em>about your space.</em>
              </span>
            </span>
          </h1>
          <p className="fade-in mt-8 max-w-sm text-lg leading-relaxed text-ink-soft" style={{ "--d": "450ms" } as React.CSSProperties}>
            The first conversation is free. We reply within two working days.
          </p>
          <div className="fade-in mt-14 space-y-8 text-[15px]" style={{ "--d": "600ms" } as React.CSSProperties}>
            <div>
              <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">Write or call</p>
              <p className="mt-2 text-lg">
                {STUDIO.email}
                <br />
                {STUDIO.phone}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {STUDIO.offices.map((o) => (
                <div key={o.city}>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">{o.city}</p>
                  <p className="mt-2 leading-relaxed">
                    {o.lines[0]}
                    <br />
                    {o.lines[1]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="fade-in lg:col-span-6 lg:col-start-7 lg:pt-14" style={{ "--d": "300ms" } as React.CSSProperties}>
          <ContactForm />
        </div>
      </main>
      <Footer invite={false} />
    </>
  );
}
