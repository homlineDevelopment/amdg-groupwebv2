import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteUser } from "@/app/admin/actions/users";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { EditUserForm, ResetPasswordForm } from "@/components/admin/UserForms";
import { Card, PageHeader, btn } from "@/components/admin/ui";
import { readUsers, requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Manage admin" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function ManageUserPage({ params }: PageProps<"/admin/users/[id]">) {
  const admin = await requireAdmin({ role: "SUPER_ADMIN" });
  const [{ id }, { data }] = await Promise.all([params, readUsers()]);
  const user = data.users.find((u) => u.id === id);
  if (!user) notFound();

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title={user.name} description={user.email} back={{ href: "/admin/users", label: "Admin users" }} />
      <Card>
        <h2 className="mb-4 font-bold">Details & role</h2>
        <EditUserForm user={user} />
      </Card>
      <Card>
        <h2 className="mb-3 font-bold">Password</h2>
        <ResetPasswordForm id={user.id} name={user.name} />
      </Card>
      {user.id !== admin.id && (
        <Card className="border-red-500/30">
          <h2 className="font-bold text-red-300">Remove admin</h2>
          <p className="mt-1 text-sm text-white/60">To block access temporarily, untick “Account active” instead.</p>
          <form action={deleteUser} className="mt-4">
            <input type="hidden" name="id" value={user.id} />
            <ConfirmButton message={`Remove the admin account for ${user.name}?`} className={btn.danger}>
              Remove admin
            </ConfirmButton>
          </form>
        </Card>
      )}
    </div>
  );
}
