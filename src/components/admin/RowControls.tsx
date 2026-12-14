/**
 * Per-row controls for content lists: publish/unpublish toggle and move
 * up/down. Plain forms posting to server actions (work without JavaScript).
 */
import { moveItem, togglePublished } from "@/app/admin/actions/content";
import { btn } from "./ui";

type Kind = "division" | "service" | "project" | "department" | "staff";

export function PublishToggle({ kind, id, published, label }: { kind: Kind; id: string; published: boolean; label: string }) {
  return (
    <form action={togglePublished}>
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="label" value={label} />
      <input type="hidden" name="published" value={published ? "false" : "true"} />
      <button
        type="submit"
        aria-label={`${published ? "Unpublish" : "Publish"} ${label}`}
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition ${
          published ? "bg-green-500/15 text-green-300 hover:bg-green-500/25" : "bg-white/10 text-white/60 hover:bg-white/20"
        }`}
      >
        <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${published ? "bg-green-400" : "bg-white/40"}`} />
        {published ? "Published" : "Hidden"}
      </button>
    </form>
  );
}

export function MoveButtons({ kind, id, label, first, last }: { kind: Kind; id: string; label: string; first: boolean; last: boolean }) {
  return (
    <div className="flex gap-1">
      {(["up", "down"] as const).map((dir) => (
        <form key={dir} action={moveItem}>
          <input type="hidden" name="kind" value={kind} />
          <input type="hidden" name="id" value={id} />
          <input type="hidden" name="label" value={label} />
          <input type="hidden" name="dir" value={dir} />
          <button type="submit" disabled={dir === "up" ? first : last} aria-label={`Move ${label} ${dir}`} className={btn.icon}>
            {dir === "up" ? "↑" : "↓"}
          </button>
        </form>
      ))}
    </div>
  );
}
