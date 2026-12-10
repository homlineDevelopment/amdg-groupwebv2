"use client";
/**
 * Interactive milestone timeline. The line fills as the section scrolls into
 * view; selecting (click, tap or keyboard) a milestone expands its details.
 */
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import type { ItemDTO } from "@/lib/types";

export default function StoryTimeline({ milestones }: { milestones: ItemDTO[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <ol ref={ref} className="relative mx-auto max-w-3xl pl-10 sm:pl-14">
      <span aria-hidden="true" className="absolute bottom-2 left-[15px] top-2 w-0.5 bg-white/10 sm:left-[23px]" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: fill, transformOrigin: "top" }}
        className="absolute bottom-2 left-[15px] top-2 w-0.5 bg-gradient-to-b from-maroon to-accent sm:left-[23px]"
      />
      {milestones.map((m, i) => {
        const isActive = i === active;
        return (
          <li key={m.id} className="relative pb-8 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute -left-10 top-4 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors sm:-left-14 sm:h-12 sm:w-12 ${
                isActive ? "border-accent bg-accent text-obsidian" : "border-white/20 bg-charcoal text-white/60"
              }`}
            >
              {i + 1}
            </span>
            <button
              type="button"
              aria-expanded={isActive}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={`w-full rounded-2xl border p-5 text-left transition ${
                isActive ? "border-accent/50 bg-white/[0.07]" : "border-white/10 bg-white/[0.03] hover:border-white/25"
              }`}
            >
              <span className="block text-sm font-semibold uppercase tracking-widest text-accent">{m.meta}</span>
              <span className="mt-1 block text-lg font-bold text-white">{m.title}</span>
              <AnimatePresence initial={false}>
                {isActive && m.description && (
                  <motion.span
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="block overflow-hidden text-white/70"
                  >
                    <span className="block pt-3">{m.description}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
