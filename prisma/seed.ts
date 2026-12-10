import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { writeDefaultProjects, writeSampleInquiries } from "../src/lib/demo-data";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

async function main() {
  const email = (process.env.ADMIN_EMAIL || "admin@atelier.example").toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (password) {
    const passwordHash = await bcrypt.hash(password, 10);
    await db.user.upsert({ where: { email }, update: { passwordHash }, create: { email, name: "Studio admin", passwordHash, role: "ADMIN" } });
  } else {
    console.warn("ADMIN_PASSWORD is empty: no admin account created.");
  }
  // Demo account for the one-click login (it can never sign in with a password)
  await db.user.upsert({
    where: { email: "demo@atelier.example" },
    update: {},
    create: { email: "demo@atelier.example", name: "Demo visitor", passwordHash: "!", role: "DEMO" },
  });

  // Never overwrite real content: projects are only written into an empty table.
  if ((await db.project.count()) === 0) await writeDefaultProjects(db);
  if (process.env.DEMO_MODE === "true") await writeSampleInquiries(db);
  console.log("Seed done:", await db.project.count(), "projects,", await db.inquiry.count(), "inquiries");
}

main().finally(() => db.$disconnect());
