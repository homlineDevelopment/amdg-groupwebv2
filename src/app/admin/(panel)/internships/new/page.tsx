import type { Metadata } from "next";
import { DepartmentForm } from "@/components/admin/ContentForms";
import { PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "New internship course" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function NewCoursePage() {
  await requireAdmin();
  return (
    <div className="max-w-3xl">
      <PageHeader title="New internship course" back={{ href: "/admin/internships", label: "Internship courses" }} />
      <DepartmentForm />
    </div>
  );
}
