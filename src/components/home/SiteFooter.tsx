/**
 * Footer from the Dec 10 blueprint: brand, Our Services, Useful Links,
 * Address, Registration, Follow Us and copyright. Server component.
 * Every section is always open. Headings use the theme orange; each section
 * keeps its own colour (dot, bullets, icons, link hover) to tell them apart.
 */
import Image from "next/image";
import Link from "next/link";
import SocialIcon from "@/components/SocialIcon";
import { brand, footer } from "@/data/home";

/** Per-section colours; full class names so Tailwind picks them up. */
const tone = {
  services: { text: "text-amber-400", dot: "bg-amber-400", hover: "hover:text-amber-300", bullet: "marker:text-amber-400" },
  links: { text: "text-sky-400", dot: "bg-sky-400", hover: "hover:text-sky-300", bullet: "marker:text-sky-400" },
  contact: { text: "text-emerald-400", dot: "bg-emerald-400", hover: "hover:text-emerald-300", bullet: "" },
  address: { text: "text-rose-400", dot: "bg-rose-400", hover: "", bullet: "" },
  registration: { text: "text-violet-400", dot: "bg-violet-400", hover: "", bullet: "" },
  follow: { text: "text-accent", dot: "bg-accent", hover: "", bullet: "" },
};
type Tone = (typeof tone)[keyof typeof tone];

function Heading({ children, color, center = false }: { children: React.ReactNode; color: Tone; center?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-sm font-bold tracking-[0.18em] text-accent uppercase ${center ? "max-sm:justify-center" : ""}`}>
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${color.dot}`} />
      {children}
    </p>
  );
}

const icons = {
  web: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z",
};

function ContactIcon({ path, className = "" }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-5 w-5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

export default function SiteFooter() {
  const social = footer.social.filter((s) => s.href);
  return (
    <footer className="border-t border-white/10 bg-[#111111] text-white">
      <div className="mx-auto grid max-w-7xl px-4 py-14 sm:grid-cols-2 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-[1.3fr_1fr_1.3fr_1.2fr]">
        <div className="border-b border-white/10 pb-6 sm:border-0 sm:pb-0">
          <div className="flex items-center gap-3">
            <Image src={brand.logo} alt="" width={52} height={32} className="h-9 w-auto" />
            <p className="text-lg leading-tight font-extrabold tracking-[0.14em]">
              AMDG <span className="text-accent">MEDIA</span>
              <span className="block text-xs tracking-[0.28em] text-white/70">&amp; TECHNOLOGIES</span>
            </p>
          </div>
          <p className="mt-4 text-white/65">{brand.footerTagline}</p>

          <div className="mt-8">
            <Heading color={tone.follow}>Follow Us</Heading>
            <ul className="mt-4 flex flex-wrap gap-3">
              {social.map((s) => {
                const icon = <SocialIcon label={s.label} />;
                const isWhatsApp = s.label.toLowerCase() === "whatsapp";
                return (
                  <li key={s.label}>
                    {icon ? (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${isWhatsApp ? "Chat with us on WhatsApp" : s.label} (opens in a new tab)`}
                        title={isWhatsApp ? "Chat on WhatsApp" : s.label}
                        className={`flex h-11 w-11 items-center justify-center rounded-full border transition hover:scale-110 ${
                          isWhatsApp
                            ? "border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-white"
                            : "border-white/15 text-white/75 hover:border-accent hover:text-accent"
                        }`}
                      >
                        {icon}
                      </a>
                    ) : (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-full border border-white/15 px-4 py-1.5 text-sm text-white/75 transition hover:border-accent hover:text-accent"
                      >
                        {s.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <nav aria-label="Our services" className="border-b border-white/10 py-6 sm:border-0 sm:py-0">
          <Heading color={tone.services}>Our Services</Heading>
          <ul className={`mt-4 list-disc space-y-2.5 pl-5 text-white/70 ${tone.services.bullet}`}>
            {footer.services.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className={`transition ${tone.services.hover}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Useful links" className="border-b border-white/10 py-6 sm:border-0 sm:py-0">
          <Heading color={tone.links}>Useful Links</Heading>
          <ul className={`mt-4 list-disc space-y-2.5 pl-5 text-white/70 ${tone.links.bullet}`}>
            {footer.usefulLinks.map((l) => (
              <li key={l.label}>
                {l.href ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={`transition ${tone.links.hover}`}>
                    {l.label}
                  </a>
                ) : (
                  <span className="text-white/40">{l.label}</span>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-8 border-b border-white/10 py-6 sm:border-0 sm:py-0">
          <div>
            <Heading color={tone.contact}>Contact Information</Heading>
            <ul className="mt-4 space-y-3 text-white/80">
              <li className="flex items-center gap-3">
                <ContactIcon path={icons.web} className="text-emerald-400" />
                <a href={footer.website.href} target="_blank" rel="noopener noreferrer" className={`font-semibold transition ${tone.contact.hover}`}>
                  {footer.website.label}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <ContactIcon path={icons.mail} className="text-emerald-400" />
                <a href={`mailto:${brand.email}`} className={`break-all transition ${tone.contact.hover}`}>
                  {brand.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <ContactIcon path={icons.phone} className="text-emerald-400" />
                <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className={`transition ${tone.contact.hover}`}>
                  {brand.phone}
                </a>
              </li>
            </ul>
          </div>

          <div className="max-sm:text-center">
            <Heading color={tone.address} center>Address</Heading>
            <address className="mt-4 text-white/65 not-italic">
              {footer.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
          <div className="max-sm:text-center">
            <Heading color={tone.registration} center>Registration</Heading>
            <p className="mt-4 text-sm text-white/65">
              {footer.registration.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-sm text-white/50 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <p>{footer.copyright}</p>
          <p className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
