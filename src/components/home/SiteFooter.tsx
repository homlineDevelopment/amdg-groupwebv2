/**
 * Footer from the Dec 10 blueprint: brand, Our Services, Useful Links,
 * Address, Registration, Follow Us and copyright. Server component.
 * Headings, dots and bullets use the theme orange; links keep a per-section
 * hover colour. On phones, Our Services and Useful Links collapse into
 * tap-to-expand sections (FooterSection); the rest is always shown.
 * Layout: brand / services / links / contact in columns, then Address and
 * Registration as a row of two cards, then the copyright bar.
 */
import Image from "next/image";
import Link from "next/link";
import FooterSection from "@/components/home/FooterSection";
import SocialIcon from "@/components/SocialIcon";
import { brand, footer } from "@/data/home";

/** Per-section link hover colours; full class names so Tailwind picks them up. */
const hover = {
  services: "hover:text-amber-300",
  links: "hover:text-sky-300",
  contact: "hover:text-emerald-300",
};

function Heading({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className={`flex items-center gap-2 text-sm font-bold tracking-[0.18em] text-accent uppercase ${center ? "max-sm:justify-center" : ""}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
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

const svgProps = {
  viewBox: "0 0 24 24",
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Map pin that drops onto the spot, with a ripple where it lands (CSS in globals.css). */
function AnimatedPin() {
  return (
    <>
      <span aria-hidden="true" className="footer-pin-ripple absolute bottom-2 left-1/2 h-2 w-6 -translate-x-1/2 rounded-[50%] border border-accent" />
      <svg {...svgProps} className="footer-pin relative h-6 w-6">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    </>
  );
}

/** Medal that swings on its ribbon while the tick draws itself in. */
function AnimatedBadge() {
  return (
    <svg {...svgProps} className="footer-badge h-6 w-6">
      <path d="M8.2 13.9 7 23l5-3 5 3-1.2-9.1" />
      <circle cx="12" cy="8" r="7" />
      <path d="M9 8l2 2 4-4" pathLength={1} className="footer-badge-tick" />
    </svg>
  );
}

const cardIcons = { pin: AnimatedPin, badge: AnimatedBadge };

/** Bordered card with an animated orange icon; stacked and centred on phones. */
function InfoCard({ icon, title, children }: { icon: keyof typeof cardIcons; title: string; children: React.ReactNode }) {
  const Icon = cardIcons[icon];
  return (
    <div className="group flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-accent/40 max-sm:flex-col max-sm:items-center max-sm:text-center sm:p-7">
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-accent/10 text-accent ring-1 ring-accent/30">
        <Icon />
      </span>
      <div>
        <Heading center>{title}</Heading>
        <div className="mt-3 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export default function SiteFooter() {
  const social = footer.social.filter((s) => s.href);
  return (
    <footer className="border-t border-white/10 bg-[#111111] text-white">
      <div className="mx-auto grid max-w-7xl px-4 pt-14 pb-8 sm:grid-cols-2 sm:gap-10 sm:px-6 sm:pt-16 sm:pb-12 lg:grid-cols-[1.4fr_1fr_1.2fr_1.4fr]">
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
            <Heading>Follow Us</Heading>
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

        <nav aria-label="Our services">
          <FooterSection title="Our Services">
            <ul className="list-disc space-y-2.5 pl-5 text-white/70 marker:text-accent">
              {footer.services.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={`transition ${hover.services}`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterSection>
        </nav>

        <nav aria-label="Useful links">
          <FooterSection title="Useful Links">
            <ul className="list-disc space-y-2.5 pl-5 text-white/70 marker:text-accent">
              {footer.usefulLinks.map((l) => (
                <li key={l.label}>
                  {l.href ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={`transition ${hover.links}`}>
                      {l.label}
                    </a>
                  ) : (
                    <span className="text-white/40">{l.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </FooterSection>
        </nav>

        <div className="border-b border-white/10 py-6 sm:border-0 sm:py-0">
          <div>
            <Heading>Contact Information</Heading>
            <ul className="mt-4 space-y-3 text-white/80">
              <li className="flex items-center gap-3">
                <ContactIcon path={icons.web} className="text-emerald-400" />
                <a href={footer.website.href} target="_blank" rel="noopener noreferrer" className={`font-semibold transition ${hover.contact}`}>
                  {footer.website.label}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <ContactIcon path={icons.mail} className="text-emerald-400" />
                <a href={`mailto:${brand.email}`} className={`break-all transition ${hover.contact}`}>
                  {brand.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <ContactIcon path={icons.phone} className="text-emerald-400" />
                <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className={`transition ${hover.contact}`}>
                  {brand.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Address and Registration: a row of two cards under the columns (always shown). */}
      <div className="mx-auto grid max-w-7xl gap-4 px-4 pb-12 sm:grid-cols-2 sm:gap-6 sm:px-6 sm:pb-16">
        <InfoCard icon="pin" title="Address">
          <address className="text-white/70 not-italic">
            {footer.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </InfoCard>
        <InfoCard icon="badge" title="Registration">
          <p className="text-white/70">
            {footer.registration.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </InfoCard>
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
