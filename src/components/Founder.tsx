/** "Meet Our Founder": photo (or initials), designation and founder's message. */
import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { SectionProps } from "@/lib/types";

export default function Founder({ section, data }: SectionProps) {
  const f = data.founder;
  const initials = f.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  return (
    <section id="founder" className="bg-charcoal py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={section.eyebrow} title={section.heading} />
        </Reveal>
        <div className="mt-14 grid items-center gap-10 md:grid-cols-[320px_1fr]">
          <Reveal variant="left">
            <div className="relative mx-auto aspect-square w-64 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-maroon to-maroon-deep shadow-2xl shadow-maroon/30 md:w-full">
              {f.image ? (
                <Image src={f.image} alt={`Portrait of ${f.name}`} fill unoptimized sizes="320px" className="object-cover" />
              ) : (
                <span className="flex h-full items-center justify-center text-7xl font-extrabold text-white/90">{initials}</span>
              )}
            </div>
          </Reveal>
          <Reveal variant="right">
            <h3 className="text-3xl font-bold text-white">{f.name}</h3>
            <p className="mt-1 font-semibold text-accent">{f.designation}</p>
            <div className="mt-6 space-y-4 border-l-2 border-maroon pl-6 text-lg leading-relaxed text-white/75">
              {f.message.split("\n\n").map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
