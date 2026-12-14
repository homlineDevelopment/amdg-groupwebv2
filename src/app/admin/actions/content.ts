"use server";
/**
 * Content actions for divisions, services, portfolio projects and internship
 * courses. Each action re-checks the admin session, validates input on the
 * server, then saves content/site.json (a GitHub commit, or the local file).
 */
import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { fdBool, fdString, fdValues, isHttpUrl, slugify, type FormState } from "@/lib/admin-form";
import { logActivity, requireAdmin, type Admin } from "@/lib/auth";
import { CONTENT_FILE, CONTENT_TAG, emptyContent } from "@/lib/content";
import { ENQUIRY_OPTIONS, type SiteContent } from "@/lib/site-content";
import { githubMode, readJson, StaleContentError, writeJson } from "@/lib/store";

const lines = (s: string) =>
  s
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
const paragraphs = (s: string) =>
  s
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/\s*\r?\n\s*/g, " ").trim())
    .filter(Boolean);

/** Message shown after a successful save. */
const savedNote = githubMode ? " The website updates in about 1–2 minutes." : "";

/**
 * Loads the latest content, applies `change`, and saves it.
 * `change` may return a field-error map to cancel the save.
 */
async function mutate(
  admin: Admin,
  action: string,
  change: (c: SiteContent) => Partial<Record<string, string>> | void,
): Promise<{ fieldErrors?: Record<string, string>; error?: string }> {
  const { data, sha } = await readJson<SiteContent>(CONTENT_FILE, emptyContent);
  const content: SiteContent = { ...emptyContent, ...data, staff: data.staff ?? [] };
  const fieldErrors = change(content);
  if (fieldErrors && Object.keys(fieldErrors).length) return { fieldErrors: fieldErrors as Record<string, string> };
  try {
    await writeJson(CONTENT_FILE, content, `[admin] ${admin.name}: ${action}`, sha);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Couldn't save. Please try again." };
  }
  await logActivity(admin, action);
  updateTag(CONTENT_TAG);
  return {};
}

function mediaUrls(fd: FormData, key: string): string[] | null {
  try {
    const raw = JSON.parse(fdString(fd, key, 20000) || "[]");
    if (!Array.isArray(raw)) return null;
    const list = raw.filter((u): u is string => typeof u === "string").slice(0, 20);
    return list.every((u) => /^\/(uploads|media)\/[\w.-]+$/.test(u) || /^\/(works|images)\/[\w./-]+$/.test(u) || isHttpUrl(u)) ? list : null;
  } catch {
    return null;
  }
}

/* ======================= Divisions ======================= */

export async function saveDivision(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const id = fdString(fd, "id", 64);
  const values = fdValues(fd);
  const name = fdString(fd, "name", 120);
  const slug = slugify(fdString(fd, "slug", 80) || name);
  const image = mediaUrls(fd, "image");
  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Enter the division name.";
  if (image === null) fieldErrors.image = "That image isn't valid. Upload it again.";
  if (Object.keys(fieldErrors).length) return { fieldErrors, values };

  const newId = randomUUID();
  const result = await mutate(admin, `${id ? "Updated" : "Created"} division “${name}”`, (c) => {
    if (c.divisions.some((d) => d.slug === slug && d.id !== id)) return { slug: "Another division already uses this web address." };
    const fields = {
      name,
      slug,
      navLabel: fdString(fd, "navLabel", 60) || name,
      pillars: lines(fdString(fd, "pillars", 500)),
      tagline: fdString(fd, "tagline", 300),
      summary: fdString(fd, "summary", 600),
      intro: paragraphs(fdString(fd, "intro", 5000)),
      closing: fdString(fd, "closing", 500),
      image: image![0] ?? "",
      published: fdBool(fd, "published"),
    };
    if (id) {
      const d = c.divisions.find((x) => x.id === id);
      if (!d) return { name: "This division no longer exists." };
      Object.assign(d, fields);
    } else {
      c.divisions.push({ id: newId, ...fields, services: [] });
    }
  });
  if (result.fieldErrors || result.error) return { ...result, values };
  if (!id) redirect(`/admin/divisions/${newId}?created=1`);
  return { ok: true, message: `Division saved.${savedNote}`, values };
}

