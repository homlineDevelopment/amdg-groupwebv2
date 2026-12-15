"use client";
/**
 * Enquiry pop-up: a small card in the bottom-right corner that opens the
 * enquiry form. Only rendered when an admin has turned it on (site layout).
 * It appears a few seconds after the page loads and once per browser session.
 * Closing it (×) shrinks it into a round icon in the same corner; pressing the
 * icon opens the card again. Pressing the card's button opens the enquiry form.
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

type Mode = "hidden" | "card" | "icon";

export default function EnquiryPopup({ title, message, buttonLabel }: { title: string; message: string; buttonLabel: string }) {
  const { openEnquiry } = useModals();
  const [mode, setMode] = useState<Mode>("hidden");

  useEffect(() => {
    // Seen earlier this session: start as the icon. Otherwise show the card after a short delay.
    const seen = alreadySeen();
    const timer = window.setTimeout(() => setMode(seen ? "icon" : "card"), seen ? 0 : DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  if (mode === "hidden") return null;

  const close = () => {
    markSeen();
    setMode("icon");
  };

  return (
    <>
      <section
        aria-label={title}
        inert={mode !== "card"}
        className={`fixed right-3 bottom-3 z-40 w-[min(15rem,calc(100vw-1.5rem))] origin-bottom-right rounded-xl border border-white/10 bg-charcoal p-3 text-white shadow-2xl transition duration-300 motion-reduce:transition-none ${mode === "card" ? "scale-100 opacity-100" : "pointer-events-none scale-0 opacity-0"}`}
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
      <button
        type="button"
        onClick={() => setMode("card")}
        inert={mode !== "icon"}
        aria-label="Show enquiry"
        title="Show enquiry"
        className={`fixed right-3 bottom-3 z-40 flex h-12 w-12 origin-bottom-right items-center justify-center rounded-full bg-accent text-charcoal shadow-2xl transition duration-300 hover:brightness-110 motion-reduce:transition-none ${mode === "icon" ? "scale-100 opacity-100" : "pointer-events-none scale-0 opacity-0"}`}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path d="M4 5h16v11H8l-4 4V5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </button>
    </>
  );
}
