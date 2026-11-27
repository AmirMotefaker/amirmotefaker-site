import fs from "node:fs";
import path from "node:path";
import legacyPagesBundle from "@/content/news/generated/legacy-pages.json";

export type LegacyTaxonomy = {
  id: number;
  name: string;
  slug: string;
};

export type LegacyPostIndexItem = {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: string;
  excerpt_text: string;
  featured_image: string;
  categories: LegacyTaxonomy[];
  tags: LegacyTaxonomy[];
};

export type LegacyPost = LegacyPostIndexItem & {
  source_url: string;
  excerpt_html: string;
  content_html: string;
  featured_media: number;
  author: number;
};

export type LegacyPageIndexItem = {
  id: number;
  slug: string;
  title: string;
  modified: string;
  excerpt_text: string;
  featured_image: string;
};

export type LegacyPage = LegacyPageIndexItem & {
  source_url: string;
  date: string;
  excerpt_html: string;
  content_html: string;
  featured_media: number;
  parent: number;
  menu_order: number;
};

const root = path.join(process.cwd(), "content", "legacy", "wordpress");

function readJson<T>(filePath: string, fallback: T): T {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  } catch {
    return fallback;
  }
}

/**
 * Legacy WordPress exports may contain slugs that are already percent-encoded.
 * Decode defensively so routing compares semantic slugs instead of their wire
 * representation and never creates `%25...` double-encoded article URLs.
 */
export function normalizeLegacySlug(value: string) {
  let normalized = value;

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

export function getLegacyPosts() {
  return readJson<LegacyPostIndexItem[]>(path.join(root, "post-index.json"), []);
}

export function getLegacyPostBySlug(slug: string) {
  const normalizedSlug = normalizeLegacySlug(slug);
  const item = getLegacyPosts().find((post) => normalizeLegacySlug(post.slug) === normalizedSlug);
  if (!item) return null;
  return readJson<LegacyPost | null>(path.join(root, "posts", `${item.id}.json`), null);
}

/**
 * WordPress pages are bundled at build time (scripts/build-news.mjs →
 * content/news/generated/legacy-pages.json) and imported as an ES module, so
 * every /pages/ route works on the Cloudflare Workers runtime without a
 * filesystem. Post access below is kept for build-time tooling only.
 */
type LegacyPageBundleItem = LegacyPage & { content_html: string };

const legacyPages = legacyPagesBundle as unknown as LegacyPageBundleItem[];

export function getLegacyPages(): LegacyPageIndexItem[] {
  return legacyPages.map((page) => ({
    id: page.id,
    slug: page.slug,
    title: page.title,
    modified: page.modified,
    excerpt_text: page.excerpt_text,
    featured_image: page.featured_image,
  }));
}

export function getLegacyPageBySlug(slug: string): LegacyPageBundleItem | null {
  const normalizedSlug = normalizeLegacySlug(slug);
  return legacyPages.find((page) => normalizeLegacySlug(page.slug) === normalizedSlug) ?? null;
}

export function getLegacyPageById(id: number): LegacyPageBundleItem | null {
  return legacyPages.find((page) => page.id === id) ?? null;
}
