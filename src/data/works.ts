/**
 * ORIGINAL CONTENT for Our Works, kept for reference (and its types). /works
 * reads projects from content/site.json (src/lib/content.ts). Add and edit
 * projects in /admin/portfolio.
 *
 * Only real, completed projects belong here. The three AMDG TECHNOLOGIES
 * websites (titles, summaries, tech, live links and screenshots) are carried
 * over from the earlier AMDG website.
 */

/** A division slug (e.g. "technologies"); "" when a project has no division. */
export type WorkDivision = string;

export interface Work {
  id: string;
  title: string;
  division: WorkDivision;
  type: string;
  summary: string;
  tags: string[];
  /** Main image (first of `images`). */
  image: string;
  liveUrl?: string;
  description?: string;
  images?: string[];
  videos?: string[];
  links?: Array<{ label: string; url: string }>;
}

export const workDivisions: Array<{ slug: WorkDivision; label: string; name: string }> = [
  { slug: "media-designs", label: "Media & Designs", name: "AMDG MEDIA & DESIGNS" },
  { slug: "technologies", label: "Technologies", name: "AMDG TECHNOLOGIES" },
  { slug: "digital-marketing", label: "Digital Marketing", name: "AMDG DIGITAL MARKETING" },
];

export const works: Work[] = [
  {
    id: "pope-john-paul",
    title: "Pope John Paul II Institute",
    division: "technologies",
    type: "Institutional website",
    summary: "A modern institutional website built to showcase academic programmes, counselling services and institutional information.",
    tags: ["Next.js", "Tailwind CSS"],
    image: "/works/tech/pope-john-paul-institute-shot.webp",
    liveUrl: "https://www.popejohnpaulinstitute.com/",
  },
  {
    id: "gsrt-kerala",
    title: "GSRT Kerala",
    division: "technologies",
    type: "Non-profit website",
    summary: "A website developed for a non-profit organization.",
    tags: ["Next.js", "Tailwind CSS", "Google Drive API"],
    image: "/works/tech/gsrt-kerala-shot.webp",
    liveUrl: "https://www.gsrtckerala.org/",
  },
  {
    id: "zelenz",
    title: "Zelenz",
    division: "technologies",
    type: "Business website",
    summary: "Modern corporate business website engineered with responsive architecture and clean interface design for a client.",
    tags: ["Next.js", "Tailwind CSS"],
    image: "/works/tech/zelenz-shot.webp",
    liveUrl: "https://www.zelenz.in/",
  },
];
