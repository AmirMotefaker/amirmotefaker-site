import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsBySlug, getNewsIndex, getRelatedNews, normalizeLegacySlug } from "@/lib/news";
import { getRelatedNotesForNews, interlinkBodyHtml, newsArticleInlineRules } from "@/lib/interlink";
import { topicsForPost } from "@/lib/news-topics";
import { categoryName, localizedTitle, localizedExcerpt, tagNames, sourceNameFor } from "@/lib/news-locale";
import { formatSiteDate, formatSiteNumber } from "@/lib/locale-format";
import type { Locale } from "@/content/founder-site";
import { getProductDisplayName } from "@/content/product-portfolio";
import { getRelatedNewsProducts } from "@/content/news-authority";
import PageBackdrop from "@/components/founder/PageBackdrop";
import ReaderRating from "@/components/founder/ReaderRating";
import styles from "../NewsExperience.module.css";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

/** v21: faint full-page backdrop image, chosen by the article's categories. */
function newsBackdropSrc(categorySlugs: string[]): string {
  if (categorySlugs.includes("geo")) return "/assets/backgrounds/news/geo.jpg";
  if (categorySlugs.includes("seo")) return "/assets/backgrounds/news/seo.jpg";
  if (categorySlugs.includes("search-engines")) return "/assets/backgrounds/news/search-engines.jpg";
  return "/assets/backgrounds/news/ai-search.jpg";
}

const labels = {
  fa: {
    home: "خانه",
    news: "اخبار فناوری",
    readingTime: "دقیقه مطالعه",
    source: "منبع خبر",
    related: "مطالب مرتبط",
    relatedNotes: "یادداشت‌های مرتبط",
    portfolioLink: "پیوند با پرتفوی محصولات",
    back: "بازگشت به آرشیو",
    editorNote: "جمع‌بندی تحریریه",
    editorRating: "امتیاز تحریریه",
    editorRatingOutOf: "از ۵",
    prev: "مطلب تازه‌تر",
    next: "مطلب پیشین",
    daily: "خبر روز",
    topics: "موضوعات مرتبط:",
    legacyNote: "این مطلب بخشی از آرشیو سایت قبلی است و متن کامل آن در دسترس زبان فارسی منتشر شده است؛ خلاصه و عنوان انگلیسی آن در همین صفحه آمده و ترجمه متن کامل به‌تدریج اضافه می‌شود.",
  },
  en: {
    home: "Home",
    news: "Technology News",
    readingTime: "min read",
    source: "Source",
    related: "Related stories",
    relatedNotes: "Related notes",
    portfolioLink: "Linked portfolio products",
    back: "Back to archive",
    editorNote: "Editorial summary",
    editorRating: "Editorial rating",
    editorRatingOutOf: "out of 5",
    prev: "Newer story",
    next: "Older story",
    daily: "Daily pick",
    topics: "Related topics:",
    legacyNote: "This article is part of the previous site's archive; its full text is published in Persian. The English title and summary appear on this page, and the full translation is being added gradually.",
  },
} as const;

