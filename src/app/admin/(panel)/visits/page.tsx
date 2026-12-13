/** Visitor counter: page views today, this week, this month and this year. */
import type { Metadata } from "next";
import { Card, Notice, PageHeader } from "@/components/admin/ui";
import { getVisitSummary } from "@/lib/analytics";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Visitor counter" };

/** Admin pages read the session on every request. */
export const instant = false;

const monthName = (key: string) =>
  new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(Number(key.slice(0, 4)), Number(key.slice(5)) - 1, 1)),
  );

export default async function VisitsPage() {
  await requireAdmin();
  const summary = await getVisitSummary();

  if (!summary) {
    return (
      <div className="max-w-3xl space-y-6">
        <PageHeader title="Visitor counter" />
        <Notice tone="warning">
          Visit counting is not set up on this server. Connect a Vercel Blob store to the project (Storage → Blob), then redeploy.
        </Notice>
      </div>
    );
  }

  const cards = [
    { label: "Today", value: summary.today },
    { label: "This week", value: summary.week, hint: "Since Monday" },
    { label: "This month", value: summary.month },
    { label: "This year", value: summary.year },
  ];

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader
        title="Visitor counter"
        description="Page views on the website. Each time a page is opened counts once. Times are India time. No names, addresses or locations are stored."
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.label}>
            <p className="text-xs font-bold tracking-widest text-white/50 uppercase">{c.label}</p>
            <p className="mt-2 text-3xl font-extrabold text-accent">{c.value.toLocaleString("en-IN")}</p>
            {c.hint && <p className="mt-1 text-xs text-white/45">{c.hint}</p>}
          </Card>
        ))}
      </div>
      <Card>
        <h2 className="mb-4 font-bold">By month this year</h2>
        <table className="w-full text-sm">
          <thead className="text-left text-white/50">
            <tr>
              <th className="py-2 font-semibold">Month</th>
              <th className="py-2 text-right font-semibold">Page views</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {[...summary.monthly].reverse().map((m) => (
              <tr key={m.key}>
                <td className="py-2">{monthName(m.key)}</td>
                <td className="py-2 text-right font-semibold">{m.total.toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
