/** Bottom call to action on a maroon background, linking to the contact form. */
import Link from "next/link";
import Reveal from "@/components/Reveal";
import type { SectionProps } from "@/lib/types";

export default function CtaBand({ section }: SectionProps) {
  return (
    <section id="cta" className="relative overflow-hidden bg-maroon py-24 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(50%_80%_at_80%_20%,rgba(245,158,11,0.25),transparent),radial-gradient(40%_70%_at_10%_90%,rgba(0,0,0,0.35),transparent)]"
      />
      <Reveal variant="scale" className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold tracking-wide sm:text-5xl">{section.heading}</h2>
        <p className="mt-5 text-xl text-white/85">{section.body}</p>
        <Link
          href="#contact"
          className="mt-9 inline-block rounded-full bg-white px-8 py-4 text-lg font-bold text-maroon-deep shadow-xl transition hover:scale-105"
        >
          {section.extra.buttonLabel || "Connect With Us Now →"}
        </Link>
      </Reveal>
    </section>
  );
}
