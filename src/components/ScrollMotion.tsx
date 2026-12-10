"use client";
/**
 * Keeps --scroll-y and --scroll-progress CSS variables in sync with the page
 * (read by the hero parallax and the top progress bar) and renders the bar.
 */
import { useEffect } from "react";

export default function ScrollMotion() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-y", String(y));
      root.style.setProperty("--scroll-progress", String(max > 0 ? Math.min(1, y / max) : 0));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div aria-hidden="true" className="scroll-progress" />;
}
