"use client";
/**
 * Heading with a word-by-word transition: when it scrolls into view, each word
 * rises out of a mask one after another. Plays once. Words listed in
 * `highlight` are shown in the AMDG orange. Screen readers get the plain text;
 * reduced-motion users see the heading without animation.
 */
import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { JSX } from "react";

interface WordRevealProps {
  text: string;
  as?: keyof JSX.IntrinsicElements & ("h1" | "h2" | "h3" | "p" | "span");
  className?: string;
  id?: string;
  /** Words (without punctuation) to colour orange. */
  highlight?: string[];
  /** Seconds before the first word moves. */
  delay?: number;
  /** Seconds between words. */
  stagger?: number;
}

const word: Variants = {
  hidden: { y: "110%", opacity: 0, rotate: 4 },
  show: { y: "0%", opacity: 1, rotate: 0, transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1] } },
};

export default function WordReveal({ text, as: Tag = "h2", className, id, highlight = [], delay = 0, stagger = 0.08 }: WordRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const isHighlighted = (w: string) => highlight.includes(w.replace(/[^\p{L}\p{N}&'-]/gu, ""));

  if (reduce) {
    return (
      <Tag id={id} className={className}>
        {words.map((w, i) => (
          <span key={i} className={isHighlighted(w) ? "text-accent" : undefined}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      >
        {words.map((w, i) => (
          <span key={i}>
            {/* Mask: overflow hidden, with padding so descenders (g, y, p) aren't clipped */}
            <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
              <motion.span variants={word} className={`inline-block origin-bottom-left ${isHighlighted(w) ? "text-accent" : ""}`}>
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
