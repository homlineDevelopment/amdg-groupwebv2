/** Admin area root: never indexed by search engines; pages block on the server (no static shell). */
import type { Metadata } from "next";

export const instant = false;

export const metadata: Metadata = {
  title: { default: "Admin | AMDG MEDIA & TECHNOLOGIES", template: "%s | AMDG Admin" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-screen bg-[#121212] text-white">{children}</div>;
}
