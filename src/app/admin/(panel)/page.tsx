/** Admin dashboard: flashcard counts, quick actions and recent changes. */
import type { Metadata } from "next";
import Link from "next/link";
import { Card, Notice, PageHeader, btn, formatDate } from "@/components/admin/ui";
import { getAdminContent } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { readHistory } from "@/lib/store";

export const metadata: Metadata = { title: "Dashboard" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function Dashboard({ searchParams }: PageProps<"/admin">) {
  const admin = await requireAdmin();
  const sp = await searchParams;
  const [c, history] = await Promise.all([getAdminContent(), admin.role === "SUPER_ADMIN" ? readHistory() : Promise.resolve([])]);
  const services = c.divisions.flatMap((d) => d.services);

  const stats = [
    { label: "Service divisions", value: `${c.divisions.filter((d) => d.published).length} / ${c.divisions.length}`, href: "/admin/divisions" },
    { label: "Services", value: `${services.filter((s) => s.published).length} / ${services.length}`, href: "/admin/services" },
    { label: "Portfolio projects", value: `${c.projects.filter((p) => p.published).length} / ${c.projects.length}`, href: "/admin/portfolio" },
    { label: "Internship courses", value: `${c.departments.filter((d) => d.published).length} / ${c.departments.length}`, href: "/admin/internships" },
  ];

  return (
    <>
      <PageHeader title={`Welcome, ${admin.name.split(" ")[0]}`} description="Add and change the flashcards on the AMDG MEDIA & TECHNOLOGIES website." />
      {sp.denied && <Notice tone="error">That page is for Super Admins only.</Notice>}
      {sp.welcome && <Notice tone="success">Your password has been set. Welcome to the admin panel.</Notice>}

      <h2 className="mb-3 text-sm font-bold tracking-wider text-white/50 uppercase">Add a flashcard</h2>
      <div className="mb-8 flex flex-wrap gap-2">
        <Link href="/admin/services/new" className={btn.primary}>
          + New service
        </Link>
        <Link href="/admin/portfolio/new" className={btn.secondary}>
          + New project (Our Works)
        </Link>
        <Link href="/admin/internships/new" className={btn.secondary}>
          + New internship course
        </Link>
        <Link href="/admin/divisions/new" className={btn.secondary}>
          + New division
        </Link>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className="block rounded-2xl border border-white/10 bg-card/50 p-5 transition hover:border-accent/60">
              <p className="text-sm text-white/60">{s.label}</p>
              <p className="mt-1 text-3xl font-extrabold">{s.value}</p>
              <p className="text-xs text-white/40">published / total</p>
            </Link>
          </li>
        ))}
      </ul>

      {history.length > 0 && (
        <Card className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold">Recent changes</h2>
            <Link href="/admin/activity" className="text-sm text-accent hover:underline">
              Full log
            </Link>
          </div>
          <ul className="space-y-2 text-sm">
            {history.slice(0, 8).map((a, i) => (
              <li key={i} className="flex flex-wrap gap-x-2 text-white/70">
                <span className="font-semibold text-white">{a.who}</span>
                <span>{a.action}</span>
                <span className="text-white/35">· {formatDate(a.when)}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
