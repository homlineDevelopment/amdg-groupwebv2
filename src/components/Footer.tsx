/**
 * Site footer: brand tagline, quick links, ventures, scripture quote, MSME
 * (Udyam) badge, Report an Issue button, and legal links. Server component.
 */
import Link from "next/link";
import ModalButton from "@/components/ModalButton";
import type { SiteData } from "@/lib/types";

const quickLinks = [
  { label: "Home", href: "/#top" },
  { label: "About Us", href: "/#about" },
  { label: "Our Services", href: "/#services" },
  { label: "Internships", href: "/#internships" },
  { label: "Our Team", href: "/#team" },
  { label: "Contact Us", href: "/#contact" },
];

export default function Footer({ data }: { data: SiteData }) {
  const s = data.settings;
  const [quote, cite] = s.scripture.split("|");
  return (
    <footer className="border-t border-white/10 bg-obsidian text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-extrabold tracking-[0.18em]">
            AMDG <span className="text-accent">GROUP</span>
          </p>
          <p className="mt-3 text-sm text-white/65">{s.tagline}</p>
          <p className="mt-1 text-sm text-white/45">Group of Companies · Since 2013</p>
          {s.udyamNumber && (
            <div className="mt-6 rounded-xl border border-white/15 bg-white/[0.04] p-4 text-xs text-white/70">
              <p className="font-bold uppercase tracking-widest text-accent">MSME Registered</p>
              <p className="mt-1">Udyam Registration No. {s.udyamNumber}</p>
              <p className="mt-1 text-white/50">Ministry of Micro, Small and Medium Enterprises, Government of India</p>
            </div>
          )}
        </div>
        <nav aria-label="Footer quick links">
          <p className="font-semibold">Quick Links</p>
          <ul className="mt-4 space-y-2 text-sm text-white/65">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-semibold">Our Ventures</p>
          <ul className="mt-4 space-y-2 text-sm text-white/65">
            {data.ventures.map((v) => (
              <li key={v.slug}>
                <Link href={`/services/${v.slug}`} className="hover:text-white">
                  {v.name}
                </Link>
              </li>
            ))}
          </ul>
          <ModalButton
            action="issue"
            className="mt-6 rounded-full border border-white/25 px-5 py-2 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
          >
            Report an Issue
          </ModalButton>
        </div>
        {quote && (
          <figure className="border-l-2 border-maroon pl-5">
            <blockquote className="italic text-white/75">“{quote}”</blockquote>
            {cite && <figcaption className="mt-2 text-sm text-accent">— {cite}</figcaption>}
          </figure>
        )}
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-xs text-white/50 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <p>© 2013 to present AMDG Group. All rights reserved.</p>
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
