#!/usr/bin/env node
/**
 * build-news.mjs ، canonical news data pipeline for AmirMotefaker.ir
 *
 * WHY THIS EXISTS
 * --------------
 * The legacy WordPress corpus (895 posts) was previously read with
 * fs.readFileSync() inside request-time render paths. On the Cloudflare
 * Workers runtime (OpenNext) the Node filesystem is not available, the
 * readJson() helper silently fell back to `[]`, and production rendered
 * "0 posts" with 404 article routes and an empty RSS feed.
 *
 * WHAT THIS DOES
 * --------------
 * 1. Reads the legacy WordPress corpus (index + per-post JSON).
 * 2. Reads daily auto-published items from content/news/daily/*.json
 *    (produced by automation/tech-news/Update-TopTechNews.ps1).
 * 3. Cleans Elementor markup into semantic HTML (allowlist-based).
 * 4. Emits a static, bundle-friendly dataset:
 *      content/news/generated/index.json        ، lightweight index
 *      content/news/generated/posts/<id>.json   ، cleaned full posts
 * 5. The generated index is imported as an ES module (no runtime fs),
 *    and full post bodies are only touched at BUILD time by pages that
 *    are 100% statically pre-rendered (dynamicParams = false).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(here, "..");
const legacyDir = path.join(webRoot, "content", "legacy", "wordpress");
const dailyDir = path.join(webRoot, "content", "news", "daily");
const outDir = path.join(webRoot, "content", "news", "generated");
const outPostsDir = path.join(outDir, "posts");

/* ---------------------------------------------------------------- helpers */

const ALLOWED_TAGS = new Set([
  "p", "h2", "h3", "h4", "h5", "strong", "b", "em", "i", "u", "s",
  "ul", "ol", "li", "a", "img", "figure", "figcaption", "blockquote",
  "table", "thead", "tbody", "tr", "th", "td", "br", "hr", "code", "pre",
]);

const DROP_WITH_CONTENT = new Set([
  "script", "style", "svg", "iframe", "form", "input", "button", "nav",
  "template", "noscript",
]);

function stripClasses(html) {
  // Remove elementor/data noise attributes, keep semantics only.
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/<form[\s\S]*?<\/form>/gi, "");
}

