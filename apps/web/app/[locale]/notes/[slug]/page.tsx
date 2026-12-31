import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDailyNoteBySlug,
  getDailyNotes,
  getRelatedDailyNotes,
  type DailyNote,
} from "@/lib/daily-notes";
import { founder, type Locale } from "@/content/founder-site";
import { getRelatedNewsForNote, getRelatedProductsForNote, interlinkBodyHtml, noteArticleInlineRules } from "@/lib/interlink";
import { topicsForText } from "@/lib/news-topics";
import { getProductDisplayName } from "@/content/product-portfolio";
import { formatSiteDate, formatSiteNumber } from "@/lib/locale-format";
import PageBackdrop from "@/components/founder/PageBackdrop";
import ReaderRating from "@/components/founder/ReaderRating";
import styles from "./NoteArticle.module.css";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

/** v21: faint full-page backdrop ، three editorial photos rotated by slug. */
const NOTE_BACKDROPS = [
  "/assets/backgrounds/notes/note-1.jpg",
  "/assets/backgrounds/notes/note-2.jpg",
  "/assets/backgrounds/notes/note-3.jpg",
];
function noteBackdropSrc(slug: string): string {
  const hash = [...slug].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return NOTE_BACKDROPS[hash % NOTE_BACKDROPS.length];
}

