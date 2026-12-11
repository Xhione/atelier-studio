import { z } from "zod";
import { BUDGETS, PROJECT_TYPES } from "@/lib/studio";

const clean = (max: number) =>
  z
    .string()
    .transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim())
    .pipe(z.string().max(max));

export const inquirySchema = z.object({
  name: clean(80).pipe(z.string().min(2, "Please enter your name.")),
  email: clean(120).pipe(z.email("Please enter a valid email.")),
  projectType: z.enum(PROJECT_TYPES, "Choose a project type."),
  budget: z.enum(BUDGETS, "Choose a budget."),
  timeline: clean(80).optional().default(""),
  message: clean(2000).pipe(z.string().min(10, "Tell us a little about the space (at least 10 characters).")),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

const SLUG_MAX = 60;
export const slugify = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, SLUG_MAX)
    .replace(/-+$/g, "");

const imageUrl = z
  .string()
  .trim()
  .refine((u) => /^\/media\/[a-z0-9]+$/i.test(u) || /^https:\/\/images\.unsplash\.com\/[\w\-./?=&%]+$/.test(u), "Unsupported image address.");

export const projectSchema = z.object({
  title: clean(80).pipe(z.string().min(2, "Title is too short.")),
  slug: clean(SLUG_MAX).optional().default(""),
  category: z.enum(["RESIDENTIAL", "HOSPITALITY", "WORKSPACE"]),
  location: clean(80).pipe(z.string().min(2, "Add a location.")),
  year: z.coerce.number().int().min(1990).max(2100),
  area: clean(40).optional().default(""),
  scope: clean(120).optional().default(""),
  summary: clean(300).pipe(z.string().min(10, "Write a short summary (10+ characters).")),
  story: clean(6000).optional().default(""),
  cover: z.string().trim().min(1, "Add a cover photo.").pipe(imageUrl),
  gallery: z.array(imageUrl).max(12, "Up to 12 gallery photos."),
  published: z.boolean(),
});

export type ProjectInput = z.infer<typeof projectSchema>;
