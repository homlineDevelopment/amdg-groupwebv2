/**
 * Contact Us page (/contact), blueprint section 5: contact information,
 * AMDG Headquarters address, email and phone numbers, social links, the
 * enquiry form (same fields as the homepage) and an optional map.
 * Email and the WhatsApp number come from `brand` in "@/data/home"; the second
 * phone number is the one listed on the earlier AMDG website: confirm it.
 */
import { brand, footer } from "@/data/home";

export const contactPage = {
  hero: {
    eyebrow: "Contact Us",
    title: "Let's build something together.",
    intro: "Have a project or business idea? Let's discuss it. Reach us by phone, WhatsApp or email, or send an enquiry below.",
  },
  email: brand.email,
  phones: [brand.phone, "+91 62822 68453"],
  whatsapp: brand.whatsapp,
  address: footer.address,
  /** Google Maps search for the headquarters (no API key needed). */
  mapQuery: "Kuliramutty, Koodaranji, Kozhikode, Kerala 673604",
};
