/**
 * Counts one page view. The public site calls this once per page (VisitCounter).
 * It stores only the day's total: no address, cookie or page is recorded.
 */
import { recordVisit } from "@/lib/analytics";

const BOT = /bot|crawl|spider|slurp|facebookexternalhit/i;

export async function POST(request: Request) {
  if (!BOT.test(request.headers.get("user-agent") ?? "")) {
    try {
      await recordVisit();
    } catch (e) {
      console.error("Couldn't count a visit.", e);
    }
  }
  return new Response(null, { status: 204 });
}
