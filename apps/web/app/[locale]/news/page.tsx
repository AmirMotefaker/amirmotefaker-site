import type { Metadata } from "next";
import Link from "next/link";
import { getNewsPage, getNewsCount } from "@/lib/news";
import { topicsForPost, getTopicCounts, newsTopics } from "@/lib/news-topics";
import TopicCloud from "@/components/news/TopicCloud";
import { localizedTitle, localizedExcerpt } from "@/lib/news-locale";
import { formatSiteDate, formatSiteNumber } from "@/lib/locale-format";
import type { Locale } from "@/content/founder-site";
import { finalPublicProductPortfolio as canonicalProductPortfolio } from "@/content/final-public-product-portfolio";
import { getProductDisplayName } from "@/content/product-portfolio";
import NewsSearchTrigger from "@/components/news/NewsSearchTrigger";
import styles from "./NewsExperience.module.css";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

/** Render editorial rating stars (1..5, half steps) for a news item. */
function RatingStars({ value, locale }: { value: number; locale: Locale }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const aria = `${value} / 5`;
  return (
    <span className={styles.ratingBadge} role="img" aria-label={aria} title={aria} dir="ltr">
      <b className={styles.ratingValue}>{formatSiteNumber(value, locale)}</b>
      <span className={styles.ratingStars} aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <i key={i} className={i < full ? styles.starFull : i === full && half ? styles.starHalf : styles.starEmpty}>
            ★
          </i>
        ))}
      </span>
    </span>
  );
}

