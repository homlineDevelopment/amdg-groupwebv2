/** Service divisions (homepage flashcards): order, publish, open to edit. */
import type { Metadata } from "next";
import Link from "next/link";
import { MoveButtons, PublishToggle } from "@/components/admin/RowControls";
import { EmptyState, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Service divisions" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function DivisionsPage({ searchParams }: PageProps<"/admin/divisions">) {
  await requireAdmin();
  const [sp, c] = await Promise.all([searchParams, getAdminContent()]);
  const rows = c.divisions;

  return (
    <>
      <PageHeader
        title="Service divisions"
        description="The division flashcards on the homepage. Each has its own services page."
        actions={
          <Link href="/admin/divisions/new" className={btn.primary}>
            + New division
          </Link>
        }
      />
      {sp.deleted && <Notice tone="success">Division deleted.</Notice>}
      {rows.length === 0 ? (
        <EmptyState>No divisions yet.</EmptyState>
      ) : (
        <ul className="space-y-2">
          {rows.map((d, i) => (
            <li key={d.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-card/50 px-4 py-3">
              <MoveButtons kind="division" id={d.id} label={d.name} first={i === 0} last={i === rows.length - 1} />
              <div className="min-w-0 flex-1">
                <Link href={`/admin/divisions/${d.id}`} className="font-semibold hover:text-accent">
                  {d.name}
                </Link>
                <p className="text-sm text-white/50">
                  /services/{d.slug} ·{" "}
                  <Link href={`/admin/services?division=${d.id}`} className="hover:text-accent">
                    {d.services.length} services
                  </Link>
                </p>
              </div>
              <PublishToggle kind="division" id={d.id} published={d.published} label={d.name} />
              <Link href={`/admin/divisions/${d.id}`} className={btn.secondary}>
                Edit
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
