/** Service flashcards, grouped by division (filter with ?division=<id>): order, publish, edit. */
import type { Metadata } from "next";
import Link from "next/link";
import { MoveButtons, PublishToggle } from "@/components/admin/RowControls";
import { EmptyState, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { previewSrc } from "@/lib/uploads";

export const metadata: Metadata = { title: "Services" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function ServicesPage({ searchParams }: PageProps<"/admin/services">) {
  await requireAdmin();
  const [sp, c] = await Promise.all([searchParams, getAdminContent()]);
  const filter = typeof sp.division === "string" ? sp.division : "";
  const shown = filter ? c.divisions.filter((d) => d.id === filter) : c.divisions;
  const tab = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${active ? "border-accent bg-accent text-charcoal" : "border-white/20 text-white/75 hover:border-accent hover:text-accent"}`;

  return (
    <>
      <PageHeader
        title="Services"
        description="Each service is a flashcard on its division's page. Add, edit, reorder, or publish / hide them."
        actions={
          <Link href={`/admin/services/new${filter ? `?division=${filter}` : ""}`} className={btn.primary}>
            + New service
          </Link>
        }
      />
      {sp.deleted && <Notice tone="success">Service deleted.</Notice>}

      <nav aria-label="Filter by division" className="mb-6 flex flex-wrap gap-2">
        <Link href="/admin/services" className={tab(!filter)}>
          All
        </Link>
        {c.divisions.map((d) => (
          <Link key={d.id} href={`/admin/services?division=${d.id}`} className={tab(filter === d.id)}>
            {d.navLabel} <span className="opacity-60">{d.services.length}</span>
          </Link>
        ))}
      </nav>

      {shown.length === 0 && <EmptyState>Create a division first.</EmptyState>}
      <div className="space-y-8">
        {shown.map((d) => (
          <section key={d.id} aria-labelledby={`div-${d.id}`}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 id={`div-${d.id}`} className="text-lg font-bold">
                {d.name} {!d.published && <span className="text-sm font-normal text-white/45">(division hidden)</span>}
              </h2>
              <Link href={`/admin/services/new?division=${d.id}`} className="text-sm text-accent hover:underline">
                + Add to this division
              </Link>
            </div>
            {d.services.length === 0 ? (
              <EmptyState>No services in this division yet.</EmptyState>
            ) : (
              <ul className="space-y-2">
                {d.services.map((s, i) => (
                  <li key={s.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-card/50 px-4 py-3">
                    <MoveButtons kind="service" id={s.id} label={s.name} first={i === 0} last={i === d.services.length - 1} />
                    {s.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={previewSrc(s.image)} alt="" className="h-10 w-14 rounded object-cover" />
                    ) : null}
                    <div className="min-w-0 flex-1">
                      <Link href={`/admin/services/${s.id}`} className="font-semibold hover:text-accent">
                        {s.name}
                      </Link>
                      {s.summary && <p className="truncate text-sm text-white/50">{s.summary}</p>}
                    </div>
                    <PublishToggle kind="service" id={s.id} published={s.published} label={s.name} />
                    <Link href={`/admin/services/${s.id}`} className={btn.secondary}>
                      Edit
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
