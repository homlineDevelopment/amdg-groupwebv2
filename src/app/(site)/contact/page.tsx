/**
 * Contact Us page (blueprint section 5): contact cards (phone, WhatsApp, email,
 * address), social links, the enquiry form (same fields as the homepage) and a
 * Google Maps embed of the headquarters. Copy lives in "@/data/contactPage".
 */
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import ContactForm from "@/components/home/ContactForm";
import SocialIcon from "@/components/SocialIcon";
import { contactPage as c } from "@/data/contactPage";
import { brand, footer } from "@/data/home";

export const metadata: Metadata = {
  title: "Contact Us | AMDG MEDIA & TECHNOLOGIES",
  description: `Contact ${brand.name}: ${c.phones.join(", ")}, ${c.email}. ${c.address.join(", ")}.`,
};

const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapQuery)}`;
const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`;

function Icon({ path }: { path: string }) {
  return (
    <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={path} />
      </svg>
    </span>
  );
}

const icons = {
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
  chat: "M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2-10 7L2 6",
  pin: "M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
};

export default function ContactPage() {
  const social = footer.social.filter((s) => s.href);
  const card = "flex h-full gap-4 rounded-2xl border border-white/10 bg-card p-6 transition hover:border-accent/60";
  const label = "text-xs font-bold tracking-[0.2em] text-white/50 uppercase";

  return (
    <article className="bg-charcoal">
      <header className="relative isolate overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_15%_25%,rgba(242,140,40,0.2),transparent),radial-gradient(40%_50%_at_90%_80%,rgba(255,255,255,0.05),transparent)]"
        />
        <Reveal className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
          <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">{c.hero.eyebrow}</p>
          <WordReveal as="h1" className="mt-5 max-w-4xl text-4xl leading-tight font-extrabold text-white sm:text-6xl" text={c.hero.title} />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{c.hero.intro}</p>
        </Reveal>
      </header>

      {/* Contact information */}
      <section aria-label="Contact information" className="py-16 sm:py-20">
        <ul className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <li>
            <Reveal delay={0} className="h-full">
            <div className={card}>
              <Icon path={icons.phone} />
              <div>
                <p className={label}>Phone</p>
                {c.phones.map((p) => (
                  <a key={p} href={tel(p)} className="mt-1 block text-lg font-semibold text-white hover:text-accent">
                    {p}
                  </a>
                ))}
              </div>
            </div>
            </Reveal>
          </li>
          <li>
            <Reveal delay={0.08} className="h-full">
            <div className={card}>
              <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                <SocialIcon label="WhatsApp" />
              </span>
              <div>
                <p className={label}>WhatsApp</p>
                <a
                  href={`https://wa.me/${c.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-lg font-semibold text-white hover:text-accent"
                >
                  {brand.phone}
                </a>
                <p className="mt-1 text-sm text-white/55">Chat with us</p>
              </div>
            </div>
            </Reveal>
          </li>
          <li>
            <Reveal delay={0.16} className="h-full">
            <div className={card}>
              <Icon path={icons.mail} />
              <div className="min-w-0">
                <p className={label}>Email</p>
                <a href={`mailto:${c.email}`} className="mt-1 block text-lg font-semibold break-words text-white hover:text-accent">
                  {c.email}
                </a>
              </div>
            </div>
            </Reveal>
          </li>
          <li>
            <Reveal delay={0.24} className="h-full">
            <div className={card}>
              <Icon path={icons.pin} />
              <div>
                <p className={label}>Headquarters</p>
                <address className="mt-1 text-white/85 not-italic">
                  {c.address.map((l, i) => (
                    <span key={l} className={`block ${i === 0 ? "font-semibold text-white" : ""}`}>
                      {l}
                    </span>
                  ))}
                </address>
              </div>
            </div>
            </Reveal>
          </li>
        </ul>
      </section>

      {/* Enquiry form + social */}
      <section id="enquiry" className="scroll-mt-20 bg-[#1c1c1c] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <Reveal variant="left">
            <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">Enquiry Form</p>
            <WordReveal as="h2" className="mt-4 text-3xl leading-tight font-extrabold sm:text-5xl" text={"Have a project or business idea? Let's discuss it."} />
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Fill in the form and send it to us by WhatsApp or email. Your app opens with the enquiry filled in, ready to send.
            </p>
            {social.length > 0 && (
              <div className="mt-10">
                <p className={label}>Follow Us</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {social.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-accent hover:text-accent"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
          <Reveal variant="right" delay={0.1}>
            <div className="relative rounded-2xl border border-white/10 bg-card p-6 sm:p-8">
              <ContactForm idPrefix="contact" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section aria-labelledby="map-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.28em] text-accent uppercase">Location</p>
              <WordReveal as="h2" id="map-heading" className="mt-4 text-3xl font-extrabold sm:text-4xl" text="Find us" />
            </div>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:border-accent hover:text-accent"
            >
              Open in Google Maps ↗
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title={`Map: ${c.address.join(", ")}`}
                src={mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[22rem] w-full border-0 grayscale-[0.4] sm:h-[28rem]"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
