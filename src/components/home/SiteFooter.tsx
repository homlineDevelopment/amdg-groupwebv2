/**
 * Footer from the Dec 10 blueprint: brand, Our Services, Useful Links,
 * Address, Registration, Follow Us and copyright. Server component.
 * Headings, dots, bullets, icons and link hovers use the theme orange; link
 * text is white. Social icons use each network's own brand colour. On
 * phones, Our Services and Useful Links collapse into tap-to-expand sections
 * (FooterSection); the rest is always shown.
 * Layout: brand / services / links / contact in columns, then Address and
 * Registration as a row of two cards, then the copyright bar.
 */
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import FooterHeading from "@/components/home/FooterHeading";
import FooterSection from "@/components/home/FooterSection";
import LineIcon, { lineIcons } from "@/components/LineIcon";
import SocialIcon from "@/components/SocialIcon";
import { contactPage } from "@/data/contactPage";
import { brand, footer } from "@/data/home";
import { mapsSearchUrl, telHref } from "@/lib/format";

const linkHover = "transition hover:text-accent";

/**
 * Follow Us icons, styled like the Address pin box (rounded square, soft tint,
 * thin ring) but in each network's signature colour. Instagram's symbol is
 * drawn in its gradient (SocialIcon brandGradient).
 */
const socialColors: Record<string, string> = {
  instagram: "bg-[#d6249f]/10 ring-[#d6249f]/35 hover:bg-[#d6249f]/20 hover:ring-[#d6249f]",
  linkedin: "bg-[#0a66c2]/15 text-[#2d8cf0] ring-[#0a66c2]/45 hover:bg-[#0a66c2]/25 hover:ring-[#2d8cf0]",
  whatsapp: "bg-[#25d366]/10 text-[#25d366] ring-[#25d366]/35 hover:bg-[#25d366]/20 hover:ring-[#25d366]",
  facebook: "bg-[#1877f2]/10 text-[#1877f2] ring-[#1877f2]/35 hover:bg-[#1877f2]/20 hover:ring-[#1877f2]",
  youtube: "bg-[#ff0000]/10 text-[#ff0000] ring-[#ff0000]/35 hover:bg-[#ff0000]/20 hover:ring-[#ff0000]",
};

/** Map pin that drops onto the spot, with a ripple where it lands (CSS in globals.css). */
function AnimatedPin() {
  return (
    <>
      <span aria-hidden="true" className="footer-pin-ripple absolute bottom-2 left-1/2 h-2 w-6 -translate-x-1/2 rounded-[50%] border border-accent" />
      <LineIcon className="footer-pin relative h-6 w-6">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </LineIcon>
    </>
  );
}

/** Medal that swings on its ribbon while the tick draws itself in. */
function AnimatedBadge() {
  return (
    <LineIcon className="footer-badge h-6 w-6">
      <path d="M8.2 13.9 7 23l5-3 5 3-1.2-9.1" />
      <circle cx="12" cy="8" r="7" />
      <path d="M9 8l2 2 4-4" pathLength={1} className="footer-badge-tick" />
    </LineIcon>
  );
}

/** Bordered card with an animated orange icon and a list of lines; stacked and centred on phones. */
function InfoCard({
  icon,
  title,
  lines,
  as: Tag = "p",
  link,
}: {
  icon: ReactNode;
  title: string;
  lines: string[];
  as?: "p" | "address";
  /** Makes the icon a link (opens in a new tab), e.g. the address in Google Maps. */
  link?: { href: string; label: string };
}) {
  const iconBox =
    "relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-accent/10 text-accent ring-1 ring-accent/30";
  return (
    <div className="group flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-accent/40 max-sm:flex-col max-sm:items-center max-sm:text-center sm:p-7">
      {link ? (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} (opens in a new tab)`}
          title={link.label}
          className={`${iconBox} transition hover:scale-110 hover:bg-accent/20 hover:ring-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
        >
          {icon}
        </a>
      ) : (
        <span className={iconBox}>{icon}</span>
      )}
      <div>
        <FooterHeading center>{title}</FooterHeading>
        <Tag className="mt-3 leading-relaxed text-white/70 not-italic">
          {lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </Tag>
      </div>
    </div>
  );
}

const contactRows = [
  { icon: lineIcons.web, href: footer.website.href, label: footer.website.label, external: true, className: "font-semibold" },
  { icon: lineIcons.mail, href: `mailto:${brand.email}`, label: brand.email, className: "break-all" },
  { icon: lineIcons.phone, href: telHref(brand.phone), label: brand.phone },
];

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
          <p className="mt-4 text-white/80">{brand.footerTagline}</p>

          <div className="mt-8">
            <FooterHeading>Follow Us</FooterHeading>
            <ul className="mt-4 flex flex-wrap gap-3">
              {social.map((s) => {
                const icon = <SocialIcon label={s.label} className="h-6 w-6" brandGradient />;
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
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition hover:scale-110 ${socialColors[s.label.toLowerCase()] ?? "bg-accent/10 text-accent ring-accent/30"}`}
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
            <ul className="list-disc space-y-2.5 pl-5 text-white marker:text-accent">
              {footer.services.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className={linkHover}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </FooterSection>
        </nav>

        <nav aria-label="Useful links">
          <FooterSection title="Useful Links">
            <ul className="list-disc space-y-2.5 pl-5 text-white marker:text-accent">
              {footer.usefulLinks.map((l) => (
                <li key={l.label}>
                  {l.href ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkHover}>
                      {l.label}
                    </a>
                  ) : (
                    <span className="text-white">{l.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </FooterSection>
        </nav>

        <div className="border-b border-white/10 py-6 sm:border-0 sm:py-0">
          <FooterHeading>Contact Information</FooterHeading>
          <ul className="mt-4 space-y-3 text-white">
            {contactRows.map((r) => (
              <li key={r.href} className="flex items-center gap-3">
                <LineIcon path={r.icon} className="h-5 w-5 shrink-0 text-accent" />
                <a
                  href={r.href}
                  {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${linkHover} ${r.className ?? ""}`}
                >
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Address and Registration: a row of two cards under the columns (always shown). */}
      <div className="mx-auto grid max-w-7xl gap-4 px-4 pb-12 sm:grid-cols-2 sm:gap-6 sm:px-6 sm:pb-16">
        <InfoCard
          icon={<AnimatedPin />}
          title="Address"
          as="address"
          lines={footer.address}
          link={{ href: mapsSearchUrl(contactPage.mapQuery), label: "Open our address in Google Maps" }}
        />
        <InfoCard icon={<AnimatedBadge />} title="Registration" lines={footer.registration} />
      </div>
      {/* data-no-appear: this bar is the last thing on the page, so it can never scroll far
          enough to trigger the text fade-in (TextAppear) and would stay invisible. */}
      <div data-no-appear className="border-t border-white/10 px-4 py-5 text-sm text-white/50 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Brand – Powered By (same layout as the HOMline footer bar) */}
          <p>
            <span className="font-bold text-white">{brand.name}</span>
            <span aria-hidden="true" className="mx-2.5">
              –
            </span>
            <span>{brand.poweredBy}</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/terms" className={linkHover}>
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className={linkHover}>
              Privacy Policy
            </Link>
            <p>{footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
