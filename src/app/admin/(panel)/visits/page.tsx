/** Visitor counter: page views today, this week, this month and this year, plus a search by date range. */
import type { Metadata } from "next";
import { Card, Notice, PageHeader, btn } from "@/components/admin/ui";
import { getVisitSummary, getVisitsBetween, isDayKey, MAX_RANGE_DAYS } from "@/lib/analytics";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Visitor counter" };

/** Admin pages read the session on every request. */
export const instant = false;

const monthName = (key: string) =>
  new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(Number(key.slice(0, 4)), Number(key.slice(5)) - 1, 1)),
  );

const dayName = (key: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", weekday: "short", timeZone: "UTC" }).format(
    new Date(`${key}T00:00:00Z`),
  );

const dateInput =
  "mt-1.5 w-full rounded-lg border border-white/15 bg-black/30 px-3 py-2.5 text-white focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none [color-scheme:dark]";

/** Checks the searched dates; returns an error message, or null when they can be used. */
function rangeError(from: string, to: string): string | null {
  if (!isDayKey(from) || !isDayKey(to)) return "Pick a start date and an end date.";
  if (from > to) return "The start date must be on or before the end date.";
  const days = Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000) + 1;
  if (days > MAX_RANGE_DAYS) return `Search up to ${MAX_RANGE_DAYS} days at a time.`;
  return null;
}

export default async function VisitsPage({ searchParams }: PageProps<"/admin/visits">) {
  await requireAdmin();
  const sp = await searchParams;
  const from = typeof sp.from === "string" ? sp.from : "";
  const to = typeof sp.to === "string" ? sp.to : "";
  const searched = Boolean(from || to);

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

  const error = searched ? rangeError(from, to) : null;
  const range = searched && !error ? await getVisitsBetween(from, to) : null;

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
        <h2 className="mb-4 font-bold">Search by date</h2>
        <form action="/admin/visits" method="get" className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <label className="block text-sm font-semibold text-white/85">
            From
            <input type="date" name="from" defaultValue={from} required className={dateInput} />
          </label>
          <label className="block text-sm font-semibold text-white/85">
            To
            <input type="date" name="to" defaultValue={to} required className={dateInput} />
          </label>
          <button type="submit" className={btn.primary}>
            Show visits
          </button>
        </form>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {error}
          </p>
        )}
        {range && (
          <div className="mt-6 space-y-4">
            <p className="text-sm text-white/60">
              {dayName(range.from)} to {dayName(range.to)}
            </p>
            <p className="text-3xl font-extrabold text-accent">
              {range.total.toLocaleString("en-IN")} <span className="text-base font-semibold text-white/70">page views</span>
            </p>
            {range.days.length === 0 ? (
              <p className="text-sm text-white/55">No visits in this range.</p>
            ) : (
              <table className="w-full text-sm">
                <thead className="text-left text-white/50">
                  <tr>
                    <th className="py-2 font-semibold">Day</th>
                    <th className="py-2 text-right font-semibold">Page views</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {range.days.map((d) => (
                    <tr key={d.day}>
                      <td className="py-2">{dayName(d.day)}</td>
                      <td className="py-2 text-right font-semibold">{d.total.toLocaleString("en-IN")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </Card>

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
