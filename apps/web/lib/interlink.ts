/**
 * lib/interlink.ts — v26 (2026-12-21): site-wide internal backlink engine.
 *
 * Owner request: every article must backlink to related topics across the
 * site (technology news, notes, products, thesis). This module is the single
 * build-time matcher that connects the four content types:
 *
 *   news  <-> notes
 *   news  ->  products        (via content/news-authority.ts, extended here)
 *   notes ->  products
 *   product pages -> news + notes
 *   thesis -> notes
 *   every article body -> in-body keyword links (products / thesis / sections)
 *
 * All scoring happens at build time on statically exported pages, so there
 * is no runtime cost on Cloudflare Workers.
 */
import { getNewsIndex, getRelatedNews, type NewsIndexItem } from "@/lib/news";
import { getDailyNotes, getRelatedDailyNotes, type DailyNote } from "@/lib/daily-notes";
import { productTopicClusters } from "@/content/seo-topic-clusters";
import { finalPublicProductPortfolio } from "@/content/final-public-product-portfolio";
import { newsTopics } from "@/content/news-topics";
import { getProductDisplayName } from "@/content/product-portfolio";
import type { Locale } from "@/content/founder-site";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

/* ------------------------------------------------------------------ */
/* 1. Shared keyword engine                                            */
/* ------------------------------------------------------------------ */

const STOPWORDS = new Set([
  // Persian
  "از", "به", "با", "در", "که", "این", "آن", "برای", "است", "و", "تا", "روی",
  "یک", "دو", "سه", "هم", "یا", "هر", "را", "های", "هایی", "می", "شود", "شده",
  "بود", "کنند", "کند", "ما", "شما", "او", "چه", "چیست", "مورد", "بین", "همه",
  "بیشتر", "دیگر", "نیز", "اما", "اگر", "پس", "چون", "وقتی", "کرد", "کردن",
  "دارد", "داشته", "دهد", "باید", "مث", "مثل", "طی", "طبق", "درباره", "طرف",
  "جای", "صورت", "دنیا", "امروز", "فردا", "سال", "ماه", "روز", "شب",
  // English
  "the", "and", "for", "with", "that", "this", "from", "into", "over", "after",
  "before", "about", "will", "would", "could", "should", "have", "has", "had",
  "are", "was", "were", "been", "being", "its", "it", "as", "at", "by", "on",
  "of", "to", "in", "is", "an", "or", "not", "no", "but", "so", "if", "then",
  "than", "more", "most", "some", "any", "all", "how", "what", "when", "why",
  "which", "who", "whom", "new", "news", "report", "reports", "said", "says",
]);

/** Lowercased, punctuation-stripped word list used for overlap scoring. */
function keywordsOf(text: string): Set<string> {
  const clean = String(text || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\u200C\s]+/gu, " ")
    .replace(/\u200C/g, " "); // ZWNJ splits Persian compounds into parts
  return new Set(
    clean
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !STOPWORDS.has(w) && !/^\d+$/.test(w)),
  );
}

function overlap(a: Set<string>, b: Set<string>): number {
  let hits = 0;
  for (const word of a) if (b.has(word)) hits += 1;
  return hits;
}

type NewsLike = Pick<NewsIndexItem, "title" | "titleEn" | "excerpt" | "excerptEn" | "tags" | "categories">;

function newsKeywords(post: NewsLike): Set<string> {
  return keywordsOf(
    [
      post.title,
      post.titleEn,
      post.excerpt,
      post.excerptEn,
      ...post.tags.map((t) => t.name),
      ...post.tags.map((t) => t.slug).map((s) => s.replace(/-/g, " ")),
      ...post.categories.map((c) => c.name),
      ...post.categories.map((c) => c.slug.replace(/-/g, " ")),
    ].join(" "),
  );
}

function noteKeywords(note: DailyNote): Set<string> {
  return keywordsOf(
    [
      note.titleFa, note.titleEn,
      note.excerptFa, note.excerptEn,
      note.categoryFa, note.categoryEn,
      ...note.tags,
    ].join(" "),
  );
}

/* ------------------------------------------------------------------ */
/* 2. News -> related notes                                            */
/* ------------------------------------------------------------------ */

