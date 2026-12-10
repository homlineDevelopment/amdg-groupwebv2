/** "Internships & Opportunities": open postings with an Apply Now form. Server component. */
import ModalButton from "@/components/ModalButton";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { InternshipDTO, SectionProps } from "@/lib/types";

function formatDeadline(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Detail({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-widest text-accent">{label}</dt>
      <dd className="mt-1 whitespace-pre-line text-white/75">{value}</dd>
    </div>
  );
}

function InternshipCard({ item }: { item: InternshipDTO }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-charcoal p-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-white">{item.title}</h3>
          {item.department && <p className="mt-1 text-white/60">{item.department}</p>}
        </div>
        <ModalButton
          action="internship"
          title={item.title}
          extraQuestions={item.extraQuestions}
          className="rounded-full bg-accent px-6 py-2.5 font-semibold text-obsidian transition hover:brightness-110"
        >
          Apply Now
        </ModalButton>
      </div>
      <dl className="mt-6 grid gap-5 sm:grid-cols-2">
        <Detail label="Description" value={item.description} />
        <Detail label="Responsibilities" value={item.responsibilities} />
        <Detail label="Required skills" value={item.skills} />
        <Detail label="Eligibility" value={item.eligibility} />
        <Detail label="Duration & mode" value={[item.duration, item.mode].filter(Boolean).join(" · ")} />
        <Detail label="Application deadline" value={item.deadline ? formatDeadline(item.deadline) : ""} />
      </dl>
    </article>
  );
}

export default function Internships({ section, data }: SectionProps) {
  return (
    <section id="internships" className="bg-obsidian py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={section.eyebrow} title={section.heading} description={section.body} />
        </Reveal>
        {data.internships.length === 0 ? (
          <Reveal>
            <p className="mt-12 rounded-2xl border border-dashed border-white/15 p-10 text-center text-white/60">
              No internships are open right now. Check back soon, or{" "}
              <ModalButton action="join" className="font-semibold text-accent underline underline-offset-4">
                join our team
              </ModalButton>{" "}
              to be considered for future opportunities.
            </p>
          </Reveal>
        ) : (
          <ul className="mt-12 space-y-6">
            {data.internships.map((item) => (
              <li key={item.id}>
                <Reveal>
                  <InternshipCard item={item} />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
