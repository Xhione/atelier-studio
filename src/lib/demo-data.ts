import type { PrismaClient } from "@/generated/prisma/client";
import { sampleInquiries, sampleProjects } from "@/lib/sample-projects";

/** Puts the sample projects back (used by the seed and the nightly demo reset). Uploaded photos are removed. */
export async function writeDefaultProjects(db: PrismaClient) {
  await db.$transaction([
    db.project.deleteMany({}),
    db.media.deleteMany({}),
    db.project.createMany({ data: sampleProjects.map((p, i) => ({ ...p, position: i })) }),
  ]);
}

/** Sample consultation requests, so the admin inbox is not empty in the demo. Visitor requests are kept. */
export async function writeSampleInquiries(db: PrismaClient) {
  await db.inquiry.deleteMany({ where: { sample: true } });
  const now = Date.now();
  await db.inquiry.createMany({
    data: sampleInquiries.map(({ daysAgo, ...q }) => ({ ...q, sample: true, createdAt: new Date(now - daysAgo * 86_400_000 - 3_600_000) })),
  });
}
