/**
 * File storage for the admin panel: no database.
 *
 * - Blob mode (BLOB_READ_WRITE_TOKEN set, i.e. a Vercel Blob store is connected to
 *   the project): content, admin accounts, the activity log and uploaded images
 *   are private blobs. Saves show on the website immediately (no rebuild).
 *   Uploads are served publicly through /media/<name>. The store must be Private.
 * - GitHub mode (GITHUB_TOKEN + GITHUB_REPO set, e.g. on Vercel): files are read
 *   from and committed to the repo through the GitHub API. Each save is a commit
 *   ("[admin] Name: action"), so the repo history is the full change log, and
 *   Vercel rebuilds the site automatically (about 1–2 minutes).
 * - Local mode (no token, on this computer): files are read and written on disk.
 *
 * Writes use the file's last-seen version (sha, or the blob ETag) so two admins can't silently
 * overwrite each other: a clash raises StaleContentError ("reload and try again").
 */
import "server-only";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { BlobNotFoundError, BlobPreconditionFailedError, get, head, put } from "@vercel/blob";

const TOKEN = process.env.GITHUB_TOKEN;
const REPO = process.env.GITHUB_REPO; // "owner/name"
const BRANCH = process.env.GITHUB_BRANCH || "main";

/** Vercel Blob is connected (takes priority over GitHub mode). */
export const blobMode = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
export const githubMode = !blobMode && Boolean(TOKEN && REPO);

export class StaleContentError extends Error {
  constructor() {
    super("Someone else saved changes in the meantime. Reload the page and try again.");
  }
}

export class StorageNotConfiguredError extends Error {
  constructor() {
    super("Saving is not set up on this server. Connect a Vercel Blob store to the project (Storage → Blob), then redeploy.");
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

/* ---------------- Vercel Blob ---------------- */

/**
 * Version marker for a blob that exists but came back without an ETag. It must not be
 * confused with "" (not found yet): a blob that exists is overwritten, without the check.
 */
const UNVERSIONED = "unversioned";

/** Reads a private blob, or null when it doesn't exist. Always the latest copy (no CDN cache). */
async function blobRead(pathname: string): Promise<{ data: Buffer; etag: string } | null> {
  // The version comes from head(): the ETag get() returns in its headers is not the one Blob
  // checks on write (ifMatch), so using it made every save look stale. Read the version first:
  // a write in between leaves the data newer than its version, so the next save is refused, not lost.
  const meta = await head(pathname).catch((e: unknown) => {
    if (e instanceof BlobNotFoundError) return null;
    throw e;
  });
  if (!meta) return null;
  const res = await get(pathname, { access: "private", useCache: false });
  if (!res || res.statusCode !== 200) return null;
  return { data: Buffer.from(await new Response(res.stream).arrayBuffer()), etag: meta.etag };
}

/**
 * Writes a private blob. With an etag, only if the blob is unchanged since it was read;
 * without one, only if it doesn't exist yet. Either clash raises StaleContentError.
 */
async function blobWrite(pathname: string, body: string | Buffer, contentType: string, etag: string | null) {
  try {
    await put(pathname, body, {
      access: "private",
      contentType,
      addRandomSuffix: false,
      // An existing blob must be overwritable: allowOverwrite defaults to false, so ifMatch alone is refused.
      ...(etag === null || etag === UNVERSIONED ? { allowOverwrite: true } : etag ? { allowOverwrite: true, ifMatch: etag } : { allowOverwrite: false }),
    });
  } catch (e) {
    if (e instanceof BlobPreconditionFailedError) throw new StaleContentError();
    if (etag === "" && e instanceof Error && /already exists/i.test(e.message)) throw new StaleContentError();
    throw e;
  }
}

/* ---------------- JSON files ---------------- */

export async function readJson<T>(filePath: string, fallback: T): Promise<{ data: T; sha: string }> {
  if (blobMode) {
    const found = await blobRead(filePath);
    if (found) return { data: JSON.parse(found.data.toString("utf8")) as T, sha: found.etag || UNVERSIONED };
    // Not in Blob yet: start from the copy bundled with the deployment (e.g. content/site.json).
    try {
      return { data: JSON.parse(await readFile(local(filePath), "utf8")) as T, sha: "" };
    } catch {
      return { data: fallback, sha: "" };
    }
  }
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
  if (blobMode) return blobWrite(filePath, text, "application/json", sha);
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

/**
 * Saves an uploaded image and returns its public URL: /media/<name> in Blob mode
 * (served by app/media/[name]), otherwise /uploads/<name> from public/uploads.
 */
export async function saveUpload(name: string, data: Buffer, message: string, contentType = "application/octet-stream"): Promise<string> {
  if (blobMode) {
    await blobWrite(`uploads/${name}`, data, contentType, null);
    return `/media/${name}`;
  }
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
  if (blobMode) return (await blobRead(`uploads/${name}`))?.data ?? null;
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

const LOCAL_LOG = blobMode ? "private/activity.json" : ".data/activity.json";

/** Records an admin action. In GitHub mode the commit itself is the record, so only non-commit events are stored. */
export async function recordLocalActivity(entry: HistoryEntry) {
  if (githubMode) return;
  const { data, sha } = await readJson<HistoryEntry[]>(LOCAL_LOG, []);
  data.unshift(entry);
  if (blobMode) {
    // Best effort: a clash with a simultaneous entry only loses that log line, never content.
    await blobWrite(LOCAL_LOG, JSON.stringify(data.slice(0, 500), null, 2), "application/json", sha).catch(() => {});
    return;
  }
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
