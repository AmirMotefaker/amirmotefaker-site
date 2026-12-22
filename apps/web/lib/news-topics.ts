/**
 * lib/news-topics.ts — v27 (2026-12-22): canonical topic-hub engine.
 *
 * Owner request: 13 dedicated news categories (IT, AI, networking, security,
 * marketing, sales, entrepreneurship, business development, consulting,
 * management, digital marketing, SEO, GEO) each with its own page and deep
 * internal links. The legacy corpus stores ~100 different WordPress
 * categories; this layer maps every post onto the canonical 13 topics.
 *
 * Matching model (all computed once at module load, build-time only):
 *   categorySlugs hit  -> +2
 *   strong keyword hit -> +2 (one hit is enough)
 *   weak keyword hit   -> +1 (two hits needed)
 * A post joins a topic hub when its score >= 2; posts keep up to 4 topics.
 *
 * Static-export safe: the news index is an inlined ES import (no runtime fs),
 * exactly like lib/news.ts.
 */
import rawIndex from "@/content/news/generated/index.json";
import type { NewsIndexItem } from "@/lib/news";
import { newsTopics, getTopicBySlug, type NewsTopic } from "@/content/news-topics";

export { newsTopics, getTopicBySlug };
export type { NewsTopic };

export const TOPIC_PAGE_SIZE = 12;

const TOPIC_THRESHOLD = 2;
const MAX_TOPICS_PER_POST = 4;

function escapeRe(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Lowercase + ZWNJ-normalized haystack: title, excerpt, category/tag names+slugs. */
function haystackOf(post: NewsIndexItem): string {
  const parts: string[] = [
    post.title || "",
    post.titleEn || "",
    post.excerpt || "",
    post.excerptEn || "",
  ];
  for (const c of post.categories || []) parts.push(c.name || "", c.slug || "");
  for (const t of post.tags || []) parts.push(t.name || "", t.slug || "");
  return parts
    .join(" ")
    .toLowerCase()
    .replace(/\u200C/g, " ") // Persian ZWNJ compounds split into searchable words
    .replace(/\s+/g, " ")
    .trim();
}

type Matcher = { word: RegExp; phrase: string };

/** multi-word / hyphenated terms match as substrings, single words on
 *  Unicode word boundaries so "ai" never matches inside "email" etc. */
function matcherOf(keyword: string): Matcher | null {
  const kw = String(keyword || "")
    .trim()
    .toLowerCase()
    .replace(/\u200C/g, " ")
    .replace(/\s+/g, " ");
  if (!kw) return null;
  if (kw.includes(" ") || kw.includes("-")) return { word: new RegExp(escapeRe(kw), "i"), phrase: kw };
  return {
    word: new RegExp(`(?<![\\p{L}\\p{N}\\u200C])${escapeRe(kw)}(?![\\p{L}\\p{N}\\u200C])`, "iu"),
    phrase: kw,
  };
}

type PreparedTopic = {
  topic: NewsTopic;
  catSlugs: Set<string>;
  strong: Matcher[];
  weak: Matcher[];
};

const preparedTopics: PreparedTopic[] = newsTopics.map((topic) => ({
  topic,
  catSlugs: new Set(topic.categorySlugs.map((s) => s.replace(/\u200C/g, "-"))),
  strong: topic.strong.map(matcherOf).filter((m): m is Matcher => m !== null),
  weak: topic.weak.map(matcherOf).filter((m): m is Matcher => m !== null),
}));

type PreparedPost = {
  post: NewsIndexItem;
  haystack: string;
  catSlugs: Set<string>;
  scores: Map<string, number>; // topic slug -> score
  topics: NewsTopic[]; // ordered, thresholded
};

let prepared: PreparedPost[] | null = null;
let preparedBySlug: Map<string, PreparedPost> | null = null;

function getPrepared(): PreparedPost[] {
  if (prepared && preparedBySlug) return prepared;
  prepared = (rawIndex as NewsIndexItem[]).map((post) => {
    const haystack = haystackOf(post);
    const catSlugs = new Set<string>();
    for (const c of post.categories || []) {
      catSlugs.add(String(c.slug || "").replace(/\u200C/g, "-"));
      catSlugs.add(String(c.slug || ""));
    }
    const scores = new Map<string, number>();
    for (const t of preparedTopics) {
      let score = 0;
      if ([...t.catSlugs].some((s) => catSlugs.has(s))) score += 2;
      for (const m of t.strong) if (m.word.test(haystack)) score += 2;
      for (const m of t.weak) if (m.word.test(haystack)) score += 1;
      if (score > 0) scores.set(t.topic.slug, score);
    }
    const topics = preparedTopics
      .filter((t) => (scores.get(t.topic.slug) ?? 0) >= TOPIC_THRESHOLD)
      .sort(
        (a, b) =>
          (scores.get(b.topic.slug) ?? 0) - (scores.get(a.topic.slug) ?? 0),
      )
      .slice(0, MAX_TOPICS_PER_POST)
      .map((t) => t.topic);
    return { post, haystack, catSlugs, scores, topics };
  });
  preparedBySlug = new Map(prepared.map((p) => [p.post.slug, p]));
  return prepared;
}

/* --------------------------------------------------------------- public API */

/** Canonical topics of a post (up to 4, best score first). */
export function topicsForPost(post: Pick<NewsIndexItem, "slug">): NewsTopic[] {
  getPrepared();
  const entry = preparedBySlug?.get(post.slug);
  return entry ? entry.topics : [];
}

/** All posts belonging to a topic hub (score >= 2), newest first. */
export function getTopicPosts(slug: string): NewsIndexItem[] {
  return getPrepared()
    .filter((p) => p.topics.some((t) => t.slug === slug))
    .map((p) => p.post);
}

export function getTopicPostCount(slug: string): number {
  return getPrepared().filter((p) => p.topics.some((t) => t.slug === slug)).length;
}

/** Paginated view of a topic hub (1-based, clamped like getNewsPage). */
export function getTopicPage(slug: string, page: number) {
  const posts = getTopicPosts(slug);
  const totalPages = Math.max(1, Math.ceil(posts.length / TOPIC_PAGE_SIZE));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * TOPIC_PAGE_SIZE;
  return {
    posts: posts.slice(start, start + TOPIC_PAGE_SIZE),
    page: current,
    totalPages,
    total: posts.length,
  };
}

/** Topic slugs + counts, biggest hubs first (for clouds and stats). */
export function getTopicCounts(): { topic: NewsTopic; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of getPrepared()) for (const t of p.topics) counts.set(t.slug, (counts.get(t.slug) ?? 0) + 1);
  return newsTopics
    .map((topic) => ({ topic, count: counts.get(topic.slug) ?? 0 }))
    .sort((a, b) => b.count - a.count);
}

export function topicUrl(locale: "fa" | "en", slug: string) {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";
  return `${base}/${locale}/news/topics/${slug}`;
}

/** Canonical topics for arbitrary text (notes, products, clusters). */
export function topicsForText(text: string, limit = 3): NewsTopic[] {
  const haystack = String(text || "")
    .toLowerCase()
    .replace(/\u200C/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!haystack) return [];
  return preparedTopics
    .map(({ topic, strong, weak }) => {
      let score = 0;
      for (const m of strong) if (m.word.test(haystack)) score += 2;
      for (const m of weak) if (m.word.test(haystack)) score += 1;
      return { topic, score };
    })
    .filter((entry) => entry.score >= TOPIC_THRESHOLD)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.topic);
}
