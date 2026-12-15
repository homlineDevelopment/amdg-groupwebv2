"use client";
/**
 * Crop-and-resize step for admin image uploads. Shows the picture inside the
 * frame the website uses (for example 4:3), lets the admin zoom and choose the
 * focus, then returns a resized WebP (or JPEG) no larger than the upload limit.
 */
import { useEffect, useRef, useState } from "react";
import { IMAGE_MAX_BYTES } from "@/lib/uploads";

/** Longest edge of the saved picture, in pixels. Enough for full-width photos on the site. */
const OUTPUT_MAX_EDGE = 2000;
const PREVIEW_MAX_EDGE = 480;

type Crop = { sx: number; sy: number; sw: number; sh: number };

/** The largest frame of the given aspect that fits the picture, zoomed in, moved by the focus (0–1 each way). */
function cropFor(iw: number, ih: number, aspect: number, zoom: number, fx: number, fy: number): Crop {
  let sw = iw;
  let sh = ih;
  if (iw / ih > aspect) sw = ih * aspect;
  else sh = iw / aspect;
  sw /= zoom;
  sh /= zoom;
  return { sx: (iw - sw) * fx, sy: (ih - sh) * fy, sw, sh };
}

/**
 * Zoom at which the whole picture fits inside the frame (below 1 = the frame is
 * bigger than the picture, so the empty space is filled in).
 */
function fitZoomFor(iw: number, ih: number, aspect: number): number {
  const coverW = iw / ih > aspect ? ih * aspect : iw;
  const containW = iw / ih > aspect ? iw : ih * aspect;
  return Math.min(1, coverW / containW);
}

/**
 * Draws the crop onto a canvas, scaled down so its longest edge is at most maxEdge.
 * The crop can be larger than the picture (zoomed out): the empty space is black.
 */
function draw(img: HTMLImageElement, crop: Crop, aspect: number, maxEdge: number): HTMLCanvasElement {
  let w = Math.min(Math.round(crop.sw), maxEdge);
  let h = Math.round(w / aspect);
  if (h > maxEdge) {
    h = maxEdge;
    w = Math.round(h * aspect);
  }
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser can't resize pictures.");
  const scale = w / crop.sw;
  ctx.imageSmoothingQuality = "high";
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, -crop.sx * scale, -crop.sy * scale, img.naturalWidth * scale, img.naturalHeight * scale);
  return canvas;
}

function encode(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

/** WebP keeps files small; JPEG is used if the browser can't write WebP. Quality drops until the file fits the limit. */
async function toFile(canvas: HTMLCanvasElement, originalName: string): Promise<File> {
  let type = "image/webp";
  let blob = await encode(canvas, type, 0.9);
  if (!blob || blob.type !== type) {
    type = "image/jpeg";
    blob = await encode(canvas, type, 0.9);
  }
  for (let q = 0.8; blob && blob.size > IMAGE_MAX_BYTES && q >= 0.5; q -= 0.1) {
    blob = await encode(canvas, type, q);
  }
  if (!blob || blob.size > IMAGE_MAX_BYTES) throw new Error("The resized picture is still too large. Try a smaller picture.");
  const base = originalName.replace(/\.[^.]+$/, "") || "image";
  return new File([blob], `${base}.${type === "image/webp" ? "webp" : "jpg"}`, { type });
}

/**
 * Calls onClose with the cropped file, with the original file (“Use original”),
 * or with null when cancelled.
 */
export default function ImageCropper({
  file,
  aspect,
  allowOriginal = true,
  onClose,
}: {
  file: File;
  aspect: number;
  /** When false, the picture must be cropped: “Use original” is hidden. */
  allowOriginal?: boolean;
  onClose: (result: File | null) => void;
}) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [fx, setFx] = useState(0.5);
  const [fy, setFy] = useState(0.5);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);
  const minZoom = img ? fitZoomFor(img.naturalWidth, img.naturalHeight, aspect) : 1;

  useEffect(() => {
    const url = URL.createObjectURL(file);
    const el = new Image();
    el.onload = () => {
      // Start with the whole picture visible; the admin can zoom in from there.
      setZoom(fitZoomFor(el.naturalWidth, el.naturalHeight, aspect));
      setImg(el);
    };
    el.onerror = () => setError("This picture couldn't be read. Try another file.");
    el.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file, aspect]);

  useEffect(() => {
    if (!img || !previewRef.current) return;
    const canvas = draw(img, cropFor(img.naturalWidth, img.naturalHeight, aspect, zoom, fx, fy), aspect, PREVIEW_MAX_EDGE);
    canvas.className = "block h-full w-full";
    previewRef.current.replaceChildren(canvas);
  }, [img, aspect, zoom, fx, fy]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busy) onClose(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onClose]);

  async function confirm() {
    if (!img) return;
    setBusy(true);
    setError("");
    try {
      const canvas = draw(img, cropFor(img.naturalWidth, img.naturalHeight, aspect, zoom, fx, fy), aspect, OUTPUT_MAX_EDGE);
      onClose(await toFile(canvas, file.name));
    } catch (e) {
      setError(e instanceof Error ? e.message : "The picture couldn't be resized.");
      setBusy(false);
    }
  }

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="image-crop-title" className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#161616] p-5 shadow-2xl">
        <h2 id="image-crop-title" className="text-lg font-bold">
          Fit the picture
        </h2>
        <p className="mt-1 text-sm text-white/55">
          The website shows this picture in a frame. Zoom and move the picture until the frame shows what you want. “{file.name}”
        </p>

        <div ref={previewRef} className="mt-4 w-full overflow-hidden rounded-lg border border-white/15 bg-black" style={{ aspectRatio: String(aspect) }}>
          {!img && !error && <p className="p-4 text-sm text-white/50">Loading…</p>}
        </div>

        <div className="mt-4 grid gap-3">
          <label className="grid gap-1 text-sm text-white/80">
            Zoom
            <input type="range" min={minZoom} max={3} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} disabled={!img || busy} className="accent-accent" />
          </label>
          <button
            type="button"
            onClick={() => {
              setZoom(minZoom);
              setFx(0.5);
              setFy(0.5);
            }}
            disabled={!img || busy}
            className="justify-self-start rounded-lg border border-white/15 px-3 py-1.5 text-sm font-semibold text-white/80 hover:border-accent hover:text-accent disabled:opacity-40"
          >
            Fit whole picture
          </button>
          <label className="grid gap-1 text-sm text-white/80">
            Move left / right
            <input type="range" min={0} max={1} step={0.01} value={fx} onChange={(e) => setFx(Number(e.target.value))} disabled={!img || busy} className="accent-accent" />
          </label>
          <label className="grid gap-1 text-sm text-white/80">
            Move up / down
            <input type="range" min={0} max={1} step={0.01} value={fy} onChange={(e) => setFy(Number(e.target.value))} disabled={!img || busy} className="accent-accent" />
          </label>
        </div>

        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          <button type="button" onClick={() => onClose(null)} disabled={busy} className="rounded-lg px-4 py-2 text-sm font-semibold text-white/70 hover:text-accent disabled:opacity-40">
            Cancel
          </button>
          {allowOriginal && (
            <button type="button" onClick={() => onClose(file)} disabled={busy} className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white/80 hover:border-accent hover:text-accent disabled:opacity-40">
              Use original
            </button>
          )}
          <button type="button" onClick={confirm} disabled={!img || busy} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black hover:brightness-110 disabled:opacity-40">
            {busy ? "Resizing…" : "Use this crop"}
          </button>
        </div>
      </div>
    </div>
  );
}
