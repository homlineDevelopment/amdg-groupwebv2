/**
 * File storage for the admin panel: no database.
 *
 * - GitHub mode (GITHUB_TOKEN + GITHUB_REPO set, e.g. on Vercel): files are read
 *   from and committed to the repo through the GitHub API. Each save is a commit
 *   ("[admin] Name: action"), so the repo history is the full change log, and
 *   Vercel rebuilds the site automatically (about 1–2 minutes).
 * - Local mode (no token, on this computer): files are read and written on disk.
 *
 * Writes use the file's last-seen version (sha) so two admins can't silently
 * overwrite each other: a clash raises StaleContentError ("reload and try again").
 */
import "server-only";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const TOKEN = process.env.GITHUB_TOKEN;
const REPO = process.env.GITHUB_REPO; // "owner/name"
const BRANCH = process.env.GITHUB_BRANCH || "main";

export const githubMode = Boolean(TOKEN && REPO);

export class StaleContentError extends Error {
  constructor() {
    super("Someone else saved changes in the meantime. Reload the page and try again.");
  }
}

export class StorageNotConfiguredError extends Error {
  constructor() {
    super("Saving is not set up on this server. Add GITHUB_TOKEN and GITHUB_REPO in Vercel → Settings → Environment Variables.");
  }
}

function api(p: string) {
  return `https://api.github.com/repos/${REPO}/${p}`;
}

async function gh(url: string, init: RequestInit = {}) {
  return fetch(url, {
    ...init,
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.headers ?? {}),
    },
  });
}

// Paths are content/, public/uploads/ and .data/ only. The ignore comment stops the
// bundler tracing the whole project; content/site.json is included via next.config.
const local = (p: string) => path.join(/*turbopackIgnore: true*/ process.cwd(), p);

/* ---------------- JSON files ---------------- */

export async function readJson<T>(filePath: string, fallback: T): Promise<{ data: T; sha: string }> {
  if (githubMode) {
    const res = await gh(`${api(`contents/${filePath}`)}?ref=${encodeURIComponent(BRANCH)}`);
    if (res.status === 404) return { data: fallback, sha: "" };
    if (!res.ok) throw new Error(`GitHub read failed (${res.status}).`);
    const json = (await res.json()) as { content: string; sha: string };
    return { data: JSON.parse(Buffer.from(json.content, "base64").toString("utf8")) as T, sha: json.sha };
  }
  if (process.env.VERCEL) throw new StorageNotConfiguredError();
  try {
    const text = await readFile(local(filePath), "utf8");
    // Local "sha": the file's text, so concurrent local edits are detected too.
    return { data: JSON.parse(text) as T, sha: String(text.length) + ":" + hash(text) };
  } catch {
    return { data: fallback, sha: "" };
  }
}

export async function writeJson(filePath: string, data: unknown, message: string, sha: string): Promise<void> {
  const text = JSON.stringify(data, null, 2) + "\n";
  if (githubMode) {
    const res = await gh(api(`contents/${filePath}`), {
      method: "PUT",
      body: JSON.stringify({ message, content: Buffer.from(text).toString("base64"), branch: BRANCH, ...(sha ? { sha } : {}) }),
    });
    if (res.status === 409 || res.status === 422) throw new StaleContentError();
    if (!res.ok) throw new Error(`GitHub save failed (${res.status}).`);
    return;
  }
  if (process.env.VERCEL) throw new StorageNotConfiguredError();
  const current = await readJson<unknown>(filePath, null);
  if (current.sha && sha && current.sha !== sha) throw new StaleContentError();
  await mkdir(path.dirname(local(filePath)), { recursive: true });
  await writeFile(local(filePath), text);
}

/* ---------------- Uploaded files ---------------- */

/** Saves a file under public/uploads/<name>; it is served at /uploads/<name>. */
export async function saveUpload(name: string, data: Buffer, message: string): Promise<string> {
  const repoPath = `public/uploads/${name}`;
  if (githubMode) {
    const res = await gh(api(`contents/${repoPath}`), {
      method: "PUT",
      body: JSON.stringify({ message, content: data.toString("base64"), branch: BRANCH }),
    });
    if (!res.ok) throw new Error(`GitHub upload failed (${res.status}).`);
  } else {
    if (process.env.VERCEL) throw new StorageNotConfiguredError();
    await mkdir(local("public/uploads"), { recursive: true });
    await writeFile(local(repoPath), data);
  }
  return `/uploads/${name}`;
}

/** Reads an upload for the admin preview (before the next deploy makes it public). */
export async function readUpload(name: string): Promise<Buffer | null> {
  const repoPath = `public/uploads/${name}`;
  if (existsSync(local(repoPath))) return readFile(local(repoPath));
  if (!githubMode) return null;
  const res = await gh(`${api(`contents/${repoPath}`)}?ref=${encodeURIComponent(BRANCH)}`, {
    headers: { Accept: "application/vnd.github.raw+json" },
  });
  return res.ok ? Buffer.from(await res.arrayBuffer()) : null;
}

/* ---------------- Change history ---------------- */

export interface HistoryEntry {
  when: string;
  who: string;
  action: string;
  details: string;
  url?: string;
}

const LOCAL_LOG = ".data/activity.json";

/** Records an admin action. In GitHub mode the commit itself is the record, so only non-commit events are stored. */
export async function recordLocalActivity(entry: HistoryEntry) {
  if (githubMode) return;
  const { data } = await readJson<HistoryEntry[]>(LOCAL_LOG, []);
  data.unshift(entry);
  await mkdir(local(".data"), { recursive: true });
  await writeFile(local(LOCAL_LOG), JSON.stringify(data.slice(0, 500), null, 2));
}

export async function readHistory(page = 1): Promise<HistoryEntry[]> {
  if (githubMode) {
    const res = await gh(`${api("commits")}?sha=${encodeURIComponent(BRANCH)}&path=content&per_page=50&page=${page}`);
    const res2 = await gh(`${api("commits")}?sha=${encodeURIComponent(BRANCH)}&path=public/uploads&per_page=50&page=${page}`);
    const list = [...(res.ok ? await res.json() : []), ...(res2.ok ? await res2.json() : [])] as Array<{
      sha: string;
      html_url: string;
      commit: { message: string; author: { name: string; date: string } };
    }>;
    return list
      .map((c) => {
        const m = /^\[admin\] ([^:]+): ([^\n]+)/.exec(c.commit.message);
        return {
          when: c.commit.author.date,
          who: m ? m[1] : c.commit.author.name,
          action: m ? m[2] : c.commit.message.split("\n")[0],
          details: m ? "" : "(edited outside the admin panel)",
          url: c.html_url,
        };
      })
      .sort((a, b) => b.when.localeCompare(a.when))
      .slice(0, 50);
  }
  const { data } = await readJson<HistoryEntry[]>(LOCAL_LOG, []);
  return data.slice((page - 1) * 50, page * 50);
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(16);
}
