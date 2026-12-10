import { describe, expect, it } from "vitest";
import { inquirySchema, projectSchema, slugify } from "@/lib/validation";

describe("slugify", () => {
  it("makes clean web addresses", () => {
    expect(slugify("Oak & Stone Kitchen")).toBe("oak-and-stone-kitchen");
    expect(slugify("  Café Mira! ")).toBe("cafe-mira");
    expect(slugify("Ålesund — Hytte 2026")).toBe("alesund-hytte-2026");
    expect(slugify("!!!")).toBe("");
  });
  it("never ends with a dash after cutting long titles", () => {
    const s = slugify("a ".repeat(40) + "b");
    expect(s.length).toBeLessThanOrEqual(60);
    expect(s.endsWith("-")).toBe(false);
  });
});

const inquiry = {
  name: "Clara Jensen",
  email: "clara@example.com",
  projectType: "Home renovation",
  budget: "€25–75k",
  timeline: "",
  message: "We want to open up the ground floor.",
};

describe("consultation form", () => {
  it("accepts a normal request", () => {
    expect(inquirySchema.safeParse(inquiry).success).toBe(true);
  });
  it("rejects a bad email, unknown budget and a too short message", () => {
    const r = inquirySchema.safeParse({ ...inquiry, email: "nope", budget: "a million", message: "hi" });
    expect(r.success).toBe(false);
    const fields = r.error!.issues.map((i) => i.path[0]);
    expect(fields).toEqual(expect.arrayContaining(["email", "budget", "message"]));
  });
  it("strips control characters", () => {
    const r = inquirySchema.parse({ ...inquiry, name: "Clara\u0000 Jensen\u0007" });
    expect(r.name).toBe("Clara Jensen");
  });
});

const project = {
  title: "Harbour Loft",
  slug: "",
  category: "RESIDENTIAL",
  location: "Aarhus, Denmark",
  year: "2026",
  area: "",
  scope: "",
  summary: "A bright loft by the water.",
  story: "",
  cover: "/media/cmxi5obup0000usu0erhfblhb",
  gallery: ["https://images.unsplash.com/photo-1601993957728-1e56ab70c5a8?w=2400"],
  published: true,
};

describe("project form", () => {
  it("accepts uploaded photos and Unsplash links", () => {
    const r = projectSchema.parse(project);
    expect(r.year).toBe(2026);
  });
  it("rejects images from other sites and script links", () => {
    for (const bad of ["https://evil.example/x.jpg", "javascript:alert(1)", "/media/../etc/passwd", "http://images.unsplash.com/photo-1"]) {
      expect(projectSchema.safeParse({ ...project, cover: bad }).success).toBe(false);
    }
  });
  it("limits the gallery to 12 photos", () => {
    expect(projectSchema.safeParse({ ...project, gallery: Array(13).fill(project.cover) }).success).toBe(false);
  });
});
