import "server-only";
import sharp, { type Metadata } from "sharp";

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const MAX_SIDE = 2400;
const ACCEPTED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

export class UploadError extends Error {}

/** Checks an uploaded photo and converts it to a web-friendly WebP (max 2400 px, metadata removed). */
export async function processPhoto(file: File) {
  if (!ACCEPTED.has(file.type)) throw new UploadError("Use a JPG, PNG, WebP or AVIF photo.");
  if (file.size > MAX_UPLOAD_BYTES) throw new UploadError("The photo is larger than 4 MB.");
  const input = Buffer.from(await file.arrayBuffer());
  let meta: Metadata;
  try {
    // Reading the real image (not trusting the file name or type) rejects anything that is not a picture.
    meta = await sharp(input, { limitInputPixels: 60_000_000 }).metadata();
  } catch {
    throw new UploadError("This file is not a readable image.");
  }
  if (!meta.width || !meta.height || meta.width < 400 || meta.height < 300) throw new UploadError("The photo is too small (at least 400 × 300 px).");

  const { data, info } = await sharp(input, { limitInputPixels: 60_000_000 })
    .rotate() // respect the phone's orientation
    .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true });
  return { bytes: data, width: info.width, height: info.height, mime: "image/webp" as const };
}
