"use client";

import { startTransition, useActionState, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Link2, Loader2, Star, X } from "lucide-react";
import { saveProject, uploadPhoto, type SaveState } from "@/app/(admin)/admin/project-actions";
import { input } from "@/components/admin/ui";

export type ProjectValues = {
  title: string;
  slug: string;
  category: "RESIDENTIAL" | "HOSPITALITY" | "WORKSPACE";
  location: string;
  year: number;
  area: string;
  scope: string;
  summary: string;
  story: string;
  cover: string;
  gallery: string[];
  published: boolean;
};

const EMPTY: ProjectValues = {
  title: "",
  slug: "",
  category: "RESIDENTIAL",
  location: "",
  year: new Date().getFullYear(),
  area: "",
  scope: "",
  summary: "",
  story: "",
  cover: "",
  gallery: [],
  published: true,
};

const MAX_GALLERY = 12;

/** Shrinks big phone photos in the browser before upload: faster on mobile data and well under the size limit. */
async function shrink(file: File): Promise<File> {
  if (file.size < 1.5 * 1024 * 1024 && file.type !== "image/png") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.9));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

async function upload(file: File): Promise<string> {
  const fd = new FormData();
  fd.set("file", await shrink(file));
  const res = await uploadPhoto(fd);
  if (!res.url) throw new Error(res.error || "Upload failed.");
  return res.url;
}

