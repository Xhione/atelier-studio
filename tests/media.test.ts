import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { processPhoto } from "@/lib/media";

const png = async (w: number, h: number) =>
  new File([new Uint8Array(await sharp({ create: { width: w, height: h, channels: 3, background: "#c8b49a" } }).png().toBuffer())], "room.png", { type: "image/png" });

describe("photo upload", () => {
  it("converts to WebP and shrinks huge photos to 2400 px", async () => {
    const out = await processPhoto(await png(4000, 3000));
    expect(out.mime).toBe("image/webp");
    expect(out.width).toBe(2400);
    expect(out.height).toBe(1800);
    expect((await sharp(out.bytes).metadata()).format).toBe("webp");
  });
  it("rejects files that only pretend to be images", async () => {
    const fake = new File([new TextEncoder().encode("<script>alert(1)</script>")], "x.jpg", { type: "image/jpeg" });
    await expect(processPhoto(fake)).rejects.toThrow("not a readable image");
  });
  it("rejects tiny images and other file types", async () => {
    await expect(processPhoto(await png(200, 150))).rejects.toThrow("too small");
    await expect(processPhoto(new File(["%PDF"], "a.pdf", { type: "application/pdf" }))).rejects.toThrow("JPG, PNG");
  });
});
