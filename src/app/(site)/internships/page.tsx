/**
 * Internship page (blueprint section 4): intro, why intern with us,
 * department flashcards, how applying works and the application form.
 * Copy lives in "@/data/internships".
 */
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import ScrollText from "@/components/ScrollText";
import InternshipProgramme from "@/components/internships/InternshipProgramme";
import { internshipPage as ip } from "@/data/internships";
import { getPublicDepartments } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const departments = await getPublicDepartments();
  return {
    title: "Internships | AMDG MEDIA & TECHNOLOGIES",
    description: `${ip.hero.intro} Internships in ${departments.map((d) => d.name).join(", ")}.`,
  };
}

export default async function InternshipsPage() {
  return (
    <article className="bg-charcoal">
      <header className="relative isolate overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_15%_25%,rgba(242,140,40,0.2),transparent),radial-gradient(40%_50%_at_90%_80%,rgba(255,255,255,0.05),transparent)]"
        />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">{ip.hero.eyebrow}</p>
            <WordReveal as="h1" className="mt-5 max-w-4xl text-4xl leading-tight font-extrabold text-white sm:text-6xl" text={ip.hero.title} />
            <p className="mt-6 text-xl font-semibold text-white sm:text-2xl">{ip.hero.intro}</p>
          </Reveal>
          <ScrollText text={ip.hero.body} className="mt-5 max-w-3xl text-lg leading-relaxed text-white/75" />
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#apply"
                className="rounded-full bg-accent px-7 py-3.5 font-semibold text-charcoal shadow-lg shadow-accent/20 transition hover:scale-[1.03] hover:brightness-110"
              >
                Apply for Internship
              </a>
              <a
                href="#departments"
                className="rounded-full border border-white/30 bg-white/5 px-7 py-3.5 font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                See departments
              </a>
            </div>
          </Reveal>
        </div>
      </header>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <WordReveal as="h2" className="text-2xl font-extrabold sm:text-3xl" text={ip.benefitsHeading} />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {ip.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 rounded-xl border border-white/10 bg-card p-5">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="font-semibold text-white/90">{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <InternshipProgramme departments={await getPublicDepartments()} />
    </article>
  );
}
