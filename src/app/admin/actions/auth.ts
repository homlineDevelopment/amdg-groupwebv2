"use server";
/** Sign in, sign out, password change and "sign out everywhere". */
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { fdString, type FormState } from "@/lib/admin-form";
import {
  bootstrapFirstAdmin,
  clearFailedLogins,
  clearSession,
  createSession,
  logActivity,
  loginBlocked,
  readUsers,
  recordFailedLogin,
  requireAdmin,
  writeUsers,
} from "@/lib/auth";
import { hashPassword, passwordProblem, verifyPassword } from "@/lib/password";
import { StaleContentError } from "@/lib/store";

// Verified against when the email is unknown, so response time doesn't reveal which emails exist.
const DUMMY_HASH = "scrypt$16384$8$1$AAAAAAAAAAAAAAAAAAAAAA==$" + "A".repeat(86) + "==";

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = fdString(fd, "email", 254).toLowerCase();
  const password = typeof fd.get("password") === "string" ? (fd.get("password") as string) : "";
  if (!email || !password) return { error: "Enter your email and password.", values: { email } };
  if (await loginBlocked(email)) return { error: "Too many failed attempts. Please wait 15 minutes and try again.", values: { email } };

  await bootstrapFirstAdmin();
  const { data } = await readUsers();
  const user = data.users.find((u) => u.email === email);
  const valid = await verifyPassword(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !valid) {
    await recordFailedLogin(email);
    await new Promise((r) => setTimeout(r, 600));
    if (user) await logActivity(user, "Failed sign-in");
    return { error: "Incorrect email or password.", values: { email } };
  }
  if (!user.active) return { error: "This account is disabled.", values: { email } };

  await clearFailedLogins(email);
  await createSession(user);
  await logActivity(user, "Signed in");
  revalidatePath("/admin", "layout");
  redirect(user.mustChangePassword ? "/admin/account?required=1" : "/admin");
}

export async function logout() {
  const admin = await requireAdmin({ allowPasswordChange: true });
  await logActivity(admin, "Signed out");
  await clearSession();
  redirect("/admin/login");
}

export async function changePassword(_prev: FormState, fd: FormData): Promise<FormState> {
  const admin = await requireAdmin({ allowPasswordChange: true });
  const current = String(fd.get("currentPassword") ?? "");
  const next = String(fd.get("newPassword") ?? "");
  const confirm = String(fd.get("confirmPassword") ?? "");

  const fieldErrors: Record<string, string> = {};
  const problem = passwordProblem(next);
  if (problem) fieldErrors.newPassword = problem;
  if (next !== confirm) fieldErrors.confirmPassword = "The passwords don't match.";
  if (next && next === current) fieldErrors.newPassword = "Choose a different password from the current one.";
  if (Object.keys(fieldErrors).length) return { fieldErrors };

  const { data, sha } = await readUsers();
  const user = data.users.find((u) => u.id === admin.id);
  if (!user || !(await verifyPassword(current, user.passwordHash))) {
    return { fieldErrors: { currentPassword: "Your current password is incorrect." } };
  }
  user.passwordHash = await hashPassword(next);
  user.mustChangePassword = false;
  user.sessionVersion += 1; // signs out every other device
  try {
    await writeUsers(data, sha, admin.name, "Changed own password");
  } catch (e) {
    return { error: e instanceof StaleContentError ? e.message : "Couldn't save the new password. Please try again." };
  }
  // Read the file back: never report success for a change that didn't stick.
  const saved = (await readUsers()).data.users.find((u) => u.id === admin.id);
  if (!saved || saved.passwordHash !== user.passwordHash || saved.sessionVersion !== user.sessionVersion) {
    return { error: "The new password wasn't saved. Please try again." };
  }
  await createSession(user); // keep this device signed in
  await logActivity(admin, "Changed password");
  revalidatePath("/admin", "layout");
  if (admin.mustChangePassword) redirect("/admin?welcome=1");
  return { ok: true, message: "Password changed. Your other devices have been signed out." };
}

export async function signOutEverywhere() {
  const admin = await requireAdmin({ allowPasswordChange: true });
  const { data, sha } = await readUsers();
  const user = data.users.find((u) => u.id === admin.id);
  if (user) {
    user.sessionVersion += 1;
    await writeUsers(data, sha, admin.name, "Signed out on all devices");
  }
  await logActivity(admin, "Signed out on all devices");
  await clearSession();
  redirect("/admin/login");
}
