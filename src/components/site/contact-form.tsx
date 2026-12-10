"use client";

import { useActionState, useState } from "react";
import { sendInquiry, type InquiryState } from "@/app/(site)/contact/actions";
import { BUDGETS, PROJECT_TYPES } from "@/lib/studio";
import { Arrow } from "@/components/site/rail";

const field = "w-full border-0 border-b border-line bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-ink-soft/50 focus:border-ink";
const label = "font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase";

export function ContactForm() {
  const [state, action, pending] = useActionState<InquiryState, FormData>(sendInquiry, {});
  const [budget, setBudget] = useState(state.values?.budget ?? "");
  const v = state.values ?? {};
  const err = state.errors ?? {};

  if (state.ok) {
    return (
      <div className="fade-in py-10" role="status">
        <p className={label}>Request sent</p>
        <p className="mt-6 font-serif text-5xl leading-tight md:text-6xl">
          Thank you{state.name ? `, ${state.name}` : ""}.
          <br />
          <em>We&apos;ll be in touch soon.</em>
        </p>
        <p className="mt-6 max-w-md text-lg text-ink-soft">We reply within two working days. Meanwhile, feel free to send photos or plans of your space to the address on the left.</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-10" noValidate>
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden />

      <div className="grid gap-10 md:grid-cols-2">
        <label className="block">
          <span className={label}>Your name</span>
          <input name="name" defaultValue={v.name} autoComplete="name" required className={field} placeholder="Clara Jensen" aria-invalid={!!err.name} />
          {err.name && <span className="mt-2 block text-sm text-clay">{err.name}</span>}
        </label>
        <label className="block">
          <span className={label}>Email</span>
          <input name="email" type="email" defaultValue={v.email} autoComplete="email" required className={field} placeholder="clara@example.com" aria-invalid={!!err.email} />
          {err.email && <span className="mt-2 block text-sm text-clay">{err.email}</span>}
        </label>
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <label className="block">
          <span className={label}>Project</span>
          <select name="projectType" defaultValue={v.projectType ?? ""} required className={`${field} cursor-pointer appearance-none`} aria-invalid={!!err.projectType}>
            <option value="" disabled>
              Choose one
            </option>
            {PROJECT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {err.projectType && <span className="mt-2 block text-sm text-clay">{err.projectType}</span>}
        </label>
        <label className="block">
          <span className={label}>When would you like to start?</span>
          <input name="timeline" defaultValue={v.timeline} className={field} placeholder="e.g. Spring 2027" />
        </label>
      </div>

      <fieldset>
        <legend className={label}>Budget</legend>
        <div className="mt-4 flex flex-wrap gap-3">
          {BUDGETS.map((b) => (
            <label key={b} className={`cursor-pointer rounded-full border px-5 py-2.5 text-[15px] transition-colors ${budget === b ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}>
              <input type="radio" name="budget" value={b} checked={budget === b} onChange={() => setBudget(b)} className="sr-only" />
              {b}
            </label>
          ))}
        </div>
        {err.budget && <span className="mt-2 block text-sm text-clay">{err.budget}</span>}
      </fieldset>

      <label className="block">
        <span className={label}>About the space</span>
        <textarea name="message" defaultValue={v.message} rows={4} required className={`${field} resize-none`} placeholder="Where is it, how big, and what would you like to change?" aria-invalid={!!err.message} />
        {err.message && <span className="mt-2 block text-sm text-clay">{err.message}</span>}
      </label>

      {state.error && (
        <p role="alert" className="text-clay">
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className="group inline-flex items-center gap-4 rounded-full bg-ink py-4 pr-5 pl-8 text-lg text-paper transition-colors hover:bg-clay disabled:opacity-60">
        {pending ? "Sending…" : "Send request"}
        <Arrow className="size-4 transition-transform duration-500 group-hover:rotate-45" />
      </button>
    </form>
  );
}
