"use client";
/**
 * The AMDG "AM" mark as SVG (traced from the logo), drawn on with a stroke
 * animation and then filled. Reduced-motion users see the finished mark.
 */
import { motion, useReducedMotion } from "framer-motion";

const GREY = "#a7a9ac";
const ORANGE = "#f9a51b";

// Traced outlines, viewBox 0 0 523 310. The grey "A" has an inner triangle (evenodd hole).
const paths = [
  {
    d: "M56 3 L3 34 L48 306 L100 275 L93 232 L148 198 L143 251 L145 253 L192 105 L191 101 Z M68 83 L150 142 L85 182 Z",
    color: GREY,
  },
  {
    d: "M159 268 L217 268 L264 99 L321 268 L380 268 L437 99 L468 211 L422 274 L425 276 L519 195 L466 15 L411 15 L350 189 L290 15 L235 15 Z",
    color: ORANGE,
  },
];

interface AnimatedLogoProps {
  className?: string;
  /** Seconds before drawing starts. */
  delay?: number;
  /** Seconds the stroke takes to draw. */
  duration?: number;
}

export default function AnimatedLogo({ className, delay = 0.2, duration = 1.8 }: AnimatedLogoProps) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="-6 -6 535 322" className={className} role="img" aria-label="AMDG logo">
      {paths.map((p, i) => (
        <motion.path
          key={p.color}
          d={p.d}
          fillRule="evenodd"
          stroke={p.color}
          strokeWidth={5}
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0, fill: `${p.color}00` }}
          animate={{ pathLength: 1, fill: `${p.color}ff` }}
          transition={{
            pathLength: { delay: delay + i * 0.35, duration, ease: "easeInOut" },
            fill: { delay: delay + i * 0.35 + duration * 0.8, duration: 0.6 },
          }}
        />
      ))}
    </svg>
  );
}
