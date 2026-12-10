/**
 * AMDG Group seed content. Used in two places:
 *  1. `prisma/seed.ts` writes it to the database on first setup.
 *  2. `src/lib/site-data.ts` serves it as a fallback when no database is configured,
 *     so the public site still renders during local development.
 * After seeding, the admin panel is the source of truth.
 */
import type { ItemGroup, SectionKey, SettingsDTO } from "../lib/types";

export interface SeedSection {
  key: SectionKey;
  label: string;
  eyebrow: string;
  heading: string;
  body: string;
  image: string;
  extra: Record<string, string>;
}

export interface SeedItem {
  group: ItemGroup;
  title: string;
  description: string;
  meta: string;
}

/** Array order is the default page order. */
export const seedSections: SeedSection[] = [
  {
    key: "hero",
    label: "Hero",
    eyebrow: "",
    heading: "Building Ideas & Creating Opportunities.",
    body: "Turning creativity into meaningful solutions through innovation, technology, and collaboration.",
    image: "/images/hero-bg.svg",
    extra: {
      badge: "GROUP OF COMPANIES · SINCE 2013",
      primaryLabel: "Explore Services →",
      primaryHref: "#services",
      secondaryLabel: "Join Our Team",
    },
  },
  {
    key: "about",
    label: "About AMDG Group",
    eyebrow: "About AMDG Group",
    heading: "Ideas That Inspire. Innovation That Creates Impact.",
    body: "AMDG Group is a growing organisation dedicated to fostering innovation, encouraging creativity, and delivering meaningful solutions. Since 2013, our journey has been shaped by a commitment to excellence, collaboration, and creating opportunities for individuals, businesses, and communities.\n\nWe bring together creative thinkers, problem solvers, and emerging talent to transform ideas into reality.",
    image: "",
    extra: {},
  },
  {
    key: "story",
    label: "Our Story",
    eyebrow: "Our Story",
    heading: "A Journey of Ideas, Growth, and Opportunities.",
    body: "AMDG Group began on April 13, 2013, with a simple idea and a vision to create something meaningful. Initially it was named IJ Group, and for expansion purposes it was restructured as AMDG Group.\n\nWhat started as a small initiative gradually evolved into a wider journey of entrepreneurship, creativity, and digital innovation.",
    image: "",
    extra: {},
  },
  {
    key: "mission",
    label: "Mission, Vision & Values",
    eyebrow: "Mission, Vision & Values",
    heading: "What Drives Us Every Day",
    body: "",
    image: "",
    extra: {
      mission:
        "To empower creativity, foster innovation, and deliver transformative solutions that drive meaningful progress. We are committed to building lasting partnerships, embracing challenges as opportunities, and creating value for our clients, communities, and stakeholders.",
      vision:
        "To inspire and empower individuals and organisations to reach their fullest potential by turning challenges into opportunities and creativity into success.",
    },
  },
  {
    key: "why",
    label: "Why AMDG Group?",
    eyebrow: "Why AMDG Group?",
    heading: "More Than a Group. A Commitment to Progress.",
    body: "AMDG Group is built on the belief that every idea has the potential to create meaningful change.",
    image: "",
    extra: {},
  },
  {
    key: "services",
    label: "Services & Ventures",
    eyebrow: "Our Services & Ventures",
    heading: "Discover What We Do",
    body: "Our active ventures, with more added as AMDG Group expands.",
    image: "",
    extra: {},
  },
  {
    key: "founder",
    label: "Meet Our Founder",
    eyebrow: "Meet Our Founder",
    heading: "The Person Behind the Vision",
    body: "",
    image: "",
    extra: {},
  },
  {
    key: "objectives",
    label: "Our Objectives",
    eyebrow: "Our Objectives",
    heading: "What We Strive For",
    body: "",
    image: "",
    extra: {},
  },
  {
    key: "ethics",
    label: "Code of Ethics",
    eyebrow: "Our Code of Ethics",
    heading: "Building Trust Through Responsible Business.",
    body: "AMDG Group upholds integrity, professionalism, and social responsibility in every endeavour. Our code of ethics guides how we work, how we treat others, and how we create value.",
    image: "",
    extra: {},
  },
  {
    key: "internships",
    label: "Internships & Opportunities",
    eyebrow: "Internships & Opportunities",
    heading: "Learn. Create. Grow With AMDG Group.",
    body: "Join a growing organisation where students and emerging professionals can develop practical skills, contribute to real projects, and explore their potential.",
    image: "",
    extra: {},
  },
  {
    key: "team",
    label: "Our Team",
    eyebrow: "Our Team",
    heading: "The People Behind Our Progress.",
    body: "",
    image: "",
    extra: {},
  },
  {
    key: "cta",
    label: "Bottom Call To Action",
    eyebrow: "",
    heading: "LET'S CREATE SOMETHING MEANINGFUL",
    body: "Have an Idea? Connect with us now.",
    image: "",
    extra: { buttonLabel: "Connect With Us Now →" },
  },
  {
    key: "contact",
    label: "Contact Us",
    eyebrow: "Contact Us",
    heading: "Tell Us About Your Idea",
    body: "Send an enquiry and the AMDG Group team will get back to you.",
    image: "",
    extra: {},
  },
];

