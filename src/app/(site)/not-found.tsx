import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-[1500px] flex-col justify-center px-5 md:px-12">
      <p className="font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">404</p>
      <h1 className="mt-6 font-serif text-[clamp(56px,8vw,130px)] leading-none">
        This room is <em>empty.</em>
      </h1>
      <Link href="/work" className="mt-10 self-start border-b border-ink pb-0.5">
        See our work
      </Link>
    </main>
  );
}
