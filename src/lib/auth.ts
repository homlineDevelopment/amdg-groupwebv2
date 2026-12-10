/**
 * Admin authentication & authorization (server only), without a database.
 *
 * - Admin accounts live in an admin-users JSON file (passwords hashed with
 *   scrypt): private/admin-users.json as a private Vercel Blob, or
 *   content/admin-users.json in the GitHub repo (keep the repo private), or
 *   .data/admin-users.json when working locally.
 * - First sign-in: with no accounts yet, ADMIN_EMAIL / ADMIN_PASSWORD (Vercel
 *   settings) create the first Super Admin. Locally a temporary admin is created
 *   and its password written to .data/initial-admin.txt.
 * - Sessions are signed cookies (HMAC-SHA256 with SESSION_SECRET), httpOnly,
 *   SameSite=Lax, Secure in production, valid 3 days. "Sign out all devices"
 *   and password changes bump the user's sessionVersion, invalidating every cookie.
 * - Failed sign-ins are rate limited (per email and IP, per server instance).
 * - Roles: SUPER_ADMIN (everything) and EDITOR (site content only).
 */
import "server-only";
import { createHmac, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { cookies, headers } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { cache } from "react";
import { generatePassword, hashPassword } from "@/lib/password";
import { blobMode, githubMode, readJson, recordLocalActivity, writeJson } from "@/lib/store";

export const SESSION_COOKIE = "amdg_admin";
const SESSION_MS = 3 * 24 * 60 * 60 * 1000;
export const USERS_FILE = blobMode ? "private/admin-users.json" : githubMode ? "content/admin-users.json" : ".data/admin-users.json";

export type Role = "SUPER_ADMIN" | "EDITOR";

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  passwordHash: string;
  mustChangePassword: boolean;
  active: boolean;
  sessionVersion: number;
  createdAt: string;
  lastLoginAt: string;
}

export interface UsersFile {
  users: AdminUser[];
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: Role;
  mustChangePassword: boolean;
}

/* ---------- Users file ---------- */

export async function readUsers() {
  return readJson<UsersFile>(USERS_FILE, { users: [] });
}

export async function writeUsers(file: UsersFile, sha: string, who: string, action: string) {
  // The users file is only ever committed with a generic message (no emails in history).
  await writeJson(USERS_FILE, file, `[admin] ${who}: ${action}`, sha);
}

/** Creates the first Super Admin when there are no accounts yet. Returns a message for the login page. */
export async function bootstrapFirstAdmin(): Promise<void> {
  const { data, sha } = await readUsers();
  if (data.users.length) return;
  const now = new Date().toISOString();
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD;
  let email: string;
  let password: string;
  if (envEmail && envPassword) {
    email = envEmail;
    password = envPassword;
  } else if (!githubMode && !blobMode && !process.env.VERCEL) {
    email = "admin@amdg.local";
    password = generatePassword();
    mkdirSync(path.join(process.cwd(), ".data"), { recursive: true });
    writeFileSync(
      path.join(process.cwd(), ".data", "initial-admin.txt"),
      `Local admin login (this computer only)\nURL: http://localhost:3000/admin\nEmail: ${email}\nTemporary password: ${password}\nYou'll be asked to choose your own password after signing in.\n`,
    );
  } else {
    return;
  }
  data.users.push({
    id: randomUUID(),
    email,
    name: "Super Admin",
    role: "SUPER_ADMIN",
    passwordHash: await hashPassword(password),
    mustChangePassword: true,
    active: true,
    sessionVersion: 1,
    createdAt: now,
    lastLoginAt: "",
  });
  await writeUsers(data, sha, "System", "Created first Super Admin");
}

/* ---------- Signed session cookies ---------- */

function secret(): string {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  if (process.env.VERCEL) throw new Error("SESSION_SECRET is not set. Add a long random value in Vercel → Settings → Environment Variables.");
  const file = path.join(process.cwd(), ".data", "session-secret");
  if (!existsSync(file)) {
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, randomBytes(48).toString("base64url"));
  }
  return readFileSync(file, "utf8").trim();
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export async function createSession(user: AdminUser) {
  const payload = Buffer.from(JSON.stringify({ u: user.id, v: user.sessionVersion, e: Date.now() + SESSION_MS })).toString("base64url");
  (await cookies()).set(SESSION_COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MS / 1000,
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

function readCookie(value: string | undefined): { u: string; v: number; e: number } | null {
  if (!value) return null;
  const [payload, sig] = value.split(".");
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload));
  const actual = Buffer.from(sig);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { u: string; v: number; e: number };
    return data.e > Date.now() ? data : null;
  } catch {
    return null;
  }
}

/** The signed-in admin for this request, or null. Deduplicated per request. */
export const getCurrentAdmin = cache(async (): Promise<Admin | null> => {
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  await connection(); // the expiry check reads the clock: always per request
  const session = readCookie(value);
  if (!session) return null;
  const { data } = await readUsers();
  const user = data.users.find((u) => u.id === session.u);
  if (!user || !user.active || user.sessionVersion !== session.v) return null;
  return { id: user.id, name: user.name, email: user.email, role: user.role, mustChangePassword: user.mustChangePassword };
});

/**
 * Use at the top of every admin page and server action. Redirects to the login
 * page when signed out, to the Account page when a password change is required,
 * and to the dashboard when the role isn't allowed.
 */
export async function requireAdmin(opts: { role?: Role; allowPasswordChange?: boolean } = {}): Promise<Admin> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  if (admin.mustChangePassword && !opts.allowPasswordChange) redirect("/admin/account?required=1");
  if (opts.role === "SUPER_ADMIN" && admin.role !== "SUPER_ADMIN") redirect("/admin?denied=1");
  return admin;
}

/* ---------- Sign-in rate limiting (best effort, per server instance) ---------- */

const failures = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;

export async function clientIp(): Promise<string> {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "").trim();
}

function recent(key: string) {
  const now = Date.now();
  const list = (failures.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  failures.set(key, list);
  return list;
}

export async function loginBlocked(email: string) {
  const ip = await clientIp();
  return recent(`e:${email}`).length >= 5 || (ip !== "" && recent(`i:${ip}`).length >= 20);
}

export async function recordFailedLogin(email: string) {
  const ip = await clientIp();
  recent(`e:${email}`).push(Date.now());
  if (ip) recent(`i:${ip}`).push(Date.now());
}

export async function clearFailedLogins(email: string) {
  failures.delete(`e:${email}`);
}

/* ---------- Activity (local mode; in GitHub mode commits are the log) ---------- */

export async function logActivity(admin: Pick<Admin, "name"> | null, action: string, details = "") {
  await recordLocalActivity({ when: new Date().toISOString(), who: admin?.name ?? "System", action, details: details.slice(0, 300) });
}
