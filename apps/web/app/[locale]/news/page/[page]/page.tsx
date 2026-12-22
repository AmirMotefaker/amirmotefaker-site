import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsPage, getNewsCount } from "@/lib/news";
import { topicsForPost, getTopicCounts } from "@/lib/news-topics";
import TopicCloud from "@/components/news/TopicCloud";
import { localizedTitle, localizedExcerpt } from "@/lib/news-locale";
import { formatSiteDate, formatSiteNumber } from "@/lib/locale-format";
import type { Locale } from "@/content/founder-site";
import NewsSearchTrigger from "@/components/news/NewsSearchTrigger";
import styles from "../../NewsExperience.module.css";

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
    title: "اخبار فناوری و هوش مصنوعی",
    page: "صفحه",
    ofPages: "از",
    readingTime: "دقیقه مطالعه",
    prev: "قبلی",
    next: "بعدی",
    daily: "خبر روز",
    newsroom: "تحریریه فناوری",
    topicsCloud: "دسته‌بندی‌های خبری",
  },
  en: {
    title: "Technology & AI News",
    page: "Page",
    ofPages: "of",
    readingTime: "min read",
    prev: "Previous",
    next: "Next",
    daily: "Daily pick",
    newsroom: "TECH NEWSROOM",
    topicsCloud: "News topics",
  },
} as const;

export const dynamicParams = false;

export function generateStaticParams() {
  const totalPages = Math.max(1, Math.ceil(getNewsCount() / 12));
  const params: { locale: string; page: string }[] = [];
  for (const locale of ["fa", "en"]) {
    for (let page = 2; page <= totalPages; page += 1) {
      params.push({ locale, page: String(page) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; page: string }>;
}): Promise<Metadata> {
  const { locale: raw, page: rawPage } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  const fa = locale === "en" ? false : true;
  const { page } = getNewsPage(Math.max(2, Number(rawPage) || 2));
  const url = `${base}/${locale}/news/page/${page}`;
  const title = `${labels[locale].title} ، ${fa ? "صفحه" : "Page"} ${formatSiteNumber(page, locale)}`;
  return {
    title,
    alternates: {
      canonical: url,
      languages: {
        "fa-IR": `${base}/fa/news/page/${page}`,
        "en-US": `${base}/en/news/page/${page}`,
        "x-default": `${base}/en/news/page/${page}`,
      },
    },
    robots: { index: false, follow: true },
  };
}

/** Numbered page window with ellipses. Rendered twice (desktop + mobile
 *  windows) and toggled by CSS so phones never overflow the pill row. */
function PageWindow({
  pages,
  page,
  pageHref,
  locale,
  className,
}: {
  pages: number[];
  page: number;
  pageHref: (n: number) => string;
  locale: Locale;
  className?: string;
}) {
  return (
    <span className={className}>
      {pages.map((n, i, arr) => (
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
    </span>
  );
}

export default async function NewsListPage({ params }: { params: Promise<{ locale: string; page: string }> }) {
  const { locale: raw, page: rawPage } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  const fa = locale === "en" ? false : true;
  const l = labels[locale];
  const requested = Math.max(2, Number(rawPage) || 2);
  const { posts, page, totalPages } = getNewsPage(requested);
  if (page !== requested || requested < 2) notFound();

  const pageHref = (n: number) => (n === 1 ? `/${locale}/news` : `/${locale}/news/page/${n}`);
  const topicCounts = new Map(getTopicCounts().map(({ topic, count }) => [topic.slug, count]));
  // desktop window: first, neighbours, last ، mobile window drops the leading
  // "1 …" pair on deep pages so the pill row always fits a 360px phone
  const desktopPages = [...new Set([1, page - 1, page, page + 1, totalPages])]
    .filter((n) => n >= 1 && n <= totalPages)
    .sort((a, b) => a - b);
  const mobilePages = (page <= 3
    ? [...new Set([1, 2, 3, totalPages])]
    : [...new Set([page - 1, page, page + 1, totalPages])]
  )
    .filter((n) => n >= 1 && n <= totalPages)
    .sort((a, b) => a - b);

  return (
    <main className={styles.newsroom}>
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>{l.newsroom}</span>
            <h1>
              {l.title} <small>{`${fa ? "صفحه" : "Page"} ${formatSiteNumber(page, locale)}`}</small>
            </h1>
            <NewsSearchTrigger locale={locale} />
          </div>
        </div>
      </section>

      <section className={`wrap ${styles.body}`}>
        {/* v27: canonical topic hubs reachable from every archive page */}
        <TopicCloud locale={locale} title={l.topicsCloud} counts={topicCounts} />

        <div className={styles.grid}>
          {posts.map((post) => (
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

        <nav className={styles.pagination} aria-label={l.title}>
          <Link
            href={pageHref(Math.max(1, page - 1))}
            className={`${styles.pageNav} ${page <= 1 ? styles.pageNavDisabled : ""}`}
            aria-disabled={page <= 1}
            aria-label={l.prev}
          >
            <span aria-hidden>‹</span> <span className={styles.pageNavLabel}>{l.prev}</span>
          </Link>
          <span className={styles.pageIndicator}>
            {l.page} <b>{formatSiteNumber(page, locale)}</b> {l.ofPages} <b>{formatSiteNumber(totalPages, locale)}</b>
          </span>
          <PageWindow pages={desktopPages} page={page} pageHref={pageHref} locale={locale} className={styles.paginationDesktop} />
          <PageWindow pages={mobilePages} page={page} pageHref={pageHref} locale={locale} className={styles.paginationMobile} />
          <Link
            href={pageHref(Math.min(totalPages, page + 1))}
            className={`${styles.pageNav} ${page >= totalPages ? styles.pageNavDisabled : ""}`}
            aria-disabled={page >= totalPages}
            aria-label={l.next}
          >
            <span className={styles.pageNavLabel}>{l.next}</span> <span aria-hidden>›</span>
          </Link>
        </nav>
      </section>
    </main>
  );
}
