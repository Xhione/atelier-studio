import "server-only";
import type { InquiryInput } from "@/lib/validation";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Emails the studio about a new request. Optional: does nothing without RESEND_API_KEY. */
export async function notifyStudio(q: InquiryInput): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  if (!key || !to) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.NOTIFY_EMAIL_FROM || "Atelier Website <onboarding@resend.dev>",
        to: [to],
        reply_to: q.email,
        subject: `New consultation request: ${q.projectType} (${q.budget})`,
        html: `<p><b>${esc(q.name)}</b> &lt;${esc(q.email)}&gt;</p><p>${esc(q.projectType)} · ${esc(q.budget)}${q.timeline ? ` · ${esc(q.timeline)}` : ""}</p><p>${esc(q.message).replace(/\n/g, "<br>")}</p>`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
