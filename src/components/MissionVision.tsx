/** Mission, Vision and the five core values. Server component. */
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Tilt from "@/components/Tilt";
import type { SectionProps } from "@/lib/types";

export default function MissionVision({ section, data }: SectionProps) {
  const blocks = [
    { label: "Our Mission", text: section.extra.mission },
    { label: "Our Vision", text: section.extra.vision },
  ].filter((b) => b.text);
  return (
    <section id="mission" className="bg-obsidian py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={section.eyebrow} title={section.heading} />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {blocks.map((b, i) => (
            <Reveal key={b.label} variant={i === 0 ? "left" : "right"}>
              <div className="h-full rounded-3xl border border-maroon/50 bg-gradient-to-br from-maroon-deep/50 to-charcoal p-8">
                <h3 className="text-2xl font-bold text-accent">{b.label}</h3>
                <p className="mt-4 text-lg leading-relaxed text-white/80">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <h3 className="mt-16 text-center text-sm font-semibold uppercase tracking-[0.25em] text-white/60">Core Values</h3>
        </Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {data.items.value.map((v, i) => (
            <li key={v.id}>
              <Reveal delay={i * 0.08} className="h-full">
                <Tilt className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="font-bold text-white">{v.title}</p>
                  <p className="mt-2 text-sm text-white/60">{v.description}</p>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