export async function deleteDivision(fd: FormData) {
  const admin = await requireAdmin({ role: "SUPER_ADMIN" });
  const id = fdString(fd, "id", 64);
  await mutate(admin, "Deleted a division and its services", (c) => {
    const d = c.divisions.find((x) => x.id === id);
    c.divisions = c.divisions.filter((x) => x.id !== id);
    if (d) for (const p of c.projects) if (p.division === d.slug) p.division = "";
  });
  redirect("/admin/divisions?deleted=1");
}

/* ======================= Services ======================= */

export async function saveService(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const id = fdString(fd, "id", 64);
  const values = fdValues(fd);
  const name = fdString(fd, "name", 150);
  const divisionId = fdString(fd, "divisionId", 64);
  const image = mediaUrls(fd, "image");
  const enquiryType = fdString(fd, "enquiryType", 100);
  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Enter the service name.";
  if (!divisionId) fieldErrors.divisionId = "Choose a division.";
  if (image === null) fieldErrors.image = "That image isn't valid. Upload it again.";
  if (Object.keys(fieldErrors).length) return { fieldErrors, values };

  const newId = randomUUID();
  const result = await mutate(admin, `${id ? "Updated" : "Created"} service “${name}”`, (c) => {
    const target = c.divisions.find((d) => d.id === divisionId);
    if (!target) return { divisionId: "Choose a division." };
    const fields = {
      name,
      summary: fdString(fd, "summary", 400),
      description: fdString(fd, "description", 3000),
      features: lines(fdString(fd, "features", 3000)),
      image: image![0] ?? "",
      enquiryType: ENQUIRY_OPTIONS.includes(enquiryType) ? enquiryType : "Other Enquiries",
      published: fdBool(fd, "published"),
    };
    if (id) {
      const from = c.divisions.find((d) => d.services.some((s) => s.id === id));
      const svc = from?.services.find((s) => s.id === id);
      if (!from || !svc) return { name: "This service no longer exists." };
      Object.assign(svc, fields);
      if (from.id !== target.id) {
        from.services = from.services.filter((s) => s.id !== id);
        target.services.push(svc);
      }
    } else {
      target.services.push({ id: newId, ...fields });
    }
  });
  if (result.fieldErrors || result.error) return { ...result, values };
  if (!id) redirect(`/admin/services/${newId}?created=1`);
  return { ok: true, message: `Service saved.${savedNote}`, values };
}

export async function deleteService(fd: FormData) {
  const admin = await requireAdmin();
  const id = fdString(fd, "id", 64);
  await mutate(admin, "Deleted a service", (c) => {
    for (const d of c.divisions) d.services = d.services.filter((s) => s.id !== id);
  });
  redirect("/admin/services?deleted=1");
}

/* ======================= Portfolio projects ======================= */

function parseLinks(raw: string) {
  const out: Array<{ label: string; url: string }> = [];
  for (const line of lines(raw)) {
    const [a, b] = line.includes("|") ? line.split("|").map((x) => x.trim()) : ["", line];
    const url = b ?? "";
    if (!isHttpUrl(url)) return null;
    out.push({ label: (a || new URL(url).hostname).slice(0, 60), url: url.slice(0, 500) });
  }
  return out.slice(0, 10);
}

