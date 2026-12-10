/**
 * Activity log (Super Admin only). In GitHub mode this is the repo's commit
 * history for content and uploads (each admin save is a commit naming the admin);
 * locally it's a log file on this computer.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState, PageHeader, btn, formatDate } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { blobMode, githubMode, readHistory } from "@/lib/store";

export const metadata: Metadata = { title: "Activity log" };

/** Admin pages read the session on every request. */
export const instant = false;

export default async function ActivityPage({ searchParams }: PageProps<"/admin/activity">) {
  await requireAdmin({ role: "SUPER_ADMIN" });
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const rows = await readHistory(page);

  return (
    <>
      <PageHeader
        title="Activity log"
        description={
          githubMode
            ? "Every change saved from the admin panel (from the GitHub history), newest first."
            : blobMode
              ? "Sign-ins and changes made in the admin panel, newest first (last 500)."
              : "Sign-ins and changes made in the admin panel on this computer, newest first."
        }
      />
      {rows.length === 0 ? (
        <EmptyState>No activity yet.</EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-white/5 text-xs tracking-wider text-white/50 uppercase">
              <tr>
                <th className="px-4 py-3">When</th>
                <th className="px-4 py-3">Who</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rows.map((a, i) => (
                <tr key={i}>
                  <td className="px-4 py-2.5 whitespace-nowrap text-white/60">{formatDate(a.when)}</td>
                  <td className="px-4 py-2.5 font-semibold">{a.who}</td>
                  <td className={`px-4 py-2.5 ${/failed/i.test(a.action) ? "text-red-300" : "text-white/85"}`}>
                    {a.url ? (
                      <a href={a.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                        {a.action}
                      </a>
                    ) : (
                      a.action
                    )}
                    {a.details && <span className="text-white/45"> · {a.details}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <nav aria-label="Pages" className="mt-6 flex items-center gap-3 text-sm">
        {page > 1 && (
          <Link href={`/admin/activity?page=${page - 1}`} className={btn.secondary}>
            ← Newer
          </Link>
        )}
        {rows.length === 50 && (
          <Link href={`/admin/activity?page=${page + 1}`} className={btn.secondary}>
            Older →
          </Link>
        )}
      </nav>
    </>
  );
}
