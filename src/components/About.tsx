/** About AMDG Group: overview copy plus quick facts. Server component. */
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Tilt from "@/components/Tilt";
import type { SectionProps } from "@/lib/types";

export default function About({ section, data }: SectionProps) {
  const facts = [
    { value: "2013", label: "Established" },
    { value: String(data.ventures.length), label: "Active ventures" },
    { value: "Group", label: "of Companies" },
  ];
  return (
    <section id="about" className="relative bg-obsidian py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <Reveal variant="left">
          <SectionHeading align="left" eyebrow={section.eyebrow} title={section.heading} />
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/70">
            {section.body.split("\n\n").map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal variant="right">
          <Tilt className="rounded-3xl border border-white/10 bg-gradient-to-br from-maroon-deep/60 to-charcoal p-8 shadow-2xl" max={7}>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">At a glance</p>
            <dl className="mt-6 grid grid-cols-3 gap-4">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="text-3xl font-extrabold text-white sm:text-4xl">{f.value}</dd>
                  <dd className="mt-1 text-xs text-white/60">{f.label}</dd>
                </div>
              ))}
            </dl>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
