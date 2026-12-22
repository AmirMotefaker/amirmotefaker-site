import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { newsTopics, getTopicBySlug, getTopicPage, getTopicCounts } from "@/lib/news-topics";
import { localizedTitle, localizedExcerpt } from "@/lib/news-locale";
import { formatSiteDate, formatSiteNumber } from "@/lib/locale-format";
import type { Locale } from "@/content/founder-site";
import TopicCloud from "@/components/news/TopicCloud";
import styles from "../../../../NewsExperience.module.css";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

/**
 * v27: topic hub pagination (pages 2..N per topic, 12 per page).
 * Only the hub page itself is canonical; deep pages are noindex/follow
 * exactly like the main news archive pagination.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  const params: { locale: string; slug: string; page: string }[] = [];
  for (const topic of newsTopics) {
    const { totalPages } = getTopicPage(topic.slug, 1);
    for (const locale of ["fa", "en"]) {
      for (let page = 2; page <= totalPages; page += 1) {
        params.push({ locale, slug: topic.slug, page: String(page) });
      }
    }
  }
  return params;
}

const labels = {
  fa: {
    eyebrow: "دسته‌بندی خبری",
    stories: "خبر",
    readingTime: "دقیقه مطالعه",
    page: "صفحه",
    ofPages: "از",
    prev: "قبلی",
    next: "بعدی",
    cloudTitle: "سایر دسته‌بندی‌های خبری",
    back: "بازگشت به موضوع",
  },
  en: {
    eyebrow: "NEWS TOPIC",
    stories: "stories",
    readingTime: "min read",
    page: "Page",
    ofPages: "of",
    prev: "Previous",
    next: "Next",
    cloudTitle: "More news topics",
    back: "Back to topic",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string; page: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug, page: rawPage } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "fa";
  const fa = locale === "fa";
  const topic = getTopicBySlug(slug);
  if (!topic) return {};
  const page = Math.max(2, Number(rawPage) || 2);
  const url = `${base}/${locale}/news/topics/${topic.slug}/page/${page}`;
  const title = fa
    ? `اخبار ${topic.titleFa} — صفحه ${formatSiteNumber(page, locale)} | امیر متفکر`
    : `${topic.titleEn} News — Page ${page} | Amir Motefaker`;
  return {
    title,
    alternates: {
      canonical: url,
      languages: {
        "fa-IR": `${base}/fa/news/topics/${topic.slug}/page/${page}`,
        "en-US": `${base}/en/news/topics/${topic.slug}/page/${page}`,
        "x-default": `${base}/en/news/topics/${topic.slug}/page/${page}`,
      },
    },
    robots: { index: false, follow: true },
  };
}

export default async function TopicListPage({ params }: { params: Promise<{ locale: string; slug: string; page: string }> }) {
  const { locale: rawLocale, slug, page: rawPage } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "fa";
  const fa = locale === "fa";
  const l = labels[locale];
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();
  const requested = Math.max(2, Number(rawPage) || 2);
  const { posts, page, totalPages } = getTopicPage(topic.slug, requested);
  if (page !== requested || requested < 2) notFound();

  const counts = new Map(getTopicCounts().map(({ topic: t, count }) => [t.slug, count]));
  const pageHref = (n: number) =>
    n === 1 ? `/${locale}/news/topics/${topic.slug}` : `/${locale}/news/topics/${topic.slug}/page/${n}`;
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
            <span className={styles.eyebrow}>{l.eyebrow}</span>
            <h1>
              {fa ? topic.titleFa : topic.titleEn}{" "}
              <small>{`${fa ? "صفحه" : "Page"} ${formatSiteNumber(page, locale)}`}</small>
            </h1>
          </div>
          <aside className={styles.heroStats}>
            <div>
              <strong>{formatSiteNumber(getTopicPage(topic.slug, 1).total, locale)}</strong>
              <span>{l.stories}</span>
            </div>
          </aside>
        </div>
      </section>

      <section className={`wrap ${styles.body}`}>
        <TopicCloud locale={locale} active={topic.slug} title={l.cloudTitle} counts={counts} />

        <div className={styles.grid}>
          {posts.map((post) => (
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

        <nav className={styles.pagination} aria-label={fa ? topic.titleFa : topic.titleEn}>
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
          <span className={styles.paginationDesktop}>
            {desktopPages.map((n, i, arr) => (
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
          <span className={styles.paginationMobile}>
            {mobilePages.map((n, i, arr) => (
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
          <Link
            href={pageHref(Math.min(totalPages, page + 1))}
            className={`${styles.pageNav} ${page >= totalPages ? styles.pageNavDisabled : ""}`}
            aria-disabled={page >= totalPages}
            aria-label={l.next}
          >
            <span className={styles.pageNavLabel}>{l.next}</span> <span aria-hidden>›</span>
          </Link>
        </nav>

        <div className={styles.articleBack}>
          <Link href={`/${locale}/news/topics/${topic.slug}`}>{l.back} ↖</Link>
        </div>
      </section>
    </main>
  );
}