function cleanHtml(raw) {
  let html = stripClasses(raw || "");
  // v26: strip chat-UI citation markers (【F:†L】-style) that leaked into a
  // legacy article body — meaningless brackets for web readers and screen
  // readers alike.
  html = html.replace(/【[^】]*】/g, "");
  // Drop tags (with content) we never want.
  for (const tag of DROP_WITH_CONTENT) {
    const re = new RegExp(`<${tag}(\\s[^>]*)?>[\\s\\S]*?<\\/${tag}>`, "gi");
    html = html.replace(re, "");
    html = html.replace(new RegExp(`<${tag}[^>]*>`, "gi"), "");
  }
  // Rewrite every remaining tag through an allowlist.
  html = html.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g, (full, tagName, attrs) => {
    const tag = String(tagName).toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) return "";
    const closing = full.startsWith("</");
    if (closing) return `</${tag}>`;
    const kept = [];
    const attrRe = /([a-zA-Z-]+)\s*=\s*("([^"]*)"|'([^']*)')/g;
    let m;
    while ((m = attrRe.exec(attrs)) !== null) {
      const name = m[1].toLowerCase();
      const value = (m[3] ?? m[4] ?? "").trim();
      if (tag === "a" && name === "href") kept.push(`href="${value}"`);
      if (tag === "a" && name === "target" && value === "_blank") kept.push(`target="_blank"`);
      if (tag === "img" && name === "src") kept.push(`src="${value}"`);
      if (tag === "img" && name === "alt") kept.push(`alt="${value}"`);
      if (["th", "td"].includes(tag) && ["colspan", "rowspan"].includes(name)) kept.push(`${name}="${value}"`);
    }
    if (tag === "a" && !kept.some((a) => a.startsWith("href="))) return "";
    if (tag === "img") {
      const src = kept.find((a) => a.startsWith("src="));
      if (!src) return "";
      let srcValue = src.slice(5, -1);
      // WordPress media no longer resolves on the production domain ، drop it.
      if (/^https?:\/\/amirmotefaker\.ir\/wp-content\//i.test(srcValue)) return "";
      if (srcValue.startsWith("/wp-content/")) return "";
      kept.push('loading="lazy"');
      kept.push('decoding="async"');
    }
    return `<${tag}${kept.length ? " " + kept.join(" ") : ""}>`;
  });
  // Tidy: collapse whitespace, remove empty paragraphs and nested emptiness.
  html = html
    .replace(/(?:\s*<br\s*\/?>\s*){3,}/g, "<br><br>")
    .replace(/<p>(\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, "")
    .replace(/<p><\/p>/gi, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return html;
}

function textOf(html) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function readingMinutes(text) {
  const words = text.split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function normalizeSlug(value) {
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

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/['"«»“”]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
    .slice(0, 80);
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data) + "\n", "utf8");
}

/* ------------------------------------------------------------- legacy set */

function loadLegacy() {
  const indexPath = path.join(legacyDir, "post-index.json");
  if (!fs.existsSync(indexPath)) {
    console.warn("[news] legacy index missing:", indexPath);
    return [];
  }
  // v25: English translations for legacy titles/excerpts live in a separate
  // override file (content/news/translations/legacy-en.json, id -> {titleEn,
  // excerptEn}) so the Persian source files stay untouched.
  const translationsPath = path.join(webRoot, "content", "news", "translations", "legacy-en.json");
  const legacyEn = fs.existsSync(translationsPath)
    ? JSON.parse(fs.readFileSync(translationsPath, "utf8"))
    : {};
  const index = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  const posts = [];
  for (const item of index) {
    const postFile = path.join(legacyDir, "posts", `${item.id}.json`);
    if (!fs.existsSync(postFile)) continue;
    try {
      const full = JSON.parse(fs.readFileSync(postFile, "utf8"));
      const contentHtml = cleanHtml(full.content_html || "");
      const excerpt = textOf(full.excerpt_html || full.excerpt_text || "").slice(0, 320);
      const tr = legacyEn[String(item.id)] || null;
      posts.push({
        id: `legacy-${item.id}`,
        slug: normalizeLegacySlugSafe(item.slug),
        title: String(item.title || "").trim(),
        titleEn: tr ? String(tr.titleEn || "").trim() || null : null,
        excerpt,
        excerptEn: tr ? String(tr.excerptEn || "").trim() || null : null,
        bodyHtml: contentHtml,
        bodyHtmlEn: null,
        date: new Date(item.date || "1970-01-01").toISOString(),
        modified: new Date(item.modified || item.date || "1970-01-01").toISOString(),
        origin: "legacy",
        sourceName: null,
        sourceUrl: full.source_url || null,
        categories: (item.categories || []).map((c) => ({ id: c.id, name: c.name, slug: normalizeLegacySlugSafe(c.slug) })),
        tags: (item.tags || []).map((t) => ({ id: t.id, name: t.name, slug: normalizeLegacySlugSafe(t.slug) })),
        readingMinutes: readingMinutes(textOf(contentHtml)),
        hasBody: contentHtml.length > 40,
      });
    } catch (error) {
      console.warn(`[news] skip legacy post ${item.id}:`, error.message);
    }
  }
  return posts;
}

function normalizeLegacySlugSafe(slug) {
  const normalized = normalizeSlug(slug);
  return normalized.replace(/^https?:\/\/[^/]+\//, "");
}

/* ------------------------------------------------- editor rating helpers */

/**
 * Editorial rating: 1..5 with optional half steps (e.g. 4.5).
 * Ratings below 1 are clamped to null (not shown).
 */
function normalizeRating(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 1) return null;
  return Math.round(Math.min(5, Math.max(1, n)) * 2) / 2;
}

/* -------------------------------------------------------------- daily set */

function loadDaily() {
  if (!fs.existsSync(dailyDir)) return [];
  const files = fs.readdirSync(dailyDir).filter((f) => f.endsWith(".json")).sort();
  const items = [];
  for (const file of files) {
    try {
      const payload = JSON.parse(fs.readFileSync(path.join(dailyDir, file), "utf8"));
      const dayItems = Array.isArray(payload) ? payload : payload.items || [];
      for (const [position, raw] of dayItems.entries()) {
        if (!raw || !raw.title) continue;
        const publishedAt = new Date(raw.publishedAt || payload.generatedAt || `${payload.date}T09:00:00Z`);
        const stamp = String(payload.date || publishedAt.toISOString().slice(0, 10));
        items.push({
          id: raw.id || `daily-${stamp.replace(/-/g, "")}-${String(position + 1).padStart(2, "0")}`,
          slug: normalizeSlug(raw.slug || `daily-${stamp}-${slugify(raw.titleEn || raw.title)}`),
          title: String(raw.title).trim(),
          titleEn: raw.titleEn ? String(raw.titleEn).trim() : null,
          excerpt: String(raw.excerpt || "").trim().slice(0, 320),
          excerptEn: raw.excerptEn ? String(raw.excerptEn).trim().slice(0, 320) : null,
          bodyHtml: cleanHtml(raw.bodyHtml || `<p>${raw.excerpt || raw.title}</p>`),
          bodyHtmlEn: raw.bodyHtmlEn ? cleanHtml(raw.bodyHtmlEn) : null,
          date: publishedAt.toISOString(),
          modified: publishedAt.toISOString(),
          origin: "daily",
          sourceName: raw.sourceName || null,
          sourceUrl: raw.sourceUrl || null,
          categories: [{ id: 9000, name: "اخبار روزانه", slug: "daily" }, ...((raw.categories || []).map((c) => ({ id: c.id ?? 9001, name: c.name, slug: normalizeSlug(c.slug || slugify(c.name)) })))],
          tags: (raw.tags || []).map((t) => ({ id: 0, name: t, slug: slugify(t) })),
          readingMinutes: readingMinutes(textOf(raw.bodyHtml || raw.excerpt || raw.title)),
          rating: normalizeRating(raw.rating),
          ratingNote: raw.ratingNote ? String(raw.ratingNote).trim().slice(0, 300) : null,
          hasBody: true,
        });
      }
    } catch (error) {
      console.warn(`[news] skip daily file ${file}:`, error.message);
    }
  }
  return items;
}

/* ------------------------------------------------------- legacy WP pages */

function loadLegacyPages() {
  const indexFile = path.join(legacyDir, "page-index.json");
  if (!fs.existsSync(indexFile)) return [];
  try {
    const index = JSON.parse(fs.readFileSync(indexFile, "utf8"));
    return index
      .map((item) => {
        const pageFile = path.join(legacyDir, "pages", `${item.id}.json`);
        if (!fs.existsSync(pageFile)) return null;
        try {
          const full = JSON.parse(fs.readFileSync(pageFile, "utf8"));
          return {
            id: item.id,
            slug: normalizeLegacySlugSafe(item.slug),
            title: item.title,
            modified: item.modified,
            excerpt_text: item.excerpt_text || "",
            featured_image: item.featured_image || "",
            content_html: cleanHtml(full.content_html || ""),
          };
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  } catch (error) {
    console.warn("[news] legacy pages unavailable:", error.message);
    return [];
  }
}

/* ------------------------------------------------------------------ merge */

function main() {
  const legacy = loadLegacy();
  const daily = loadDaily();
  const all = [...daily, ...legacy]
    .filter((p) => p.title)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Guarantee unique slugs (daily + legacy collisions).
  const seen = new Map();
  for (const post of all) {
    let slug = post.slug;
    let n = 2;
    while (seen.has(slug)) slug = `${post.slug}-${n++}`;
    seen.set(slug, true);
    post.slug = slug;
  }

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outPostsDir, { recursive: true });

  const index = all.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    titleEn: post.titleEn,
    excerpt: post.excerpt,
    excerptEn: post.excerptEn,
    date: post.date,
    modified: post.modified,
    origin: post.origin,
    sourceName: post.sourceName,
    sourceUrl: post.sourceUrl,
    categories: post.categories,
    tags: post.tags,
    readingMinutes: post.readingMinutes,
    rating: post.rating ?? null,
    ratingNote: post.ratingNote ?? null,
    hasBody: post.hasBody,
  }));
  writeJson(path.join(outDir, "index.json"), index);

  for (const post of all) {
    writeJson(path.join(outPostsDir, `${post.id}.json`), {
      id: post.id,
      slug: post.slug,
      title: post.title,
      titleEn: post.titleEn,
      excerpt: post.excerpt,
      excerptEn: post.excerptEn,
      bodyHtml: post.bodyHtml,
      bodyHtmlEn: post.bodyHtmlEn,
      date: post.date,
      modified: post.modified,
      origin: post.origin,
      sourceName: post.sourceName,
      sourceUrl: post.sourceUrl,
      categories: post.categories,
      tags: post.tags,
      readingMinutes: post.readingMinutes,
      rating: post.rating ?? null,
      ratingNote: post.ratingNote ?? null,
    });
  }

  const stats = {
    total: all.length,
    legacy: legacy.length,
    daily: daily.length,
    withBody: all.filter((p) => p.hasBody).length,
    generatedAt: new Date().toISOString(),
  };
  // Static bundle of legacy WordPress pages (small, inlined via ES import in
  // lib/legacy-wordpress so /pages/ routes stay Workers-safe).
  writeJson(path.join(outDir, "legacy-pages.json"), loadLegacyPages());

  writeJson(path.join(outDir, "stats.json"), stats);
  console.log(
    `[news] bundle ready → ${all.length} posts (${legacy.length} legacy + ${daily.length} daily)` +
      `, ${stats.withBody} with cleaned body, index ${(fs.statSync(path.join(outDir, "index.json")).size / 1024).toFixed(0)}KB`,
  );
}

main();
