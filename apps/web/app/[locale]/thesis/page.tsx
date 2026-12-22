import type { Metadata } from "next";
import ThesisPageV2, { thesisFaq, type ThesisRelatedNote } from "@/components/founder/ThesisPageV2";
import { getThesisNotes } from "@/lib/interlink";
import { formatSiteDate } from "@/lib/locale-format";
import type { Locale } from "@/content/founder-site";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

/* v24 (2026-12-20): full SEO + GEO rewrite of the thesis metadata.
   datePublished = first commit of the thesis page (git 219106f, 2026-11-27);
   dateModified = this redesign. FAQPage schema mirrors the visible FAQ
   content exactly (single source: thesisFaq in ThesisPageV2). */

const PUBLISHED = "2026-11-27T00:00:00+03:30";
const MODIFIED = "2026-12-20T00:00:00+03:30";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  const fa = locale === "fa";
  const title = fa
    ? "نگاه من | امیر متفکر — چارچوب ساخت محصول و هوش مصنوعی"
    : "Product Thesis | Amir Motefaker — How I Build AI-First Products";
  const description = fa
    ? "چارچوب فکری امیر متفکر برای ساخت محصول: مسئله قبل از فناوری، محصول قبل از نمایش و سیستم قبل از ویژگی؛ نقش هوش مصنوعی در محصولات فارسی‌محور، پرسش‌های پرتکرار و آزمون واقعی این نگاه در پرتفوی ۱۵ محصولی."
    : "Amir Motefaker's product thesis: problem before technology, product before presentation and systems before features; the role of AI in Persian-first products, FAQs and how a 15-product portfolio tests these principles.";
  const canonical = `${base}/${locale}/thesis`;
  const keywords = fa
    ? ["نگاه من", "نگاه امیر متفکر", "فلسفه ساخت محصول", "استراتژی محصول", "ساخت محصول دیجیتال", "هوش مصنوعی محصول‌محور", "محصولات فارسی", "کارآفرینی فناوری", "تجربه کاربری", "چارچوب تصمیم‌گیری محصول"]
    : ["Amir Motefaker thesis", "product philosophy", "product strategy", "AI-first products", "Persian-first products", "problem before technology", "technology entrepreneurship", "user experience", "product decision framework"];
  const image = `${base}/assets/profile/amir-motefaker.png`;
  return {
    title,
    description,
    keywords,
    authors: [{ name: fa ? "امیر متفکر" : "Amir Motefaker", url: `${base}/${locale}/about` }],
    creator: fa ? "امیر متفکر" : "Amir Motefaker",
    alternates: { canonical, languages: { "fa-IR": `${base}/fa/thesis`, "en-US": `${base}/en/thesis`, "x-default": `${base}/en/thesis` } },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      locale: fa ? "fa_IR" : "en_US",
      alternateLocale: fa ? ["en_US"] : ["fa_IR"],
      siteName: fa ? "امیر متفکر" : "Amir Motefaker",
      publishedTime: PUBLISHED,
      modifiedTime: MODIFIED,
      authors: [fa ? "امیر متفکر" : "Amir Motefaker"],
      images: [{ url: image, width: 1024, height: 1024, alt: fa ? "امیر متفکر — نگاه من به ساخت محصول" : "Amir Motefaker — product thesis" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  const fa = locale === "fa";
  const pageUrl = `${base}/${locale}/thesis`;
  const personId = `${base}/${locale}/#person`;
  const websiteId = `${base}/${locale}/#website`;
  const author = fa ? "امیر متفکر" : "Amir Motefaker";
  const headline = fa ? "نگاه امیر متفکر به محصول، هوش مصنوعی و فناوری" : "Amir Motefaker on Product, AI & Technology";
  const description = fa
    ? "چارچوب فکری امیر متفکر برای ساخت محصول و سیستم‌های فناوری: مسئله قبل از فناوری، محصول قبل از نمایش، سیستم قبل از ویژگی."
    : "Amir Motefaker's framework for building products and technology systems: problem before technology, product before presentation, systems before features.";
  const image = `${base}/assets/profile/amir-motefaker.png`;

  // v26: internal backlinks — thesis principles grounded in real notes.
  const relatedNotes: ThesisRelatedNote[] = getThesisNotes(3).map((note) => ({
    href: `/${locale}/notes/${note.slug}`,
    title: fa ? note.titleFa : note.titleEn,
    excerpt: fa ? note.excerptFa : note.excerptEn,
    date: formatSiteDate(note.publishedAt, locale),
  }));

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#thesis`,
        headline,
        description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        inLanguage: fa ? "fa-IR" : "en-US",
        image,
        datePublished: PUBLISHED,
        dateModified: MODIFIED,
        wordCount: 900,
        articleSection: fa ? "نگاه من" : "Product Thesis",
        keywords: fa
          ? ["نگاه امیر متفکر", "فلسفه ساخت محصول", "هوش مصنوعی", "کارآفرینی فناوری", "محصولات فارسی"]
          : ["Amir Motefaker thesis", "product philosophy", "AI-first products", "Persian-first products"],
        author: { "@id": personId },
        publisher: { "@id": personId },
        isPartOf: { "@id": websiteId },
        about: fa
          ? ["استراتژی محصول", "هوش مصنوعی", "محصولات دیجیتال", "کارآفرینی فناوری"]
          : ["Product Strategy", "Artificial Intelligence", "Digital Products", "Technology Entrepreneurship"],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: thesisFaq[locale].map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: fa ? "خانه" : "Home", item: `${base}/${locale}` },
          { "@type": "ListItem", position: 2, name: fa ? "نگاه من" : "Thesis", item: pageUrl },
        ],
      },
    ],
  };

  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} /><ThesisPageV2 locale={locale} relatedNotes={relatedNotes} /></>;
}
