"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { login, demoLogin, type LoginState } from "@/app/(admin)/admin/actions";
import { input } from "@/components/admin/ui";

export function LoginForm({ demo }: { demo: boolean }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <div className="mt-8">
      {demo && (
        <>
          <form action={demoLogin}>
            <DemoButton />
          </form>
          <p className="mt-2 text-center text-xs text-ink-soft">No password needed. Sample data only, restored every night.</p>
          <div className="my-7 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-ink-soft/70 uppercase">
            <span className="h-px flex-1 bg-line" /> or studio login <span className="h-px flex-1 bg-line" />
          </div>
        </>
      )}
      <form action={action} className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-sm">Email</span>
          <input name="email" type="email" required autoComplete="username" className={input} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm">Password</span>
          <input name="password" type="password" required autoComplete="current-password" className={input} />
        </label>
        {state.error && (
          <p className="rounded-lg bg-clay/10 px-3.5 py-2.5 text-sm text-clay" role="alert">
            {state.error}
          </p>
        )}
        <button disabled={pending} className="w-full rounded-full border border-ink py-3 transition hover:bg-ink hover:text-paper disabled:opacity-60">
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

function DemoButton() {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="w-full rounded-full bg-ink py-3.5 text-paper transition hover:bg-clay disabled:opacity-60">
      {pending ? "Opening the studio…" : "Try the live demo →"}
    </button>
  );
}
