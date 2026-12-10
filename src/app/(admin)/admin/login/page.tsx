import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { demoEnabled } from "@/auth";
import { LoginForm } from "@/components/admin/login-form";
import { STUDIO_IMAGE } from "@/lib/sample-projects";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <Image src={STUDIO_IMAGE} alt="" fill sizes="50vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/40" />
        <div className="absolute inset-0 flex flex-col justify-between p-12 text-paper">
          <p className="font-serif text-4xl">Atelier.</p>
          <div>
            <p className="font-serif text-5xl leading-[1.05]">
              Your portfolio,
              <br />
              <em>edited in minutes.</em>
            </p>
            <ul className="mt-8 space-y-2 text-paper/80">
              <li>Add projects and upload photos from your phone</li>
              <li>Reorder, hide or publish with one click</li>
              <li>See every consultation request in one inbox</li>
            </ul>
          </div>
          <p className="font-mono text-[10px] tracking-[0.18em] text-paper/60 uppercase">Demo project for a fictional studio</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <p className="font-serif text-4xl lg:hidden">Atelier.</p>
          <h1 className="mt-8 font-serif text-4xl lg:mt-0">Studio sign in</h1>
          <p className="mt-2 text-ink-soft">Manage projects, photos and requests.</p>
          <LoginForm demo={demoEnabled()} />
          <Link href="/" className="mt-8 block text-center text-sm text-ink-soft hover:text-ink">
            ← Back to the website
          </Link>
        </div>
      </div>
    </main>
  );
}
