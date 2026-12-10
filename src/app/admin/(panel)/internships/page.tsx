/** Internship course flashcards shown on /internships and in the application form. */
import type { Metadata } from "next";
import Link from "next/link";
import { MoveButtons, PublishToggle } from "@/components/admin/RowControls";
import { EmptyState, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Internship courses" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function InternshipCoursesPage({ searchParams }: PageProps<"/admin/internships">) {
  await requireAdmin();
  const [sp, c] = await Promise.all([searchParams, getAdminContent()]);
  const rows = c.departments;

  return (
    <>
      <PageHeader
        title="Internship courses"
        description="The courses applicants can choose on the Internships page and in the application form."
        actions={
          <Link href="/admin/internships/new" className={btn.primary}>
            + New course
          </Link>
        }
      />
      {sp.deleted && <Notice tone="success">Course deleted.</Notice>}
      {rows.length === 0 ? (
        <EmptyState>No internship courses yet.</EmptyState>
      ) : (
        <ul className="space-y-2">
          {rows.map((d, i) => (
            <li key={d.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-card/50 px-4 py-3">
              <MoveButtons kind="department" id={d.id} label={d.name} first={i === 0} last={i === rows.length - 1} />
              <div className="min-w-0 flex-1">
                <Link href={`/admin/internships/${d.id}`} className="font-semibold hover:text-accent">
                  {d.name}
                </Link>
                {d.summary && <p className="truncate text-sm text-white/50">{d.summary}</p>}
              </div>
              <PublishToggle kind="department" id={d.id} published={d.published} label={d.name} />
              <Link href={`/admin/internships/${d.id}`} className={btn.secondary}>
                Edit
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
