/**
 * Homepage hero: low-opacity business image, WebGL node scene, headline, CTAs
 * and quick venture preview cards. Server component; the 3D scene and modal
 * button are client components.
 */
import Image from "next/image";
import Link from "next/link";
import ModalButton from "@/components/ModalButton";
import HeroBackground from "@/components/three/HeroBackground";
import type { SectionProps } from "@/lib/types";

export default function Hero({ section, data }: SectionProps) {
  const x = section.extra;
  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-obsidian">
      {/* CSS fallback glow: visible if WebGL is unavailable or motion is reduced */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(60%_50%_at_20%_20%,rgba(128,0,32,0.55),transparent),radial-gradient(45%_45%_at_85%_75%,rgba(245,158,11,0.18),transparent)]"
      />
      {section.image && (
        <Image src={section.image} alt="" fill priority unoptimized sizes="100vw" className="-z-10 object-cover opacity-[0.18]" />
      )}
      <div className="absolute inset-0 -z-10">
        <HeroBackground />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-obsidian to-transparent" />

      <div className="hero-parallax relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-48 pt-24 sm:px-6">
        {x.badge && (
          <p className="inline-flex w-fit items-center rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-accent">
            {x.badge}
          </p>
        )}
        <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl">{section.heading}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">{section.body}</p>
        <div className="mt-9 flex flex-wrap gap-4">
          {x.primaryLabel && (
            <Link
              href={x.primaryHref || "#services"}
              className="rounded-full bg-accent px-7 py-3.5 font-semibold text-obsidian shadow-lg shadow-accent/20 transition hover:scale-[1.03] hover:brightness-110"
            >
              {x.primaryLabel}
            </Link>
          )}
          {x.secondaryLabel && (
            <ModalButton
              action="join"
              className="rounded-full border border-white/30 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:border-accent hover:bg-accent/10 hover:text-accent"
            >
              {x.secondaryLabel}
            </ModalButton>
          )}
        </div>
      </div>

      {data.ventures.length > 0 && (
        <div className="absolute inset-x-0 bottom-0 z-10 mx-auto grid max-w-6xl gap-3 px-4 pb-6 sm:grid-cols-2 sm:px-6">
          {data.ventures.slice(0, 2).map((v) => (
            <Link
              key={v.slug}
              href={`/services/${v.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur-md transition hover:border-accent/50 hover:bg-white/10"
            >
              <span>
                <span className="block text-sm font-bold tracking-wide text-white">{v.name}</span>
                <span className="block text-sm text-white/60">{v.tagline}</span>
              </span>
              <span aria-hidden="true" className="text-accent transition group-hover:translate-x-1">
                →
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
