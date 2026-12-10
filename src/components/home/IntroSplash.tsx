"use client";
/**
 * Opening screen: the AMDG logo draws itself, then "AMDG Media &
 * Technologies / Creating Creativity / Powered By AMDG Group" appear. There is
 * no button: it closes by itself after ~5s, or at once on any click, tap or
 * key press. Shown once per browser session;
 * the site behind it is already rendered, so search engines see the full page.
 */
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";
import AnimatedLogo from "@/components/home/AnimatedLogo";
import { brand } from "@/data/home";

const KEY = "amdg-intro-seen";
/** The intro closes by itself after this long (logo draw + text ≈ 4s). */
const AUTO_CLOSE_MS = 5000;
const noop = () => () => {};
const readSeen = () => {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

export default function IntroSplash() {
  const seen = useSyncExternalStore(noop, readSeen, () => false);
  const [entered, setEntered] = useState(false);
  const reduce = useReducedMotion();
  const open = !seen && !entered;

  useEffect(() => {
    if (!open) return;
    const enter = () => {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* storage blocked: intro simply shows again next visit */
      }
      setEntered(true);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Closes by itself after the animation, or earlier on any click, tap or key.
    const timer = window.setTimeout(enter, reduce ? 1500 : AUTO_CLOSE_MS);
    window.addEventListener("pointerdown", enter);
    window.addEventListener("keydown", enter);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", enter);
      window.removeEventListener("keydown", enter);
    };
  }, [open, reduce]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="intro-title"
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-charcoal px-6 text-center"
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(50%_40%_at_50%_45%,rgba(242,140,40,0.22),transparent_70%)]"
          />
          <div className="relative flex flex-col items-center">
            {/* Logo draws itself (≈2.5s), then the text follows */}
            <AnimatedLogo className="h-auto w-40 sm:w-52" delay={0.2} duration={1.6} />
            <motion.h1
              id="intro-title"
              className="mt-8 text-2xl font-extrabold tracking-[0.14em] text-white sm:text-5xl"
              initial={reduce ? false : { opacity: 0, y: 20, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.14em" }}
              transition={{ delay: 2.3, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
            >
              AMDG <span className="text-accent">MEDIA</span> &amp; TECHNOLOGIES
            </motion.h1>
            <motion.p
              className="mt-5 text-base font-medium tracking-[0.3em] text-white/80 uppercase sm:text-xl"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.8, duration: 0.6 }}
            >
              {brand.tagline}
            </motion.p>
            <motion.p
              className="mt-5 text-xs tracking-[0.2em] text-white/50 uppercase sm:text-sm"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.3, duration: 0.6 }}
            >
              {brand.poweredBy}
            </motion.p>
          </div>
          {/* Thin progress line showing when the screen will close by itself */}
          <motion.span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: AUTO_CLOSE_MS / 1000, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