export function generateStaticParams() {
  return getDailyNotes().flatMap((note) => [
    { locale: "fa", slug: note.slug },
    { locale: "en", slug: note.slug },
  ]);
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  const fa = locale === "fa";
  const note = getDailyNoteBySlug(slug);
  if (!note) return { title: fa ? "یادداشت پیدا نشد" : "Note not found" };
  const title = fa ? note.titleFa : note.titleEn;
  const description = fa ? note.excerptFa : note.excerptEn;
  const canonical = `${base}/${locale}/notes/${note.slug}`;
  return {
    title,
    description,
    keywords: note.tags,
    alternates: {
      canonical,
      languages: { "fa-IR": `${base}/fa/notes/${note.slug}`, "en-US": `${base}/en/notes/${note.slug}`, "x-default": `${base}/en/notes/${note.slug}` },
    },
    openGraph: {
      title, description, url: canonical, type: "article",
      publishedTime: note.publishedAt,
      authors: [founder.nameEn],
      tags: note.tags,
      locale: fa ? "fa_IR" : "en_US",
      alternateLocale: fa ? ["en_US"] : ["fa_IR"],
      images: [{ url: "/assets/profile/amir-motefaker.png", width: 1024, height: 1024, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

type Labels = Record<string, string>;

function labels(locale: Locale): Labels {
  const fa: Labels = {
    home: "خانه",
    notes: "یادداشت‌ها",
    fromSource: "یادداشت برگرفته از گزارش مرجع",
    editorialNote: "یادداشت تحریریه",
    readingTime: "دقیقه مطالعه",
    editorRating: "امتیاز تحریریه",
    outOf: "از ۵",
    related: "یادداشت‌های دیگر",
    relatedNews: "در اخبار فناوری",
    relatedTopics: "موضوعات خبری مرتبط:",
    relatedProducts: "محصولات مرتبط",
    readSource: "مطالعه گزارش اصلی",
    daily: "یادداشت روزانه",
  };
  const en: Labels = {
    home: "Home",
    notes: "Notes",
    fromSource: "Based on a reference report",
    editorialNote: "Editorial note",
    readingTime: "min read",
    editorRating: "Editorial rating",
    outOf: "of 5",
    related: "More notes",
    relatedNews: "In technology news",
    relatedTopics: "Related news topics:",
    relatedProducts: "Related products",
    readSource: "Read the original report",
    daily: "Daily note",
  };
  return locale === "fa" ? fa : en;
}

export default async function NoteArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug: rawSlug } = await params;
  const locale: Locale = rawLocale === "en" ? "en" : "fa";
  const fa = locale === "fa";
  const l = labels(locale);
  const note: DailyNote | null = getDailyNoteBySlug(rawSlug);
  if (!note) notFound();

  const headline = fa ? note.titleFa : note.titleEn;
  const description = fa ? note.excerptFa : note.excerptEn;
  const readingMinutes = fa ? note.readingMinutesFa : note.readingMinutesEn;
  const category = fa ? note.categoryFa : note.categoryEn;
  const url = `${base}/${locale}/notes/${note.slug}`;
  const related = getRelatedDailyNotes(note.slug, 4);
  // v26: internal backlinks — related news stories + portfolio products, and
  // in-body links on the first mention of a product / thesis / section.
  // v30: restyar-style — up to 2 in-body links to related NOTES as well.
  const relatedNews = getRelatedNewsForNote(note, 2);
  const relatedProducts = getRelatedProductsForNote(note, 2);
  const rawBody = fa ? note.bodyHtmlFa : note.bodyHtmlEn;
  const articleRules = noteArticleInlineRules(note, locale, rawBody);
  const bodyHtml = interlinkBodyHtml(rawBody, locale, url, articleRules);
  // v27: canonical news-topic hubs related to this note (deep internal links).
  const relatedTopics = topicsForText(
    [note.titleFa, note.titleEn, note.excerptFa, note.excerptEn, note.categoryFa, note.categoryEn, ...note.tags].join(" "),
    4,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#note`,
        headline,
        description,
        inLanguage: fa ? "fa-IR" : "en-US",
        datePublished: note.publishedAt,
        dateModified: note.publishedAt,
        articleSection: category,
        keywords: note.tags.join(", "),
        wordCount: readingMinutes * 180,
        timeRequired: `PT${readingMinutes}M`,
        image: [`${base}/assets/profile/amir-motefaker.png`],
        mainEntityOfPage: { "@id": url },
        author: { "@id": `${base}/${locale}#person` },
        publisher: { "@id": `${base}/${locale}#person` },
        isPartOf: { "@id": `${base}/${locale}/notes#notes` },
        citation: note.sourceUrl
          ? { "@type": "CreativeWork", name: note.sourceTitle, url: note.sourceUrl, publisher: note.sourcePublisher }
          : undefined,
      },
      ...(note.rating >= 1
        ? [
            {
              "@type": "Review",
              "@id": `${url}#editorial-rating`,
              itemReviewed: { "@id": `${url}#note` },
              reviewRating: { "@type": "Rating", ratingValue: note.rating, bestRating: 5, worstRating: 1 },
              author: { "@id": `${base}/${locale}#person` },
              ...(note.ratingNoteFa ? { reviewBody: note.ratingNoteFa } : {}),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: l.home, item: `${base}/${locale}` },
          { "@type": "ListItem", position: 2, name: l.notes, item: `${base}/${locale}/notes` },
          { "@type": "ListItem", position: 3, name: category, item: url },
        ],
      },
    ],
  };

  return (
    <main className={styles.page}>
      {/* v21: faint full-page photo backdrop (rotated per note) */}
      <PageBackdrop src={noteBackdropSrc(note.slug)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Cover band ، dedicated editorial identity for daily notes */}
      <section className={styles.cover}>
        <div className={`wrap ${styles.coverInner}`}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href={`/${locale}`}>{l.home}</Link>
            <span>/</span>
            <Link href={`/${locale}/notes`}>{l.notes}</Link>
            <span>/</span>
            <b>{category}</b>
          </nav>

          <div className={styles.chipRow}>
            <span className={styles.dailyChip}>{l.daily}</span>
            {note.sourcePublisher ? (
              <span className={styles.sourceChip}>{note.sourcePublisher}</span>
            ) : null}
            {category ? <span className={styles.catChip}>{category}</span> : null}
          </div>

          <h1 className={styles.headline}>{headline}</h1>
          <p className={styles.standfirst}>{description}</p>

          <div className={styles.byline}>
            <span className={styles.avatar} aria-hidden="true">AM</span>
            <div className={styles.bylineText}>
              <strong>{fa ? founder.nameFa : founder.nameEn}</strong>
              <span>
                <time dateTime={note.publishedAt}>{formatSiteDate(note.publishedAt, locale)}</time>
                <i className={styles.dot} aria-hidden="true" />
                {formatSiteNumber(readingMinutes, locale)} {l.readingTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Body ، reading column with a sticky rail of related notes */}
      <div className={`wrap ${styles.bodyWrap}`}>
        <article className={styles.article} dir={fa ? "rtl" : "ltr"}>
          {note.rating >= 1 ? (
            <div className={styles.ratingBox}>
              <span className={styles.ratingLabel}>{l.editorRating}</span>
              <b className={styles.ratingValue}>
                {formatSiteNumber(note.rating, locale)}
                <small> {l.outOf}</small>
              </b>
              {note.ratingNoteFa ? <p>{note.ratingNoteFa}</p> : null}
            </div>
          ) : null}

          <div
            className={styles.prose}
            // Note bodies are generated by the site's own editorial pipeline and
            // validated at build time; tags are limited to p/h2/strong/em/a.
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />

          {note.tags.length > 0 ? (
            <div className={styles.tags}>
              {note.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          ) : null}

          {/* v30: reader star rating (owner request) — stored per-browser */}
          <ReaderRating kind="note" slug={note.slug} locale={locale} />

          {/* v27: linked canonical topic hubs */}
          {relatedTopics.length ? (
            <div className={styles.topicRow}>
              <span className={styles.topicRowLabel}>{l.relatedTopics}</span>
              {relatedTopics.map((topic) => (
                <Link key={topic.slug} href={`/${locale}/news/topics/${topic.slug}`} className={styles.topicRowLink}>
                  {fa ? topic.nameFa : topic.nameEn} <b aria-hidden>↗</b>
                </Link>
              ))}
            </div>
          ) : null}

          {note.sourceUrl ? (
            <aside className={styles.sourceBox}>
              <span>{l.fromSource}</span>
              <strong>{note.sourceTitle}</strong>
              <em>{note.sourcePublisher}</em>
              <a href={note.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                {l.readSource} ↗
              </a>
            </aside>
          ) : null}

          {relatedNews.length ? (
            <aside className={styles.relatedNewsBox}>
              <span>{l.relatedNews}</span>
              <ul>
                {relatedNews.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/${locale}/news/${item.slug}`}>
                      <strong>{fa ? item.title : item.titleEn || item.title}</strong>
                      <em>{formatSiteDate(item.date, locale)}</em>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}

          {relatedProducts.length ? (
            <aside className={styles.relatedProductsBox}>
              <span>{l.relatedProducts}</span>
              <div>
                {relatedProducts.map((product) => (
                  <Link key={product.slug} href={`/${locale}/products/${product.slug}`}>
                    {getProductDisplayName(product, locale)} ↗
                  </Link>
                ))}
              </div>
            </aside>
          ) : null}

          <section className={styles.authorBox}>
            <span className={styles.avatarLg} aria-hidden="true">AM</span>
            <div>
              <strong>{fa ? founder.nameFa : founder.nameEn}</strong>
              <p>
                {fa
                  ? "کارآفرین و علاقه‌مند به فناوری؛ سازنده محصولات داده‌محور و نویسنده یادداشت‌های روزانه درباره استراتژی، برند و هوش مصنوعی."
                  : "Entrepreneur and technology enthusiast; builder of data-driven products and author of daily notes on strategy, brand and AI."}
              </p>
            </div>
          </section>
        </article>

        {related.length > 0 ? (
          <aside className={styles.rail} dir={fa ? "rtl" : "ltr"}>
            <span className={styles.railTitle}>{l.related}</span>
            {related.map((r) => (
              <Link key={r.slug} href={`/${locale}/notes/${r.slug}`} className={styles.railCard}>
                <span>{fa ? r.categoryFa : r.categoryEn}</span>
                <strong>{fa ? r.titleFa : r.titleEn}</strong>
                <em>{formatSiteDate(r.publishedAt, locale)}</em>
              </Link>
            ))}
            <Link href={`/${locale}/notes`} className={styles.railAll}>
              {l.notes} ↗
            </Link>
          </aside>
        ) : null}
      </div>
    </main>
  );
}
