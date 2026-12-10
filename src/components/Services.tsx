/** "Our Services & Ventures": active ventures, each linking to /services/[slug]. */
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Tilt from "@/components/Tilt";
import type { SectionProps } from "@/lib/types";

export default function Services({ section, data }: SectionProps) {
  const ventures = data.ventures.filter((v) => v.active);
  return (
    <section id="services" className="bg-obsidian py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={section.eyebrow} title={section.heading} description={section.body} />
        </Reveal>
        <ul className="mt-14 grid gap-8 md:grid-cols-2">
          {ventures.map((v, i) => (
            <li key={v.slug}>
              <Reveal variant={i % 2 ? "right" : "left"} className="h-full">
                <Tilt className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-charcoal">
                  <Link href={`/services/${v.slug}`} className="block h-full">
                    {v.image && (
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={v.image}
                          alt=""
                          fill
                          unoptimized
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-7">
                      <p className="text-sm font-semibold uppercase tracking-widest text-accent">{v.tagline}</p>
                      <h3 className="mt-2 text-2xl font-bold text-white">{v.name}</h3>
                      <p className="mt-3 text-white/65">{v.description}</p>
                      <span className="mt-5 inline-flex items-center gap-2 font-semibold text-accent">
                        View details <span className="transition group-hover:translate-x-1">→</span>
                      </span>
                    </div>
                  </Link>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