const labels = {
  fa: {
    eyebrow: "تحریریه فناوری",
    title: "اخبار فناوری و هوش مصنوعی",
    lead: "آرشیو زنده هوش مصنوعی، نرم‌افزار، محصولات دیجیتال و روندهایی که آینده ساخت محصول را شکل می‌دهند.",
    autoUpdate: "به‌روزرسانی خودکار روزانه",
    autoUpdateHint: "هر روز ۵ خبر تاپ فناوری و هوش مصنوعی",
    search: "جستجو در آرشیو…",
    total: "مطلب",
    subjects: "موضوع اختصاصی",
    searchButton: "جستجو",
    close: "بستن",
    searchPlaceholder: "عنوان یا کلیدواژه…",
    noResult: "نتیجه‌ای پیدا نشد.",
    readingTime: "دقیقه مطالعه",
    view: "خواندن خبر",
    topicsCloud: "دسته‌بندی‌های خبری",
    latest: "تازه‌ترین مطالب",
    page: "صفحه",
    ofPages: "از",
    prev: "قبلی",
    next: "بعدی",
    first: "اول",
    fromNewsToProduct: "از خبر به محصول",
    fromNewsToProductLead: "خبرهای فناوری را می‌توان در امتداد همان حوزه‌هایی دید که در آن محصول ساخته می‌شود.",
    relatedProducts: "پیوند با پرتفوی",
    daily: "خبر روز",
    archive: "آرشیو",
  },
  en: {
    eyebrow: "TECH NEWSROOM",
    title: "Technology & AI News",
    lead: "A living archive of AI, software, digital products and the trends shaping how products get built.",
    autoUpdate: "Updated automatically every day",
    autoUpdateHint: "Top 5 technology and AI stories each morning",
    search: "Search the archive…",
    total: "stories",
    subjects: "dedicated topics",
    searchButton: "Search",
    close: "Close",
    searchPlaceholder: "Title or keyword…",
    noResult: "No results found.",
    readingTime: "min read",
    view: "Read story",
    topicsCloud: "News topics",
    latest: "Latest stories",
    page: "Page",
    ofPages: "of",
    prev: "Previous",
    next: "Next",
    first: "First",
    fromNewsToProduct: "From news to product",
    fromNewsToProductLead: "Technology news maps onto the exact spaces where products are being built.",
    relatedProducts: "Portfolio link",
    daily: "Daily pick",
    archive: "Archive",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  const fa = locale === "fa";
  const url = `${base}/${locale}/news`;
  const title = fa ? "اخبار فناوری و هوش مصنوعی | امیر متفکر" : "Technology & AI News | Amir Motefaker";
  const description = fa
    ? `آرشیو ${formatSiteNumber(getNewsCount(), locale)} خبر و نوشته فناوری امیر متفکر؛ هوش مصنوعی، نرم‌افزار، محصولات دیجیتال و روندهای فناوری ، به‌روزرسانی خودکار روزانه.`
    : `An archive of ${getNewsCount()} technology and AI stories from Amir Motefaker ، software, digital products and technology trends, updated automatically every day.`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "fa-IR": `${base}/fa/news`, "en-US": `${base}/en/news`, "x-default": `${base}/en/news` },
      types: { "application/rss+xml": `${base}/feed.xml` },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: fa ? "امیر متفکر، علاقه‌مند به فناوری" : "Amir Motefaker, Tech-savvy",
      locale: fa ? "fa_IR" : "en_US",
      alternateLocale: fa ? ["en_US"] : ["fa_IR"],
      images: [{ url: "/assets/profile/amir-motefaker.png", width: 1024, height: 1024, alt: fa ? "اخبار فناوری امیر متفکر" : "Amir Motefaker technology news" }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  const fa = locale === "en" ? false : true;
  const l = labels[locale];
  const { posts, totalPages, total } = getNewsPage(1);
  const [lead, ...rest] = posts;
  const topicCounts = new Map(getTopicCounts().map(({ topic, count }) => [topic.slug, count]));
  const personId = `${base}/${locale}#person`;

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${base}/${locale}/news#collection`,
    name: l.title,
    url: `${base}/${locale}/news`,
    inLanguage: fa ? "fa-IR" : "en-US",
    creator: { "@id": personId },
    isPartOf: { "@id": `${base}/${locale}#website` },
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
  };

  return (
    <main className={styles.newsroom}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />

      <section className={styles.hero}>
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>{l.eyebrow}</span>
            <h1>{l.title}</h1>
            <p>{l.lead}</p>
            <NewsSearchTrigger locale={locale} />
          </div>
          <aside className={styles.heroStats}>
            <div>
              <strong>{formatSiteNumber(total, locale)}</strong>
              <span>{l.total}</span>
            </div>
            <div>
              <strong>{formatSiteNumber(newsTopics.length, locale)}</strong>
              <span>{l.subjects}</span>
            </div>
            <div className={styles.liveBadge}>
              <i />
              <div>
                <strong>{l.autoUpdate}</strong>
                <span>{l.autoUpdateHint}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className={`wrap ${styles.body}`}>
        {/* v27: the 13 canonical topic hubs — primary internal-link surface */}
        <TopicCloud locale={locale} title={l.topicsCloud} counts={topicCounts} />

        {lead ? (
          <article className={styles.lead}>
            <Link href={`/${locale}/news/${lead.slug}`} className={styles.leadLink}>
              <div className={styles.leadMeta}>
                {lead.origin === "daily" ? <span className={styles.dailyChip}>{l.daily}</span> : null}
                <time dateTime={lead.date}>{formatSiteDate(lead.date, locale)}</time>
                <span>
                  {formatSiteNumber(lead.readingMinutes, locale)} {l.readingTime}
                </span>
                {lead.rating && typeof lead.rating === "number" && lead.rating >= 1 ? <RatingStars value={lead.rating} locale={locale} /> : null}
                {topicsForPost(lead).slice(0, 2).map((t) => (
                  <span key={t.slug} className={styles.catChip}>
                    {fa ? t.nameFa : t.nameEn}
                  </span>
                ))}
              </div>
              <h2>{localizedTitle(lead, locale)}</h2>
              <p>{lead.excerptEn && !fa ? lead.excerptEn : lead.excerpt}</p>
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
                  {typeof post.rating === "number" && post.rating >= 1 ? <RatingStars value={post.rating} locale={locale} /> : null}
                </div>
                <h3>{localizedTitle(post, locale)}</h3>
                <p>{localizedExcerpt(post, locale)}</p>
                <div className={styles.cardTags}>
                  {topicsForPost(post).slice(0, 2).map((t) => (
                    <span key={t.slug}>{fa ? t.nameFa : t.nameEn}</span>
                  ))}
                  {post.origin === "daily" ? <span className={styles.dailyChip}>{l.daily}</span> : null}
                </div>
              </Link>
            </article>
          ))}
        </div>

        {totalPages > 1 ? (() => {
          const page = 1;
          const pageHref = (n: number) => (n === 1 ? `/${locale}/news` : `/${locale}/news/page/${n}`);
          const windowPages = [...new Set([1, 2, 3, totalPages])]
            .filter((n) => n >= 1 && n <= totalPages)
            .sort((a, b) => a - b);
          return (
            <nav className={styles.pagination} aria-label={l.page}>
              <span className={`${styles.pageNav} ${styles.pageNavDisabled}`} aria-disabled="true">
                <span aria-hidden>‹</span> <span className={styles.pageNavLabel}>{l.prev}</span>
              </span>
              <span className={styles.pageIndicator}>
                {l.page} <b>{formatSiteNumber(page, locale)}</b> {l.ofPages} <b>{formatSiteNumber(totalPages, locale)}</b>
              </span>
              {windowPages.map((n, i, arr) => (
                <span key={n} className={styles.paginationWrap}>
                  {i > 0 && arr[i - 1] !== n - 1 ? <b className={styles.dots}>…</b> : null}
                  <Link
                    href={pageHref(n)}
                    aria-current={n === page ? "page" : undefined}
                    className={n === page ? styles.activePage : undefined}
                  >
                    {formatSiteNumber(n, locale)}
                  </Link>
                </span>
              ))}
              <Link href={pageHref(2)} className={styles.pageNav} aria-label={l.next}>
                <span className={styles.pageNavLabel}>{l.next}</span> <span aria-hidden>›</span>
              </Link>
            </nav>
          );
        })() : null}

        <aside className={styles.portfolioLink}>
          <span>{l.fromNewsToProduct}</span>
          <p>{l.fromNewsToProductLead}</p>
          <div className={styles.portfolioChips}>
            {canonicalProductPortfolio.map((product) => (
              <Link key={product.slug} href={`/${locale}/products/${product.slug}`}>
                {getProductDisplayName(product, locale)}
              </Link>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
