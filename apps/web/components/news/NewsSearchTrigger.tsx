"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type SearchItem = {
  slug: string;
  title: string;
  titleEn: string | null;
  excerpt: string;
  excerptEn: string | null;
  date: string;
  minutes: number;
  cats: string[];
  daily: boolean;
};

const labels = {
  fa: {
    trigger: "جستجو در آرشیو…",
    placeholder: "عنوان، کلیدواژه یا موضوع…",
    close: "بستن",
    empty: "نتیجه‌ای پیدا نشد.",
    hint: "برای بستن ESC را بزنید",
    daily: "خبر روز",
    minutes: "دقیقه",
  },
  en: {
    trigger: "Search the archive…",
    placeholder: "Title, keyword or topic…",
    close: "Close",
    empty: "No results found.",
    hint: "Press ESC to close",
    daily: "Daily pick",
    minutes: "min",
  },
} as const;

function score(item: SearchItem, query: string) {
  const q = query.toLocaleLowerCase();
  const title = item.title.toLocaleLowerCase();
  const titleEn = (item.titleEn || "").toLocaleLowerCase();
  const excerpt = item.excerpt.toLocaleLowerCase();
  let s = 0;
  if (title === q || titleEn === q) s += 10;
  if (title.includes(q)) s += 6;
  if (titleEn.includes(q)) s += 6;
  if (excerpt.includes(q)) s += 2;
  for (const cat of item.cats) if (cat.toLocaleLowerCase().includes(q)) s += 3;
  return s;
}

export default function NewsSearchTrigger({ locale }: { locale: "fa" | "en" }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchItem[] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const l = labels[locale];

  function openDialog() {
    setOpen(true);
    if (!items) {
      fetch(`/${locale}/news/search-index.json`)
        .then((response) => response.json())
        .then((data: SearchItem[]) => setItems(data))
        .catch(() => setItems([]));
    }
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const normalized = query.trim().toLocaleLowerCase();
  const results = !items
    ? []
    : normalized.length < 2
      ? items.slice(0, 8)
      : items
          .map((item) => ({ item, s: score(item, normalized) }))
          .filter((entry) => entry.s > 0)
          .sort((a, b) => b.s - a.s || new Date(b.item.date).getTime() - new Date(a.item.date).getTime())
          .slice(0, 12)
          .map((entry) => entry.item);

  return (
    <>
      <button type="button" className="news-search-trigger" onClick={openDialog}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span>{l.trigger}</span>
        <kbd>/</kbd>
      </button>

      {/* v22 (owner 2026-12-20): the dialog is PORTALED to <body>.
          Root cause of the unreadable, overlapping search results: the
          overlay (z-index 90) used to live inside the hero section, but
          globals.css gives every section/.wrap position:relative + z-index:2,
          so the news-list sections BELOW the hero painted OVER the dialog
          (same z-index, later DOM order wins) — the dialog text and the
          article cards collided on screen. A body-level portal puts the
          overlay in the root stacking context where z-index:90 cleanly
          covers the whole page. */}
      {open && typeof document !== "undefined"
        ? createPortal(
            <div className="news-search-overlay" role="dialog" aria-modal="true" aria-label={l.trigger} onClick={() => setOpen(false)}>
              <div className="news-search-panel" onClick={(event) => event.stopPropagation()}>
                <div className="news-search-bar">
                  <input
                    ref={inputRef}
                    type="search"
                    value={query}
                    placeholder={l.placeholder}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  <button type="button" onClick={() => setOpen(false)} aria-label={l.close}>
                    ✕
                  </button>
                </div>
                <div className="news-search-results">
                  {!items ? (
                    <p className="news-search-state">…</p>
                  ) : results.length === 0 ? (
                    <p className="news-search-state">{normalized.length < 2 ? "" : l.empty}</p>
                  ) : (
                    results.map((item) => (
                      <Link key={item.slug} href={`/${locale}/news/${item.slug}`} className="news-search-item" onClick={() => setOpen(false)}>
                        <span className="news-search-item-meta">
                          {new Date(item.date).toLocaleDateString(locale === "fa" ? "fa-IR-u-ca-persian" : "en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                          <i>
                            {new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US").format(item.minutes)} {l.minutes}
                          </i>
                          {item.daily ? <b className="news-search-daily">{l.daily}</b> : null}
                        </span>
                        <strong>{locale === "en" && item.titleEn ? item.titleEn : item.title}</strong>
                        <small>{(locale === "en" && item.excerptEn) || item.excerpt}</small>
                      </Link>
                    ))
                  )}
                </div>
                <p className="news-search-hint">{l.hint}</p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
