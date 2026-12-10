"use client";
/**
 * Welcome pop-up shown shortly after load when `popup.enabled` is true in the
 * site data. Image, title, description and link are all optional.
 */
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { PopUpDTO } from "@/lib/types";

export default function PopUp({ popup }: { popup: PopUpDTO }) {
  const [open, setOpen] = useState(false);
  const hasContent = Boolean(popup.title || popup.description || popup.image || (popup.linkUrl && popup.linkLabel));

  useEffect(() => {
    if (!popup.enabled || !hasContent) return;
    const t = window.setTimeout(() => setOpen(true), 900);
    return () => window.clearTimeout(t);
  }, [popup.enabled, hasContent]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label={popup.title || "Announcement"}
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.97 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="fixed bottom-4 right-4 z-50 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-charcoal shadow-2xl"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close pop-up"
            className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white hover:bg-maroon"
          >
            ×
          </button>
          {popup.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={popup.image} alt="" className="h-36 w-full object-cover" />
          )}
          <div className="p-5">
            {popup.title && <h2 className="pr-6 text-lg font-bold text-white">{popup.title}</h2>}
            {popup.description && <p className="mt-2 text-sm text-white/70">{popup.description}</p>}
            {popup.linkUrl && popup.linkLabel && (
              <a
                href={popup.linkUrl}
                onClick={() => setOpen(false)}
                className="mt-4 inline-block rounded-full bg-accent px-5 py-2 text-sm font-semibold text-obsidian hover:brightness-110"
              >
                {popup.linkLabel}
              </a>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