export async function saveProject(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const id = fdString(fd, "id", 64);
  const values = fdValues(fd);
  const title = fdString(fd, "title", 150);
  const liveUrl = fdString(fd, "liveUrl", 500);
  const images = mediaUrls(fd, "images");
  const videos = lines(fdString(fd, "videos", 3000));
  const links = parseLinks(fdString(fd, "links", 3000));
  const fieldErrors: Record<string, string> = {};
  if (title.length < 2) fieldErrors.title = "Enter the project title.";
  if (liveUrl && !isHttpUrl(liveUrl)) fieldErrors.liveUrl = "Enter a full link starting with https://";
  if (images === null) fieldErrors.images = "One of the images isn't valid. Upload it again.";
  if (!videos.every(isHttpUrl)) fieldErrors.videos = "Each video needs a full link starting with https:// (e.g. a YouTube link).";
  if (links === null) fieldErrors.links = "Each line needs a full link starting with https:// (optionally “Label | link”).";
  if (Object.keys(fieldErrors).length) return { fieldErrors, values };

  const newId = randomUUID();
  const result = await mutate(admin, `${id ? "Updated" : "Created"} project “${title}”`, (c) => {
    const division = fdString(fd, "division", 80);
    const fields = {
      title,
      division: c.divisions.some((d) => d.slug === division) ? division : "",
      projectType: fdString(fd, "projectType", 100),
      summary: fdString(fd, "summary", 500),
      description: fdString(fd, "description", 4000),
      tags: lines(fdString(fd, "tags", 1000)),
      images: images!,
      videos: videos.slice(0, 10),
      liveUrl,
      links: links!,
      published: fdBool(fd, "published"),
    };
    if (id) {
      const p = c.projects.find((x) => x.id === id);
      if (!p) return { title: "This project no longer exists." };
      Object.assign(p, fields);
    } else {
      c.projects.push({ id: newId, ...fields });
    }
  });
  if (result.fieldErrors || result.error) return { ...result, values };
  if (!id) redirect(`/admin/portfolio/${newId}?created=1`);
  return { ok: true, message: `Project saved.${savedNote}`, values };
}

export async function deleteProject(fd: FormData) {
  const admin = await requireAdmin();
  const id = fdString(fd, "id", 64);
  await mutate(admin, "Deleted a project", (c) => {
    c.projects = c.projects.filter((p) => p.id !== id);
  });
  redirect("/admin/portfolio?deleted=1");
}

/* ======================= Internship courses ======================= */

export async function saveDepartment(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const id = fdString(fd, "id", 64);
  const values = fdValues(fd);
  const name = fdString(fd, "name", 120);
  const slug = slugify(fdString(fd, "slug", 80) || name);
  const image = mediaUrls(fd, "image");
  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Enter the course name.";
  if (image === null) fieldErrors.image = "That image isn't valid. Upload it again.";
  if (Object.keys(fieldErrors).length) return { fieldErrors, values };

  const newId = randomUUID();
  const result = await mutate(admin, `${id ? "Updated" : "Created"} internship course “${name}”`, (c) => {
    if (c.departments.some((d) => d.slug === slug && d.id !== id)) return { slug: "Another course already uses this web address key." };
    const fields = {
      name,
      slug,
      summary: fdString(fd, "summary", 500),
      learn: lines(fdString(fd, "learn", 2000)),
      eligibility: fdString(fd, "eligibility", 500),
      skills: lines(fdString(fd, "skills", 1000)),
      image: image![0] ?? "",
      published: fdBool(fd, "published"),
    };
    if (id) {
      const d = c.departments.find((x) => x.id === id);
      if (!d) return { name: "This course no longer exists." };
      Object.assign(d, fields);
    } else {
      c.departments.push({ id: newId, ...fields });
    }
  });
  if (result.fieldErrors || result.error) return { ...result, values };
  if (!id) redirect(`/admin/internships/${newId}?created=1`);
  return { ok: true, message: `Course saved.${savedNote}`, values };
}

export async function deleteDepartment(fd: FormData) {
  const admin = await requireAdmin();
  const id = fdString(fd, "id", 64);
  await mutate(admin, "Deleted an internship course", (c) => {
    c.departments = c.departments.filter((d) => d.id !== id);
  });
  redirect("/admin/internships?deleted=1");
}

/* ======================= Staff details ======================= */

