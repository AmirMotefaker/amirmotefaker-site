"use client";

/**
 * ReaderRating — v30 (owner request 2027-01-02): readers can rate articles
 * in both the technology-news and daily-notes sections.
 *
 * The site is a static export on Cloudflare Pages, so the rating is stored
 * per-article in the reader's own browser (localStorage) — honest by design:
 * no fake aggregates, no server, no cookies. The widget is hydration-safe
 * (renders neutral on the server, loads the stored value after mount).
 */

import { useEffect, useState } from "react";
import type { Locale } from "@/content/founder-site";
import styles from "./ReaderRating.module.css";

type Props = {
  kind: "news" | "note";
  slug: string;
  locale: Locale;
};

const LABELS = {
  fa: {
    title: "به این مطلب امتیاز بدهید",
    saved: "سپاس از شما! امتیازتان ثبت شد.",
    change: "برای تغییر، روی ستاره دیگری بزنید.",
    hint: "امتیاز شما فقط در مرورگر خودتان ذخیره می‌شود.",
    star: "ستاره",
  },
  en: {
    title: "Rate this article",
    saved: "Thanks! Your rating was saved.",
    change: "Tap another star to change it.",
    hint: "Your rating is stored only in your own browser.",
    star: "star",
  },
} as const;

export default function ReaderRating({ kind, slug, locale }: Props) {
  const fa = locale !== "en";
  const l = fa ? LABELS.fa : LABELS.en;
  const storageKey = `am-reader-rating:${kind}:${slug}`;

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [saved, setSaved] = useState(false);

  // Load the stored rating only on the client — keeps SSR markup identical.
  useEffect(() => {
    try {
      const stored = Number(window.localStorage.getItem(storageKey) || "0");
      if (stored >= 1 && stored <= 5) {
        setRating(stored);
        setSaved(true);
      }
    } catch {
      /* private mode / storage disabled — widget stays in view-only mode */
    }
  }, [storageKey]);

  const pick = (value: number) => {
    setRating(value);
    setSaved(true);
    try {
      window.localStorage.setItem(storageKey, String(value));
    } catch {
      /* ignore — rating simply will not persist */
    }
  };

  const shown = hover || rating;

  return (
    <section className={styles.box} aria-label={l.title} dir={fa ? "rtl" : "ltr"}>
      <span className={styles.label}>{l.title}</span>
      <div className={styles.stars} dir="ltr" role="radiogroup" aria-label={l.title} onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={rating === value}
            aria-label={`${l.star} ${value}/5`}
            className={value <= shown ? styles.starOn : styles.starOff}
            onMouseEnter={() => setHover(value)}
            onFocus={() => setHover(value)}
            onBlur={() => setHover(0)}
            onClick={() => pick(value)}
          >
            ★
          </button>
        ))}
      </div>
      <span className={saved ? styles.saved : styles.hint} aria-live="polite">
        {saved ? `${l.saved} ${l.change}` : l.hint}
      </span>
    </section>
  );
}
