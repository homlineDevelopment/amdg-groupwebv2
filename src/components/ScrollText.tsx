"use client";
/**
 * Paragraph scroll animation: as the paragraph moves up through the screen,
 * its words light up one after another (faint -> full), tied to the scroll
 * position, so scrolling back dims them again. The full text is always in the
 * page for search engines and screen readers. Reduced-motion users get plain text.
 */
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{" "}
    </>
  );
}

export default function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  // 0 when the paragraph's top reaches 90% down the screen, 1 when its bottom reaches 55%.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });

  if (reduce) return <p className={className}>{text}</p>;

  const words = text.split(" ");
  const n = words.length;
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={`${i}-${w}`} word={w} progress={scrollYProgress} range={[i / n, (i + 1) / n]} />
      ))}
    </p>
  );
}
