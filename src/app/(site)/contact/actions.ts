"use server";

import { headers } from "next/headers";
import { db } from "@/lib/db";
import { notifyStudio } from "@/lib/notify";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { inquirySchema } from "@/lib/validation";

export type InquiryState = { ok?: boolean; name?: string; errors?: Record<string, string>; error?: string; values?: Record<string, string> };

export async function sendInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const raw = Object.fromEntries(["name", "email", "projectType", "budget", "timeline", "message"].map((k) => [k, String(formData.get(k) ?? "")]));

  // Bots fill every field, people never see this one.
  if (String(formData.get("website") ?? "")) return { ok: true, name: raw.name };

  const ip = clientIp(await headers());
  if (!rateLimit(`inquiry:${ip}`, 5, 10 * 60_000).ok) return { error: "Too many requests. Please try again in a few minutes.", values: raw };

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return { errors, values: raw };
  }

  await db.inquiry.create({ data: parsed.data });
  await notifyStudio(parsed.data);
  return { ok: true, name: parsed.data.name.split(" ")[0] };
}
