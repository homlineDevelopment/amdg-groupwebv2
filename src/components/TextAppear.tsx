"use client";
/**
 * Site-wide text appear transition: paragraphs, list items, small headings and
 * quotes in the page and footer fade up out of a soft blur as they scroll into
 * view, staggered when several appear together. Plays once per element.
 *
 * Works on the rendered DOM, so no page has to opt in. It sets a data
 * attribute (not a class) so React re-renders never fight with it. Text
 * already on screen at first load is left alone (no flicker); text added
 * later (client navigation, lists that render after load) is animated.
 * Skipped entirely for reduced-motion users. Add data-no-appear to an element
 * (or an ancestor) to opt it out. Styles live in globals.css ([data-appear]).
 */
import { useEffect } from "react";

const TARGETS = "p, li, h3, h4, h5, blockquote, figcaption, address, dd, dt";
const SCOPE = "#main, footer";
/** Elements that already animate their own text, or must stay put. */
const SKIP = "[data-no-appear], #top, form, button, nav[aria-label='Main'], [role='dialog']";
const STAGGER_MS = 90;
const MAX_DELAY_MS = 450;

export default function TextAppear() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
        // Top-to-bottom order so the stagger reads naturally.
        shown.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
        shown.forEach((el, i) => {
          el.style.setProperty("--appear-delay", `${Math.min(i * STAGGER_MS, MAX_DELAY_MS)}ms`);
          el.dataset.appear = "in";
          io.unobserve(el);
          // Hand the element back to its own styles (hover transforms etc.) once done.
          const done = (ev: TransitionEvent) => {
            if (ev.target !== el || ev.propertyName !== "opacity") return;
            el.removeEventListener("transitionend", done);
            delete el.dataset.appear;
            el.style.removeProperty("--appear-delay");
          };
          el.addEventListener("transitionend", done);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    const seen = new WeakSet<Element>();

    function prepare(root: ParentNode, skipVisible: boolean) {
      const found: Element[] = [];
      if (root instanceof Element && root.matches(TARGETS)) found.push(root);
      root.querySelectorAll(TARGETS).forEach((el) => found.push(el));

      for (const el of found) {
        if (seen.has(el)) continue;
        seen.add(el);
        if (!(el instanceof HTMLElement)) continue;
        if (!el.closest(SCOPE) || el.closest(SKIP)) continue;
        // Animate only the outermost text block (a <p> inside an <li> moves with it).
        if (el.parentElement?.closest(TARGETS)) continue;
        if (!el.textContent?.trim()) continue;
        if (skipVisible) {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) continue;
        }
        el.dataset.appear = "out";
        io.observe(el);
      }
    }

    // First load: content on screen is already painted, so leave it as is.
    document.querySelectorAll(SCOPE).forEach((s) => prepare(s, true));

    // Later additions are hidden before they paint, so they can all animate.
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (n instanceof Element) prepare(n, false);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
