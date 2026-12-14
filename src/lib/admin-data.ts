/** Latest content for admin pages (straight from Blob / GitHub / disk, never the cached copy). */
import "server-only";
import { CONTENT_FILE, emptyContent } from "@/lib/content";
import type { SiteContent } from "@/lib/site-content";
import { blobMode, githubMode, readJson } from "@/lib/store";

export async function getAdminContent(): Promise<SiteContent> {
  const { data } = await readJson<SiteContent>(CONTENT_FILE, emptyContent);
  return { ...emptyContent, ...data, staff: data.staff ?? [] };
}

export const publishNote = blobMode
  ? "Changes are saved to Vercel Blob and appear on the website straight away."
  : githubMode
  ? "Changes are saved to GitHub and appear on the website after Vercel's automatic rebuild (about 1–2 minutes)."
  : "Local mode: changes are saved to content/site.json on this computer and show on the site immediately.";
