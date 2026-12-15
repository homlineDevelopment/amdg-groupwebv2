/**
 * About Us page (blueprint section 3): Who We Are, About AMDG Group, Vision &
 * Mission, the Media and Technologies divisions, Our Team, Commitment to
 * Innovation and the Parent Organization. Copy lives in "@/data/about".
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import ScrollText from "@/components/ScrollText";
import FlashRail from "@/components/home/FlashRail";
import { aboutPage as a } from "@/data/about";
import { brand } from "@/data/home";
import { getPublicStaff } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us | AMDG MEDIA & TECHNOLOGIES",
  description:
    "AMDG MEDIA & TECHNOLOGIES is a creative, technology and digital solutions organization operating under AMDG Group of Companies, building ideas and creating opportunities since 2013.",
};

function Eyebrow({ children, className = "text-xs" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-bold tracking-[0.28em] text-accent uppercase ${className}`}>{children}</p>;
}

const outlineBtn =
  "inline-flex rounded-full border border-accent px-6 py-3 font-semibold text-accent transition hover:bg-accent hover:text-charcoal";

export default async function AboutPage() {
  const staff = await getPublicStaff();
  return (
    <article className="bg-charcoal">
      {/* Hero */}
      <header className="relative isolate overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_15%_25%,rgba(242,140,40,0.2),transparent),radial-gradient(40%_50%_at_90%_80%,rgba(255,255,255,0.05),transparent)]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <Eyebrow>{a.hero.eyebrow}</Eyebrow>
            <WordReveal as="h1" className="mt-5 text-4xl leading-tight font-extrabold text-white sm:text-6xl" text={a.hero.title} />
            <p className="mt-5 text-2xl font-semibold text-accent sm:text-3xl">{a.hero.tagline}</p>
          </Reveal>
          <Reveal variant="right" delay={0.15} className="hidden justify-center lg:flex">
            <Image src={brand.logo} alt="" width={320} height={190} priority className="h-auto w-72 opacity-90" />
          </Reveal>
        </div>
      </header>

      {/* 1. Who We Are */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <Reveal variant="left">
            <Eyebrow>01</Eyebrow>
            <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={a.whoWeAre.heading} />
            <p className="mt-8 text-sm font-bold tracking-[0.2em] text-white/50 uppercase">{a.whoWeAre.identityLabel}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {a.whoWeAre.identity.map((w) => (
                <li key={w} className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal variant="right" delay={0.1} className="space-y-5 text-lg leading-relaxed text-white/75">
            {a.whoWeAre.paragraphs.map((p) => (
              <ScrollText key={p.slice(0, 24)} text={p} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* 2. About AMDG Group */}
      <section className="bg-[#1c1c1c] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal variant="left">
            <Eyebrow>02</Eyebrow>
            <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={a.group.heading} />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/75">
              {a.group.paragraphs.map((p) => (
                <ScrollText key={p.slice(0, 24)} text={p} />
              ))}
            </div>
          </Reveal>
          <Reveal variant="right" delay={0.1}>
            <div className="rounded-2xl border border-white/10 bg-card p-7 sm:p-8">
              <h3 className="text-xl font-extrabold">{a.group.approachHeading}</h3>
              <ul className="mt-5 space-y-4">
                {a.group.approach.map((item) => (
                  <li key={item} className="text-white/85">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-white/10 pt-6 text-lg font-bold text-accent">{a.group.tagline}</p>
              <a href={a.group.button.href} target="_blank" rel="noopener noreferrer" className={`mt-5 ${outlineBtn}`}>
                {a.group.button.label} ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Vision & Mission */}
      <section className="pt-20 pb-12 sm:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <Eyebrow>03</Eyebrow>
            <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={"Our Vision & Mission"} />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 rounded-2xl border border-accent/40 bg-[linear-gradient(135deg,rgba(242,140,40,0.12),transparent_60%)] p-7 sm:p-10">
              <h3 className="text-2xl font-extrabold text-accent">{a.vision.heading}</h3>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-white/80">
                {a.vision.paragraphs.map((p) => (
                  <ScrollText key={p.slice(0, 24)} text={p} />
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal className="mt-14">
            <h3 className="text-2xl font-extrabold">{a.mission.heading}</h3>
          </Reveal>
        </div>
        <Reveal variant="left" delay={0.1} className="mt-4">
          <FlashRail label="Our mission" itemClassName="w-[76vw] sm:w-[20rem]">
            {a.mission.items.map((m) => (
              <div
                key={m}
                className="group flex h-56 flex-col justify-end rounded-2xl border border-white/10 bg-card p-6 transition hover:border-accent/60"
              >
                <p className="text-lg leading-snug font-semibold text-white/90">{m}</p>
              </div>
            ))}
          </FlashRail>
        </Reveal>
      </section>

      {/* 4. Divisions */}
      {a.divisions.map((d, i) => (
        <section key={d.slug} className={`py-20 sm:py-24 ${i % 2 === 0 ? "bg-[#1c1c1c]" : ""}`}>
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <Reveal variant={i % 2 === 0 ? "left" : "right"}>
              <Eyebrow>{d.label}</Eyebrow>
              <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={`About ${d.name}`} />
              <p className="mt-3 text-sm font-semibold tracking-[0.14em] text-white/55 uppercase">{d.pillars.join(" • ")}</p>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/75">
                {d.paragraphs.map((p) => (
                  <ScrollText key={p.slice(0, 24)} text={p} />
                ))}
                <ScrollText text={d.closing} />
              </div>
              {d.quote && <p className="mt-8 border-l-4 border-accent pl-5 text-xl font-semibold text-white">{d.quote}</p>}
            </Reveal>
            <Reveal variant={i % 2 === 0 ? "right" : "left"} delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-card p-7 sm:p-8">
                <h3 className="text-xl font-extrabold">What We Do</h3>
                <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {d.whatWeDo.map((s) => (
                    <li key={s} className="flex gap-2.5 text-white/85">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {s}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${d.slug}`}
                  className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 font-semibold text-charcoal transition hover:brightness-110"
                >
                  View {d.name} Services →
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      {/* 5. Our Team */}
      <section id="team" className="bg-[#1c1c1c] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal variant="left">
            <Eyebrow className="text-[10px]">{a.team.heading}</Eyebrow>
            <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={a.team.subheading} />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/75">
              {a.team.paragraphs.map((p) => (
                <ScrollText key={p.slice(0, 24)} text={p} />
              ))}
              <ScrollText text={a.team.note} />
            </div>
            <p className="mt-8 text-2xl font-bold text-accent">{a.team.closing}</p>
          </Reveal>
          <Reveal variant="right" delay={0.1}>
            <p className="text-sm font-bold tracking-[0.2em] text-white/50 uppercase">{a.team.ecosystemLabel}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {a.team.ecosystem.map((t) => (
                <li key={t} className="flex items-center justify-center rounded-xl border border-white/10 bg-card px-5 py-4 text-center font-semibold text-white/90 transition hover:border-accent/60">
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/internships" className={`mt-8 ${outlineBtn}`}>
              Explore Internships →
            </Link>
          </Reveal>
        </div>
        {staff.length > 0 && (
          <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {staff.map((s) => (
                <li key={s.id} className="overflow-hidden rounded-2xl border border-white/10 bg-card transition hover:border-accent/60">
                  {s.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={s.image} alt={s.name} className="aspect-[3/4] w-full bg-black/40 object-contain" />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold">{s.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-accent">{s.designation}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 6. Commitment to Innovation */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal variant="left">
            <Eyebrow>Innovation</Eyebrow>
            <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={a.innovation.heading} />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/75">
              {a.innovation.paragraphs.map((p) => (
                <ScrollText key={p.slice(0, 24)} text={p} />
              ))}
            </div>
          </Reveal>
          <Reveal variant="right" delay={0.1}>
            <p className="text-sm font-bold tracking-[0.2em] text-white/50 uppercase">{a.innovation.commitmentLabel}</p>
            <ul className="mt-5 space-y-4">
              {a.innovation.commitments.map((c) => (
                <li key={c} className="text-lg text-white/85">
                  {c}
                </li>
              ))}
            </ul>
            <ScrollText text={a.innovation.closing} className="mt-8 border-t border-white/10 pt-6 text-lg leading-relaxed text-white/75" />
          </Reveal>
        </div>
      </section>

      {/* 7. Parent Organization */}
      <section className="border-t border-white/10 bg-[#1c1c1c] py-20 sm:py-24">
        <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Eyebrow>{a.parent.heading}</Eyebrow>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-white/75">
            {a.parent.paragraphs.map((p) => (
              <ScrollText key={p.slice(0, 24)} text={p} />
            ))}
          </div>
          <p className="mt-8 text-2xl font-extrabold text-white">{a.parent.poweredBy}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={a.parent.button.href} target="_blank" rel="noopener noreferrer" className={outlineBtn}>
              {a.parent.button.label} ↗
            </a>
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-accent px-6 py-3 font-semibold text-charcoal transition hover:brightness-110"
            >
              Get In Touch
            </Link>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
