"use client";
/** Shown when an admin action or page fails (e.g. someone else saved first, or GitHub is unreachable). */
export default function AdminError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="max-w-xl rounded-2xl border border-red-500/40 bg-red-500/10 p-6">
      <h1 className="text-lg font-bold text-red-200">Something went wrong</h1>
      <p className="mt-2 text-sm text-white/75">{error.message || "Please try again."}</p>
      <button type="button" onClick={() => (reset(), window.location.reload())} className="mt-4 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-charcoal">
        Reload
      </button>
    </div>
  );
}
