/**
 * Shape of content/site.json: everything the admin panel edits.
 * Array order = display order on the website.
 */

export interface ServiceItem {
  id: string;
  name: string;
  summary: string;
  description: string;
  /** "What's included" points. */
  features: string[];
  image: string;
  /** "Enquiry For" option preselected when someone enquires. */
  enquiryType: string;
  published: boolean;
}

export interface DivisionItem {
  id: string;
  slug: string;
  name: string;
  navLabel: string;
  pillars: string[];
  tagline: string;
  /** Homepage flashcard text. */
  summary: string;
  /** Division page intro paragraphs. */
  intro: string[];
  closing: string;
  /** Division image (homepage flashcard and division page). Optional; older content has none. */
  image?: string;
  published: boolean;
  services: ServiceItem[];
}

export interface ProjectItem {
  id: string;
  /** Division slug, or "" for none. */
  division: string;
  title: string;
  projectType: string;
  summary: string;
  description: string;
  tags: string[];
  images: string[];
  /** Video links (e.g. YouTube) or uploaded video URLs. */
  videos: string[];
  liveUrl: string;
  links: Array<{ label: string; url: string }>;
  published: boolean;
}

export interface DepartmentItem {
  id: string;
  slug: string;
  name: string;
  summary: string;
  learn: string[];
  eligibility: string;
  skills: string[];
  /** Flashcard image. Optional; older content has none. */
  image?: string;
  published: boolean;
}

/** Pop-up card on the public site that invites visitors to send an enquiry. Off until an admin enables it. */
export interface EnquiryPopup {
  enabled: boolean;
  title: string;
  message: string;
  buttonLabel: string;
}

/**
 * A staff member. Only name, designation and photo appear on the website ("Our Team");
 * the personal details are kept for admins only.
 */
export interface StaffItem {
  id: string;
  name: string;
  designation: string;
  /** Photo. Optional. */
  image: string;
  address: string;
  /** YYYY-MM-DD, or empty. */
  dateOfBirth: string;
  phone: string;
  email: string;
  published: boolean;
}

export interface SiteContent {
  divisions: DivisionItem[];
  projects: ProjectItem[];
  departments: DepartmentItem[];
  /** Staff details; older content has none. */
  staff: StaffItem[];
  enquiryPopup: EnquiryPopup;
}

export const ENQUIRY_OPTIONS = [
  "Media & Designs",
  "Web Development",
  "App Development",
  "Software Development",
  "Digital Marketing",
  "Promotions & Advertising",
  "Internship",
  "Other Enquiries",
];
