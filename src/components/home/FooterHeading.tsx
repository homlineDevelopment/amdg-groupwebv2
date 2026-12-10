/** Footer section heading: orange dot + orange uppercase title. */
import type { ReactNode } from "react";

export default function FooterHeading({ children, center = false, className = "flex" }: { children: ReactNode; center?: boolean; className?: string }) {
  return (
    <span className={`${className} items-center gap-2 text-sm font-bold tracking-[0.18em] text-accent uppercase ${center ? "max-sm:justify-center" : ""}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}