export const seedItems: SeedItem[] = [
  // Story milestones (interactive timeline)
  {
    group: "milestone",
    meta: "April 13, 2013",
    title: "AMDG Group begins as IJ Group",
    description: "Founded with a simple idea and a vision to create something meaningful.",
  },
  {
    group: "milestone",
    meta: "Restructure",
    title: "Restructured as AMDG Group",
    description: "IJ Group was restructured into AMDG Group to support expansion.",
  },
  {
    group: "milestone",
    meta: "Growth",
    title: "Expanding across digital media, technology and services",
    description:
      "Through continuous learning and new opportunities, our activities grew into digital media, technology, online services, and community-focused initiatives.",
  },
  {
    group: "milestone",
    meta: "Today",
    title: "Building new ventures",
    description: "AMDG Group continues to develop new ventures and create opportunities for the next generation.",
  },
  // Core values
  { group: "value", meta: "", title: "Integrity", description: "Upholding honesty, fairness, and accountability." },
  { group: "value", meta: "", title: "Innovation", description: "Pioneering creative solutions to complex problems." },
  { group: "value", meta: "", title: "Collaboration", description: "Working together to create lasting value." },
  { group: "value", meta: "", title: "Excellence", description: "Maintaining quality and professionalism." },
  { group: "value", meta: "", title: "Social Responsibility", description: "Creating positive impact through our work." },
  // Why AMDG Group
  { group: "why", meta: "", title: "Creative thinking and innovative solutions.", description: "" },
  { group: "why", meta: "", title: "A commitment to quality and professional service.", description: "" },
  { group: "why", meta: "", title: "Strong partnerships built on trust and collaboration.", description: "" },
  { group: "why", meta: "", title: "Opportunities for learning, development, and leadership.", description: "" },
  { group: "why", meta: "", title: "A focus on social responsibility and sustainable growth.", description: "" },
  // Objectives
  { group: "objective", meta: "", title: "Foster Innovation", description: "Encourage creative thinking and new solutions." },
  { group: "objective", meta: "", title: "Deliver Excellence", description: "Maintain quality, professionalism, and efficiency." },
  { group: "objective", meta: "", title: "Build Strong Partnerships", description: "Develop lasting relationships with clients and communities." },
  { group: "objective", meta: "", title: "Empower Growth", description: "Support learning, development, and leadership." },
  { group: "objective", meta: "", title: "Create Impact", description: "Make a positive difference in the industries and communities we serve." },
  // Code of ethics
  { group: "ethic", meta: "", title: "Integrity & Transparency", description: "" },
  { group: "ethic", meta: "", title: "Commitment to Excellence", description: "" },
  { group: "ethic", meta: "", title: "Respect & Inclusivity", description: "" },
  { group: "ethic", meta: "", title: "Social Responsibility", description: "" },
  { group: "ethic", meta: "", title: "Confidentiality & Trust", description: "" },
  { group: "ethic", meta: "", title: "Sustainability & Ethical Practices", description: "" },
];

export const seedVentures = [
  {
    slug: "amdg-media",
    name: "AMDG MEDIA",
    tagline: "Creative & Digital Solutions",
    description:
      "Creative, digital, and business solutions: branding, graphic design, website development, digital marketing, media production, and digital services.",
    image: "/images/venture-media.svg",
    websiteUrl: "https://www.media.amdggroup.in",
  },
  {
    slug: "homline-digi-connect",
    name: "HOMline DiGi Connect",
    tagline: "Digital Services & Inclusion",
    description:
      "A digital service and inclusion platform connecting individuals with accessible online assistance, digital services, and community-focused opportunities.",
    image: "/images/venture-homline.svg",
    websiteUrl: "https://www.homline.in",
  },
];

export const seedFounder = {
  name: "Ajin Shibu",
  designation: "Founder & Chairman",
  message:
    "Welcome to AMDG Group, where creativity meets purpose and innovation drives progress.\n\nOur journey is built on trust, collaboration, and a commitment to innovation. Together, we strive to transform challenges into opportunities, empower creativity, and craft solutions that shape a brighter future.",
  image: "",
};

export const seedPopUp = {
  enabled: true,
  image: "",
  title: "Welcome to AMDG Group",
  description: "Explore our ventures and see what we are building next.",
  linkLabel: "Explore Services",
  linkUrl: "#services",
};

export const seedSettings: SettingsDTO = {
  email: "groupamdg.india@gmail.com",
  phone: "+91 85905 27277",
  address: "Kerala, India",
  facebookUrl: "",
  instagramUrl: "https://www.instagram.com/amdg_media.official/",
  linkedinUrl: "https://www.linkedin.com/company/amdg-group-pvt-ltd/",
  twitterUrl: "",
  youtubeUrl: "",
  enquiryTypes: "General enquiry\nServices & ventures\nInternship\nPartnership",
  tagline: "Creating Tomorrow, Today",
  scripture: "Commit to the Lord whatever you do, and he will establish your plans.|Proverbs 16:3",
  udyamNumber: "UDYAM-KL-08-0112237",
};

/**
 * Internship postings. Only entries with status "OPEN" appear on the site.
 * The draft below is a template: edit it and change status to "OPEN" to publish.
 * Set `deadline` as "YYYY-MM-DD" (optional).
 */
export const seedInternships: Array<{
  title: string;
  department: string;
  description: string;
  responsibilities: string;
  skills: string;
  eligibility: string;
  duration: string;
  mode: string;
  deadline?: string;
  status: "DRAFT" | "OPEN" | "CLOSED";
  extraQuestions: string;
}> = [
  {
    title: "Sample internship (edit and publish)",
    department: "Creative & Digital",
    description: "Replace this draft with a real posting, then set its status to OPEN.",
    responsibilities: "Describe day-to-day responsibilities here.",
    skills: "List required skills here.",
    eligibility: "Describe eligibility here.",
    duration: "3 months",
    mode: "Remote",
    status: "DRAFT",
    extraQuestions: "",
  },
];

/** Team members shown in "Our Team", in this order. Add `image` as a path under /public. */
export const seedTeam: Array<{ name: string; designation: string; description: string; image: string }> = [];
