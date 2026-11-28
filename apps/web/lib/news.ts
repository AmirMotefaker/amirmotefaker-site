/**
 * lib/news.ts — canonical news data layer (Cloudflare Workers safe).
 *
 * Design rules
 * -------------
 * 1. The index is a static ES import — the bundler inlines it, so it is
 *    available on every runtime (Node, Vercel, Cloudflare Workers).
 *    NO runtime fs for list/feed/sitemap/llms surfaces.
 * 2. Full post bodies are read from the generated JSON corpus ONLY during
 *    build-time rendering of statically pre-rendered pages
 *    (dynamicParams = false), never at request time on Workers.
 */
import fs from "node:fs";
import path from "node:path";
import rawIndex from "@/content/news/generated/index.json";

export type NewsCategory = { id: number; name: string; slug: string };
export type NewsTag = { id: number; name: string; slug: string };

export type NewsIndexItem = {
  id: string;
  slug: string;
  title: string;
  titleEn: string | null;
  excerpt: string;
  excerptEn: string | null;
  date: string;
  modified: string;
  origin: "legacy" | "daily";
  sourceName: string | null;
  sourceUrl: string | null;
  categories: NewsCategory[];
  tags: NewsTag[];
  readingMinutes: number;
  rating?: number | null;
  ratingNote?: string | null;
  hasBody: boolean;
};

export type NewsPost = Omit<NewsIndexItem, "hasBody"> & {
  bodyHtml: string;
  bodyHtmlEn: string | null;
};

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";
const corpusDir = path.join(process.cwd(), "content", "news", "generated", "posts");

export const PAGE_SIZE = 12;

export function getNewsIndex(): NewsIndexItem[] {
  return rawIndex as NewsIndexItem[];
}

export function getNewsCount(): number {
  return rawIndex.length;
}

export function getLatestNews(limit: number): NewsIndexItem[] {
  return getNewsIndex().slice(0, limit);
}

export function getNewsBySlug(slug: string): NewsPost | null {
  const item = getNewsIndex().find((post) => post.slug === slug);
  if (!item) return null;
  try {
    const file = path.join(corpusDir, `${item.id}.json`);
    const full = JSON.parse(fs.readFileSync(file, "utf8"));
    return { ...item, bodyHtml: full.bodyHtml, bodyHtmlEn: full.bodyHtmlEn };
  } catch {
    return null;
  }
}

export function getNewsPage(page: number) {
  const posts = getNewsIndex();
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * PAGE_SIZE;
  return {
    posts: posts.slice(start, start + PAGE_SIZE),
    page: current,
    totalPages,
    total: posts.length,
  };
}

export function getRelatedNews(slug: string, limit = 4): NewsIndexItem[] {
  const item = getNewsIndex().find((post) => post.slug === slug);
  if (!item) return [];
  const catSlugs = new Set(item.categories.map((c) => c.slug));
  const tagSlugs = new Set(item.tags.map((t) => t.slug));
  return getNewsIndex()
    .filter((post) => post.slug !== slug)
    .map((post) => {
      let score = 0;
      for (const c of post.categories) if (catSlugs.has(c.slug)) score += 2;
      for (const t of post.tags) if (tagSlugs.has(t.slug)) score += 1;
      return { post, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || new Date(b.post.date).getTime() - new Date(a.post.date).getTime())
    .slice(0, limit)
    .map((entry) => entry.post);
}

export function getNewsCategories(): { category: NewsCategory; count: number }[] {
  const counts = new Map<string, { category: NewsCategory; count: number }>();
  for (const post of getNewsIndex()) {
    for (const category of post.categories) {
      const existing = counts.get(category.slug);
      if (existing) existing.count += 1;
      else counts.set(category.slug, { category, count: 1 });
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count);
}

export function newsUrl(locale: "fa" | "en", slug: string) {
  return `${base}/${locale}/news/${slug}`;
}

/** normalizeLegacySlug keeps compatibility with historical (encoded) URLs. */
export function normalizeLegacySlug(value: string) {
  let normalized = String(value || "");
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const decoded = decodeURIComponent(normalized);
      if (decoded === normalized) break;
      normalized = decoded;
    } catch {
      break;
    }
  }
  return normalized.normalize("NFC");
}
