/**
 * Admin-only preview of an uploaded image. New uploads are committed to GitHub
 * and only become public (/uploads/<name>) after Vercel's next deploy, so the
 * admin panel shows them through here in the meantime.
 */
import { getCurrentAdmin } from "@/lib/auth";
import { readUpload } from "@/lib/store";
import { EXT } from "@/lib/uploads";

const TYPES = Object.fromEntries(Object.entries(EXT).map(([type, ext]) => [ext, type]));

export async function GET(_request: Request, ctx: RouteContext<"/api/admin/media/[name]">) {
  if (!(await getCurrentAdmin())) return new Response("Not found", { status: 404 });
  const { name } = await ctx.params;
  const m = /^[0-9a-f-]{36}\.([a-z]{3,4})$/.exec(name);
  const type = m ? TYPES[m[1]] : undefined;
  if (!m || !type) return new Response("Not found", { status: 404 });
  const data = await readUpload(name);
  if (!data) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(data), {
    headers: { "Content-Type": type, "Cache-Control": "private, max-age=300", "X-Content-Type-Options": "nosniff" },
  });
}
