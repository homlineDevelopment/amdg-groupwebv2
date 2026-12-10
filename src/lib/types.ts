/**
 * Plain, serialisable shapes shared by the database loader, the seed data, the
 * public components and the admin panel. Kept free of Prisma imports so client
 * components can use them.
 */

export type SectionKey =
  | "hero"
  | "about"
  | "story"
  | "mission"
  | "why"
  | "services"
  | "founder"
  | "objectives"
  | "ethics"
  | "internships"
  | "team"
  | "cta"
  | "contact";

export type ItemGroup = "milestone" | "value" | "why" | "objective" | "ethic";

export interface SectionDTO {
  id: string;
  key: SectionKey;
  label: string;
  eyebrow: string;
  heading: string;
  body: string;
  image: string;
  order: number;
  visible: boolean;
  extra: Record<string, string>;
}

export interface ItemDTO {
  id: string;
  group: ItemGroup;
  title: string;
  description: string;
  meta: string;
  image: string;
  order: number;
  visible: boolean;
}

export interface VentureDTO {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  websiteUrl: string;
  order: number;
  active: boolean;
}

export interface InternshipDTO {
  id: string;
  title: string;
  department: string;
  description: string;
  responsibilities: string;
  skills: string;
  eligibility: string;
  duration: string;
  mode: string;
  /** ISO date (YYYY-MM-DD) or empty string. */
  deadline: string;
  status: "DRAFT" | "OPEN" | "CLOSED";
  extraQuestions: string;
  order: number;
}

export interface TeamMemberDTO {
  id: string;
  name: string;
  designation: string;
  description: string;
  image: string;
  order: number;
  visible: boolean;
}

export interface FounderDTO {
  name: string;
  designation: string;
  message: string;
  image: string;
}

export interface PopUpDTO {
  enabled: boolean;
  image: string;
  title: string;
  description: string;
  linkLabel: string;
  linkUrl: string;
}

export interface SettingsDTO {
  email: string;
  phone: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  youtubeUrl: string;
  enquiryTypes: string;
  tagline: string;
  scripture: string;
  udyamNumber: string;
}

/** Props every homepage section component receives. */
export interface SectionProps {
  section: SectionDTO;
  data: SiteData;
}

/** Everything the public homepage needs, already filtered to public content. */
export interface SiteData {
  sections: SectionDTO[];
  items: Record<ItemGroup, ItemDTO[]>;
  ventures: VentureDTO[];
  internships: InternshipDTO[];
  team: TeamMemberDTO[];
  founder: FounderDTO;
  popup: PopUpDTO;
  settings: SettingsDTO;
}
