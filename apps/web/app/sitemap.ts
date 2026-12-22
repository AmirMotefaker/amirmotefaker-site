import type { MetadataRoute } from "next";
export const dynamic = "force-static";

import { finalPublicProductPortfolio } from "@/content/final-public-product-portfolio";
import { getNewsIndex } from "@/lib/news";
import { newsTopics, getTopicPostCount } from "@/lib/news-topics";
import { getDailyNotes } from "@/lib/daily-notes";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";
const locales = ["fa", "en"] as const;

function alternates(path: string) {
  return {
    languages: {
      "fa-IR": `${base}/fa${path}`,
      "en-US": `${base}/en${path}`,
      "x-default": `${base}/en${path}`,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [];
  const corePages = [
    ["", 1, "weekly"],
    ["/about", 0.95, "monthly"],
    ["/products", 0.95, "weekly"],
    ["/resume", 0.9, "monthly"],
    ["/thesis", 0.9, "monthly"],
    ["/notes", 0.85, "weekly"],
    ["/news", 0.9, "daily"],
    ["/contact", 0.65, "monthly"],
    ["/status", 0.3, "daily"],
    ["/privacy", 0.3, "yearly"],
    ["/terms", 0.3, "yearly"],
    ["/cookies", 0.3, "yearly"],
    ["/press", 0.5, "monthly"],
  ] as const;

  const posts = getNewsIndex();

  for (const locale of locales) {
    for (const [path, priority, changeFrequency] of corePages) {
      routes.push({
        url: `${base}/${locale}${path}`,
        changeFrequency,
        priority,
        alternates: alternates(path),
      });
    }

    for (const product of finalPublicProductPortfolio) {
      const path = `/products/${product.slug}`;
      routes.push({
        url: `${base}/${locale}${path}`,
        changeFrequency: "monthly",
        priority: 0.92,
        alternates: alternates(path),
      });
    }

    for (const post of posts) {
      const path = `/news/${post.slug}`;
      routes.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(post.modified || post.date),
        changeFrequency: post.origin === "daily" ? "weekly" : "monthly",
        priority: post.origin === "daily" ? 0.8 : 0.72,
        alternates: alternates(path),
      });
    }

    // Only page 1 of the archive is canonical for crawlers; deep pages are
    // reachable via on-page pagination and blocked from indexing.

    // v27: the 13 canonical news topic hubs (page 1 only, like the archive).
    for (const topic of newsTopics) {
      const path = `/news/topics/${topic.slug}`;
      routes.push({
        url: `${base}/${locale}${path}`,
        changeFrequency: "daily",
        priority: getTopicPostCount(topic.slug) >= 100 ? 0.88 : 0.82,
        alternates: alternates(path),
      });
    }
  }

  for (const note of getDailyNotes()) {
    const path = `/notes/${note.slug}`;
    for (const locale of locales) {
      routes.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(note.publishedAt),
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: alternates(path),
      });
    }
  }

  return routes;
}
