/** "Our Team": visible members in their defined order. Server component. */
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Tilt from "@/components/Tilt";
import type { SectionProps } from "@/lib/types";

export default function Team({ section, data }: SectionProps) {
  const members = data.team.filter((m) => m.visible);
  return (
    <section id="team" className="bg-charcoal py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={section.eyebrow} title={section.heading} description={section.body} />
        </Reveal>
        {members.length === 0 ? (
          <Reveal>
            <p className="mt-12 rounded-2xl border border-dashed border-white/15 p-10 text-center text-white/60">
              Our team profiles are coming soon.
            </p>
          </Reveal>
        ) : (
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((m, i) => (
              <li key={m.id}>
                <Reveal delay={(i % 4) * 0.08} className="h-full">
                  <Tilt className="h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                    <div className="relative aspect-square bg-gradient-to-br from-maroon to-maroon-deep">
                      {m.image ? (
                        <Image src={m.image} alt={m.name} fill unoptimized sizes="25vw" className="object-cover" />
                      ) : (
                        <span className="flex h-full items-center justify-center text-5xl font-extrabold text-white/80">
                          {m.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-white">{m.name}</h3>
                      <p className="text-sm font-semibold text-accent">{m.designation}</p>
                      {m.description && <p className="mt-2 text-sm text-white/60">{m.description}</p>}
                    </div>
                  </Tilt>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
