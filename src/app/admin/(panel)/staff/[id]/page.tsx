import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteStaff } from "@/app/admin/actions/content";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { StaffForm } from "@/components/admin/ContentForms";
import { Card, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Edit staff member" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function EditStaffPage({ params, searchParams }: PageProps<"/admin/staff/[id]">) {
  await requireAdmin();
  const [{ id }, sp, c] = await Promise.all([params, searchParams, getAdminContent()]);
  const member = c.staff.find((s) => s.id === id);
  if (!member) notFound();

  return (
    <div className="max-w-3xl">
      <PageHeader
        title={member.name}
        back={{ href: "/admin/staff", label: "Staff details" }}
        actions={
          <a href="/about#team" target="_blank" rel="noopener" className={btn.secondary}>
            View on website ↗
          </a>
        }
      />
      {sp.created && <Notice tone="success">Staff member added.</Notice>}
      <StaffForm staff={member} />
      <Card className="mt-10 border-red-500/30">
        <h2 className="font-bold text-red-300">Delete staff member</h2>
        <p className="mt-1 text-sm text-white/60">To hide them temporarily, untick “Published” instead.</p>
        <form action={deleteStaff} className="mt-4">
          <input type="hidden" name="id" value={member.id} />
          <ConfirmButton message={`Delete “${member.name}”? This cannot be undone.`} className={btn.danger}>
            Delete staff member
          </ConfirmButton>
        </form>
      </Card>
    </div>
  );
}
