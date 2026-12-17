/** Staff details shown in "Our Team" on the About page. */
import type { Metadata } from "next";
import Link from "next/link";
import { MoveButtons, PublishToggle } from "@/components/admin/RowControls";
import { EmptyState, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Staff details" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function StaffPage({ searchParams }: PageProps<"/admin/staff">) {
  await requireAdmin();
  const [sp, c] = await Promise.all([searchParams, getAdminContent()]);
  const rows = c.staff;

  return (
    <>
      <PageHeader
        title="Staff details"
        description="Only staff marked “Published” are shown in “Our Team” on the About page, with their name, photo and designation. Personal details stay in the admin."
        actions={
          <div className="flex flex-wrap gap-2">
            <a
              href="https://amdgattendence-frontend.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={btn.secondary}
            >
              Manage staff &amp; intern details ↗
            </a>
            <Link href="/admin/staff/new" className={btn.primary}>
              + Add staff member
            </Link>
          </div>
        }
      />
      {sp.deleted && <Notice tone="success">Staff member deleted.</Notice>}
      {rows.length === 0 ? (
        <EmptyState>No staff details yet.</EmptyState>
      ) : (
        <ul className="space-y-2">
          {rows.map((s, i) => (
            <li key={s.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-card/50 px-4 py-3">
              <MoveButtons kind="staff" id={s.id} label={s.name} first={i === 0} last={i === rows.length - 1} />
              <div className="min-w-0 flex-1">
                <Link href={`/admin/staff/${s.id}`} className="font-semibold hover:text-accent">
                  {s.name}
                </Link>
                {s.designation && <p className="truncate text-sm text-white/50">{s.designation}</p>}
              </div>
              <PublishToggle kind="staff" id={s.id} published={s.published} label={s.name} />
              <Link href={`/admin/staff/${s.id}`} className={btn.secondary}>
                Edit
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
