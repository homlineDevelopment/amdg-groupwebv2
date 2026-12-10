/** /sitemap.xml: public pages plus one entry per published service division. */
import type { MetadataRoute } from "next";
import { getPublicDivisions } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const pages = ["", "/about", "/works", "/internships", "/contact", "/privacy", "/terms"];
  const divisions = await getPublicDivisions();
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...divisions.map((d) => ({ url: `${base}/services/${d.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