/**
 * Every article is pre-rendered at build time. dynamicParams = false means
 * unmatched slugs 404 immediately ، no runtime filesystem access, which is
 * exactly what makes this safe on the Cloudflare Workers runtime.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return getNewsIndex().flatMap((post) => [
    // Slugs are RAW (decoded, NFC) so the static-export directory names are
    // plain UTF-8. GitHub Pages ، unlike Arvan S3, which matched request
    // paths verbatim against percent-encoded object keys ، URL-decodes the
    // request path once before the filesystem lookup, so encoded directory
    // names made every Persian-slug article 404. Browsers percent-encode
    // Persian URLs automatically, which decodes right back to these names.
    { locale: "fa", slug: post.slug },
    { locale: "en", slug: post.slug },
  ]);
}

function resolve(raw: string) {
  return normalizeLegacySlug(raw);
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug: rawSlug } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "fa";
  const fa = locale === "en" ? false : true;
  const post = getNewsBySlug(resolve(rawSlug));
  if (!post) return {};
  const url = `${base}/${locale}/news/${post.slug}`;
  const title = fa ? `${post.title} | اخبار فناوری امیر متفکر` : `${post.titleEn || post.title} | Amir Motefaker Tech News`;
  const description = (fa ? post.excerpt : post.excerptEn) || post.excerpt || post.title;

  return {
    title,
    description,
    authors: [{ name: fa ? "امیر متفکر" : "Amir Motefaker", url: `${base}/${locale}/about` }],
    alternates: {
      canonical: url,
      languages: {
        "fa-IR": `${base}/fa/news/${post.slug}`,
        "en-US": `${base}/en/news/${post.slug}`,
        "x-default": `${base}/en/news/${post.slug}`,
      },
    },
    openGraph: {
      type: "article",
      url,
      title: fa ? post.title : post.titleEn || post.title,
      description,
      siteName: fa ? "امیر متفکر" : "Amir Motefaker",
      locale: fa ? "fa_IR" : "en_US",
      publishedTime: post.date,
      modifiedTime: post.modified || post.date,
      images: [{ url: "/assets/profile/amir-motefaker.png", width: 1024, height: 1024, alt: fa ? post.title : post.titleEn || post.title }],
    },
    twitter: { card: "summary_large_image", title: fa ? post.title : post.titleEn || post.title, description },
  };
}

export default async function NewsArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug: rawSlug } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "fa";
  const fa = locale === "en" ? false : true;
  const l = labels[locale];
  const post = getNewsBySlug(resolve(rawSlug));
  if (!post) notFound();

  const index = getNewsIndex();
  const position = index.findIndex((p) => p.slug === post.slug);
  const newer = position > 0 ? index[position - 1] : null;
  const older = position >= 0 && position < index.length - 1 ? index[position + 1] : null;
  const related = getRelatedNews(post.slug, 4);
  const relatedProducts = getRelatedNewsProducts({ title: localizedTitle(post, locale), excerpt: localizedExcerpt(post, locale), categories: post.categories.map((c) => categoryName(c, locale)) }, 2);

  const url = `${base}/${locale}/news/${post.slug}`;
  const headline = fa ? post.title : post.titleEn || post.title;
  const description = (fa ? post.excerpt : post.excerptEn) || post.excerpt;
  // v26: internal backlinks — first mentions of products/thesis/sections
  // inside the body become real links to those pages.
  // v30: restyar-style — up to 2 in-body links to related NEWS articles
  // (ranked by shared categories/tags) on top of the standard rules.
  const rawBody = fa ? post.bodyHtml : post.bodyHtmlEn || post.bodyHtml;
  const articleRules = newsArticleInlineRules(post, locale, rawBody);
  const bodyHtml = interlinkBodyHtml(rawBody, locale, url, articleRules);
  const relatedNotes = getRelatedNotesForNews(post, 2);
  // v27: canonical topic hubs this story belongs to (linked chips + breadcrumb).
  const topics = topicsForPost(post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        "@id": `${url}#article`,
        headline,
        description,
        inLanguage: fa ? "fa-IR" : "en-US",
        datePublished: post.date,
        dateModified: post.modified || post.date,
        articleSection: post.categories[0] ? categoryName(post.categories[0], locale) : undefined,
        keywords: tagNames(post.tags, locale).join(", "),
        wordCount: post.readingMinutes * 200,
        timeRequired: `PT${post.readingMinutes}M`,
        image: [`${base}/assets/profile/amir-motefaker.png`],
        mainEntityOfPage: { "@id": url },
        author: { "@id": `${base}/${locale}#person` },
        publisher: { "@id": `${base}/${locale}#person` },
        isPartOf: { "@id": `${base}/${locale}/news#collection` },
      },
      ...(typeof post.rating === "number" && post.rating >= 1
        ? [
            {
              "@type": "Review",
              "@id": `${url}#editorial-rating`,
              itemReviewed: { "@id": `${url}#article` },
              reviewRating: {
                "@type": "Rating",
                ratingValue: post.rating,
                bestRating: 5,
                worstRating: 1,
              },
              author: { "@id": `${base}/${locale}#person` },
              ...(post.ratingNote ? { reviewBody: post.ratingNote } : {}),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: l.home, item: `${base}/${locale}` },
          { "@type": "ListItem", position: 2, name: l.news, item: `${base}/${locale}/news` },
          { "@type": "ListItem", position: 3, name: post.categories[0] ? categoryName(post.categories[0], locale) : headline, item: url },
        ],
      },
    ],
  };

  return (
    <main className={styles.article}>
      {/* v21: faint full-page photo backdrop related to the article topic */}
      <PageBackdrop src={newsBackdropSrc(post.categories.map((c) => c.slug))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className={`wrap ${styles.articleInner}`}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href={`/${locale}`}>{l.home}</Link>
          <span>/</span>
          <Link href={`/${locale}/news`}>{l.news}</Link>
          {topics[0] ? (
            <>
              <span>/</span>
              <Link href={`/${locale}/news/topics/${topics[0].slug}`}>{fa ? topics[0].nameFa : topics[0].nameEn}</Link>
            </>
          ) : post.categories[0] ? (
            <>
              <span>/</span>
              <b>{categoryName(post.categories[0], locale)}</b>
            </>
          ) : null}
        </nav>

        <header className={styles.articleHeader}>
          <div className={styles.articleMeta}>
            {post.origin === "daily" ? <span className={styles.dailyChip}>{l.daily}</span> : null}
            <time dateTime={post.date}>{formatSiteDate(post.date, locale)}</time>
            <span className={styles.metaDivider} aria-hidden="true" />
            <span>
              {formatSiteNumber(post.readingMinutes, locale)} {l.readingTime}
            </span>
            {post.categories.slice(0, 3).map((c) => (
              <span key={c.slug} className={styles.catChip}>
                {categoryName(c, locale)}
              </span>
            ))}
          </div>

          {/* v27: deep internal links to the 13 canonical topic hubs */}
          {topics.length ? (
            <div className={styles.topicChips}>
              <span className={styles.topicChipsLabel}>{l.topics}</span>
              {topics.map((t) => (
                <Link key={t.slug} href={`/${locale}/news/topics/${t.slug}`} className={styles.topicChipLink}>
                  {fa ? t.nameFa : t.nameEn} <b aria-hidden>↗</b>
                </Link>
              ))}
            </div>
          ) : null}

          <h1>{headline}</h1>

          {description && description !== headline ? <p className={styles.standfirst}>{description}</p> : null}

          {typeof post.rating === "number" && post.rating >= 1 ? (
            <div className={styles.articleRating}>
              <span className={styles.articleRatingLabel}>{l.editorRating}</span>
              <span className={styles.ratingStars} aria-hidden dir="ltr">
                {Array.from({ length: 5 }, (_, i) => {
                  const full = Math.floor(post.rating as number);
                  const half = (post.rating as number) - full >= 0.5;
                  return (
                    <i key={i} className={i < full ? styles.starFull : i === full && half ? styles.starHalf : styles.starEmpty}>
                      ★
                    </i>
                  );
                })}
              </span>
              <b className={styles.articleRatingValue}>
                {formatSiteNumber(post.rating, locale)} <small>{l.editorRatingOutOf}</small>
              </b>
            </div>
          ) : null}
          {typeof post.rating === "number" && post.rating >= 1 && post.ratingNote ? (
            <p className={styles.articleRatingNote}>{post.ratingNote}</p>
          ) : null}

          {post.origin === "daily" && post.sourceUrl ? (
            <a className={styles.sourceLine} href={post.sourceUrl} target="_blank" rel="noopener noreferrer nofollow">
              {l.source}: {sourceNameFor(post.sourceName, locale) || new URL(post.sourceUrl).hostname} ↗
            </a>
          ) : null}
        </header>

        {!fa && !post.bodyHtmlEn ? (
          <p className={styles.langNotice}>{l.legacyNote}</p>
        ) : null}

        <article
          className={styles.articleBody}
          lang={fa ? "fa" : "en"}
          dir={fa ? "rtl" : "ltr"}
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />

        {post.tags.length ? (
          <div className={styles.tagRow}>
            {post.tags.slice(0, 8).map((t) => (
              <span key={t.slug}>
                <bdi>#{locale === "en" ? tagNames([t], "en")[0] : t.name}</bdi>
              </span>
            ))}
          </div>
        ) : null}

        {/* v30: reader star rating (owner request) — stored per-browser */}
        <ReaderRating kind="news" slug={post.slug} locale={locale} />

        {relatedProducts.length ? (
          <aside className={styles.relatedProducts}>
            <span>{l.portfolioLink}</span>
            <div>
              {relatedProducts.map((product) => (
                <Link key={product.slug} href={`/${locale}/products/${product.slug}`}>
                  {getProductDisplayName(product, locale)} ↗
                </Link>
              ))}
            </div>
          </aside>
        ) : null}

        {related.length ? (
          <section className={styles.relatedNews}>
            <h2>{l.related}</h2>
            <div>
              {related.map((item) => (
                <Link key={item.id} href={`/${locale}/news/${item.slug}`} className={styles.relatedCard}>
                  <time dateTime={item.date}>{formatSiteDate(item.date, locale)}</time>
                  <h3>{localizedTitle(item, locale)}</h3>
                  <p>{localizedExcerpt(item, locale)}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {relatedNotes.length ? (
          <section className={styles.relatedNews}>
            <h2>{l.relatedNotes}</h2>
            <div>
              {relatedNotes.map((item) => (
                <Link key={item.slug} href={`/${locale}/notes/${item.slug}`} className={styles.relatedCard}>
                  <time dateTime={item.publishedAt}>{formatSiteDate(item.publishedAt, locale)}</time>
                  <h3>{fa ? item.titleFa : item.titleEn}</h3>
                  <p>{fa ? item.excerptFa : item.excerptEn}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <nav className={styles.articleNav}>
          {newer ? (
            <Link href={`/${locale}/news/${newer.slug}`}>
              <small>{l.prev}</small>
              <span>{fa ? newer.title : newer.titleEn || newer.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {older ? (
            <Link href={`/${locale}/news/${older.slug}`} className={styles.articleNavNext}>
              <small>{l.next}</small>
              <span>{fa ? older.title : older.titleEn || older.title}</span>
            </Link>
          ) : null}
        </nav>

        <div className={styles.articleBack}>
          <Link href={`/${locale}/news`}>{l.back} ↖</Link>
        </div>
      </div>
    </main>
  );
}
