import { getLatestNews, normalizeLegacySlug } from "@/lib/news";

export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const posts = getLatestNews(50);

  const items = posts
    .map((post) => {
      const link = `${base}/fa/news/${normalizeLegacySlug(post.slug)}`;
      const categories = post.categories
        .map((category) => `<category>${escapeXml(category.name)}</category>`)
        .join("");

      return [
        "<item>",
        `<title>${escapeXml(post.title)}</title>`,
        `<link>${escapeXml(link)}</link>`,
        `<guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `<pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
        `<description>${escapeXml(post.excerpt || post.title)}</description>`,
        categories,
        "</item>",
      ].join("");
    })
    .join("");

  const latestDate = posts[0]?.modified || posts[0]?.date;
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    "<title>Amir Motefaker — Technology & AI News</title>",
    `<link>${escapeXml(`${base}/fa/news`)}</link>`,
    `<atom:link href="${escapeXml(`${base}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    "<description>Technology and AI news — daily top-5 automation plus the full historical archive, from AmirMotefaker.ir.</description>",
    "<language>fa-IR</language>",
    latestDate ? `<lastBuildDate>${new Date(latestDate).toUTCString()}</lastBuildDate>` : "",
    items,
    "</channel>",
    "</rss>",
  ].join("");

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
      "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
