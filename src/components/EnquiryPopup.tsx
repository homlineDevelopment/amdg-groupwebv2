"use client";
/**
 * Enquiry pop-up: a small card in the bottom-right corner that opens the
 * enquiry form. Only rendered when an admin has turned it on (site layout).
 * It appears a few seconds after the page loads and once per browser session:
 * closing it or pressing its button hides it for the rest of the session.
 */
import { useEffect, useState } from "react";
import { useModals } from "@/components/ModalProvider";

const SEEN_KEY = "amdg-enquiry-popup-seen";
const DELAY_MS = 4000;

function alreadySeen(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* storage blocked: the card may show again on the next page */
  }
}

export default function EnquiryPopup({ title, message, buttonLabel }: { title: string; message: string; buttonLabel: string }) {
  const { openEnquiry } = useModals();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (alreadySeen()) return;
    const timer = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  if (!open) return null;

  const close = () => {
    markSeen();
    setOpen(false);
  };

  return (
    <section
      aria-label={title}
      className="fixed right-3 bottom-3 z-40 w-[min(15rem,calc(100vw-1.5rem))] rounded-xl border border-white/10 bg-charcoal p-3 text-white shadow-2xl"
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-sm font-bold">{title}</h2>
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="-mt-1.5 -mr-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg leading-none text-white/60 transition hover:text-accent"
        >
          ×
        </button>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-white/75">{message}</p>
      <button
        type="button"
        onClick={() => {
          close();
          openEnquiry();
        }}
        className="mt-3 w-full rounded-full border border-accent px-4 py-1.5 text-sm font-semibold text-accent transition hover:bg-accent hover:text-charcoal"
      >
        {buttonLabel}
      </button>
    </section>
  );
}
