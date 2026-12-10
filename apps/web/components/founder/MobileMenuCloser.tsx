"use client";

// Keeps the <details>-based mobile drawer behaving like a native app menu:
// - closes it (and its nested product accordion) whenever the route changes,
//   so a link tap never leaves the menu open over the next page;
// - closes it on Escape.
// The drawer itself is pure HTML (<details>), so it still works without JS.

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function MobileMenuCloser() {
  const pathname = usePathname();

  useEffect(() => {
    const open = document.querySelectorAll("details.mobile-menu-details[open]");
    open.forEach((node) => node.removeAttribute("open"));
  }, [pathname]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      document
        .querySelectorAll("details.mobile-menu-details[open]")
        .forEach((node) => node.removeAttribute("open"));
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}
