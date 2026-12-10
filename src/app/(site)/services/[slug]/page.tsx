/**
 * /services/<slug>. For an AMDG MEDIA & TECHNOLOGIES division (from
 * content/site.json, managed in /admin) it renders the division page with a flashcard
 * per published service. Any other slug is an older venture page: image,
 * title, description, website link and an Enquiry button. All statically generated.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import DivisionPage from "@/components/home/DivisionPage";
import ModalButton from "@/components/ModalButton";
import { getPublicDivision, getPublicDivisions } from "@/lib/content";
import Reveal from "@/components/Reveal";
import { getVenture, siteData } from "@/lib/site-data";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const divisionSlugs = (await getPublicDivisions()).map((d) => d.slug);
  return [
    ...divisionSlugs.map((slug) => ({ slug })),
    ...siteData.ventures.filter((v) => v.active).map((v) => ({ slug: v.slug })),
  ];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const slug = (await params).slug;
  const division = await getPublicDivision(slug);
  if (division) {
    return {
      title: `${division.name} | AMDG MEDIA & TECHNOLOGIES`,
      description: `${division.tagline} ${division.services.map((s) => s.name).join(", ")}.`,
    };
  }
  const venture = getVenture(slug);
  if (!venture) return { title: "Service not found | AMDG Group" };
  return { title: `${venture.name} | AMDG Group`, description: venture.tagline };
}

/**
 * The URL param is read inside <Suspense> so client navigations can reuse one
 * prefetched shell (Partial Prefetching). Known divisions are still fully
 * prerendered via generateStaticParams, so direct visits get the full page.
 */
export default function ServicePage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<ServicePageFallback />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

function ServicePageFallback() {
  return (
    <div className="border-b border-white/10 bg-charcoal" aria-busy="true">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16">
        <p className="text-sm text-white/60">← All services</p>
        <div className="mt-8 h-4 w-72 max-w-full animate-pulse rounded bg-white/10" />
        <div className="mt-5 h-12 w-[32rem] max-w-full animate-pulse rounded bg-white/10" />
        <div className="mt-6 h-6 w-[40rem] max-w-full animate-pulse rounded bg-white/5" />
      </div>
    </div>
  );
}

async function ServiceContent({ params }: { params: Params }) {
  const slug = (await params).slug;
  // AMDG MEDIA & TECHNOLOGIES division pages take priority over the older venture pages.
  const division = await getPublicDivision(slug);
  if (division) return <DivisionPage division={division} />;

  const venture = getVenture(slug);
  if (!venture || !venture.active) notFound();

  return (
    <article className="bg-obsidian pb-24">
      <div className="relative isolate overflow-hidden border-b border-white/10 bg-charcoal">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_15%_20%,rgba(128,0,32,0.5),transparent)]"
        />
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6">
          <Link href="/#services" className="text-sm text-white/60 hover:text-white">
            ← All services
          </Link>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-accent">{venture.tagline}</p>
          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-6xl">{venture.name}</h1>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        {venture.image && (
          <Reveal variant="left">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
              <Image src={venture.image} alt={venture.name} fill priority unoptimized sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        )}
        <Reveal variant="right">
          <p className="text-lg leading-relaxed text-white/75">{venture.description}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            {venture.websiteUrl && (
              <a
                href={venture.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:border-accent hover:text-accent"
              >
                Visit website ↗
              </a>
            )}
            <ModalButton
              action="enquiry"
              ventureName={venture.name}
              className="rounded-full bg-accent px-6 py-3 font-semibold text-obsidian transition hover:brightness-110"
            >
              Enquire Now
            </ModalButton>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