export async function saveStaff(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const id = fdString(fd, "id", 64);
  const values = fdValues(fd);
  const name = fdString(fd, "name", 120);
  const designation = fdString(fd, "designation", 120);
  const address = fdString(fd, "address", 300);
  const dateOfBirth = fdString(fd, "dateOfBirth", 10);
  const phone = fdString(fd, "phone", 30);
  const email = fdString(fd, "email", 254).toLowerCase();
  const image = mediaUrls(fd, "image");
  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Enter the staff member's name.";
  if (designation.length < 2) fieldErrors.designation = "Enter their designation, e.g. Web Developer.";
  if (dateOfBirth && !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) fieldErrors.dateOfBirth = "Enter a valid date.";
  if (phone && !/^[+\d\s()-]{6,30}$/.test(phone)) fieldErrors.phone = "Enter a valid phone number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "Enter a valid email address.";
  if (image === null) fieldErrors.image = "That image isn't valid. Upload it again.";
  if (Object.keys(fieldErrors).length) return { fieldErrors, values };

  const newId = randomUUID();
  const result = await mutate(admin, `${id ? "Updated" : "Added"} staff member “${name}”`, (c) => {
    const fields = { name, designation, image: image![0] ?? "", address, dateOfBirth, phone, email, published: fdBool(fd, "published") };
    if (id) {
      const s = c.staff.find((x) => x.id === id);
      if (!s) return { name: "This staff member no longer exists." };
      Object.assign(s, fields);
    } else {
      c.staff.push({ id: newId, ...fields });
    }
  });
  if (result.fieldErrors || result.error) return { ...result, values };
  if (!id) redirect(`/admin/staff/${newId}?created=1`);
  return { ok: true, message: `Staff details saved.${savedNote}`, values };
}

export async function deleteStaff(fd: FormData) {
  const admin = await requireAdmin();
  const id = fdString(fd, "id", 64);
  await mutate(admin, "Deleted a staff member", (c) => {
    c.staff = c.staff.filter((s) => s.id !== id);
  });
  redirect("/admin/staff?deleted=1");
}

/* ======================= Publish & order ======================= */

type Kind = "division" | "service" | "project" | "department" | "staff";

function kindOf(fd: FormData): Kind | null {
  const k = fdString(fd, "kind", 20);
  return k === "division" || k === "service" || k === "project" || k === "department" || k === "staff" ? k : null;
}

/** The list that holds an item (services: their division's list). */
function listOf(c: SiteContent, kind: Kind, id: string): Array<{ id: string; published: boolean }> | undefined {
  if (kind === "division") return c.divisions;
  if (kind === "project") return c.projects;
  if (kind === "department") return c.departments;
  if (kind === "staff") return c.staff;
  return c.divisions.find((d) => d.services.some((s) => s.id === id))?.services;
}

export async function togglePublished(fd: FormData) {
  const admin = await requireAdmin();
  const kind = kindOf(fd);
  const id = fdString(fd, "id", 64);
  const published = fdBool(fd, "published");
  if (!kind || !id) return;
  const res = await mutate(admin, `${published ? "Published" : "Hid"} ${kind} “${fdString(fd, "label", 150)}”`, (c) => {
    const item = listOf(c, kind, id)?.find((x) => x.id === id);
    if (item) item.published = published;
  });
  if (res.error) throw new StaleContentError();
}

export async function moveItem(fd: FormData) {
  const admin = await requireAdmin();
  const kind = kindOf(fd);
  const id = fdString(fd, "id", 64);
  const dir = fdString(fd, "dir", 4) === "up" ? -1 : 1;
  if (!kind || !id) return;
  const res = await mutate(admin, `Reordered ${kind} “${fdString(fd, "label", 150)}”`, (c) => {
    const list = listOf(c, kind, id);
    if (!list) return;
    const i = list.findIndex((x) => x.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
  });
  if (res.error) throw new StaleContentError();
}

/* ======================= Enquiry pop-up ======================= */

export async function saveEnquiryPopup(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin();
  const enabled = fdBool(fd, "enabled");
  const popup = {
    enabled,
    title: fdString(fd, "title", 120),
    message: fdString(fd, "message", 400),
    buttonLabel: fdString(fd, "buttonLabel", 40),
  };
  const values = fdValues(fd);
  const fieldErrors: Record<string, string> = {};
  if (enabled && popup.title.length < 2) fieldErrors.title = "Enter a title to show the pop-up.";
  if (enabled && popup.message.length < 2) fieldErrors.message = "Enter a message to show the pop-up.";
  if (Object.keys(fieldErrors).length) return { fieldErrors, values };

  const result = await mutate(admin, `${enabled ? "Turned on" : "Turned off"} the enquiry pop-up`, (c) => {
    // Replace, not Object.assign: the default object is shared with emptyContent.
    c.enquiryPopup = popup;
  });
  if (result.fieldErrors || result.error) return { ...result, values };
  return { ok: true, message: `Pop-up ${enabled ? "is on" : "is off"}.${savedNote}`, values };
}
