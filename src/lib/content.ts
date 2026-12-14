/**
 * Site content from content/site.json (edited in /admin).
 *
 * Public pages read it cached with "use cache" + CONTENT_TAG, from Vercel Blob
 * when a Blob store is connected, otherwise from the file bundled with this
 * deployment. Saving in the admin panel writes Blob (or commits to GitHub, or
 * writes the local file) and refreshes the cache, so Blob and local changes
 * show immediately; GitHub changes show after Vercel's rebuild.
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
import { blobMode, readJson } from "@/lib/store";

export const CONTENT_TAG = "site-content";
export const CONTENT_FILE = "content/site.json";

export const emptyContent: SiteContent = {
  divisions: [],
  projects: [],
  departments: [],
  staff: [],
  enquiryPopup: { enabled: false, title: "", message: "", buttonLabel: "" },
};

const contentPath = path.join(process.cwd(), "content", "site.json");

/**
 * The content file shipped with this deployment (what visitors see).
 * Cached per file version (last-modified time), so any change to the file
 * (admin save, hand edit, git pull) shows up straight away.
 */
async function readBundledContent(): Promise<SiteContent> {
  if (blobMode) return readBlobContent();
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

/**
 * Content saved in Vercel Blob (falls back to the bundled file until the first
 * save). Cached until an admin save refreshes CONTENT_TAG; if Blob can't be
 * reached, the bundled copy is served and retried after a few minutes.
 */
async function readBlobContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);
  let life: "max" | "minutes" = "max";
  let content: SiteContent;
  try {
    content = { ...emptyContent, ...(await readJson<Partial<SiteContent>>(CONTENT_FILE, {})).data };
  } catch (e) {
    console.error("Couldn't read site content from Vercel Blob; serving the bundled copy.", e);
    life = "minutes";
    try {
      content = { ...emptyContent, ...(JSON.parse(await readFile(contentPath, "utf8")) as Partial<SiteContent>) };
    } catch {
      content = emptyContent;
    }
  }
  if (life === "max") cacheLife("max");
  else cacheLife("minutes");
  return content;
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
    .map((d) => ({ id: d.slug, name: d.name, summary: d.summary, learn: d.learn, eligibility: d.eligibility, skills: d.skills, image: d.image || undefined }));
}

export interface PublicStaff {
  id: string;
  name: string;
  designation: string;
  image: string;
}

/**
 * Published staff members, in the order the admin set. Only the public fields are
 * returned, so personal details never reach the page.
 */
export async function getPublicStaff(): Promise<PublicStaff[]> {
  const content = await readBundledContent();
  return content.staff
    .filter((s) => s.published)
    .map((s) => ({ id: s.id, name: s.name, designation: s.designation, image: s.image }));
}

/** The enquiry pop-up settings; `enabled` false means the site shows nothing. */
export async function getEnquiryPopup(): Promise<SiteContent["enquiryPopup"]> {
  return (await readBundledContent()).enquiryPopup;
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
