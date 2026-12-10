"use server";
/** Admin user management (Super Admin only): create, edit role/status, reset password, delete. */
import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { fdBool, fdString, fdValues, type FormState } from "@/lib/admin-form";
import { logActivity, readUsers, requireAdmin, writeUsers, type Role, type UsersFile } from "@/lib/auth";
import { generatePassword, hashPassword } from "@/lib/password";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const role = (v: string): Role | null => (v === "SUPER_ADMIN" || v === "EDITOR" ? v : null);
const activeSupers = (f: UsersFile, exceptId?: string) => f.users.filter((u) => u.role === "SUPER_ADMIN" && u.active && u.id !== exceptId).length;

async function save(file: UsersFile, sha: string, who: string, action: string): Promise<string | null> {
  try {
    await writeUsers(file, sha, who, action);
    return null;
  } catch (e) {
    return e instanceof Error ? e.message : "Couldn't save. Please try again.";
  }
}

export async function createUser(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin({ role: "SUPER_ADMIN" });
  const values = fdValues(fd);
  const name = fdString(fd, "name", 100);
  const email = fdString(fd, "email", 254).toLowerCase();
  const r = role(fdString(fd, "role", 20));
  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Enter the person's name.";
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Enter a valid email.";
  if (!r) fieldErrors.role = "Choose a role.";
  if (Object.keys(fieldErrors).length) return { fieldErrors, values };

  const { data, sha } = await readUsers();
  if (data.users.some((u) => u.email === email)) return { fieldErrors: { email: "An admin with this email already exists." }, values };
  const temp = generatePassword();
  data.users.push({
    id: randomUUID(),
    email,
    name,
    role: r!,
    passwordHash: await hashPassword(temp),
    mustChangePassword: true,
    active: true,
    sessionVersion: 1,
    createdAt: new Date().toISOString(),
    lastLoginAt: "",
  });
  const err = await save(data, sha, admin.name, `Added admin user (${r === "SUPER_ADMIN" ? "Super Admin" : "Editor"})`);
  if (err) return { error: err, values };
  await logActivity(admin, "Added admin user", name);
  return {
    ok: true,
    message: `Admin created. Share this temporary password with ${name} privately; it is shown only once and must be changed at first sign-in.`,
    secret: temp,
  };
}

export async function updateUser(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin({ role: "SUPER_ADMIN" });
  const id = fdString(fd, "id", 64);
  const values = fdValues(fd);
  const name = fdString(fd, "name", 100);
  const r = role(fdString(fd, "role", 20));
  const active = fdBool(fd, "active");
  if (name.length < 2 || !r) return { error: "Enter a name and choose a role.", values };

  const { data, sha } = await readUsers();
  const user = data.users.find((u) => u.id === id);
  if (!user) return { error: "User not found." };
  if (user.role === "SUPER_ADMIN" && (r !== "SUPER_ADMIN" || !active) && activeSupers(data, id) === 0) {
    return { error: "There must always be at least one active Super Admin.", values };
  }
  user.name = name;
  user.role = r;
  if (user.active && !active) user.sessionVersion += 1; // disabling signs them out
  user.active = active;
  const err = await save(data, sha, admin.name, "Updated an admin user");
  if (err) return { error: err, values };
  await logActivity(admin, "Updated admin user", name);
  return { ok: true, message: "User saved.", values };
}

export async function resetUserPassword(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin({ role: "SUPER_ADMIN" });
  const id = fdString(fd, "id", 64);
  const { data, sha } = await readUsers();
  const user = data.users.find((u) => u.id === id);
  if (!user) return { error: "User not found." };
  const temp = generatePassword();
  user.passwordHash = await hashPassword(temp);
  user.mustChangePassword = true;
  user.sessionVersion += 1; // signs them out everywhere
  const err = await save(data, sha, admin.name, "Reset an admin password");
  if (err) return { error: err };
  await logActivity(admin, "Reset admin password", user.name);
  if (user.id === admin.id) redirect("/admin/login");
  return {
    ok: true,
    message: `Password reset and ${user.name} has been signed out everywhere. Share this temporary password privately; it is shown only once.`,
    secret: temp,
  };
}

export async function deleteUser(fd: FormData) {
  const admin = await requireAdmin({ role: "SUPER_ADMIN" });
  const id = fdString(fd, "id", 64);
  if (id === admin.id) redirect("/admin/users?self=1");
  const { data, sha } = await readUsers();
  const user = data.users.find((u) => u.id === id);
  if (!user) redirect("/admin/users");
  if (user.role === "SUPER_ADMIN" && activeSupers(data, id) === 0) redirect("/admin/users?last=1");
  data.users = data.users.filter((u) => u.id !== id);
  await save(data, sha, admin.name, "Removed an admin user");
  await logActivity(admin, "Removed admin user", user.name);
  redirect("/admin/users?deleted=1");
}
