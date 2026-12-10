"use client";
/**
 * The homepage enquiry form behind a toggle bar: pressing "Send an Enquiry"
 * expands the whole form (the arrow turns); pressing again collapses it.
 * It also opens by itself when the visitor follows any "#contact" link
 * (Get In Touch, Contact Us).
 */
import { useEffect, useState } from "react";
import ContactForm from "@/components/home/ContactForm";

export default function ExpandableContactForm() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === "#contact") setOpen(true);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (a?.getAttribute("href")?.endsWith("#contact")) setOpen(true);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="relative rounded-2xl border border-white/10 bg-card">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="enquiry-panel"
        onClick={() => setOpen((o) => !o)}
        className="group flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left sm:px-8"
      >
        <span>
          <span className="block text-lg font-bold text-white">Send an Enquiry</span>
          <span className="block text-sm text-white/55">{open ? "Fill in the form below" : "Tap to open the enquiry form"}</span>
        </span>
        <span
          aria-hidden="true"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-charcoal transition-transform duration-500 group-hover:brightness-110 ${open ? "rotate-180" : ""}`}
        >
          <svg viewBox="0 0 12 12" className="h-4 w-4">
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      {/* grid-rows 0fr -> 1fr animates to the form's natural height */}
      <div
        id="enquiry-panel"
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/10 px-6 pt-6 pb-8 sm:px-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
