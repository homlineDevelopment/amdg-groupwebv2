"use client";
/**
 * Mounts the WebGL hero scene only when it is safe and cheap to do so:
 * WebGL available, no reduced-motion preference, and only while the hero is on
 * screen. Otherwise the CSS gradient behind it is the graceful fallback.
 * The three.js bundle is split out and loaded on demand.
 */
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

let webglSupport: boolean | undefined;
function detectWebGL(): boolean {
  if (webglSupport === undefined) {
    try {
      const canvas = document.createElement("canvas");
      webglSupport = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

function mediaStore(query: string) {
  return {
    subscribe(cb: () => void) {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    get: () => window.matchMedia(query).matches,
  };
}
const reducedMotion = mediaStore("(prefers-reduced-motion: reduce)");
const smallScreen = mediaStore("(max-width: 767px)");

const noopSubscribe = () => () => {};

export default function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const hasWebGL = useSyncExternalStore(noopSubscribe, detectWebGL, () => false);
  const reduce = useSyncExternalStore(reducedMotion.subscribe, reducedMotion.get, () => true);
  const lite = useSyncExternalStore(smallScreen.subscribe, smallScreen.get, () => true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      {hasWebGL && !reduce && <HeroCanvas lite={lite} active={onScreen} />}
    </div>
  );
}
