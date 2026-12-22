import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { newsTopics, getTopicBySlug, getTopicPage, getTopicCounts } from "@/lib/news-topics";
import type { NewsTag } from "@/lib/news";
import { localizedTitle, localizedExcerpt } from "@/lib/news-locale";
import { getRelatedNotesForNews } from "@/lib/interlink";
import { getRelatedNewsProducts } from "@/content/news-authority";
import { getProductDisplayName } from "@/content/product-portfolio";
import { formatSiteDate, formatSiteNumber } from "@/lib/locale-format";
import type { Locale } from "@/content/founder-site";
import TopicCloud from "@/components/news/TopicCloud";
import styles from "../../NewsExperience.module.css";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

/**
 * v27: dedicated hub page per canonical news topic (13 topics × fa/en).
 * Fully pre-rendered at build time; unmatched topics 404 immediately.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return newsTopics.flatMap((topic) => [
    { locale: "fa", slug: topic.slug },
    { locale: "en", slug: topic.slug },
  ]);
}

const labels = {
  fa: {
    eyebrow: "دسته‌بندی خبری",
    stories: "خبر",
    topics: "موضوع فعال",
    readingTime: "دقیقه مطالعه",
    view: "خواندن خبر",
    page: "صفحه",
    ofPages: "از",
    prev: "قبلی",
    next: "بعدی",
    daily: "خبر روز",
    cloudTitle: "سایر دسته‌بندی‌های خبری",
    relatedNotes: "یادداشت‌های مرتبط",
    portfolioLink: "پیوند با پرتفوی",
    allNews: "همه اخبار فناوری",
  },
  en: {
    eyebrow: "NEWS TOPIC",
    stories: "stories",
    topics: "active topic",
    readingTime: "min read",
    view: "Read story",
    page: "Page",
    ofPages: "of",
    prev: "Previous",
    next: "Next",
    daily: "Daily pick",
    cloudTitle: "More news topics",
    relatedNotes: "Related notes",
    portfolioLink: "Portfolio link",
    allNews: "All technology news",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "fa";
  const fa = locale === "fa";
  const topic = getTopicBySlug(slug);
  if (!topic) return {};
  const url = `${base}/${locale}/news/topics/${topic.slug}`;
  const title = fa ? `اخبار ${topic.titleFa} | امیر متفکر` : `${topic.titleEn} News & Analysis | Amir Motefaker`;
  const description = fa ? topic.descFa : topic.descEn;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "fa-IR": `${base}/fa/news/topics/${topic.slug}`,
        "en-US": `${base}/en/news/topics/${topic.slug}`,
        "x-default": `${base}/en/news/topics/${topic.slug}`,
      },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: fa ? "امیر متفکر، علاقه‌مند به فناوری" : "Amir Motefaker, Tech-savvy",
      locale: fa ? "fa_IR" : "en_US",
      alternateLocale: fa ? ["en_US"] : ["fa_IR"],
      images: [{ url: "/assets/profile/amir-motefaker.png", width: 1024, height: 1024, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Deep internal linking: notes whose keywords overlap this topic's terms. */
function relatedNotesForTopic(topicSlug: string, locale: Locale) {
  const topic = getTopicBySlug(topicSlug);
  if (!topic) return [];
  const tags: NewsTag[] = topic.strong.slice(0, 10).map((kw, i) => ({ id: i, name: kw, slug: kw }));
  return getRelatedNotesForNews(
    {
      title: topic.titleFa,
      titleEn: topic.titleEn,
      excerpt: topic.leadFa,
      excerptEn: topic.leadEn,
      tags,
      categories: [],
    },
    2,
  );
}

/** Deep internal linking: portfolio products related to this topic. */
function relatedProductsForTopic(topicSlug: string) {
  const topic = getTopicBySlug(topicSlug);
  if (!topic) return [];
  return getRelatedNewsProducts(
    {
      title: `${topic.titleFa} ${topic.titleEn}`,
      excerpt: `${topic.leadFa} ${topic.leadEn}`,
      categories: topic.strong.slice(0, 8),
    },
    3,
  );
}

