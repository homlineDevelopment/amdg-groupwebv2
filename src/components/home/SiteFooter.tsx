/**
 * Footer from the Dec 10 blueprint: brand, Our Services, Useful Links,
 * Address, Registration, Follow Us and copyright. Server component.
 * On phones, Our Services, Useful Links, Address and Registration collapse
 * into tap-to-expand sections with an arrow (FooterSection).
 */
import Image from "next/image";
import Link from "next/link";
import FooterSection from "@/components/home/FooterSection";
import SocialIcon from "@/components/SocialIcon";
import { brand, footer } from "@/data/home";

function Heading({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-bold tracking-[0.18em] text-white uppercase">{children}</p>;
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
          <ul className="space-y-2.5 text-white/65">
            {footer.services.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          </FooterSection>
        </nav>

        <nav aria-label="Useful links">
          <FooterSection title="Useful Links">
          <ul className="space-y-2.5 text-white/65">
            {footer.usefulLinks.map((l) => (
              <li key={l.label}>
                {l.href ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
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

        <div className="sm:space-y-8">
          <FooterSection title="Address">
            <address className="text-white/65 not-italic">
              {footer.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </FooterSection>
          <FooterSection title="Registration">
            <p className="text-sm text-white/65">
              {footer.registration.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </FooterSection>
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
