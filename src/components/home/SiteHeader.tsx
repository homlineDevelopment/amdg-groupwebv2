"use client";
/**
 * Sticky header: AMDG MEDIA & TECHNOLOGIES logo (left), main navigation with a
 * Services sub-menu, and a Get In Touch button (right). Collapses to a menu on
 * small screens.
 */
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brand, navLinks } from "@/data/home";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-charcoal/85 backdrop-blur-lg">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
        <Link href="/#top" className="flex shrink-0 items-center gap-3" aria-label={`${brand.name} home`}>
          <Image src={brand.logo} alt="" width={52} height={32} priority className="h-8 w-auto" />
          <span className="text-[0.8rem] leading-tight font-extrabold tracking-[0.16em] text-white sm:text-sm">
            AMDG <span className="text-accent">MEDIA</span>
            <span className="block text-[0.62rem] font-semibold tracking-[0.28em] text-white/70 sm:text-[0.7rem]">
              &amp; TECHNOLOGIES
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <li key={l.label} className="group relative">
              <Link
                href={l.href}
                className="flex items-center gap-1 py-2 text-sm font-medium text-white/80 transition hover:text-accent"
                aria-haspopup={l.children ? "true" : undefined}
              >
                {l.label}
                {l.children && (
                  <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 transition group-hover:rotate-180 group-focus-within:rotate-180">
                    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                )}
              </Link>
              {l.children && (
                <ul className="invisible absolute top-full left-1/2 w-56 -translate-x-1/2 translate-y-2 rounded-xl border border-white/10 bg-card p-2 opacity-0 shadow-2xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {l.children.map((c) => (
                    <li key={c.label}>
                      <Link
                        href={c.href}
                        className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-accent"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:brightness-110 lg:inline-block"
        >
          Get In Touch
        </Link>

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
        <ul id="mobile-nav" className="space-y-1 border-t border-white/10 bg-charcoal px-4 py-3 lg:hidden">
          {navLinks.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                onClick={close}
                className="block rounded-md px-3 py-2 font-medium text-white/85 transition hover:bg-white/5 hover:text-accent"
              >
                {l.label}
              </Link>
              {l.children && (
                <ul className="ml-4 border-l border-white/10 pl-2">
                  {l.children.map((c) => (
                    <li key={c.label}>
                      <Link
                        href={c.href}
                        onClick={close}
                        className="block rounded-md px-3 py-1.5 text-sm text-white/65 hover:text-accent"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              onClick={close}
              className="mt-2 block rounded-full bg-accent px-5 py-2.5 text-center text-sm font-semibold text-charcoal"
            >
              Get In Touch
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