export default async function TopicHubPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "fa";
  const fa = locale === "fa";
  const l = labels[locale];
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const { posts, totalPages, total } = getTopicPage(topic.slug, 1);
  const [lead, ...rest] = posts;
  const counts = new Map(getTopicCounts().map(({ topic: t, count }) => [t.slug, count]));
  const relatedNotes = relatedNotesForTopic(topic.slug, locale);
  const relatedProducts = relatedProductsForTopic(topic.slug);
  const url = `${base}/${locale}/news/topics/${topic.slug}`;
  const personId = `${base}/${locale}#person`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        name: fa ? `اخبار ${topic.titleFa}` : `${topic.titleEn} News`,
        description: fa ? topic.descFa : topic.descEn,
        url,
        inLanguage: fa ? "fa-IR" : "en-US",
        creator: { "@id": personId },
        isPartOf: { "@id": `${base}/${locale}/news#collection` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: total,
          itemListElement: posts.map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${base}/${locale}/news/${post.slug}`,
            name: localizedTitle(post, locale),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: fa ? "خانه" : "Home", item: `${base}/${locale}` },
          { "@type": "ListItem", position: 2, name: fa ? "اخبار فناوری" : "Technology News", item: `${base}/${locale}/news` },
          { "@type": "ListItem", position: 3, name: fa ? topic.titleFa : topic.titleEn, item: url },
        ],
      },
    ],
  };

  return (
    <main className={styles.newsroom}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className={styles.hero}>
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>{l.eyebrow}</span>
            <h1>{fa ? topic.titleFa : topic.titleEn}</h1>
            <p>{fa ? topic.leadFa : topic.leadEn}</p>
          </div>
          <aside className={styles.heroStats}>
            <div>
              <strong>{formatSiteNumber(total, locale)}</strong>
              <span>{l.stories}</span>
            </div>
            <div>
              <strong>{formatSiteNumber(newsTopics.length, locale)}</strong>
              <span>{l.topics}</span>
            </div>
            <div className={styles.liveBadge}>
              <i />
              <div>
                <strong>{fa ? topic.nameFa : topic.nameEn}</strong>
                <span>{fa ? "دسته‌بندی اختصاصی خبری" : "dedicated news topic"}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className={`wrap ${styles.body}`}>
        <TopicCloud locale={locale} active={topic.slug} title={l.cloudTitle} counts={counts} />

        {lead ? (
          <article className={styles.lead}>
            <Link href={`/${locale}/news/${lead.slug}`} className={styles.leadLink}>
              <div className={styles.leadMeta}>
                {lead.origin === "daily" ? <span className={styles.dailyChip}>{l.daily}</span> : null}
                <time dateTime={lead.date}>{formatSiteDate(lead.date, locale)}</time>
                <span>
                  {formatSiteNumber(lead.readingMinutes, locale)} {l.readingTime}
                </span>
              </div>
              <h2>{localizedTitle(lead, locale)}</h2>
              <p>{localizedExcerpt(lead, locale)}</p>
              <span className={styles.readCta}>
                {l.view} <b aria-hidden>↗</b>
              </span>
            </Link>
          </article>
        ) : null}

        <div className={styles.grid}>
          {rest.map((post) => (
            <article key={post.id} className={styles.card}>
              <Link href={`/${locale}/news/${post.slug}`} className={styles.cardLink}>
                <div className={styles.cardMeta}>
                  <time dateTime={post.date}>{formatSiteDate(post.date, locale)}</time>
                  <span>
                    {formatSiteNumber(post.readingMinutes, locale)} {l.readingTime}
                  </span>
                </div>
                <h3>{localizedTitle(post, locale)}</h3>
                <p>{localizedExcerpt(post, locale)}</p>
              </Link>
            </article>
          ))}
        </div>

        {totalPages > 1 ? (
          <nav className={styles.pagination} aria-label={l.page}>
            <span className={`${styles.pageNav} ${styles.pageNavDisabled}`} aria-disabled="true">
              <span aria-hidden>‹</span> <span className={styles.pageNavLabel}>{l.prev}</span>
            </span>
            <span className={styles.pageIndicator}>
              {l.page} <b>{formatSiteNumber(1, locale)}</b> {l.ofPages} <b>{formatSiteNumber(totalPages, locale)}</b>
            </span>
            <span className={styles.paginationWrap}>
              <Link href={`/${locale}/news/topics/${topic.slug}/page/2`}>{formatSiteNumber(2, locale)}</Link>
            </span>
            <Link href={`/${locale}/news/topics/${topic.slug}/page/2`} className={styles.pageNav} aria-label={l.next}>
              <span className={styles.pageNavLabel}>{l.next}</span> <span aria-hidden>›</span>
            </Link>
          </nav>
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

        {relatedProducts.length ? (
          <aside className={styles.portfolioLink}>
            <span>{l.portfolioLink}</span>
            <div className={styles.portfolioChips}>
              {relatedProducts.map((product) => (
                <Link key={product.slug} href={`/${locale}/products/${product.slug}`}>
                  {getProductDisplayName(product, locale)}
                </Link>
              ))}
            </div>
          </aside>
        ) : null}

        <div className={styles.articleBack}>
          <Link href={`/${locale}/news`}>{l.allNews} ↖</Link>
        </div>
      </section>
    </main>
  );
}
