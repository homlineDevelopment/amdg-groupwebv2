/**
 * Internship page (/internships), blueprint section 4: "Follow the previously
 * established AMDG internship structure" with six departments.
 * Benefits and intro come from the blueprint's home-page internship section.
 * Web, App, Digital Marketing and Graphic Design details are carried over from
 * the earlier AMDG internship page; Photography & Videography and Software
 * Development details are DRAFT copy: review before publishing.
 */

export interface Department {
  id: string;
  name: string;
  summary: string;
  learn: string[];
  eligibility: string;
  skills: string[];
  /** Flashcard image (set in the admin panel). */
  image?: string;
}

export const internshipPage = {
  hero: {
    eyebrow: "Internship Opportunities",
    title: "Learn. Develop. Create. Grow.",
    intro: "Start your professional journey with AMDG MEDIA & TECHNOLOGIES.",
    body: "We offer internship opportunities for students and freshers interested in creative media, graphic design, website development, mobile app development and other technology-related fields.",
  },
  benefitsHeading: "Why intern with us",
  benefits: [
    "Practical project experience",
    "Professional guidance",
    "Collaborative working environment",
    "Opportunity to work on real projects",
    "Internship certificates subject to successful completion",
  ],
  mode: "Remote, On-site or Hybrid, subject to availability",
  duration: "Shared when the programme opens; tell us your availability",
  steps: ["Submit", "Confirmation", "Team review", "Shortlisted / Not Selected", "Interview or next step", "Final decision"],
  terms: [
    "Submitting an application does not guarantee selection.",
    "Internship certificates are subject to successful completion.",
    "Any stipend, fees or placement terms are shared only once they are confirmed for that programme.",
    "We use your details only to review your application and contact you about it.",
  ],
  modes: ["Remote", "On-site", "Hybrid"],
};

export const departments: Department[] = [
  {
    id: "graphic-design",
    name: "Graphic Design & Creative Media",
    summary: "Support live AMDG MEDIA projects: social graphics, branding, layouts and print files.",
    learn: ["Design for social media and print", "Apply brand guidelines", "Prepare print-ready files", "Present and revise work with feedback"],
    eligibility: "Students of any stream with a design portfolio (school or personal work is fine).",
    skills: ["Photoshop, Illustrator, Figma or Canva", "A sense of layout and typography", "A few samples of your work"],
  },
  {
    id: "photography-videography",
    name: "Photography & Videography",
    summary: "Assist on shoots and edits for brands, events and AMDG MEDIA content.",
    learn: ["Camera, lighting and composition basics", "Assist on product, event and promo shoots", "Edit photos and short videos", "Plan shots from a creative brief"],
    eligibility: "Students of any stream with an interest in photography or video.",
    skills: ["Basic camera or phone photography", "Lightroom, Premiere Pro or similar (helpful)", "A few samples of your work (helpful)"],
  },
  {
    id: "website-development",
    name: "Website Development",
    summary: "Work on real websites with the AMDG TECHNOLOGIES team: layouts, components, forms and deployment.",
    learn: ["Build responsive pages with HTML, CSS and JavaScript", "Work with a modern framework such as React or Next.js", "Use Git and deploy a live site", "Follow a real client brief"],
    eligibility: "MCA and BCA students; other computer science students are welcome to apply.",
    skills: ["HTML, CSS, JavaScript", "Basics of React (helpful)", "Git (helpful)"],
  },
  {
    id: "mobile-app-development",
    name: "Mobile App Development",
    summary: "Help prototype and build mobile and cross-platform app features, from screens to APIs.",
    learn: ["Design and build app screens", "Connect an app to APIs and data", "Test on real devices", "Prepare a release build"],
    eligibility: "MCA and BCA students; other computer science students are welcome to apply.",
    skills: ["Flutter or React Native (either)", "Programming basics", "APIs (helpful)"],
  },
  {
    id: "software-development",
    name: "Software Development",
    summary: "Contribute to business software, web applications and automation tools built by AMDG TECHNOLOGIES.",
    learn: ["Turn requirements into working features", "Work with databases and APIs", "Write, test and debug code in a team", "Use Git and code reviews"],
    eligibility: "MCA, BCA and other computer science or IT students.",
    skills: ["One programming language (e.g. JavaScript, Python, Java)", "Database basics (helpful)", "Git (helpful)"],
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    summary: "Plan content, run social media campaigns and learn to read the numbers behind them.",
    learn: ["Plan a content calendar", "Write captions and run a campaign", "Read insights and write a short report", "Basics of SEO"],
    eligibility: "Students of any stream with an interest in marketing and social media.",
    skills: ["Good written communication", "Familiarity with Instagram, Facebook or LinkedIn", "Canva or similar (helpful)"],
  },
];
