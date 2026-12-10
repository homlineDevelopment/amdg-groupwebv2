/**
 * Image uploads for the admin panel (signed-in, non-temporary-password admins only).
 * Checks the declared type, size and the file's real signature (magic bytes),
 * then saves it under a random name: a private Vercel Blob served at
 * /media/<name>, or public/uploads/ (GitHub commit, or the local folder) served
 * at /uploads/<name>. Returns that public URL.
 */
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getCurrentAdmin, logActivity } from "@/lib/auth";
import { saveUpload } from "@/lib/store";
import { EXT, IMAGE_MAX_BYTES, IMAGE_RULES_LABEL, IMAGE_TYPES } from "@/lib/uploads";

function matchesSignature(buf: Buffer, type: string): boolean {
  const ascii = (start: number, end: number) => buf.subarray(start, end).toString("latin1");
  switch (type) {
    case "image/jpeg":
      return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    case "image/png":
      return buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    case "image/gif":
      return ascii(0, 4) === "GIF8";
    case "image/webp":
      return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP";
    case "image/avif":
      return ascii(4, 8) === "ftyp" && /avi[fs]/.test(ascii(8, 12));
    default:
      return false;
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  const admin = await getCurrentAdmin();
  if (!admin || admin.mustChangePassword) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return NextResponse.json({ error: "Bad origin." }, { status: 403 });
  }

  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received." }, { status: 400 });
  if (!IMAGE_TYPES.includes(file.type)) return NextResponse.json({ error: `Unsupported file. Use ${IMAGE_RULES_LABEL}.` }, { status: 415 });
  if (file.size > IMAGE_MAX_BYTES) return NextResponse.json({ error: `Image too large. Use ${IMAGE_RULES_LABEL}.` }, { status: 413 });

  const buf = Buffer.from(await file.arrayBuffer());
  if (!matchesSignature(buf, file.type)) {
    return NextResponse.json({ error: "The file's contents don't match its type." }, { status: 415 });
  }
  const name = `${randomUUID()}.${EXT[file.type]}`;
  try {
    const url = await saveUpload(name, buf, `[admin] ${admin.name}: Uploaded image`, file.type);
    await logActivity(admin, "Uploaded image", file.name.slice(0, 120));
    return NextResponse.json({ url });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Upload failed." }, { status: 500 });
  }
}
