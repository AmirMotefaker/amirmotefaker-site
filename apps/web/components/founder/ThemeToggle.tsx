"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/content/founder-site";

type Theme = "light" | "dark";

const themeEvent = "am-theme-change";

function getThemeSnapshot(): Theme {
  if (typeof document === "undefined") return "dark";
  const current = document.documentElement.dataset.theme;
  return current === "light" || current === "dark" ? current : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

function subscribeToTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  window.addEventListener("storage", onStoreChange);
  window.addEventListener(themeEvent, onStoreChange);

  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(themeEvent, onStoreChange);
  };
}

/**
 * v23 (owner request 2026-12-20): the theme icons are real stroke SVGs
 * (sun / moon) instead of Unicode glyphs (☀/☾ rendered as platform
 * emoji). They match the header globe icon: fill:none, stroke:currentColor,
 * 1.7 stroke width, same 19px optical size, so both header actions are
 * EXACTLY the same size and strictly on one line.
 */
const SunIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="4.3" />
    <path d="M12 2.8v2.1M12 19.1v2.1M2.8 12h2.1M19.1 12h2.1M5.5 5.5l1.5 1.5M17 17l1.5 1.5M18.5 5.5L17 7M7 17l-1.5 1.5" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M20.2 13.6A8.3 8.3 0 0 1 10.4 3.8 8.3 8.3 0 1 0 20.2 13.6Z" />
    <path d="M14.8 3.4a.9.9 0 0 0-.9 1.1 6 6 0 0 1-4.4 7.4.9.9 0 0 0-.4 1.5 8.3 8.3 0 0 0 5.7-9.9" />
  </svg>
);

export default function ThemeToggle({ locale = "en" }: { locale?: Locale }) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  function updateTheme(next: Theme) {
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("am-theme", next);
    window.dispatchEvent(new Event(themeEvent));
  }

  const next = theme === "dark" ? "light" : "dark";
  const fa = locale === "fa";
  const label = theme === "dark" ? (fa ? "روشن" : "Light") : (fa ? "تیره" : "Dark");
  const ariaLabel = theme === "dark"
    ? (fa ? "تغییر به حالت روشن" : "Switch to light mode")
    : (fa ? "تغییر به حالت تیره" : "Switch to dark mode");

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => updateTheme(next)}
      aria-label={ariaLabel}
      title={label}
    >
      <span className="theme-toggle-icon" aria-hidden="true">{theme === "dark" ? <SunIcon /> : <MoonIcon />}</span>
      <span className="theme-toggle-label">{label}</span>
    </button>
  );
}
