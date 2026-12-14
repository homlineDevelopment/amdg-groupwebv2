/**
 * Signed-in admin shell: sidebar (role-aware), top bar with the signed-in user
 * and Sign out. The session is read inside <Suspense> (Cache Components).
 */
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { logout } from "@/app/admin/actions/auth";
import { MobileNav, SideNav, type NavItem } from "@/components/admin/AdminNav";
import { brand } from "@/data/home";
import { publishNote } from "@/lib/admin-data";
import { requireAdmin } from "@/lib/auth";
import { blobMode, githubMode } from "@/lib/store";

export const instant = false;

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-white/50" role="status">
          Loading admin panel…
        </div>
      }
    >
      <Shell>{children}</Shell>
    </Suspense>
  );
}

async function Shell({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin({ allowPasswordChange: true });

  const groups: Array<{ title: string; items: NavItem[] }> = admin.mustChangePassword
    ? [{ title: "Account", items: [{ href: "/admin/account", label: "My account" }] }]
    : [
        {
          title: "Overview",
          items: [
            { href: "/admin", label: "Dashboard" },
            { href: "/admin/visits", label: "Visitor counter" },
          ],
        },
        {
          title: "Website flashcards",
          items: [
            { href: "/admin/divisions", label: "Service divisions" },
            { href: "/admin/services", label: "Services" },
            { href: "/admin/portfolio", label: "Portfolio / Our Works" },
            { href: "/admin/internships", label: "Internship courses" },
          ],
        },
        {
          title: "About page",
          items: [{ href: "/admin/staff", label: "Staff details" }],
        },
        {
          title: "Website pop-up",
          items: [{ href: "/admin/enquiry-popup", label: "Enquiry pop-up" }],
        },
        {
          title: "Security",
          items: [
            ...(admin.role === "SUPER_ADMIN"
              ? [
                  { href: "/admin/users", label: "Admin users" },
                  { href: "/admin/activity", label: "Activity log" },
                ]
              : []),
            { href: "/admin/account", label: "My account" },
          ],
        },
      ];

  return (
    <div className="lg:grid lg:min-h-screen lg:grid-cols-[16rem_1fr]">
      <aside className="hidden border-r border-white/10 bg-[#161616] lg:block">
        <div className="sticky top-0 flex h-screen flex-col overflow-y-auto p-4">
          <Link href="/admin" className="mb-6 flex items-center gap-3 px-2 pt-2">
            <Image src={brand.logo} alt="" width={44} height={27} className="h-7 w-auto" />
            <span className="text-xs leading-tight font-extrabold tracking-[0.14em]">
              AMDG <span className="text-accent">MEDIA</span>
              <span className="block text-[0.6rem] tracking-[0.24em] text-white/55">ADMIN PANEL</span>
            </span>
          </Link>
          <SideNav groups={groups} />
          <a href="/" target="_blank" rel="noopener" className="mt-auto rounded-lg px-3 py-2 text-sm text-white/55 hover:text-white">
            View website ↗
          </a>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-white/10 bg-[#121212]/90 px-4 py-3 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <MobileNav groups={groups} />
            <Link href="/admin" className="flex items-center gap-2 lg:hidden">
              <Image src={brand.logo} alt="" width={36} height={22} className="h-6 w-auto" />
              <span className="text-xs font-extrabold tracking-[0.14em]">ADMIN</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold">{admin.name}</p>
              <p className="text-xs text-white/50">{admin.role === "SUPER_ADMIN" ? "Super Admin" : "Editor"}</p>
            </div>
            <form action={logout}>
              <button type="submit" className="rounded-lg border border-white/20 px-3 py-1.5 text-sm font-semibold hover:border-accent hover:text-accent">
                Sign out
              </button>
            </form>
          </div>
        </header>
        <p className={`border-b px-4 py-2 text-xs sm:px-8 ${githubMode || blobMode ? "border-white/10 bg-white/[0.03] text-white/60" : "border-accent/30 bg-accent/10 text-orange-100"}`}>{publishNote}</p>
        <main className="px-4 py-8 sm:px-8">{children}</main>
      </div>
    </div>
  );
}
