"use client";
/**
 * Our Works gallery: division filter tabs (All / Media & Designs / Technologies /
 * Digital Marketing) above a sideways-scrolling rail of project flashcards.
 * Front: screenshot, title, type and tags. Back (tap / Details): summary,
 * Visit Website and Start a similar project. Divisions with no published
 * projects show an honest "portfolio coming soon" card instead.
 */
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import FlashRail from "@/components/home/FlashRail";
import type { Work, WorkDivision } from "@/data/works";

type DivisionInfo = { slug: WorkDivision; label: string; name: string };

type Filter = "all" | WorkDivision;

const face =
  "absolute inset-0 flex flex-col overflow-hidden rounded-2xl border bg-card [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

function WorkCard({ work, index, divisions }: { work: Work; index: number; divisions: DivisionInfo[] }) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();
  const division = divisions.find((d) => d.slug === work.division);
  const video = work.videos?.[0];

  return (
    <motion.div
      className="relative h-[27rem] [perspective:1200px]"
      animate={reduce ? undefined : { y: [0, -7, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * -1.5 }}
    >
      <motion.div
        className="relative h-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 14 }}
      >
        {/* Front */}
        <article
          aria-hidden={flipped}
          onClick={() => setFlipped(true)}
          className={`${face} group cursor-pointer border-white/10 transition-colors hover:border-accent/60`}
        >
          <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-white/10 bg-black">
            {work.image ? (
              <Image
                src={work.image}
                alt={`${work.title}`}
                fill
                sizes="(min-width: 640px) 26rem, 84vw"
                className="object-cover object-top transition duration-700 group-hover:scale-105"
                draggable={false}
              />
            ) : video ? (
              <video src={video} muted loop autoPlay playsInline className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(242,140,40,0.35),transparent_60%)] text-6xl font-black text-white/15">
                {work.title.slice(0, 2).toUpperCase()}
              </span>
            )}
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-y-1/4 left-0 w-1/2 -skew-x-12 bg-[linear-gradient(105deg,transparent,rgba(255,255,255,0.2)_45%,rgba(242,140,40,0.3)_50%,transparent_60%)]"
                initial={{ x: "-160%" }}
                animate={{ x: ["-160%", "330%"] }}
                transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 4.5, delay: 0.8 + index * 0.8 }}
              />
            )}
          </div>
          <div className="flex flex-1 flex-col p-6">
            <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">{division?.label}</p>
            <h3 className="mt-2 text-xl leading-snug font-extrabold text-white">{work.title}</h3>
            <p className="mt-1 text-sm text-white/55">{work.type}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {work.tags.map((t) => (
                <li key={t} className="rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-white/70">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between gap-3 pt-4">
              {work.liveUrl ? (
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={flipped ? -1 : 0}
                  onClick={(e) => e.stopPropagation()}
                  className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal transition hover:brightness-110"
                >
                  Visit Website ↗
                </a>
              ) : (
                <span />
              )}
              <button
                type="button"
                tabIndex={flipped ? -1 : 0}
                aria-expanded={flipped}
                onClick={(e) => {
                  e.stopPropagation();
                  setFlipped(true);
                }}
                className="text-sm font-semibold text-white/80 transition group-hover:text-accent"
              >
                Details →
              </button>
            </div>
          </div>
        </article>

        {/* Back */}
        <article aria-hidden={!flipped} className={`${face} border-accent/50 p-6 [transform:rotateY(180deg)]`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">{division?.name}</p>
              <h3 className="mt-2 text-xl leading-snug font-extrabold text-white">{work.title}</h3>
            </div>
            <button
              type="button"
              tabIndex={flipped ? 0 : -1}
              onClick={() => setFlipped(false)}
              aria-label="Flip card back"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-accent hover:text-accent"
            >
              ←
            </button>
          </div>
          <p className="mt-4 text-lg leading-relaxed text-white/75">{work.summary}</p>
          {work.description && <p className="mt-2 text-sm leading-relaxed text-white/65">{work.description}</p>}
          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex gap-2">
              <dt className="text-white/45">Type:</dt>
              <dd className="text-white/85">{work.type}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-white/45">Built with:</dt>
              <dd className="text-white/85">{work.tags.join(", ")}</dd>
            </div>
          </dl>
          {(video || (work.links && work.links.length > 0)) && (
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {video && (
                <li>
                  <a href={video} target="_blank" rel="noopener noreferrer" tabIndex={flipped ? 0 : -1} className="font-semibold text-accent hover:underline">
                    Watch video ↗
                  </a>
                </li>
              )}
              {work.links?.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" tabIndex={flipped ? 0 : -1} className="font-semibold text-accent hover:underline">
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-auto flex flex-wrap gap-3 pt-4">
            {work.liveUrl && (
              <a
                href={work.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={flipped ? 0 : -1}
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal hover:brightness-110"
              >
                Visit Website ↗
              </a>
            )}
            <Link
              href={work.division ? `/services/${work.division}` : "/contact"}
              tabIndex={flipped ? 0 : -1}
              className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:border-accent hover:text-accent"
            >
              Start a similar project
            </Link>
          </div>
        </article>
      </motion.div>
    </motion.div>
  );
}

function ComingSoonCard({ slug, label, name }: { slug: WorkDivision; label: string; name: string }) {
  return (
    <div className="flex h-[27rem] flex-col rounded-2xl border border-dashed border-white/20 bg-card/60 p-6">
      <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">{label}</p>
      <h3 className="mt-2 text-xl leading-snug font-extrabold text-white">{name}</h3>
      <p className="mt-4 flex-1 text-lg leading-relaxed text-white/65">
        Our {label.toLowerCase()} portfolio is being updated. New projects will appear here soon.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href={`/services/${slug}`} className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-charcoal hover:brightness-110">
          View Services
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:border-accent hover:text-accent"
        >
          Start a project
        </Link>
      </div>
    </div>
  );
}

export default function WorksGallery({ works, divisions: workDivisions }: { works: Work[]; divisions: DivisionInfo[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const tabs: Array<{ id: Filter; label: string; count: number }> = [
    { id: "all", label: "All", count: works.length },
    ...workDivisions.map((d) => ({ id: d.slug as Filter, label: d.label, count: works.filter((w) => w.division === d.slug).length })),
  ];

  const shownDivisions = workDivisions.filter((d) => filter === "all" || d.slug === filter);
  // Real projects first; "coming soon" cards for divisions without projects go last.
  const real = shownDivisions.flatMap((d) =>
    works.filter((w) => w.division === d.slug).map((w) => ({ key: w.id, node: <WorkCard work={w} index={works.indexOf(w)} divisions={workDivisions} /> })),
  );
  const soon = shownDivisions
    .filter((d) => !works.some((w) => w.division === d.slug))
    .map((d) => ({ key: `soon-${d.slug}`, node: <ComingSoonCard slug={d.slug} label={d.label} name={d.name} /> }));
  const cards = [...real, ...soon];

  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div role="tablist" aria-label="Filter works by division" className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={filter === t.id}
              onClick={() => setFilter(t.id)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                filter === t.id ? "border-accent bg-accent text-charcoal" : "border-white/20 text-white/80 hover:border-accent hover:text-accent"
              }`}
            >
              {t.label}
              <span className={`ml-2 text-xs ${filter === t.id ? "text-charcoal/70" : "text-white/40"}`}>{t.count}</span>
            </button>
          ))}
        </div>
      </div>
      {/* key remounts the rail so it starts at the first card after a filter change */}
      <div key={filter} className="mt-8">
        <FlashRail label="Our works" itemClassName="w-[84vw] sm:w-[26rem]">
          {cards.map((c) => (
            <div key={c.key}>{c.node}</div>
          ))}
        </FlashRail>
      </div>
    </div>
  );
}
