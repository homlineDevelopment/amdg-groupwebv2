/**
 * Public URL for images uploaded in the admin panel when Vercel Blob is used:
 * /media/<name> streams the private blob uploads/<name>. Names are random UUIDs
 * and never reused, so responses are cached for a year.
 */
import { readUpload } from "@/lib/store";
import { EXT } from "@/lib/uploads";

const TYPES = Object.fromEntries(Object.entries(EXT).map(([type, ext]) => [ext, type]));

export async function GET(_request: Request, ctx: RouteContext<"/media/[name]">) {
  const { name } = await ctx.params;
  const m = /^[0-9a-f-]{36}\.([a-z]{3,4})$/.exec(name);
  const type = m ? TYPES[m[1]] : undefined;
  if (!m || !type) return new Response("Not found", { status: 404 });
  const data = await readUpload(name);
  if (!data) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
