"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireViewer } from "@/lib/admin";
import { db } from "@/lib/db";
import { processPhoto, UploadError } from "@/lib/media";
import { PROJECTS_TAG } from "@/lib/projects";
import { rateLimit } from "@/lib/rate-limit";
import { projectSchema, slugify } from "@/lib/validation";
import { writeDefaultProjects, writeSampleInquiries } from "@/lib/demo-data";

export type SaveState = { ok?: string; error?: string; fieldErrors?: Record<string, string> };

const MAX_PROJECTS = 24;
const MAX_DEMO_MEDIA = 40;
const id = z.string().min(1).max(40);

// After any change the website shows it right away and the admin lists refresh.
function published() {
  updateTag(PROJECTS_TAG);
  revalidatePath("/admin", "layout");
}

async function editor(bucket = "edit", limit = 80) {
  const viewer = await requireViewer();
  if (!rateLimit(`${bucket}:${viewer.id}`, limit, 10 * 60_000).ok) throw new Error("Too many changes. Wait a few minutes.");
  return viewer;
}

// ---------- projects ----------

export async function saveProject(projectId: string | null, _prev: SaveState, formData: FormData): Promise<SaveState> {
  try {
    await editor();
  } catch (e) {
    return { error: (e as Error).message };
  }

  let gallery: unknown = [];
  try {
    gallery = JSON.parse(String(formData.get("gallery") ?? "[]"));
  } catch {}
  const parsed = projectSchema.safeParse({
    ...Object.fromEntries(["title", "slug", "category", "location", "year", "area", "scope", "summary", "story", "cover"].map((k) => [k, String(formData.get(k) ?? "")])),
    gallery,
    published: formData.get("published") === "on",
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0])] ??= issue.message;
    const list = Object.values(fieldErrors);
    return { error: list.length === 1 ? list[0] : `Please fix ${list.length} things: ${list.join(" ")}`, fieldErrors };
  }

  const data = { ...parsed.data, slug: slugify(parsed.data.slug || parsed.data.title) };
  if (!data.slug) return { error: "The web address needs letters or numbers.", fieldErrors: { slug: "Use letters or numbers." } };
  const clash = await db.project.findFirst({ where: { slug: data.slug, NOT: projectId ? { id: projectId } : undefined }, select: { id: true } });
  if (clash) return { error: "Another project already uses this web address.", fieldErrors: { slug: "Another project already uses this address." } };

  if (projectId) {
    const res = await db.project.updateMany({ where: { id: projectId }, data });
    if (!res.count) return { error: "This project no longer exists." };
    published();
    return { ok: data.published ? "Saved. The website is updated." : "Saved as a draft (hidden from the website)." };
  }

  if ((await db.project.count()) >= MAX_PROJECTS) return { error: `Limit of ${MAX_PROJECTS} projects reached. Delete one first.` };
  const last = await db.project.aggregate({ _max: { position: true } });
  const created = await db.project.create({ data: { ...data, position: (last._max.position ?? -1) + 1 }, select: { id: true } });
  published();
  redirect(`/admin/projects/${created.id}?created=1`);
}

export async function deleteProject(formData: FormData) {
  await editor();
  const parsed = id.safeParse(formData.get("id"));
  if (!parsed.success) return;
  await db.project.deleteMany({ where: { id: parsed.data } });
  published();
  redirect("/admin/projects");
}

export async function togglePublished(formData: FormData) {
  await editor();
  const parsed = id.safeParse(formData.get("id"));
  if (!parsed.success) return;
  const p = await db.project.findUnique({ where: { id: parsed.data }, select: { published: true } });
  if (!p) return;
  await db.project.update({ where: { id: parsed.data }, data: { published: !p.published } });
  published();
}

/** Moves a project one place up or down in the portfolio order. */
export async function moveProject(formData: FormData) {
  await editor();
  const parsed = z.object({ id, dir: z.enum(["up", "down"]) }).safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;
  const all = await db.project.findMany({ orderBy: [{ position: "asc" }, { createdAt: "desc" }], select: { id: true } });
  const i = all.findIndex((p) => p.id === parsed.data.id);
  const j = parsed.data.dir === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= all.length) return;
  [all[i], all[j]] = [all[j], all[i]];
  await db.$transaction(all.map((p, position) => db.project.update({ where: { id: p.id }, data: { position } })));
  published();
}

// ---------- photos ----------

export type UploadResult = { url?: string; error?: string };

export async function uploadPhoto(formData: FormData): Promise<UploadResult> {
  let viewer;
  try {
    viewer = await editor("upload", 40);
  } catch (e) {
    return { error: (e as Error).message };
  }
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a photo." };
  if (viewer.role === "DEMO" && (await db.media.count()) >= MAX_DEMO_MEDIA) {
    return { error: "The demo photo limit is reached. It resets every night." };
  }
  try {
    const photo = await processPhoto(file);
    const media = await db.media.create({
      data: { mime: photo.mime, bytes: new Uint8Array(photo.bytes), width: photo.width, height: photo.height, size: photo.bytes.length },
      select: { id: true },
    });
    return { url: `/media/${media.id}` };
  } catch (e) {
    return { error: e instanceof UploadError ? e.message : "Upload failed. Try another photo." };
  }
}

// ---------- inquiries ----------

export async function setInquiryStatus(formData: FormData) {
  await editor();
  const parsed = z.object({ id, status: z.enum(["NEW", "REPLIED", "ARCHIVED"]) }).safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;
  await db.inquiry.updateMany({ where: { id: parsed.data.id }, data: { status: parsed.data.status } });
  revalidatePath("/admin", "layout");
}

// ---------- demo ----------

/** Puts the six sample projects back. Only in demo mode, so a real studio can never wipe its portfolio by accident. */
export async function restoreSamples() {
  await editor("restore", 5);
  if (process.env.DEMO_MODE !== "true") return;
  await writeDefaultProjects(db);
  await writeSampleInquiries(db);
  published();
  redirect("/admin/projects?restored=1");
}
