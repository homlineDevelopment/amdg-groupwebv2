"use client";
/**
 * Dark sticky header with "AMDG GROUP" branding, anchor links, a "Join Our Team"
 * button that opens the join form, and a responsive mobile menu.
 */
import Link from "next/link";
import { useState } from "react";
import { useModals } from "@/components/ModalProvider";

const links = [
  { label: "Home", href: "/#top" },
  { label: "About Us", href: "/#about" },
  { label: "Our Services", href: "/#services" },
  { label: "Internships", href: "/#internships" },
  { label: "Our Team", href: "/#team" },
  { label: "Contact Us", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { openJoin } = useModals();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/80 backdrop-blur-lg">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/#top" className="text-lg font-extrabold tracking-[0.18em] text-white">
          AMDG <span className="text-accent">GROUP</span>
        </Link>
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm font-medium text-white/75 transition hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={openJoin}
              className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-obsidian transition hover:brightness-110"
            >
              Join Our Team
            </button>
          </li>
        </ul>
        <button
          type="button"
          className="rounded-md border border-white/20 px-3 py-1.5 text-sm text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <ul id="mobile-nav" className="space-y-1 border-t border-white/10 bg-obsidian px-4 py-3 lg:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openJoin();
              }}
              className="mt-1 w-full rounded-full bg-accent px-5 py-2 text-sm font-semibold text-obsidian"
            >
              Join Our Team
            </button>
          </li>
        </ul>
      )}
    </header>
  );
}
