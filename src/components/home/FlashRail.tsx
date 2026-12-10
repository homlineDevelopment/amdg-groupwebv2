"use client";
/**
 * Sideways-scrolling flashcard rail. Swipe on touch, drag with the mouse, or
 * use the arrow buttons. Cards snap into place, and each one turns and shrinks
 * slightly with its distance from the rail's centre (carousel effect, set via
 * --ry / --sc on every item). Reduced-motion users get a flat rail.
 */
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

interface FlashRailProps {
  children: ReactNode;
  label: string;
  /** Tailwind width classes for each card slot. */
  itemClassName?: string;
}

export default function FlashRail({ children, label, itemClassName = "w-[84vw] sm:w-[25rem]" }: FlashRailProps) {
  const railRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const paint = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = rail.getBoundingClientRect();
    const mid = r.left + r.width / 2;
    const half = Math.max(1, r.width / 2);
    for (const item of Array.from(rail.children) as HTMLElement[]) {
      const b = item.getBoundingClientRect();
      const p = reduce ? 0 : Math.max(-1, Math.min(1, (b.left + b.width / 2 - mid) / half));
      item.style.setProperty("--ry", `${(p * -14).toFixed(2)}deg`);
      item.style.setProperty("--sc", (1 - Math.abs(p) * 0.07).toFixed(3));
    }
    setEdges({ start: rail.scrollLeft < 8, end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let frame = 0;
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(() => ((frame = 0), paint()));
    };
    paint();
    rail.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);

    // Mouse drag to scroll (touch scrolls natively).
    let down = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if ((e.target as HTMLElement).closest("a, button, input, select, textarea")) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = rail.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        rail.style.scrollSnapType = "none";
        rail.style.cursor = "grabbing";
      }
      if (moved) rail.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      rail.style.scrollSnapType = "";
      rail.style.cursor = "";
    };
    rail.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      rail.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [paint]);

  const step = (dir: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const first = rail.firstElementChild as HTMLElement | null;
    rail.scrollBy({ left: dir * ((first?.offsetWidth ?? 320) + 24), behavior: "smooth" });
  };

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-lg text-white transition hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-30";

  return (
    <div>
      <ul
        ref={railRef}
        aria-label={label}
        className="flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain scroll-px-4 px-4 pt-4 pb-10 [scrollbar-width:none] sm:scroll-px-6 sm:px-6 xl:scroll-px-[calc((100vw-80rem)/2+1.5rem)] xl:px-[calc((100vw-80rem)/2+1.5rem)] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <li
            className={`shrink-0 snap-start [perspective:1200px] ${itemClassName}`}
            style={{ transform: "perspective(1200px) rotateY(var(--ry, 0deg)) scale(var(--sc, 1))", transition: "transform 0.15s linear" }}
          >
            {child}
          </li>
        ))}
      </ul>
      <div className="mx-auto flex max-w-7xl items-center justify-end gap-3 px-4 sm:px-6">
        <button type="button" className={arrow} onClick={() => step(-1)} disabled={edges.start} aria-label="Previous cards">
          ←
        </button>
        <button type="button" className={arrow} onClick={() => step(1)} disabled={edges.end} aria-label="Next cards">
          →
        </button>
      </div>
    </div>
  );
}
