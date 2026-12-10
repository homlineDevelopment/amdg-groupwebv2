"use client";
/**
 * Hero: "Build Your Business With" + one rotating phrase at a time. Each phrase
 * has a matching white line illustration shown large at low opacity behind
 * the text, cross-fading with the word. Phrases auto-advance, and can be
 * swiped left/right (touch or mouse drag) or picked with the indicator dots.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { hero } from "@/data/home";

const INTERVAL_MS = 2600;

/** White line art, one per phrase (same order as hero.phrases). */
const illustrations: ReactNode[] = [
  // Websites: browser window with layout blocks
  <g key="web">
    <rect x="20" y="40" width="360" height="240" rx="18" />
    <line x1="20" y1="80" x2="380" y2="80" />
    <circle cx="48" cy="60" r="6" />
    <circle cx="70" cy="60" r="6" />
    <circle cx="92" cy="60" r="6" />
    <rect x="50" y="105" width="170" height="90" rx="8" />
    <line x1="245" y1="112" x2="350" y2="112" />
    <line x1="245" y1="135" x2="330" y2="135" />
    <line x1="245" y1="158" x2="350" y2="158" />
    <rect x="50" y="215" width="90" height="40" rx="8" />
    <rect x="155" y="215" width="90" height="40" rx="8" />
    <rect x="260" y="215" width="90" height="40" rx="8" />
  </g>,
  // Cyber Security: shield with lock
  <g key="sec">
    <path d="M200 30 L330 80 V170 C330 245 270 290 200 315 C130 290 70 245 70 170 V80 Z" />
    <rect x="155" y="160" width="90" height="75" rx="10" />
    <path d="M172 160 V135 a28 28 0 0 1 56 0 V160" />
    <circle cx="200" cy="192" r="9" />
    <line x1="200" y1="201" x2="200" y2="218" />
  </g>,
  // AI Automation: chip with circuit traces
  <g key="ai">
    <rect x="130" y="100" width="140" height="140" rx="16" />
    <rect x="160" y="130" width="80" height="80" rx="8" />
    <text x="200" y="182" textAnchor="middle" fontSize="34" fontWeight="700" stroke="none" fill="currentColor">AI</text>
    {[0, 1, 2, 3].map((i) => {
      const x = 155 + i * 30;
      const y = 125 + i * 30;
      return (
        <g key={i}>
          <line x1={x} y1="100" x2={x} y2="55" />
          <circle cx={x} cy="48" r="7" />
          <line x1={x} y1="240" x2={x} y2="285" />
          <circle cx={x} cy="292" r="7" />
          <line x1="130" y1={y} x2="85" y2={y} />
          <circle cx="78" cy={y} r="7" />
          <line x1="270" y1={y} x2="315" y2={y} />
          <circle cx="322" cy={y} r="7" />
        </g>
      );
    })}
  </g>,
  // Digital Marketing: rising chart with target
  <g key="mkt">
    <line x1="50" y1="290" x2="360" y2="290" />
    <line x1="50" y1="290" x2="50" y2="50" />
    <rect x="80" y="220" width="40" height="70" rx="4" />
    <rect x="145" y="180" width="40" height="110" rx="4" />
    <rect x="210" y="140" width="40" height="150" rx="4" />
    <rect x="275" y="95" width="40" height="195" rx="4" />
    <path d="M85 190 L165 140 L230 105 L320 50" />
    <path d="M300 48 L322 49 L318 71" />
  </g>,
  // Social Media Advertising: megaphone with reactions
  <g key="social">
    <path d="M70 160 H120 L250 90 V290 L120 220 H70 Z" />
    <path d="M100 220 L125 300 H160 L140 222" />
    <path d="M285 150 a40 40 0 0 1 0 80" />
    <path d="M305 120 a75 75 0 0 1 0 140" />
    <path d="M300 55 c0-14 20-14 20 0 c0-14 20-14 20 0 c0 16-20 26-20 30 c0-4-20-14-20-30 Z" />
    <circle cx="80" cy="80" r="22" />
    <path d="M71 80 l7 7 l12 -14" />
  </g>,
];

/** Minimum horizontal drag, in px, that counts as a swipe. */
const SWIPE_PX = 50;

type Slide = { index: number; dir: 1 | -1; axis: "x" | "y" };

