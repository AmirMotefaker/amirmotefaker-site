import { getNewsIndex } from "@/lib/news";

/**
 * Static search index: prerendered once at build time, fetched on demand by
 * the client-side archive search. No runtime filesystem access — the index
 * is inlined via the static ES import in lib/news.
 */
export const dynamic = "force-static";

export function generateStaticParams() {
  // Static export: prerender the index for both locales.
  return [{ locale: "fa" }, { locale: "en" }];
}

export async function GET() {
  const body = JSON.stringify(
    getNewsIndex().map((post) => ({
      slug: post.slug,
      title: post.title,
      titleEn: post.titleEn,
      excerpt: post.excerpt.slice(0, 160),
      excerptEn: post.excerptEn ? post.excerptEn.slice(0, 160) : null,
      date: post.date,
      minutes: post.readingMinutes,
      cats: post.categories.slice(0, 3).map((c) => c.name),
      daily: post.origin === "daily",
    })),
  );

  return new Response(body, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
