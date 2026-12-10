import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { PROJECTS_TAG } from "@/lib/projects";
import { writeDefaultProjects, writeSampleInquiries } from "@/lib/demo-data";

// Vercel Cron calls this every night (see vercel.json) with "Authorization: Bearer $CRON_SECRET".
// In the public demo anyone can edit projects, so the original portfolio is restored daily.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (process.env.DEMO_MODE !== "true") return NextResponse.json({ skipped: "DEMO_MODE is off" });
  await writeDefaultProjects(db);
  await writeSampleInquiries(db);
  await db.inquiry.deleteMany({ where: { sample: false, createdAt: { lt: new Date(Date.now() - 7 * 86_400_000) } } });
  revalidateTag(PROJECTS_TAG, { expire: 0 });
  return NextResponse.json({ ok: true, resetAt: new Date().toISOString() });
}
