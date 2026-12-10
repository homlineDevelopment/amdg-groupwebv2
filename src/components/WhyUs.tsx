/** "Why AMDG Group?": five highlighted value-proposition points. Server component. */
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { SectionProps } from "@/lib/types";

export default function WhyUs({ section, data }: SectionProps) {
  return (
    <section id="why" className="bg-charcoal py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={section.eyebrow} title={section.heading} description={section.body} />
        </Reveal>
        <ol className="mt-12 space-y-4">
          {data.items.why.map((p, i) => (
            <li key={p.id}>
              <Reveal variant={i % 2 ? "right" : "left"} delay={0.05}>
                <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-accent/40">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-maroon text-lg font-extrabold text-white">
                    {i + 1}
                  </span>
                  <p className="text-lg text-white/85">{p.title}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
