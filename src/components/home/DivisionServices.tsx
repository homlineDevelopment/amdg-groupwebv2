"use client";
/**
 * Division page services: one flashcard per service in a sideways-scrolling
 * rail (FlashRail). Front: service name
 * and summary. Tap/click flips it to show what's included. Both sides have a
 * Send Enquiry button that opens the enquiry form with "Enquiry For" and the
 * service already filled in (sent by WhatsApp or email).
 */
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ContactForm from "@/components/home/ContactForm";
import FlashRail from "@/components/home/FlashRail";
import type { DivisionService } from "@/data/divisions";

function ServiceCard({ service, index, onEnquire }: { service: DivisionService; index: number; onEnquire: () => void }) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const face =
    "absolute inset-0 flex flex-col overflow-hidden rounded-2xl border bg-card p-6 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";
  const enquireBtn =
    "w-fit rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:brightness-110";

  return (
    <motion.div
      className="relative h-80 [perspective:1200px]"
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
              transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 5, delay: 1 + (index % 6) * 0.7 }}
            />
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(242,140,40,0.22),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          {service.image && (
            // Optional image uploaded in the admin panel
            // eslint-disable-next-line @next/next/no-img-element
            <img src={service.image} alt="" draggable={false} className="relative -mx-6 -mt-6 mb-4 h-28 w-[calc(100%+3rem)] max-w-none object-cover" />
          )}
          <h3 className="relative text-xl leading-snug font-extrabold text-white">{service.name}</h3>
          <p className={`relative mt-3 flex-1 leading-relaxed text-white/70 ${service.image ? "line-clamp-2" : ""}`}>{service.summary}</p>
          <div className="relative flex items-center justify-between gap-3">
            <button
              type="button"
              tabIndex={flipped ? -1 : 0}
              onClick={(e) => {
                e.stopPropagation();
                onEnquire();
              }}
              className={enquireBtn}
            >
              Send Enquiry
            </button>
            <button
              type="button"
              tabIndex={flipped ? -1 : 0}
              aria-expanded={flipped}
              onClick={(e) => {
                e.stopPropagation();
                setFlipped(true);
              }}
              className="text-sm font-semibold text-white/80 transition group-hover:text-accent"
            >
              Details →
            </button>
          </div>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-accent transition duration-300 group-hover:scale-x-100" />
        </article>

        {/* Back */}
        <article aria-hidden={!flipped} className={`${face} border-accent/50 [transform:rotateY(180deg)]`}>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-base leading-snug font-extrabold text-white">{service.name}</h3>
            <button
              type="button"
              tabIndex={flipped ? 0 : -1}
              onClick={() => setFlipped(false)}
              aria-label="Flip card back"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-accent hover:text-accent"
            >
              ←
            </button>
          </div>
          {service.description && <p className="mt-2 text-sm leading-relaxed text-white/70">{service.description}</p>}
          <p className="mt-3 text-xs font-bold tracking-[0.2em] text-accent uppercase">What&apos;s included</p>
          <ul className="mt-2 flex-1 space-y-1.5 overflow-y-auto pr-1 text-sm text-white/80">
            {service.includes.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
          <button type="button" tabIndex={flipped ? 0 : -1} onClick={onEnquire} className={enquireBtn}>
            Send Enquiry
          </button>
        </article>
      </motion.div>
    </motion.div>
  );
}

export default function DivisionServices({ services, divisionName }: { services: DivisionService[]; divisionName: string }) {
  const [selected, setSelected] = useState<DivisionService | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (selected && !d.open) d.showModal();
    if (!selected && d.open) d.close();
  }, [selected]);

  return (
    <>
      <FlashRail label={`${divisionName} services`} itemClassName="w-[80vw] sm:w-[22rem]">
        {services.map((s, i) => (
          <ServiceCard key={s.name} service={s} index={i} onEnquire={() => setSelected(s)} />
        ))}
      </FlashRail>

      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelected(null);
        }}
        aria-labelledby="service-enquiry-title"
        className="m-auto max-h-[90vh] w-[min(38rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-white/10 bg-charcoal p-0 text-white shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="service-enquiry-title" className="text-2xl font-bold">
                  Send an Enquiry
                </h2>
                <p className="mt-1 text-sm text-accent">
                  {selected.name} · {divisionName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="rounded-full px-2 text-2xl leading-none text-white/60 transition hover:text-accent"
              >
                ×
              </button>
            </div>
            <div className="relative mt-6">
              {/* key resets the form when a different service is chosen */}
              <ContactForm key={selected.name} idPrefix="svc" defaultEnquiry={selected.enquiry} service={selected.name} />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
