"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function NavigationProgress() {
  const pathname = usePathname();
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) {
        return;
      }
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
        return;
      }
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }
      try {
        const nextUrl = new URL(href, window.location.origin);
        if (nextUrl.origin === window.location.origin && nextUrl.pathname !== pathname) {
          setPendingPath(nextUrl.pathname);
          window.setTimeout(() => setPendingPath(null), 2500);
        }
      } catch {
        // ignore invalid hrefs
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname]);

  const active = Boolean(pendingPath && pendingPath !== pathname);
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] overflow-hidden bg-transparent"
    >
      <div className="h-full w-2/3 animate-pulse bg-gradient-to-r from-[#4c7c29] via-[#c89b3c] to-[#e0b455] shadow-[0_0_12px_rgba(200,155,60,0.8)]" />
    </div>
  );
}
