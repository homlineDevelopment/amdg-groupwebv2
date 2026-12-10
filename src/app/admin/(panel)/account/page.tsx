/** My account: change password and sign out on all devices. */
import type { Metadata } from "next";
import { signOutEverywhere } from "@/app/admin/actions/auth";
import { ChangePasswordForm } from "@/components/admin/UserForms";
import { Card, Notice, PageHeader, btn } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "My account" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function AccountPage({ searchParams }: PageProps<"/admin/account">) {
  const admin = await requireAdmin({ allowPasswordChange: true });
  const sp = await searchParams;

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title="My account" description={`${admin.name} · ${admin.email} · ${admin.role === "SUPER_ADMIN" ? "Super Admin" : "Editor"}`} />
      {(admin.mustChangePassword || sp.required) && (
        <Notice tone="warning">
          <strong>Choose a new password to continue.</strong> You signed in with a temporary password; set your own before using the admin panel.
        </Notice>
      )}
      <Card>
        <h2 className="mb-4 font-bold">Change password</h2>
        <ChangePasswordForm />
      </Card>
      <Card>
        <h2 className="font-bold">Sessions</h2>
        <p className="mt-1 text-sm text-white/60">
          Sign-ins last 3 days. If you used a shared computer or lost a device, sign out everywhere: every device, including this one, will need to sign in again.
        </p>
        <form action={signOutEverywhere} className="mt-4">
          <button type="submit" className={btn.secondary}>
            Sign out on all devices
          </button>
        </form>
      </Card>
    </div>
  );
}
