/**
 * ORIGINAL CONTENT for the divisions and services, kept for reference. The live
 * site reads content/site.json (src/lib/content.ts), which was generated from
 * this file. Edit live content in /admin instead.
 *
 * Division names, focus words, taglines, intros and service names come from
 * the Dec 10 blueprint. Each service's summary and "includes" points are
 * DRAFT copy written for the site: review and edit them before publishing.
 * `enquiry` preselects the "Enquiry For" dropdown (one of contact.enquiryOptions).
 */

export interface DivisionService {
  name: string;
  summary: string;
  includes: string[];
  enquiry: string;
  /** Longer description (set in the admin panel). */
  description?: string;
  /** Image URL (uploaded in the admin panel). */
  image?: string;
}

export interface Division {
  slug: string;
  name: string;
  pillars: string[];
  tagline: string;
  intro: string[];
  closing?: string;
  /** Image URL (uploaded in the admin panel). */
  image?: string;
  services: DivisionService[];
}

export const divisions: Division[] = [
  {
    slug: "media-designs",
    name: "AMDG MEDIA & DESIGNS",
    pillars: ["Creative", "Media", "Design", "Production"],
    tagline: "Turning ideas into powerful visual identities and creative experiences.",
    intro: [
      "AMDG MEDIA is the creative and media services division of AMDG Group, established to deliver professional creative solutions and help businesses build strong visual identities and meaningful digital communication.",
      "We combine creative thinking, design expertise and modern media practices to develop engaging content and branding solutions.",
    ],
    closing:
      "Through AMDG MEDIA, we aim to support businesses, institutions, entrepreneurs and individuals in presenting their ideas professionally.",
    services: [
      {
        name: "Graphic Design & Brand Identity",
        summary: "A consistent look for your brand across print, digital and social media.",
        includes: ["Brand colours and typography", "Brand guidelines", "Social media and marketing creatives", "Stationery and templates"],
        enquiry: "Media & Designs",
      },
      {
        name: "Logo & Corporate Identity",
        summary: "A memorable logo and identity system that represents who you are.",
        includes: ["Logo concepts and refinement", "Logo variations for every use", "Business cards and letterheads", "Final files in all formats"],
        enquiry: "Media & Designs",
      },
      {
        name: "Photography & Videography",
        summary: "Professional photos and video for products, people, places and events.",
        includes: ["Product and commercial shoots", "Corporate and portrait photography", "Event coverage", "Promotional video shoots"],
        enquiry: "Media & Designs",
      },
      {
        name: "Video Editing & Animation",
        summary: "Polished edits and motion graphics that tell your story clearly.",
        includes: ["Promo and social media video edits", "Motion graphics and titles", "2D animation and explainers", "Colour correction and sound"],
        enquiry: "Media & Designs",
      },
      {
        name: "Printing & Publishing",
        summary: "Print-ready design and production for everything you put on paper.",
        includes: ["Brochures, flyers and posters", "Magazines and booklets", "Banners and signage", "Print coordination"],
        enquiry: "Media & Designs",
      },
      {
        name: "Creative Content Production",
        summary: "Content planned and produced to engage your audience on every channel.",
        includes: ["Content concepts and scripts", "Social media content creation", "Reels and short-form video", "Copywriting"],
        enquiry: "Media & Designs",
      },
      {
        name: "Advertising Design",
        summary: "Eye-catching ad creatives for print, outdoor and digital campaigns.",
        includes: ["Print and newspaper ads", "Hoardings and outdoor creatives", "Digital and social ad designs", "Campaign key visuals"],
        enquiry: "Promotions & Advertising",
      },
      {
        name: "UI/UX & Web Interface Design",
        summary: "Clean, easy-to-use interfaces for websites and apps.",
        includes: ["User flows and wireframes", "Website and app UI design", "Clickable prototypes", "Design handover to developers"],
        enquiry: "Media & Designs",
      },
      {
        name: "Corporate Profiles & Presentations",
        summary: "Professional company profiles and decks that make a strong impression.",
        includes: ["Company profile design", "Pitch and business presentations", "Annual reports", "Proposal templates"],
        enquiry: "Media & Designs",
      },
      {
        name: "Event Branding & Creative Production",
        summary: "A complete visual identity and creative support for your event.",
        includes: ["Event theme and branding", "Stage backdrops and banners", "Invitations and passes", "Event photo and video coverage"],
        enquiry: "Media & Designs",
      },
    ],
  },
  {
    slug: "technologies",
    name: "AMDG TECHNOLOGIES",
    pillars: ["Technology", "Software", "Innovation", "Development"],
    tagline: "Building digital solutions that empower businesses and transform possibilities.",
    intro: [
      "AMDG TECHNOLOGIES is the technology-focused division of AMDG Group, dedicated to developing modern digital solutions, software systems and technology-driven services.",
      "Our objective is to simplify business operations, improve digital accessibility and help organizations embrace technological advancement.",
    ],
    closing: "Technology should not just solve problems; it should create new possibilities.",
    services: [
      {
        name: "Website Design & Development",
        summary: "Fast, responsive websites that work on every phone, tablet and computer.",
        includes: ["Business and institutional websites", "Responsive, mobile-first design", "SEO-ready structure", "Hosting, domain and updates"],
        enquiry: "Web Development",
      },
      {
        name: "Mobile App Development",
        summary: "Android and iOS apps built around your users and your business.",
        includes: ["Android and iOS apps", "Cross-platform development", "App store publishing", "Maintenance and updates"],
        enquiry: "App Development",
      },
      {
        name: "Custom Software Development",
        summary: "Software built for the way your organization actually works.",
        includes: ["Requirement analysis", "Business and management systems", "Billing, inventory and CRM tools", "Training and support"],
        enquiry: "Software Development",
      },
      {
        name: "SaaS & Cloud Solutions",
        summary: "Scalable cloud platforms and subscription software.",
        includes: ["SaaS product development", "Cloud hosting and deployment", "Multi-user and role-based access", "Backups and scaling"],
        enquiry: "Software Development",
      },
      {
        name: "Web Applications & Portals",
        summary: "Online portals and web apps for customers, staff and members.",
        includes: ["Customer and member portals", "Booking and registration systems", "Admin dashboards", "Secure logins"],
        enquiry: "Web Development",
      },
      {
        name: "AI & Automation Solutions",
        summary: "AI tools and automation that save time and reduce manual work.",
        includes: ["Chatbots and AI assistants", "Workflow automation", "Document and data processing", "AI integration into existing systems"],
        enquiry: "Software Development",
      },
      {
        name: "IT Infrastructure & Support",
        summary: "Reliable IT setup and support to keep your business running.",
        includes: ["Network and system setup", "Hardware and software installation", "Maintenance and troubleshooting", "On-call support"],
        enquiry: "Other Enquiries",
      },
      {
        name: "Cybersecurity Solutions",
        summary: "Protection for your systems, data and online presence.",
        includes: ["Security assessments", "Website and server hardening", "Data protection and backups", "Security awareness guidance"],
        enquiry: "Software Development",
      },
      {
        name: "Database Management",
        summary: "Well-organized, secure and fast databases for your applications.",
        includes: ["Database design", "Migration and clean-up", "Performance tuning", "Backup and recovery"],
        enquiry: "Software Development",
      },
      {
        name: "API & System Integrations",
        summary: "Connect your apps, payment gateways and third-party services.",
        includes: ["Custom API development", "Payment gateway integration", "Third-party service integration", "Data sync between systems"],
        enquiry: "Software Development",
      },
      {
        name: "Digital Transformation",
        summary: "Move your processes from paper and spreadsheets to digital systems.",
        includes: ["Process review", "Digitization roadmap", "System implementation", "Staff onboarding"],
        enquiry: "Software Development",
      },
      {
        name: "Technology Consulting",
        summary: "Practical advice on choosing and planning the right technology.",
        includes: ["Technology assessment", "Solution planning", "Vendor and tool selection", "Project guidance"],
        enquiry: "Other Enquiries",
      },
    ],
  },
  {
    slug: "digital-marketing",
    name: "AMDG DIGITAL MARKETING",
    pillars: ["Marketing", "Advertising", "Communication", "Growth"],
    tagline: "Connecting brands with audiences through meaningful digital experiences.",
    intro: [
      "Helping businesses reach their audience through digital advertising, social media and strategic marketing.",
    ],
    services: [
      {
        name: "Social Media Management",
        summary: "Consistent, engaging social media pages managed for you.",
        includes: ["Content calendar", "Post design and captions", "Page management", "Monthly reports"],
        enquiry: "Digital Marketing",
      },
      {
        name: "Digital Advertising Campaigns",
        summary: "Paid campaigns that put your business in front of the right people.",
        includes: ["Campaign strategy", "Ad creatives and copy", "Audience targeting", "Budget and performance tracking"],
        enquiry: "Promotions & Advertising",
      },
      {
        name: "Search Engine Optimization (SEO)",
        summary: "Help customers find you on Google without paying for every click.",
        includes: ["Website SEO audit", "Keyword research", "On-page optimization", "Google Business Profile setup"],
        enquiry: "Digital Marketing",
      },
      {
        name: "Search Engine Marketing (SEM)",
        summary: "Google Ads campaigns that bring ready-to-act visitors.",
        includes: ["Google Ads setup", "Keyword and bid planning", "Ad copy", "Conversion tracking"],
        enquiry: "Digital Marketing",
      },
      {
        name: "Social Media Advertising",
        summary: "Targeted ads on Facebook, Instagram and other platforms.",
        includes: ["Facebook and Instagram ads", "Audience targeting", "Creative testing", "Lead and sales campaigns"],
        enquiry: "Promotions & Advertising",
      },
      {
        name: "Content Marketing & Branding",
        summary: "Content that builds trust and a recognizable brand voice.",
        includes: ["Brand messaging", "Blogs and articles", "Video and visual content", "Content strategy"],
        enquiry: "Digital Marketing",
      },
      {
        name: "Email & WhatsApp Marketing",
        summary: "Direct campaigns that keep your customers informed and coming back.",
        includes: ["Email newsletters", "WhatsApp broadcast campaigns", "Contact list management", "Campaign reports"],
        enquiry: "Digital Marketing",
      },
      {
        name: "Influencer Marketing",
        summary: "Reach new audiences through creators they already follow.",
        includes: ["Influencer identification", "Campaign planning", "Collaboration management", "Result tracking"],
        enquiry: "Promotions & Advertising",
      },
      {
        name: "Lead Generation",
        summary: "Campaigns and landing pages designed to bring you enquiries.",
        includes: ["Lead campaigns", "Landing pages and forms", "Lead tracking", "Follow-up automation"],
        enquiry: "Digital Marketing",
      },
      {
        name: "Online Reputation Management",
        summary: "Build and protect how people see your business online.",
        includes: ["Review monitoring", "Response management", "Review generation", "Brand mention tracking"],
        enquiry: "Digital Marketing",
      },
      {
        name: "Marketing Strategy & Consultancy",
        summary: "A clear marketing plan built around your goals and budget.",
        includes: ["Market and competitor review", "Marketing plan", "Channel and budget planning", "Ongoing consultation"],
        enquiry: "Digital Marketing",
      },
      {
        name: "Analytics & Performance Marketing",
        summary: "Measure what works and spend where it brings results.",
        includes: ["Analytics setup", "Conversion tracking", "Performance dashboards", "Optimization reports"],
        enquiry: "Digital Marketing",
      },
    ],
  },
];

export function getDivision(slug: string): Division | undefined {
  return divisions.find((d) => d.slug === slug);
}
