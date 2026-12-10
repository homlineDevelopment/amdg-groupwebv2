/**
 * A division page (AMDG MEDIA & DESIGNS, AMDG TECHNOLOGIES, AMDG DIGITAL
 * MARKETING): heading, intro, a flashcard for every service with a Send
 * Enquiry button, links to the other divisions and a closing enquiry call.
 * Server component; the service grid is a client island.
 */
import Link from "next/link";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import ScrollText from "@/components/ScrollText";
import DivisionServices from "@/components/home/DivisionServices";
import type { Division } from "@/data/divisions";
import { getPublicDivisions } from "@/lib/content";

export default async function DivisionPage({ division: d }: { division: Division }) {
  const others = (await getPublicDivisions()).filter((o) => o.slug !== d.slug);
  return (
    <article className="bg-charcoal">
      <header className="relative isolate overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_15%_20%,rgba(242,140,40,0.18),transparent),radial-gradient(40%_50%_at_90%_80%,rgba(255,255,255,0.05),transparent)]"
        />
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20">
          <Link href="/#services" className="text-sm text-white/60 hover:text-white">
            ← All services
          </Link>
          <div className={d.image ? "grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]" : undefined}>
            <div>
              <Reveal>
                <p className="mt-8 text-xs font-bold tracking-[0.22em] text-accent uppercase sm:text-sm">{d.pillars.join(" • ")}</p>
                <WordReveal as="h1" className="mt-4 text-4xl leading-tight font-extrabold text-white sm:text-6xl" text={d.name} />
                <p className="mt-5 max-w-3xl text-xl leading-relaxed font-semibold text-white/85 sm:text-2xl">{d.tagline}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-white/70">
                  {d.intro.map((p) => (
                    <ScrollText key={p.slice(0, 24)} text={p} />
                  ))}
                </div>
              </Reveal>
            </div>
            {d.image && (
              <Reveal variant="right" delay={0.15}>
                {/* Division image uploaded in the admin panel */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.image} alt={d.name} className="aspect-[4/3] w-full rounded-3xl border border-white/10 object-cover shadow-2xl shadow-black/40" />
              </Reveal>
            )}
          </div>
        </div>
      </header>

      <section aria-labelledby="division-services" className="bg-[#1c1c1c] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">Our Services</p>
              <WordReveal as="h2" id="division-services" className="mt-3 text-3xl font-extrabold sm:text-4xl" text="What we do" />
            </div>
            <p className="text-white/55">{d.services.length} services</p>
          </Reveal>
        </div>
        {/* Full-width so the flashcard rail can scroll edge to edge */}
        <DivisionServices services={d.services} divisionName={d.name} />
      </section>

      {d.closing && (
        <section className="py-16">
          <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <p className="text-2xl leading-snug font-bold text-white sm:text-3xl">“{d.closing}”</p>
          </Reveal>
        </section>
      )}

      <section className="border-t border-white/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">Explore other divisions</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-card px-6 py-5 transition hover:border-accent/60"
              >
                <span>
                  <span className="block text-lg font-extrabold">{o.name}</span>
                  <span className="mt-1 block text-sm text-white/55">{o.pillars.join(" • ")}</span>
                </span>
                <span aria-hidden="true" className="text-xl text-accent transition group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
