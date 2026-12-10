/** Portfolio / Our Works flashcards: order, publish, edit. */
import type { Metadata } from "next";
import Link from "next/link";
import { MoveButtons, PublishToggle } from "@/components/admin/RowControls";
import { EmptyState, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { previewSrc } from "@/lib/uploads";

export const metadata: Metadata = { title: "Portfolio" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function PortfolioPage({ searchParams }: PageProps<"/admin/portfolio">) {
  await requireAdmin();
  const [sp, c] = await Promise.all([searchParams, getAdminContent()]);
  const divisionName = (slug: string) => c.divisions.find((d) => d.slug === slug)?.navLabel ?? "No division";

  return (
    <>
      <PageHeader
        title="Portfolio / Our Works"
        description="Projects shown as flashcards on the Our Works page."
        actions={
          <Link href="/admin/portfolio/new" className={btn.primary}>
            + New project
          </Link>
        }
      />
      {sp.deleted && <Notice tone="success">Project deleted.</Notice>}
      {c.projects.length === 0 ? (
        <EmptyState>No projects yet. Add your first project.</EmptyState>
      ) : (
        <ul className="space-y-2">
          {c.projects.map((p, i) => (
            <li key={p.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-card/50 px-4 py-3">
              <MoveButtons kind="project" id={p.id} label={p.title} first={i === 0} last={i === c.projects.length - 1} />
              {p.images[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={previewSrc(p.images[0])} alt="" className="h-12 w-20 rounded object-cover object-top" />
              ) : (
                <span className="flex h-12 w-20 items-center justify-center rounded bg-white/5 text-xs text-white/40">No image</span>
              )}
              <div className="min-w-0 flex-1">
                <Link href={`/admin/portfolio/${p.id}`} className="font-semibold hover:text-accent">
                  {p.title}
                </Link>
                <p className="truncate text-sm text-white/50">
                  {divisionName(p.division)}
                  {p.projectType && ` · ${p.projectType}`}
                </p>
              </div>
              <PublishToggle kind="project" id={p.id} published={p.published} label={p.title} />
              <Link href={`/admin/portfolio/${p.id}`} className={btn.secondary}>
                Edit
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
