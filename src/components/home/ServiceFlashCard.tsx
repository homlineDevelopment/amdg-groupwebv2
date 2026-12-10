"use client";
/**
 * Division flashcard. Front: name, focus words, summary and a View Services
 * link that opens the division page. Back: the
 * division's full service list. Tap/click flips it with a springy turn. The
 * front has a "flash" (a light sweep crossing the card) on a loop, an orange
 * flash on hover, and the card floats gently out of step with its neighbours.
 */
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import ModalButton from "@/components/ModalButton";
import type { services } from "@/data/home";

/** `image` is the optional division image uploaded in the admin panel. */
type Service = (typeof services)[number] & { image?: string };

export default function ServiceFlashCard({ service: s, index }: { service: Service; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const face =
    "absolute inset-0 flex flex-col overflow-hidden rounded-2xl border bg-card p-7 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

  return (
    <motion.div
      id={s.id}
      className="relative h-[27rem] scroll-mt-28"
      animate={reduce ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * -1.9 }}
    >
      <motion.div
        className="relative h-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 14 }}
      >
        {/* Front */}
        <article
          aria-hidden={flipped}
          className={`${face} group cursor-pointer border-white/10 transition-colors hover:border-accent/60`}
          onClick={() => setFlipped(true)}
        >
          {/* Looping flash: a light sweep crossing the card */}
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-1/4 left-0 w-1/2 -skew-x-12 bg-[linear-gradient(105deg,transparent,rgba(255,255,255,0.16)_45%,rgba(242,140,40,0.28)_50%,transparent_60%)]"
              initial={{ x: "-160%" }}
              animate={{ x: ["-160%", "330%"] }}
              transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 3.6, delay: 1 + index * 0.8 }}
            />
          )}
          {/* Hover flash */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(242,140,40,0.25),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          {s.image && (
            // Optional division image uploaded in the admin panel
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.image} alt="" draggable={false} className="relative -mx-7 -mt-7 mb-5 h-36 w-[calc(100%+3.5rem)] max-w-none object-cover" />
          )}
          <h3 className="text-2xl font-extrabold tracking-wide">{s.name}</h3>
          <p className="mt-2 text-xs font-semibold tracking-[0.12em] text-white/55 uppercase">{s.pillars.join(" • ")}</p>
          <p className={`mt-5 flex-1 text-lg leading-relaxed text-white/75 ${s.image ? "line-clamp-3" : ""}`}>{s.description}</p>
          <div className="relative mt-6 flex items-center justify-between">
            <Link
              href={`/services/${s.slug}`}
              tabIndex={flipped ? -1 : 0}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 font-semibold text-white transition group-hover:text-accent"
            >
              View Services <span aria-hidden="true">→</span>
            </Link>
            <span className="text-xs text-white/40">{s.offerings.length} services</span>
          </div>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition duration-300 group-hover:scale-x-100" />
        </article>

        {/* Back */}
        <article aria-hidden={!flipped} className={`${face} border-accent/50 [transform:rotateY(180deg)]`}>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-extrabold tracking-wide">{s.name}</h3>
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
          <ul className="mt-4 grid flex-1 content-start gap-x-4 gap-y-1.5 overflow-y-auto pr-1 text-sm text-white/80 sm:grid-cols-2">
            {s.offerings.map((o) => (
              <li key={o} className="flex gap-2">
                <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {o}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <ModalButton
              action="enquiry"
              ventureName={s.name}
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal hover:brightness-110"
            >
              Enquire Now
            </ModalButton>
            <Link
              href={`/services/${s.slug}`}
              tabIndex={flipped ? 0 : -1}
              className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:border-accent hover:text-accent"
            >
              Full Details →
            </Link>
          </div>
        </article>
      </motion.div>
    </motion.div>
  );
}
