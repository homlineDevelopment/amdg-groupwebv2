"use client";
/**
 * Image picker for admin forms. Uploads each chosen image to /api/admin/upload,
 * shows previews, lets you reorder and remove, and submits the list as JSON in
 * a hidden input.
 */
import { useRef, useState } from "react";
import { IMAGE_MAX_BYTES, IMAGE_RULES_LABEL, IMAGE_TYPES, previewSrc } from "@/lib/uploads";
import { FieldError, useEchoedValue } from "./FormKit";
import ImageCropper from "./ImageCropper";

export default function MediaInput({
  name,
  label,
  multiple = false,
  initial = [],
  hint,
  aspect,
  exactFormat = false,
}: {
  name: string;
  label: string;
  multiple?: boolean;
  initial?: string[];
  hint?: string;
  /** Width ÷ height of the frame the website shows, e.g. 4 / 3. When set, each picture is cropped and resized to it before upload. */
  aspect?: number;
  /** Only the cropped format is accepted: no "Use original", and GIFs are cropped too. Needs `aspect`. */
  exactFormat?: boolean;
}) {
  const echoed = useEchoedValue(name);
  const [urls, setUrls] = useState<string[]>(() => {
    try {
      return echoed ? (JSON.parse(echoed) as string[]) : initial;
    } catch {
      return initial;
    }
  });
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [cropping, setCropping] = useState<{ file: File; done: (f: File | null) => void } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  /** Opens the crop step for one picture and resolves with the picture to upload, or null if cancelled. */
  function askCrop(file: File): Promise<File | null> {
    return new Promise((done) => setCropping({ file, done }));
  }

  async function uploadOne(file: File): Promise<string | null> {
    if (!IMAGE_TYPES.includes(file.type)) throw new Error(`“${file.name}” isn't supported. Use ${IMAGE_RULES_LABEL}.`);
    let toSend = file;
    // Animated GIFs are sent as they are (cropping would keep one frame), unless the format is exact.
    if (aspect && (exactFormat || file.type !== "image/gif")) {
      const cropped = await askCrop(file);
      if (!cropped) return null;
      toSend = cropped;
    }
    if (toSend.size > IMAGE_MAX_BYTES) throw new Error(`“${file.name}” is too large. Use ${IMAGE_RULES_LABEL}.`);
    const fd = new FormData();
    fd.append("file", toSend);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const json = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
    if (!res.ok || !json.url) throw new Error(json.error || "Upload failed.");
    return json.url;
  }

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    const added: string[] = [];
    for (const f of Array.from(files).slice(0, multiple ? 10 : 1)) {
      setBusy(`Uploading ${f.name}…`);
      try {
        const url = await uploadOne(f);
        if (url) added.push(url);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Upload failed.");
      }
    }
    setBusy("");
    if (fileRef.current) fileRef.current.value = "";
    if (added.length) setUrls((u) => (multiple ? [...u, ...added] : added.slice(0, 1)));
  }

  const move = (i: number, d: -1 | 1) =>
    setUrls((u) => {
      const j = i + d;
      if (j < 0 || j >= u.length) return u;
      const c = [...u];
      [c[i], c[j]] = [c[j], c[i]];
      return c;
    });

  return (
    <div>
      <p className="block text-sm font-semibold text-white/85">{label}</p>
      <p className="mt-0.5 text-xs text-white/45">{hint ?? IMAGE_RULES_LABEL}</p>
      <input type="hidden" name={name} value={JSON.stringify(urls)} />

      {urls.length > 0 && (
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {urls.map((u, i) => (
            <li key={u} className="overflow-hidden rounded-lg border border-white/10 bg-black/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewSrc(u)} alt="" className="aspect-video w-full object-cover" />
              <div className="flex items-center justify-between gap-1 p-1.5">
                {multiple ? (
                  <span className="flex gap-1">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move earlier" className="h-7 w-7 rounded border border-white/15 text-xs disabled:opacity-30">
                      ←
                    </button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === urls.length - 1} aria-label="Move later" className="h-7 w-7 rounded border border-white/15 text-xs disabled:opacity-30">
                      →
                    </button>
                  </span>
                ) : (
                  <span />
                )}
                <button type="button" onClick={() => setUrls((x) => x.filter((v) => v !== u))} className="rounded px-2 py-1 text-xs font-semibold text-red-300 hover:bg-red-500/10">
                  Remove
                </button>
              </div>
              {multiple && i === 0 && <p className="px-2 pb-1.5 text-[0.7rem] text-accent">Main image</p>}
            </li>
          ))}
        </ul>
      )}

      <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-white/25 px-4 py-2.5 text-sm font-semibold text-white/80 hover:border-accent hover:text-accent">
        <input
          ref={fileRef}
          type="file"
          accept={IMAGE_TYPES.join(",")}
          multiple={multiple}
          disabled={Boolean(busy)}
          onChange={(e) => onFiles(e.target.files)}
          className="sr-only"
        />
        {busy || (urls.length && !multiple ? "Replace image" : multiple ? "Upload images" : "Upload image")}
      </label>
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
      <FieldError name={name} />
      {cropping && (
        <ImageCropper
          key={cropping.file.name + cropping.file.size}
          file={cropping.file}
          aspect={aspect ?? 1}
          allowOriginal={!exactFormat}
          onClose={(result) => {
            cropping.done(result);
            setCropping(null);
          }}
        />
      )}
    </div>
  );
}