export function ProjectForm({ projectId, initial = EMPTY }: { projectId: string | null; initial?: ProjectValues }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveProject.bind(null, projectId), {});
  const [title, setTitle] = useState(initial.title);
  const [cover, setCover] = useState(initial.cover);
  const [gallery, setGallery] = useState<string[]>(initial.gallery);
  const [busy, setBusy] = useState(0);
  const [uploadError, setUploadError] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const coverRef = useRef<HTMLInputElement>(null);
  const err = state.fieldErrors ?? {};

  async function addFiles(files: FileList | File[], asCover = false) {
    setUploadError("");
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (!list.length) return;
    const room = asCover ? 1 : MAX_GALLERY - gallery.length;
    if (room <= 0) return setUploadError(`Up to ${MAX_GALLERY} gallery photos.`);
    const batch = list.slice(0, room);
    setBusy((n) => n + batch.length);
    for (const file of batch) {
      try {
        const url = await upload(file);
        if (asCover) setCover(url);
        else setGallery((g) => [...g, url]);
      } catch (e) {
        setUploadError(`${file.name}: ${(e as Error).message}`);
      } finally {
        setBusy((n) => n - 1);
      }
    }
  }

  const move = (i: number, d: -1 | 1) =>
    setGallery((g) => {
      const j = i + d;
      if (j < 0 || j >= g.length) return g;
      const next = [...g];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  function addLink() {
    const url = window.prompt("Paste an image link from images.unsplash.com");
    if (!url) return;
    if (!/^https:\/\/images\.unsplash\.com\//.test(url.trim())) return setUploadError("Only images.unsplash.com links are supported. Or upload a photo.");
    setGallery((g) => [...g, url.trim()].slice(0, MAX_GALLERY));
  }

  return (
    <form
      // Submitting through onSubmit (not the action prop) stops React from clearing what was typed when the server returns an error.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="grid gap-8 lg:grid-cols-[1fr_340px]"
    >
      <input type="hidden" name="cover" value={cover} />
      <input type="hidden" name="gallery" value={JSON.stringify(gallery)} />

      <div className="space-y-8">
        {/* ---------- text ---------- */}
        <section className="space-y-5 rounded-2xl border border-line bg-white/70 p-6">
          <Field label="Project title" error={err.title}>
            <input name="title" value={title} onChange={(e) => setTitle(e.target.value)} required className={`${input} font-serif !text-2xl`} placeholder="e.g. Harbour Loft" aria-invalid={!!err.title} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Category" error={err.category}>
              <select name="category" defaultValue={initial.category} className={input}>
                <option value="RESIDENTIAL">Residential</option>
                <option value="HOSPITALITY">Hospitality</option>
                <option value="WORKSPACE">Workspace</option>
              </select>
            </Field>
            <Field label="Location" error={err.location}>
              <input name="location" defaultValue={initial.location} className={input} placeholder="Copenhagen, Denmark" aria-invalid={!!err.location} />
            </Field>
            <Field label="Year" error={err.year}>
              <input name="year" type="number" min={1990} max={2100} defaultValue={initial.year} className={input} aria-invalid={!!err.year} />
            </Field>
            <Field label="Size" hint="optional" error={err.area}>
              <input name="area" defaultValue={initial.area} className={input} placeholder="120 m²" />
            </Field>
          </div>
          <Field label="Scope" hint="optional" error={err.scope}>
            <input name="scope" defaultValue={initial.scope} className={input} placeholder="Interior architecture, furniture, styling" />
          </Field>
          <Field label="Short summary" hint="shown on cards and in Google" error={err.summary}>
            <textarea name="summary" defaultValue={initial.summary} rows={2} maxLength={300} className={`${input} resize-none`} aria-invalid={!!err.summary} />
          </Field>
          <Field label="The story" hint="leave an empty line between paragraphs" error={err.story}>
            <textarea name="story" defaultValue={initial.story} rows={9} className={`${input} leading-relaxed`} />
          </Field>
        </section>

        {/* ---------- gallery ---------- */}
        <section
          className={`rounded-2xl border bg-white/70 p-6 transition ${dragging ? "border-ink bg-paper-2" : "border-line"}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            addFiles(e.dataTransfer.files);
          }}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-3xl">Gallery</h2>
              <p className="text-sm text-ink-soft">
                Drop photos here or upload from your phone. {gallery.length}/{MAX_GALLERY}
              </p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={addLink} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-ink">
                <Link2 className="size-4" strokeWidth={1.6} /> Add link
              </button>
              <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-paper hover:bg-clay">
                <ImagePlus className="size-4" strokeWidth={1.6} /> Upload photos
              </button>
              <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple hidden onChange={(e) => e.target.files && addFiles(e.target.files).then(() => (e.target.value = ""))} />
            </div>
          </div>

          {uploadError && (
            <p role="alert" className="mb-4 rounded-lg bg-clay/10 px-3.5 py-2.5 text-sm text-clay">
              {uploadError}
            </p>
          )}

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gallery.map((src, i) => (
              <li key={`${src}-${i}`} className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-sand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(src)} alt={`Gallery photo ${i + 1}`} className="size-full object-cover" loading="lazy" />
                <span className="absolute top-2 left-2 rounded-full bg-paper/90 px-2 font-mono text-[10px]">{i + 1}</span>
                <div className="absolute inset-x-2 bottom-2 flex justify-between gap-1 opacity-100 transition sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
                  <div className="flex gap-1">
                    <IconButton label="Move left" onClick={() => move(i, -1)} disabled={i === 0}>
                      <ArrowLeft className="size-3.5" />
                    </IconButton>
                    <IconButton label="Move right" onClick={() => move(i, 1)} disabled={i === gallery.length - 1}>
                      <ArrowRight className="size-3.5" />
                    </IconButton>
                  </div>
                  <div className="flex gap-1">
                    <IconButton label="Use as cover" onClick={() => setCover(src)}>
                      <Star className="size-3.5" fill={cover === src ? "currentColor" : "none"} />
                    </IconButton>
                    <IconButton label="Remove" onClick={() => setGallery((g) => g.filter((_, k) => k !== i))}>
                      <X className="size-3.5" />
                    </IconButton>
                  </div>
                </div>
              </li>
            ))}
            {Array.from({ length: busy }, (_, i) => (
              <li key={`busy-${i}`} className="grid aspect-[4/5] place-items-center rounded-xl border border-dashed border-line text-ink-soft">
                <Loader2 className="size-5 animate-spin" />
              </li>
            ))}
            {gallery.length + busy < MAX_GALLERY && (
              <li>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="grid aspect-[4/5] w-full place-items-center rounded-xl border border-dashed border-line text-sm text-ink-soft transition hover:border-ink hover:text-ink"
                >
                  <span className="flex flex-col items-center gap-2">
                    <ImagePlus className="size-5" strokeWidth={1.4} /> Add photo
                  </span>
                </button>
              </li>
            )}
          </ul>
          {err.gallery && <p className="mt-3 text-sm text-clay">{err.gallery}</p>}
        </section>
      </div>

      {/* ---------- side: cover, publish ---------- */}
      <aside className="space-y-6 lg:sticky lg:top-8 lg:self-start">
        <section className="rounded-2xl border border-line bg-white/70 p-5">
          <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-ink-soft uppercase">Cover photo</p>
          <button
            type="button"
            onClick={() => coverRef.current?.click()}
            className={`relative block aspect-[4/5] w-full overflow-hidden rounded-xl bg-sand ${err.cover ? "ring-2 ring-clay" : ""}`}
            aria-label={cover ? "Replace cover photo" : "Upload cover photo"}
          >
            {cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumb(cover)} alt="Cover" className="size-full object-cover" />
            ) : (
              <span className="flex size-full flex-col items-center justify-center gap-2 text-sm text-ink-soft">
                <ImagePlus className="size-6" strokeWidth={1.4} /> Upload cover
              </span>
            )}
            {cover && <span className="absolute right-3 bottom-3 rounded-full bg-paper/90 px-3 py-1 text-xs">Replace</span>}
          </button>
          <input ref={coverRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden onChange={(e) => e.target.files && addFiles(e.target.files, true).then(() => (e.target.value = ""))} />
          {!err.cover && <p className="mt-2 text-xs text-ink-soft">Or press ★ on a gallery photo.</p>}
          {err.cover && <p className="mt-2 text-sm font-medium text-clay">{err.cover}</p>}
        </section>

        <section className="space-y-4 rounded-2xl border border-line bg-white/70 p-5">
          <Field label="Web address" hint="filled from the title" error={err.slug}>
            <div className="flex items-center rounded-lg border border-line bg-white pl-3 text-sm text-ink-soft focus-within:border-ink">
              /work/
              <input name="slug" defaultValue={initial.slug} placeholder={slugPreview(title)} className="w-full bg-transparent py-2.5 pr-3 text-ink outline-none" />
            </div>
          </Field>
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span>
              <span className="block text-[15px]">Show on the website</span>
              <span className="block text-xs text-ink-soft">Off = saved as a draft</span>
            </span>
            <input type="checkbox" name="published" defaultChecked={initial.published} className="peer sr-only" />
            <span className="relative h-6 w-11 shrink-0 rounded-full bg-sand transition peer-checked:bg-ink peer-focus-visible:ring-4 peer-focus-visible:ring-ink/10 after:absolute after:top-1 after:left-1 after:size-4 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
          </label>

          {state.error && (
            <p role="alert" className="rounded-lg bg-clay/10 px-3.5 py-2.5 text-sm text-clay">
              {state.error}
            </p>
          )}
          {state.ok && (
            <p role="status" className="rounded-lg bg-ink/5 px-3.5 py-2.5 text-sm">
              {state.ok}
            </p>
          )}
          <button disabled={pending || busy > 0} className="w-full rounded-full bg-ink py-3 text-paper transition hover:bg-clay disabled:opacity-60">
            {pending ? "Saving…" : busy > 0 ? "Uploading photos…" : projectId ? "Save changes" : "Create project"}
          </button>
        </section>
      </aside>
    </form>
  );
}

function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
        {label}
        {hint && <span className="text-xs text-ink-soft">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-sm text-clay">{error}</span>}
    </label>
  );
}

function IconButton({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label} className="grid size-7 place-items-center rounded-full bg-paper/95 text-ink shadow-sm transition hover:bg-ink hover:text-paper disabled:opacity-30">
      {children}
    </button>
  );
}

const thumb = (src: string) => (src.startsWith("https://images.unsplash.com/") ? src.replace(/w=\d+/, "w=600") : src);

const slugPreview = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "harbour-loft";
