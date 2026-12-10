import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteDepartment } from "@/app/admin/actions/content";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { DepartmentForm } from "@/components/admin/ContentForms";
import { Card, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Edit internship course" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function EditCoursePage({ params, searchParams }: PageProps<"/admin/internships/[id]">) {
  await requireAdmin();
  const [{ id }, sp, c] = await Promise.all([params, searchParams, getAdminContent()]);
  const dept = c.departments.find((d) => d.id === id);
  if (!dept) notFound();

  return (
    <div className="max-w-3xl">
      <PageHeader
        title={dept.name}
        back={{ href: "/admin/internships", label: "Internship courses" }}
        actions={
          <a href="/internships#departments" target="_blank" rel="noopener" className={btn.secondary}>
            View on website ↗
          </a>
        }
      />
      {sp.created && <Notice tone="success">Course flashcard created.</Notice>}
      <DepartmentForm department={dept} />
      <Card className="mt-10 border-red-500/30">
        <h2 className="font-bold text-red-300">Delete course</h2>
        <p className="mt-1 text-sm text-white/60">To stop new applications temporarily, untick “Published” instead.</p>
        <form action={deleteDepartment} className="mt-4">
          <input type="hidden" name="id" value={dept.id} />
          <ConfirmButton message={`Delete “${dept.name}”? This cannot be undone.`} className={btn.danger}>
            Delete course
          </ConfirmButton>
        </form>
      </Card>
    </div>
  );
}
