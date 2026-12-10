"use client";
/**
 * Internship benefit flashcard. Front: check icon and the benefit.
 * Back: a short call to action with Apply Now. Tap/click flips it; the front
 * has the same looping light-sweep "flash" and gentle float as the service cards.
 */
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

interface BenefitFlashCardProps {
  benefit: string;
  index: number;
}

export default function BenefitFlashCard({ benefit, index }: BenefitFlashCardProps) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const face =
    "absolute inset-0 flex flex-col overflow-hidden rounded-2xl border bg-card p-6 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

  return (
    <motion.div
      className="relative h-64"
      animate={reduce ? undefined : { y: [0, -7, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * -1.3 }}
    >
      <motion.div
        className="relative h-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 14 }}
      >
        {/* Front */}
        <article
          aria-hidden={flipped}
          onClick={() => setFlipped(true)}
          className={`${face} group cursor-pointer border-white/10 transition-colors hover:border-accent/60`}
        >
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-1/4 left-0 w-1/2 -skew-x-12 bg-[linear-gradient(105deg,transparent,rgba(255,255,255,0.16)_45%,rgba(242,140,40,0.28)_50%,transparent_60%)]"
              initial={{ x: "-160%" }}
              animate={{ x: ["-160%", "330%"] }}
              transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 4, delay: 0.8 + index * 0.6 }}
            />
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(242,140,40,0.25),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
            <svg viewBox="0 0 16 16" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h3 className="mt-auto text-xl leading-snug font-bold text-white">{benefit}</h3>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition duration-300 group-hover:scale-x-100" />
        </article>

        {/* Back */}
        <article aria-hidden={!flipped} className={`${face} border-accent/50 [transform:rotateY(180deg)]`}>
          <div className="flex items-start justify-end gap-3">
            <button
              type="button"
              tabIndex={flipped ? 0 : -1}
              onClick={() => setFlipped(false)}
              aria-label="Flip card back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-accent hover:text-accent"
            >
              ←
            </button>
          </div>
          <p className="mt-3 text-lg font-bold text-white">{benefit}</p>
          <p className="mt-2 text-sm text-white/65">Start your professional journey with AMDG MEDIA &amp; TECHNOLOGIES.</p>
          <Link
            href="/internships#apply"
            tabIndex={flipped ? 0 : -1}
            className="mt-auto w-fit rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal hover:brightness-110"
          >
            Apply Now
          </Link>
        </article>
      </motion.div>
    </motion.div>
  );
}