export function getRelatedNotesForNews(post: NewsLike, limit = 3): DailyNote[] {
  const needle = newsKeywords(post);
  const scored = getDailyNotes()
    .map((note) => ({ note, score: overlap(needle, noteKeywords(note)) }))
    .sort((a, b) => b.score - a.score);
  const best = scored.filter((entry) => entry.score >= 2).slice(0, limit);
  if (best.length) return best.map((e) => e.note);
  // Fallback: notes sharing at least one topic word, else the newest notes.
  const any = scored.filter((entry) => entry.score >= 1).slice(0, limit);
  if (any.length) return any.map((e) => e.note);
  return getDailyNotes().slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* 3. Note -> related news                                             */
/* ------------------------------------------------------------------ */

export function getRelatedNewsForNote(note: DailyNote, limit = 3): NewsIndexItem[] {
  const needle = noteKeywords(note);
  const scored = getNewsIndex()
    .map((post) => ({ post, score: overlap(needle, newsKeywords(post)) }))
    .sort((a, b) => b.score - a.score || new Date(b.post.date).getTime() - new Date(a.post.date).getTime());
  const best = scored.filter((entry) => entry.score >= 2).slice(0, limit);
  if (best.length) return best.map((e) => e.post);
  const any = scored.filter((entry) => entry.score >= 1).slice(0, limit);
  if (any.length) return any.map((e) => e.post);
  return getNewsIndex().slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* 4. Note -> related products (extends news-authority keyword map)     */
/* ------------------------------------------------------------------ */

import { getRelatedNewsProducts } from "@/content/news-authority";

export function getRelatedProductsForNote(note: DailyNote, limit = 2) {
  return getRelatedNewsProducts(
    {
      title: `${note.titleFa} ${note.titleEn}`,
      excerpt: `${note.excerptFa} ${note.excerptEn}`,
      categories: [note.categoryFa, note.categoryEn, ...note.tags],
    },
    limit,
  );
}

/* ------------------------------------------------------------------ */
/* 5. Product -> related news + notes                                  */
/* ------------------------------------------------------------------ */

export type ProductRelatedContent = { news: NewsIndexItem[]; notes: DailyNote[] };

export function getRelatedContentForProduct(slug: string, locale: Locale, limit = 3): ProductRelatedContent {
  const cluster = productTopicClusters[slug] ?? { fa: [], en: [] };
  const product = finalPublicProductPortfolio.find((p) => p.slug === slug);
  const names = product
    ? [product.name, getProductDisplayName(product, "fa"), getProductDisplayName(product, "en")]
    : [];
  const needle = keywordsOf([...cluster.fa, ...cluster.en, ...names].join(" "));

  const news = getNewsIndex()
    .map((post) => ({ post, score: overlap(needle, newsKeywords(post)) }))
    .sort((a, b) => b.score - a.score || new Date(b.post.date).getTime() - new Date(a.post.date).getTime())
    .filter((entry) => entry.score >= 1)
    .slice(0, limit)
    .map((entry) => entry.post);

  const notes = getDailyNotes()
    .map((note) => ({ note, score: overlap(needle, noteKeywords(note)) }))
    .sort((a, b) => b.score - a.score)
    .filter((entry) => entry.score >= 1)
    .slice(0, limit)
    .map((entry) => entry.note);

  return { news, notes };
}

/* ------------------------------------------------------------------ */
/* 6. Thesis -> related notes                                          */
/* ------------------------------------------------------------------ */

const THESIS_KEYWORDS = [
  "چارچوب", "استراتژی", "محصول", "ساخت محصول", "هوش مصنوعی", "استارتاپ",
  "کارآفرینی", "برند", "اقتصاد واحد", "تیم", "ایمنی", "نمود محصول", "واحد اقتصادی",
  "product", "strategy", "framework", "startup", "entrepreneurship", "brand",
  "unit economics", "AI", "team", "shipping", "roadmap",
];

export function getThesisNotes(limit = 3): DailyNote[] {
  const needle = keywordsOf(THESIS_KEYWORDS.join(" "));
  return getDailyNotes()
    .map((note) => ({ note, score: overlap(needle, noteKeywords(note)) }))
    .sort((a, b) => b.score - a.score)
    .filter((entry) => entry.score >= 2)
    .slice(0, limit)
    .map((entry) => entry.note);
}

/* ------------------------------------------------------------------ */
/* 7. In-body keyword linking (safe text-node-only transform)           */
/* ------------------------------------------------------------------ */

type InlineRule = { re: RegExp; href: string; key: string };

function escapeRe(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Build the keyword -> internal URL rule list once per locale:
 *  - live product names (fa + en brand names)
 *  - thesis («نگاه من» / product thesis)
 *  - section anchors for news and notes archives
 * Longest keywords first so «نگاه من» wins over partial overlaps.
 */
function inlineRules(locale: Locale): InlineRule[] {
  const rules: InlineRule[] = [];
  const boundary = String.raw`(?<![\p{L}\p{N}\u200C])`;
  const boundaryEnd = String.raw`(?![\p{L}\p{N}\u200C])`;

  const add = (keyword: string, href: string) => {
    const trimmed = keyword.trim();
    if (!trimmed) return;
    rules.push({
      key: href,
      href,
      // Note: intentionally NOT the "g" flag — String.replace() then links
      // only the FIRST occurrence of the keyword in each text node.
      re: new RegExp(`${boundary}(${escapeRe(trimmed)})${boundaryEnd}`, "iu"),
    });
  };

  for (const product of finalPublicProductPortfolio) {
    const href = `${base}/${locale}/products/${product.slug}`;
    add(getProductDisplayName(product, "fa"), href);
    add(product.name, href);
  }
  add(locale === "fa" ? "نگاه من" : "product thesis", `${base}/${locale}/thesis`);
  add(locale === "fa" ? "اخبار فناوری" : "technology news", `${base}/${locale}/news`);
  add(locale === "fa" ? "یادداشت‌ها" : "daily notes", `${base}/${locale}/notes`);

  // v27: in-body deep links to the 13 canonical news topic hubs — the first
  // mention of a topic term in an article body links to its dedicated page.
  for (const topic of newsTopics) {
    const href = `${base}/${locale}/news/topics/${topic.slug}`;
    add(locale === "fa" ? topic.nameFa : topic.nameEn, href);
  }

  return rules.sort((a, b) => b.href.length - a.href.length || b.re.source.length - a.re.source.length);
}

const MAX_INLINE_LINKS = 3;

/** v30: separate budget for article→article in-body links (restyar-style):
 *  each article body may additionally link to up to 2 related same-type
 *  articles (news→news, note→note) on top of the product/thesis/hub links. */
const MAX_ARTICLE_LINKS = 2;

/** Candidates for article→article in-body links. */
export type ArticleLinkCandidate = { slug: string; title: string };

/**
 * Build anchor phrases from a candidate's title: consecutive windows of
 * non-stopword words, longest first, so the most specific phrase wins.
 */
function anchorPhrases(title: string): string[] {
  const words = String(title || "")
    .replace(/[«»“”'"()\[\]]/g, " ")
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 3 && !/^\d+$/.test(w) && !STOPWORDS.has(w.toLowerCase().replace(/[^\p{L}\p{N}\u200C]/gu, "")));
  const phrases: string[] = [];
  const max = Math.min(5, words.length);
  for (let size = max; size >= 2; size -= 1) {
    for (let i = 0; i + size <= words.length; i += 1) {
      const phrase = words.slice(i, i + size).join(" ").trim();
      if (phrase.length >= 8) phrases.push(phrase);
    }
  }
  return phrases;
}

/**
 * v30: restyar-style in-body links to related same-type articles.
 * For each candidate (already ranked by the callers) find the first title
 * phrase that actually occurs in this article's body text and link its first
 * mention. Candidates already hand-linked in the body are skipped.
 */
export function relatedArticleInlineRules(
  candidates: ArticleLinkCandidate[],
  locale: Locale,
  bodyHtml: string,
  hrefPrefix: string,
  selfSlug: string,
  limit = MAX_ARTICLE_LINKS,
): InlineRule[] {
  if (!bodyHtml) return [];
  const boundary = String.raw`(?<![\p{L}\p{N}\u200C])`;
  const boundaryEnd = String.raw`(?![\p{L}\p{N}\u200C])`;
  const plain = bodyHtml.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ");
  const lower = plain.toLowerCase();
  const rules: InlineRule[] = [];
  const usedHrefs = new Set<string>();

  for (const candidate of candidates) {
    if (rules.length >= limit) break;
    if (!candidate.slug || candidate.slug === selfSlug) continue;
    const href = `${hrefPrefix}/${candidate.slug}`;
    if (usedHrefs.has(href)) continue;
    // Skip articles the body already links to (hand-authored <a> tags).
    if (bodyHtml.includes(href) || bodyHtml.includes(candidate.slug)) continue;
    for (const phrase of anchorPhrases(candidate.title)) {
      if (!lower.includes(phrase.toLowerCase())) continue;
      const pos = lower.indexOf(phrase.toLowerCase());
      const before = pos >= 0 ? plain.slice(0, pos) : plain;
      const selfTitleish = phrase.length >= Math.min(24, candidate.title.length);
      if (selfTitleish && before.length < 80) continue; // avoid the headline echo zone
      rules.push({
        key: href,
        href,
        re: new RegExp(`${boundary}(${escapeRe(phrase)})${boundaryEnd}`, "iu"),
      });
      usedHrefs.add(href);
      break;
    }
  }
  return rules;
}

/** v30: news article → related news article in-body links. */
export function newsArticleInlineRules(post: Pick<NewsIndexItem, "slug">, locale: Locale, bodyHtml: string): InlineRule[] {
  const candidates = getRelatedNews(post.slug, 8).map((item) => ({
    slug: item.slug,
    title: locale === "fa" ? item.title : item.titleEn || item.title,
  }));
  return relatedArticleInlineRules(candidates, locale, bodyHtml, `${base}/${locale}/news`, post.slug);
}

/** v30: note → related note in-body links. */
export function noteArticleInlineRules(note: DailyNote, locale: Locale, bodyHtml: string): InlineRule[] {
  const candidates = getRelatedDailyNotes(note.slug, 8).map((item) => ({
    slug: item.slug,
    title: locale === "fa" ? item.titleFa : item.titleEn,
  }));
  return relatedArticleInlineRules(candidates, locale, bodyHtml, `${base}/${locale}/notes`, note.slug);
}

/**
 * interlinkBodyHtml injects up to MAX_INLINE_LINKS internal <a> links into
 * the article body — the first occurrence of each target only, never inside
 * an existing <a>, and only in plain text nodes (never in tag attributes).
 * v30: extraRules carry article→article links with their own budget
 * (MAX_ARTICLE_LINKS) so related-article links never displace the
 * product/thesis/hub links established in v26/v27.
 */
export function interlinkBodyHtml(html: string, locale: Locale, selfPath?: string, extraRules: InlineRule[] = []): string {
  if (!html) return html;
  const baseRules = inlineRules(locale).filter((rule) => !selfPath || rule.href !== selfPath);
  const articleRules = extraRules.filter((rule) => !selfPath || rule.href !== selfPath);
  if (!baseRules.length && !articleRules.length) return html;

  const parts = html.split(/(<[^>]+>)/);
  const used = new Set<string>();
  const articleUsed = new Set<string>();
  let linkDepth = 0;

  for (let i = 0; i < parts.length && (used.size < MAX_INLINE_LINKS || articleUsed.size < MAX_ARTICLE_LINKS); i += 1) {
    const part = parts[i];
    if (part.startsWith("<")) {
      const tag = part.toLowerCase();
      if (tag.startsWith("<a ")) linkDepth += 1;
      else if (tag.startsWith("</a")) linkDepth = Math.max(0, linkDepth - 1);
      continue;
    }
    if (linkDepth > 0) continue;
    let text = part;
    for (const rule of baseRules) {
      if (used.size >= MAX_INLINE_LINKS) break;
      if (used.has(rule.key)) continue;
      const next = text.replace(rule.re, (_match, keyword) => `<a href="${rule.href}">${keyword}</a>`);
      if (next !== text) {
        used.add(rule.key);
        text = next;
      }
    }
    for (const rule of articleRules) {
      if (articleUsed.size >= MAX_ARTICLE_LINKS) break;
      if (articleUsed.has(rule.key) || used.has(rule.key)) continue;
      const next = text.replace(rule.re, (_match, keyword) => `<a href="${rule.href}">${keyword}</a>`);
      if (next !== text) {
        articleUsed.add(rule.key);
        text = next;
      }
    }
    parts[i] = text;
  }
  return parts.join("");
}
