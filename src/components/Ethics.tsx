/** "Our Code of Ethics": six-item grid with 3D hover depth. Server component. */
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Tilt from "@/components/Tilt";
import type { SectionProps } from "@/lib/types";

export default function Ethics({ section, data }: SectionProps) {
  return (
    <section id="ethics" className="bg-charcoal py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={section.eyebrow} title={section.heading} description={section.body} />
        </Reveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.ethic.map((e, i) => (
            <li key={e.id}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <Tilt className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-maroon">
                  <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon text-white">
                    ✓
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">{e.title}</h3>
                  {e.description && <p className="mt-2 text-sm text-white/60">{e.description}</p>}
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
