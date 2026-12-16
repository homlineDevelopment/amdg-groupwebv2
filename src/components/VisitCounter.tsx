"use client";
/**
 * Reports each homepage view to /api/visit. Sends nothing when the visitor has
 * Do Not Track switched on. Renders nothing.
 */
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function VisitCounter() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname !== "/" || navigator.doNotTrack === "1") return;
    fetch("/api/visit", { method: "POST", keepalive: true }).catch(() => {});
  }, [pathname]);
  return null;
}
