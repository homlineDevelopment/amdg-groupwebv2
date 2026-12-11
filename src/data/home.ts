/**
 * Homepage copy for AMDG MEDIA & TECHNOLOGIES, taken from the
 * "Website Structure & Development Blueprint" (updated Dec 10).
 * Edit text here; the home components only render it.
 */

export const brand = {
  name: "AMDG MEDIA & TECHNOLOGIES",
  tagline: "Creating Creativity",
  poweredBy: "Powered By AMDG Group",
  footerTagline: "Creative. Technology. Growth.",
  logo: "/images/amdg-mark.webp",
  email: "groupamdg.india@gmail.com",
  phone: "+91 85905 27277",
  /**
   * WhatsApp numbers in international format, digits only.
   * Internship enquiries go ONLY to `internshipWhatsapp`; every other enquiry
   * and WhatsApp chat link goes to `whatsapp`.
   */
  whatsapp: "916282268453",
  whatsappDisplay: "+91 62822 68453",
  internshipWhatsapp: "918590527277",
};

export const navLinks: Array<{ label: string; href: string; children?: Array<{ label: string; href: string }> }> = [
  { label: "Home", href: "/#top" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/#services",
    children: [
      { label: "Media & Designs", href: "/services/media-designs" },
      { label: "Technologies", href: "/services/technologies" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
    ],
  },
  { label: "Our Works", href: "/works" },
  { label: "Internships", href: "/internships" },
  { label: "Contact Us", href: "/contact" },
];

export const hero = {
  lead: "Build Your Business With",
  phrases: ["Websites", "Cyber Security", "AI Automation", "Digital Marketing", "Social Media Advertising"],
  body: "We combine creativity, technology and strategic marketing to help businesses build their identity, strengthen their digital presence and grow.",
  primary: { label: "Explore Our Services", href: "#services" },
  secondary: { label: "Contact Us", href: "#contact" },
};

export const about = {
  eyebrow: "About Us",
  heading: "Ideas. Creativity. Technology. Growth.",
  paragraphs: [
    "AMDG MEDIA & TECHNOLOGIES is a multi-disciplinary service organization operating under AMDG Group of Companies. We bring together creative media, advanced technology and digital marketing solutions to help individuals, startups, institutions and businesses transform their ideas into opportunities.",
    "With our journey beginning in 2013, we continue to expand our capabilities through innovation, creativity and technology.",
  ],
  button: { label: "Discover More About Us", href: "/about" },
};

export const services = [
  {
    id: "service-media",
    slug: "media-designs",
    number: "01",
    name: "AMDG MEDIA & DESIGNS",
    pillars: ["Creative", "Media", "Design", "Production"],
    description:
      "Creative design, branding, photography, videography and digital content production for businesses and organizations.",
    offerings: [
      "Graphic Design & Brand Identity",
      "Logo & Corporate Identity",
      "Photography & Videography",
      "Video Editing & Animation",
      "Printing & Publishing",
      "Creative Content Production",
      "Advertising Design",
      "UI/UX & Web Interface Design",
      "Corporate Profiles & Presentations",
      "Event Branding & Creative Production",
    ],
  },
  {
    id: "service-technologies",
    slug: "technologies",
    number: "02",
    name: "AMDG TECHNOLOGIES",
    pillars: ["Technology", "Software", "Innovation", "Development"],
    description: "Building websites, mobile applications, software, AI solutions and advanced digital systems.",
    offerings: [
      "Website Design & Development",
      "Mobile App Development",
      "Custom Software Development",
      "SaaS & Cloud Solutions",
      "Web Applications & Portals",
      "AI & Automation Solutions",
      "IT Infrastructure & Support",
      "Cybersecurity Solutions",
      "Database Management",
      "API & System Integrations",
      "Digital Transformation",
      "Technology Consulting",
    ],
  },
  {
    id: "service-marketing",
    slug: "digital-marketing",
    number: "03",
    name: "AMDG DIGITAL MARKETING",
    pillars: ["Marketing", "Advertising", "Communication", "Growth"],
    description:
      "Helping businesses reach their audience through digital advertising, social media and strategic marketing.",
    offerings: [
      "Social Media Management",
      "Digital Advertising Campaigns",
      "Search Engine Optimization (SEO)",
      "Search Engine Marketing (SEM)",
      "Social Media Advertising",
      "Content Marketing & Branding",
      "Email & WhatsApp Marketing",
      "Influencer Marketing",
      "Lead Generation",
      "Online Reputation Management",
      "Marketing Strategy & Consultancy",
      "Analytics & Performance Marketing",
    ],
  },
];

export const internships = {
  eyebrow: "Internship Opportunities",
  heading: "Learn. Develop. Create. Grow.",
  intro: "Start your professional journey with AMDG MEDIA & TECHNOLOGIES.",
  body: "We offer internship opportunities for students and freshers interested in creative media, graphic design, website development, mobile app development and other technology-related fields.",
  benefits: [
    "Practical project experience",
    "Professional guidance",
    "Collaborative working environment",
    "Opportunity to work on real projects",
    "Internship certificates subject to successful completion",
  ],
  /** Photo for each benefit flashcard (keyed by the benefit text; sources in public/images/benefits/SOURCES.md). */
  benefitImages: {
    "Practical project experience": "/images/benefits/practical-project-experience.webp",
    "Professional guidance": "/images/benefits/professional-guidance.webp",
    "Collaborative working environment": "/images/benefits/collaborative-working-environment.webp",
    "Opportunity to work on real projects": "/images/benefits/opportunity-to-work-on.webp",
    "Internship certificates subject to successful completion": "/images/benefits/internship-certificates-subject-to.webp",
  } as Record<string, string>,
};

export const contact = {
  eyebrow: "Get In Touch",
  heading: "Have a project or business idea? Let's discuss it.",
  enquiryOptions: [
    "Media & Designs",
    "Web Development",
    "App Development",
    "Software Development",
    "Digital Marketing",
    "Promotions & Advertising",
    "Internship",
    "Other Enquiries",
  ],
};

export const footer = {
  services: [
    { label: "Media & Designs", href: "/services/media-designs" },
    { label: "Technologies", href: "/services/technologies" },
    { label: "Digital Marketing", href: "/services/digital-marketing" },
    { label: "Internships", href: "/internships" },
  ],
  usefulLinks: [
    { label: "AMDG Group", href: "https://amdggroup.in" },
    { label: "HOMline DiGi Connect", href: "https://homline.in" },
    { label: "Ente Bank", href: "https://entebank.amdggroup.in" },
    // Link to be confirmed before publishing (per blueprint).
    { label: "Buy & Sell Portal – coming soon", href: "" },
  ],
  website: { label: "amdggroup.in", href: "https://amdggroup.in" },
  address: ["AMDG Headquarters", "Kuliramutty (PO), Koodaranji – 673604", "Calicut, Kerala, India"],
  registration: [
    "AMDG Media & Technologies",
    "Powered By AMDG Group of Companies",
    "Udyam Registration No.: UDYAM-KL-08-0112237",
  ],
  /** Fill in real profile URLs; entries with an empty href are hidden. */
  social: [
    { label: "Facebook", href: "" },
    { label: "Instagram", href: "https://www.instagram.com/amdg_media.official/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/amdg-group-pvt-ltd/" },
    { label: "YouTube", href: "" },
    { label: "WhatsApp", href: "https://wa.me/916282268453" },
  ],
  copyright: "© 2026 AMDG MEDIA & TECHNOLOGIES. All Rights Reserved.",
};