/** Auto-advance slides up; a swipe or dot click slides sideways in its direction. */
const phraseVariants = {
  enter: ({ dir, axis }: Slide) => (axis === "x" ? { x: `${dir * 100}%`, opacity: 0 } : { y: "100%", opacity: 0 }),
  center: { x: "0%", y: "0%", opacity: 1 },
  exit: ({ dir, axis }: Slide) => (axis === "x" ? { x: `${-dir * 100}%`, opacity: 0 } : { y: "-100%", opacity: 0 }),
};
const fadeVariants = { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } };

const COUNT = hero.phrases.length;
const slideTo = (next: number, dir: 1 | -1, axis: Slide["axis"]): Slide => ({ index: (next + COUNT) % COUNT, dir, axis });

export default function HomeHero() {
  const [slide, setSlide] = useState<Slide>({ index: 0, dir: 1, axis: "y" });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef(0);
  const reduce = useReducedMotion();
  const index = slide.index;

  // Auto-advance timer, kept in a ref so holding/releasing the pointer doesn't re-render.
  const stopTimer = useCallback(() => window.clearTimeout(timer.current), []);
  const startTimer = useCallback(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSlide((s) => slideTo(s.index + 1, 1, "y")), INTERVAL_MS);
  }, []);

  // Restart after every change, so a swipe or click gets a full interval.
  useEffect(() => {
    startTimer();
    return stopTimer;
  }, [index, startTimer, stopTimer]);

  function onPointerDown(e: React.PointerEvent) {
    // Leave the buttons and links alone so their clicks still work.
    if ((e.target as HTMLElement).closest("a, button")) return;
    drag.current = { x: e.clientX, y: e.clientY };
    stopTimer();
  }

  function onPointerUp(e: React.PointerEvent) {
    const start = drag.current;
    drag.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    // Not a swipe: just resume auto-play. Swipe left = next, right = previous.
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy)) startTimer();
    else setSlide(dx < 0 ? slideTo(index + 1, 1, "x") : slideTo(index - 1, -1, "x"));
  }

  function onPointerCancel() {
    if (!drag.current) return;
    drag.current = null;
    startTimer();
  }

  const phrase = hero.phrases[index];

  return (
    <section
      id="top"
      data-no-appear
      className="relative isolate touch-pan-y overflow-hidden bg-charcoal select-none"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(55%_50%_at_15%_20%,rgba(242,140,40,0.16),transparent),radial-gradient(45%_45%_at_90%_80%,rgba(255,255,255,0.06),transparent)]"
      />
      {/* Low-opacity white illustration matching the current phrase */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 flex w-full items-center justify-end opacity-[0.06] md:w-3/5 md:opacity-[0.1]">
        <AnimatePresence mode="wait">
          <motion.svg
            key={index}
            viewBox="0 0 400 340"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-[-10%] h-auto w-[110%] max-w-[46rem] text-white md:mr-0 md:w-full"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.6 }}
          >
            {illustrations[index]}
          </motion.svg>
        </AnimatePresence>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-charcoal to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6">
        <h1 className="max-w-5xl text-4xl leading-[1.08] font-extrabold text-white sm:text-6xl lg:text-7xl">
          {hero.lead}
          <span className="sr-only"> {hero.phrases.join(", ")}</span>
          <span aria-hidden="true" className="relative block h-[2.3em] overflow-hidden text-accent sm:h-[1.15em]">
            <AnimatePresence mode="wait" custom={slide}>
              <motion.span
                key={phrase}
                className="absolute inset-x-0 top-0 block sm:whitespace-nowrap"
                custom={slide}
                variants={reduce ? fadeVariants : phraseVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
              >
                {phrase}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{hero.body}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href={hero.primary.href}
            className="rounded-full bg-accent px-7 py-3.5 font-semibold text-charcoal shadow-lg shadow-accent/20 transition hover:scale-[1.03] hover:brightness-110"
          >
            {hero.primary.label}
          </Link>
          <Link
            href={hero.secondary.href}
            className="rounded-full border border-white/30 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:border-accent hover:bg-accent/10 hover:text-accent"
          >
            {hero.secondary.label}
          </Link>
        </div>
        {/* Clickable indicators; each has a taller invisible hit area for fingers. */}
        <div className="mt-12 flex gap-1" role="group" aria-label="Choose a service">
          {hero.phrases.map((p, i) => (
            <button
              key={p}
              type="button"
              aria-label={`Show ${p}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => i !== index && setSlide(slideTo(i, i > index ? 1 : -1, "x"))}
              className="group flex h-8 items-center px-0.5"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-500 ${
                  i === index ? "w-10 bg-accent" : "w-4 bg-white/20 group-hover:bg-white/50"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
