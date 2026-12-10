"use client";
/** Admin sidebar links with the current page highlighted (desktop) and a collapsible menu (phones). */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export interface NavItem {
  href: string;
  label: string;
  badge?: number;
}

function Links({ items, onNavigate }: { items: NavItem[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className="space-y-0.5">
      {items.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition ${
                active ? "bg-accent text-charcoal" : "text-white/75 hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.label}
              {item.badge ? (
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${active ? "bg-charcoal/20" : "bg-accent text-charcoal"}`}>{item.badge}</span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SideNav({ groups }: { groups: Array<{ title: string; items: NavItem[] }> }) {
  return (
    <nav aria-label="Admin" className="space-y-6">
      {groups.map((g) => (
        <div key={g.title}>
          <p className="mb-2 px-3 text-[0.65rem] font-bold tracking-[0.2em] text-white/35 uppercase">{g.title}</p>
          <Links items={g.items} />
        </div>
      ))}
    </nav>
  );
}

export function MobileNav({ groups }: { groups: Array<{ title: string; items: NavItem[] }> }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="admin-mobile-nav"
        onClick={() => setOpen((o) => !o)}
        className="rounded-md border border-white/20 px-3 py-1.5 text-sm"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <div id="admin-mobile-nav" className="absolute inset-x-0 top-full z-50 max-h-[80vh] overflow-y-auto border-b border-white/10 bg-[#161616] p-4 shadow-2xl">
          {groups.map((g) => (
            <div key={g.title} className="mb-4">
              <p className="mb-2 px-3 text-[0.65rem] font-bold tracking-[0.2em] text-white/35 uppercase">{g.title}</p>
              <Links items={g.items} onNavigate={() => setOpen(false)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
