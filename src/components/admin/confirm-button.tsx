"use client";

import type { ReactNode } from "react";

/** A submit button that asks before a destructive action. */
export function ConfirmButton({ message, children }: { message: string; children: ReactNode }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
      className="shrink-0 rounded-full border border-clay px-5 py-2 text-sm text-clay transition hover:bg-clay hover:text-paper"
    >
      {children}
    </button>
  );
}
