"use client";
/**
 * Footer column that collapses on phones: the heading becomes a full-width
 * button with an arrow, and tapping it expands the section (the arrow turns).
 * From the `sm` breakpoint up it is a plain, always-open column.
 */
import { useId, useState, type ReactNode } from "react";

export default function FooterSection({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-white/10 sm:border-0">
      {/* Phone: toggle button */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-4 text-left sm:hidden"
      >
        <span className="text-sm font-bold tracking-[0.18em] text-white uppercase">{title}</span>
        <span
          aria-hidden="true"
          className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 transition-transform duration-300 ${open ? "rotate-180 border-accent text-accent" : ""}`}
        >
          <svg viewBox="0 0 12 12" className="h-3.5 w-3.5">
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      {/* Larger screens: plain heading */}
      <p className="hidden text-sm font-bold tracking-[0.18em] text-white uppercase sm:block">{title}</p>

      {/* grid-rows 0fr -> 1fr animates to the content's height; always open from sm up */}
      <div
        id={id}
        className={`grid transition-[grid-template-rows] duration-300 ease-out sm:grid-rows-[1fr] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        {/* Closed on phones: invisible so its links are skipped by Tab and screen readers */}
        <div className={`overflow-hidden ${open ? "" : "max-sm:invisible"}`}>
          <div className="pb-5 sm:pt-4 sm:pb-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
