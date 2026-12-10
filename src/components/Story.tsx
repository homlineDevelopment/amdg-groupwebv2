/** "Our Story": narrative copy plus the interactive milestone timeline. Server component. */
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import StoryTimeline from "@/components/StoryTimeline";
import type { SectionProps } from "@/lib/types";

export default function Story({ section, data }: SectionProps) {
  return (
    <section id="story" className="bg-charcoal py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading eyebrow={section.eyebrow} title={section.heading} />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-lg leading-relaxed text-white/70">
            {section.body.split("\n\n").map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <div className="mt-14">
          <StoryTimeline milestones={data.items.milestone} />
        </div>
      </div>
    </section>
  );
}
