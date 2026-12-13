/**
 * Visit counter: counts page views per day (India time) and keeps only the
 * daily totals. Nothing about who visited is stored (no IP, no cookie, no page).
 *
 * One private file per month, {"2026-12-13": 42, ...}, in Vercel Blob (or in
 * .data/ on a developer's computer). Counting does not work in GitHub-only mode:
 * every save there is a commit, so each visit would rebuild the site.
 */
import "server-only";
import { blobMode, githubMode, readJson, StaleContentError, writeJson } from "@/lib/store";

const TZ = "Asia/Kolkata";

type DayCounts = Record<string, number>;

/** Whether this server can store counts (Blob, or a local computer). */
export const visitCountingAvailable = blobMode || (!githubMode && !process.env.VERCEL);

/** "2026-12-13" for the given instant, in India time. */
function dayKey(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function addDays(key: string, n: number): string {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

/** Monday = 0 … Sunday = 6. */
function weekdayIndex(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
}

const monthOf = (key: string) => key.slice(0, 7);

function monthFile(ym: string): string {
  return blobMode ? `analytics/visits-${ym}.json` : `.data/analytics/visits-${ym}.json`;
}

/** Adds one page view for today. Retries once if another visit saved the same month at the same moment. */
export async function recordVisit(now = new Date()): Promise<void> {
  if (!visitCountingAvailable) return;
  const day = dayKey(now);
  const file = monthFile(monthOf(day));
  for (let attempt = 0; attempt < 2; attempt++) {
    const { data, sha } = await readJson<DayCounts>(file, {});
    data[day] = (data[day] ?? 0) + 1;
    try {
      await writeJson(file, data, `[analytics] visit counter ${monthOf(day)}`, sha);
      return;
    } catch (e) {
      if (!(e instanceof StaleContentError)) throw e;
    }
  }
}

export interface VisitSummary {
  today: number;
  /** Monday to today. */
  week: number;
  /** This calendar month so far. */
  month: number;
  /** This calendar year so far. */
  year: number;
  /** Each month of this year up to the current one. */
  monthly: Array<{ key: string; total: number }>;
}

/** Totals for today, this week, this month and this year. Null when counting isn't available here. */
export async function getVisitSummary(now = new Date()): Promise<VisitSummary | null> {
  if (!visitCountingAvailable) return null;
  const today = dayKey(now);
  const year = today.slice(0, 4);
  const currentMonth = monthOf(today);
  const months = Array.from({ length: Number(currentMonth.slice(5)) }, (_, i) => `${year}-${String(i + 1).padStart(2, "0")}`);
  const monthIds = [...new Set([...months, monthOf(addDays(today, -weekdayIndex(today)))])];

  const loaded = new Map<string, DayCounts>(
    await Promise.all(monthIds.map(async (ym) => [ym, (await readJson<DayCounts>(monthFile(ym), {})).data] as const)),
  );
  const dayTotal = (day: string) => loaded.get(monthOf(day))?.[day] ?? 0;
  const monthTotal = (ym: string) => Object.entries(loaded.get(ym) ?? {}).reduce((sum, [day, n]) => (day.startsWith(ym) ? sum + n : sum), 0);

  const weekDays = Array.from({ length: weekdayIndex(today) + 1 }, (_, i) => addDays(today, -i));
  return {
    today: dayTotal(today),
    week: weekDays.reduce((sum, day) => sum + dayTotal(day), 0),
    month: monthTotal(currentMonth),
    year: months.reduce((sum, ym) => sum + monthTotal(ym), 0),
    monthly: months.map((ym) => ({ key: ym, total: monthTotal(ym) })),
  };
}

/** Longest range the search accepts. */
export const MAX_RANGE_DAYS = 366;

/** True for a real calendar date written as YYYY-MM-DD. */
export function isDayKey(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
}

export interface RangeVisits {
  from: string;
  to: string;
  total: number;
  /** Days in the range that had visits, oldest first. */
  days: Array<{ day: string; total: number }>;
}

/**
 * Page views between two days (inclusive, India time). Returns null when counting
 * isn't available here. The caller checks the dates first (isDayKey, MAX_RANGE_DAYS).
 */
export async function getVisitsBetween(from: string, to: string): Promise<RangeVisits | null> {
  if (!visitCountingAvailable) return null;
  const length = Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000) + 1;
  const dayList = Array.from({ length }, (_, i) => addDays(from, i));
  const monthIds = [...new Set(dayList.map(monthOf))];
  const loaded = new Map<string, DayCounts>(
    await Promise.all(monthIds.map(async (ym) => [ym, (await readJson<DayCounts>(monthFile(ym), {})).data] as const)),
  );
  const days = dayList
    .map((day) => ({ day, total: loaded.get(monthOf(day))?.[day] ?? 0 }))
    .filter((d) => d.total > 0);
  return { from, to, total: days.reduce((sum, d) => sum + d.total, 0), days };
}
