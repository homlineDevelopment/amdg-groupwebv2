"use client";
/**
 * Site-wide text appear transition: paragraphs, list items, small headings and
 * quotes in the page and footer fade up out of a soft blur as they scroll into
 * view, staggered when several appear together. Plays once per element.
 *
 * Works on the rendered DOM, so no page has to opt in. It sets a data
 * attribute (not a class) so React re-renders never fight with it, and
 * removes it when the transition ends. Text already on screen at first load
 * is left alone (no flicker); text added to #main later (client navigation,
 * lists that render after load) is animated. Skipped for reduced-motion
 * users. Add data-no-appear to an element (or an ancestor) to opt it out.
 * Styles live in globals.css ([data-appear]).
 */
import { useEffect } from "react";

const TARGETS = "p, li, h3, h4, h5, blockquote, figcaption, address, dd, dt";
const SKIP = "[data-no-appear], form, button, [role='dialog']";
const STAGGER_MS = 90;
const MAX_DELAY_MS = 450;

/** Once shown, hand the element back to its own styles (hover transforms etc.). */
function onAppeared(ev: TransitionEvent) {
  const el = ev.currentTarget as HTMLElement;
  if (ev.target !== el || ev.propertyName !== "opacity") return;
  el.removeEventListener("transitionend", onAppeared);
  delete el.dataset.appear;
  el.style.removeProperty("--appear-delay");
}

export default function TextAppear() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.getElementById("main");
    if (!main || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          // Top-to-bottom order so the stagger reads naturally (no extra layout reads).
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            el.style.setProperty("--appear-delay", `${Math.min(i * STAGGER_MS, MAX_DELAY_MS)}ms`);
            el.dataset.appear = "in";
            el.addEventListener("transitionend", onAppeared);
            io.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    const seen = new WeakSet<Element>();

    /** Text blocks under `root` worth animating (outermost only: a <p> in an <li> moves with it). */
    function candidates(root: Element): HTMLElement[] {
      const found = root.matches(TARGETS) ? [root, ...root.querySelectorAll(TARGETS)] : [...root.querySelectorAll(TARGETS)];
      return found.filter((el): el is HTMLElement => {
        if (seen.has(el)) return false;
        seen.add(el);
        return el instanceof HTMLElement && !el.closest(SKIP) && !el.parentElement?.closest(TARGETS) && !!el.textContent?.trim();
      });
    }

    function hide(els: HTMLElement[]) {
      for (const el of els) {
        el.dataset.appear = "out";
        io.observe(el);
      }
    }

    // First load: content on screen is already painted, so leave it. Measure all, then write all.
    const initial = [main, document.querySelector("footer")].flatMap((s) => (s ? candidates(s) : []));
    const vh = window.innerHeight;
    hide(initial.filter((el) => el.getBoundingClientRect().top >= vh));

    // Later additions to the page are hidden before they paint, so they can all animate.
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (n instanceof Element) hide(candidates(n));
        });
      }
    });
    mo.observe(main, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
