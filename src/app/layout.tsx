/**
 * Root layout: global CSS and default metadata only. The public site chrome
 * (header, footer, modals) lives in app/(site)/layout.tsx and the admin panel
 * has its own layout in app/admin. Uses a system font stack (no font fetch).
 */
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "AMDG MEDIA & TECHNOLOGIES | Creating Creativity",
  description:
    "AMDG MEDIA & TECHNOLOGIES, powered by AMDG Group, combines creative media, technology and digital marketing to help businesses build their identity, strengthen their digital presence and grow.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col bg-charcoal text-white">{children}</body>
    </html>
  );
}
