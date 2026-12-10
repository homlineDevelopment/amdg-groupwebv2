/** "Our Objectives": five interactive 3D-tilt cards. Server component. */
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Tilt from "@/components/Tilt";
import type { SectionProps } from "@/lib/types";

export default function Objectives({ section, data }: SectionProps) {
  return (
    <section id="objectives" className="bg-obsidian py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={section.eyebrow} title={section.heading} />
        </Reveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.objective.map((o, i) => (
            <li key={o.id}>
              <Reveal delay={i * 0.07} variant="scale" className="h-full">
                <Tilt className="group h-full rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-7 transition-colors hover:border-accent/50" max={12}>
                  <span className="text-5xl font-extrabold text-maroon transition-colors group-hover:text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white">{o.title}</h3>
                  <p className="mt-2 text-white/65">{o.description}</p>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
