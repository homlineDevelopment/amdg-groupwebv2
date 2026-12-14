import type { Metadata } from "next";
import { StaffForm } from "@/components/admin/ContentForms";
import { PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Add staff member" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function NewStaffPage() {
  await requireAdmin();
  return (
    <div className="max-w-3xl">
      <PageHeader title="Add staff member" back={{ href: "/admin/staff", label: "Staff details" }} />
      <StaffForm />
    </div>
  );
}
