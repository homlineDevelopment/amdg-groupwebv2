/**
 * Reusable section heading (eyebrow, title, optional description) for the dark theme.
 */
interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export default function SectionHeading({ eyebrow, title, description, align = "center" }: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-white/65">{description}</p>}
      <div className={`mt-5 h-1 w-16 rounded-full bg-maroon ${align === "center" ? "mx-auto" : ""}`} />
    </div>
  );
}
