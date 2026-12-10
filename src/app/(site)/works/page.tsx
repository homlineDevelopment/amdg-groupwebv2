/**
 * Our Works page: projects by AMDG MEDIA & TECHNOLOGIES, filterable by
 * division, shown as sideways-scrolling flashcards. Projects come from
 * content/site.json and are managed in /admin/portfolio.
 */
import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import ScrollText from "@/components/ScrollText";
import WorksGallery from "@/components/works/WorksGallery";
import { getPublicWorks } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { works } = await getPublicWorks();
  return {
    title: "Our Works | AMDG MEDIA & TECHNOLOGIES",
    description: `Projects by AMDG MEDIA & TECHNOLOGIES${works.length ? `, including ${works.map((w) => w.title).join(", ")}` : ""}.`,
  };
}

export default async function WorksPage() {
  const { works, divisions } = await getPublicWorks();
  return (
    <article className="bg-charcoal">
      <header className="relative isolate overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_15%_25%,rgba(242,140,40,0.2),transparent),radial-gradient(40%_50%_at_90%_80%,rgba(255,255,255,0.05),transparent)]"
        />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">Our Works</p>
            <WordReveal as="h1" className="mt-5 max-w-4xl text-4xl leading-tight font-extrabold text-white sm:text-6xl" text={"Ideas we've turned into reality."} />
          </Reveal>
          <ScrollText
            text="A selection of projects from AMDG MEDIA & TECHNOLOGIES across creative media, technology and digital marketing."
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl"
          />
        </div>
      </header>

      <section aria-label="Projects" className="bg-[#1c1c1c] py-16 sm:py-20">
        <WorksGallery works={works} divisions={divisions} />
      </section>

      <section className="py-20 sm:py-24">
        <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <WordReveal as="h2" className="text-3xl leading-tight font-extrabold sm:text-5xl" text={"Have a project or business idea? Let's discuss it."} />
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-accent px-7 py-3.5 font-semibold text-charcoal shadow-lg shadow-accent/20 transition hover:scale-[1.03] hover:brightness-110"
            >
              Get In Touch
            </Link>
            <Link
              href="/#services"
              className="rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white transition hover:border-accent hover:text-accent"
            >
              Explore Our Services
            </Link>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
