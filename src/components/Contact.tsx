/** Contact Us: contact details, social links and the enquiry form. */
import EnquiryForm from "@/components/forms/EnquiryForm";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { SectionProps } from "@/lib/types";

export default function Contact({ section, data }: SectionProps) {
  const s = data.settings;
  const socials = [
    { label: "Facebook", url: s.facebookUrl },
    { label: "Instagram", url: s.instagramUrl },
    { label: "LinkedIn", url: s.linkedinUrl },
    { label: "X", url: s.twitterUrl },
    { label: "YouTube", url: s.youtubeUrl },
  ].filter((x) => x.url);
  return (
    <section id="contact" className="bg-obsidian py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal variant="left">
          <SectionHeading align="left" eyebrow={section.eyebrow} title={section.heading} description={section.body} />
          <ul className="mt-8 space-y-3 text-white/75">
            {s.email && (
              <li>
                <span className="text-accent">Email: </span>
                <a className="hover:underline" href={`mailto:${s.email}`}>
                  {s.email}
                </a>
              </li>
            )}
            {s.phone && (
              <li>
                <span className="text-accent">Phone: </span>
                <a className="hover:underline" href={`tel:${s.phone.replace(/\s/g, "")}`}>
                  {s.phone}
                </a>
              </li>
            )}
            {s.address && (
              <li>
                <span className="text-accent">Address: </span>
                {s.address}
              </li>
            )}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-3">
              {socials.map((x) => (
                <li key={x.label}>
                  <a
                    href={x.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/80 hover:border-accent hover:text-accent"
                  >
                    {x.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Reveal>
        <Reveal variant="right">
          <div className="rounded-3xl border border-white/10 bg-charcoal p-6 sm:p-8">
            <EnquiryForm to={s.email} enquiryTypes={s.enquiryTypes} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
