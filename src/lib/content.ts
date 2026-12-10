/**
 * Site content from content/site.json (edited in /admin).
 *
 * Public pages read the file bundled with this deployment, cached with
 * "use cache" + CONTENT_TAG. Saving in the admin panel commits the file to
 * GitHub (Vercel then redeploys with it) or, locally, writes it to disk and
 * refreshes the cache so the change shows immediately.
 * Only published divisions, services, projects and courses are public.
 */
import "server-only";
import { statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import type { Division as DivisionContent } from "@/data/divisions";
import type { Department } from "@/data/internships";
import type { Work, WorkDivision } from "@/data/works";
import type { SiteContent } from "@/lib/site-content";

export const CONTENT_TAG = "site-content";
export const CONTENT_FILE = "content/site.json";

export const emptyContent: SiteContent = { divisions: [], projects: [], departments: [] };

const contentPath = path.join(process.cwd(), "content", "site.json");

/**
 * The content file shipped with this deployment (what visitors see).
 * Cached per file version (last-modified time), so any change to the file
 * (admin save, hand edit, git pull) shows up straight away.
 */
async function readBundledContent(): Promise<SiteContent> {
  let version = 0;
  try {
    version = statSync(contentPath).mtimeMs;
  } catch {
    /* missing file: empty content */
  }
  return readContentVersion(version);
}

async function readContentVersion(version: number): Promise<SiteContent> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_TAG);
  if (!version) return emptyContent;
  const text = await readFile(contentPath, "utf8");
  return { ...emptyContent, ...(JSON.parse(text) as Partial<SiteContent>) };
}

export interface PublicDivision extends DivisionContent {
  id: string;
  navLabel: string;
  summary: string;
}

export async function getPublicDivisions(): Promise<PublicDivision[]> {
  const content = await readBundledContent();
  return content.divisions
    .filter((d) => d.published)
    .map((d) => ({
      id: d.id,
      slug: d.slug,
      name: d.name,
      navLabel: d.navLabel,
      summary: d.summary,
      pillars: d.pillars,
      tagline: d.tagline,
      intro: d.intro,
      closing: d.closing || undefined,
      image: d.image || undefined,
      services: d.services
        .filter((s) => s.published)
        .map((s) => ({
          name: s.name,
          summary: s.summary,
          description: s.description,
          includes: s.features,
          image: s.image,
          enquiry: s.enquiryType,
        })),
    }));
}

export async function getPublicDivision(slug: string): Promise<PublicDivision | undefined> {
  return (await getPublicDivisions()).find((d) => d.slug === slug);
}

export async function getPublicDepartments(): Promise<Department[]> {
  const content = await readBundledContent();
  return content.departments
    .filter((d) => d.published)
    .map((d) => ({ id: d.slug, name: d.name, summary: d.summary, learn: d.learn, eligibility: d.eligibility, skills: d.skills }));
}

export interface PublicWorks {
  works: Work[];
  divisions: Array<{ slug: WorkDivision; label: string; name: string }>;
}

export async function getPublicWorks(): Promise<PublicWorks> {
  const [content, divisions] = await Promise.all([readBundledContent(), getPublicDivisions()]);
  const visible = new Set(divisions.map((d) => d.slug));
  return {
    divisions: divisions.map((d) => ({ slug: d.slug, label: d.navLabel, name: d.name })),
    works: content.projects
      .filter((p) => p.published && (!p.division || visible.has(p.division)))
      .map((p) => ({
        id: p.id,
        title: p.title,
        division: p.division,
        type: p.projectType,
        summary: p.summary,
        description: p.description,
        tags: p.tags,
        image: p.images[0] ?? "",
        images: p.images,
        videos: p.videos,
        liveUrl: p.liveUrl || undefined,
        links: p.links,
      })),
  };
}
