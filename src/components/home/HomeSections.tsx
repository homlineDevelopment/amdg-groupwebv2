/**
 * Homepage body sections from the Dec 10 blueprint: About (brief), Our Services
 * (three division cards), Internship Opportunities and Get In Touch.
 * Server components; Reveal, FlashRail and the forms are client islands.
 */
import Link from "next/link";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import ScrollText from "@/components/ScrollText";
import BenefitFlashCard from "@/components/home/BenefitFlashCard";
import ExpandableContactForm from "@/components/home/ExpandableContactForm";
import FlashRail from "@/components/home/FlashRail";
import ServiceFlashCard from "@/components/home/ServiceFlashCard";
import SocialIcon from "@/components/SocialIcon";
import { about, brand, contact, internships, services } from "@/data/home";
import { getPublicDivisions } from "@/lib/content";
import { telHref } from "@/lib/format";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">{children}</p>;
}

export function HomeAbout() {
  return (
    <section id="about" className="border-t border-white/5 bg-charcoal py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        <Reveal variant="left">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          {/* Every second word orange, as before: Ideas. Creativity. Technology. Growth. */}
          <WordReveal
            as="h2"
            className="mt-4 text-3xl leading-tight font-extrabold sm:text-5xl"
            text={about.heading}
            highlight={about.heading
              .split(" ")
              .filter((_, i) => i % 2)
              .map((w) => w.replace(/\./g, ""))}
            stagger={0.15}
          />
        </Reveal>
        <Reveal variant="right" delay={0.1}>
          {about.paragraphs.map((p) => (
            <ScrollText key={p.slice(0, 20)} text={p} className="mb-5 text-lg leading-relaxed text-white/75" />
          ))}
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href={about.button.href}
              className="rounded-full border border-accent px-6 py-3 font-semibold text-accent transition hover:bg-accent hover:text-charcoal"
            >
              {about.button.label}
            </Link>
            <p className="text-sm text-white/50">
              <span className="block text-3xl font-extrabold text-white">2013</span>Journey began
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Division flashcards come from content/site.json, so the admin panel can add and change them. */
export async function HomeServices() {
  const divisions = await getPublicDivisions();
  const cards = divisions.map((d, i) => ({
    // Keep the existing #service-media / #service-technologies / #service-marketing anchors.
    id: services.find((s) => s.slug === d.slug)?.id ?? `service-${d.slug}`,
    slug: d.slug,
    number: String(i + 1).padStart(2, "0"),
    name: d.name,
    pillars: d.pillars,
    description: d.summary,
    offerings: d.services.map((s) => s.name),
    image: d.image,
  }));
  return (
    <section id="services" className="bg-[#1c1c1c] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <Eyebrow>Our Services</Eyebrow>
          <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={"Three divisions. One platform."} />
          <p className="mt-4 text-lg text-white/70">
            Creative media, technology and digital marketing, brought together under {brand.name}.
          </p>
        </Reveal>
      </div>
      <Reveal variant="left" delay={0.1} className="mt-10">
        <FlashRail label="Our service divisions" itemClassName="w-[84vw] sm:w-[26rem] lg:w-[28rem]">
          {cards.map((s, i) => (
            <ServiceFlashCard key={s.id} service={s} index={i} />
          ))}
        </FlashRail>
      </Reveal>
    </section>
  );
}


export function HomeInternships() {
  return (
    <section id="internships" className="bg-charcoal py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-end gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <Reveal variant="left">
          <Eyebrow>{internships.eyebrow}</Eyebrow>
          <WordReveal as="h2" className="mt-4 text-3xl font-extrabold sm:text-5xl" text={internships.heading} />
          <p className="mt-6 text-xl font-semibold text-white">{internships.intro}</p>
        </Reveal>
        <Reveal variant="right" delay={0.1}>
          <p className="text-lg leading-relaxed text-white/70">{internships.body}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/internships#apply"
              className="rounded-full bg-accent px-8 py-3.5 font-semibold text-charcoal shadow-lg shadow-accent/20 transition hover:scale-[1.03] hover:brightness-110"
            >
              Apply Now
            </Link>
            <Link
              href="/internships"
              className="rounded-full border border-white/30 px-8 py-3.5 font-semibold text-white transition hover:border-accent hover:text-accent"
            >
              View Internships
            </Link>
          </div>
        </Reveal>
      </div>
      <Reveal variant="left" delay={0.1} className="mt-10">
        <FlashRail label="Internship benefits" itemClassName="w-[72vw] sm:w-[18rem] lg:w-[19rem]">
          {internships.benefits.map((b, i) => (
            <BenefitFlashCard key={b} benefit={b} image={internships.benefitImages[b]} index={i} />
          ))}
        </FlashRail>
      </Reveal>
    </section>
  );
}

export function HomeContact() {
  return (
    <section id="contact" className="bg-[#1c1c1c] py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal variant="left">
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <WordReveal as="h2" className="mt-4 text-3xl leading-tight font-extrabold sm:text-5xl" text={contact.heading} />
          <dl className="mt-10 space-y-5 text-white/80">
            <div>
              <dt className="text-xs font-bold tracking-[0.2em] text-white/45 uppercase">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${brand.email}`} className="text-lg hover:text-accent">
                  {brand.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold tracking-[0.2em] text-white/45 uppercase">Phone / WhatsApp</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-3">
                <a href={telHref(brand.phone)} className="text-lg hover:text-accent">
                  {brand.phone}
                </a>
                <a
                  href={`https://wa.me/${brand.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with us on WhatsApp (opens in a new tab)"
                  title="Chat on WhatsApp"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/50 px-3 py-1 text-sm font-semibold text-accent transition hover:bg-accent hover:text-charcoal"
                >
                  <SocialIcon label="WhatsApp" className="h-4 w-4" />
                  WhatsApp
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
        <Reveal variant="right" delay={0.1}>
          <ExpandableContactForm />
        </Reveal>
      </div>
    </section>
  );
}
