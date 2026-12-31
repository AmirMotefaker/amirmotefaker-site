import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import FounderShell from "@/components/founder/FounderShell";
import { founder, type Locale } from "@/content/founder-site";
import { finalPublicProductPortfolio } from "@/content/final-public-product-portfolio";
import { getProductDisplayName } from "@/content/product-portfolio";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

function resolveLocale(raw: string): Locale {
  if (raw === "fa" || raw === "en") return raw;
  notFound();
}

/**
 * Both locales are fully prerendered. This covers every static page under
 * [locale] for the static-export build (ArvanCloud Object Storage hosting);
 * leaf segments with their own generateStaticParams (news, notes, products)
 * build on top of it.
 */
export function generateStaticParams() {
  return [{ locale: "fa" }, { locale: "en" }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const fa = locale === "fa";
  const title = fa
    ? { absolute: "امیر متفکر | کارآفرین، علاقه‌مند به فناوری" }
    : { absolute: "Amir Motefaker | Entrepreneur & Tech Enthusiast" };
  const description = fa
    ? "وب‌سایت رسمی امیر متفکر؛ کارآفرین و سازنده محصولات فناوری با بیش از ۳۰ سال حضور در فناوری و پرتفویی شامل رستیار، پرایم‌سیستم، لینک‌رسان، فارسیو، فهمیو، زبدینو، ایده‌جو، تسویا، وایران، دارمیک و فیلم‌ترک."
    : "Official website of Amir Motefaker, an entrepreneur and technology product builder with 30+ years in technology and an 11-product portfolio spanning AI, FinTech, education, health, tourism, media and digital infrastructure.";

  return {
    title,
    description,
    keywords: fa
      ? ["امیر متفکر", "امیرمتفکر", "amirmotefaker", "کارآفرین فناوری", "کارآفرینی", "کارآفرینی فناوری", "کسب و کار", "کسب‌وکار دیجیتال", "استارتاپ ایرانی", "محصولات فناوری", "هوش مصنوعی", "فناوری مالی", "فناوری سلامت", "فناوری گردشگری", "فناوری آموزشی", "رستیار", "پرایم‌سیستم", "لینک‌رسان", "فارسیو", "فهمیو", "زبدینو", "ایده‌جو", "تسویا", "وایران", "دارمیک", "فیلم‌ترک"]
      : ["Amir Motefaker", "amirmotefaker", "technology entrepreneur", "entrepreneurship", "business", "startup", "Iranian entrepreneur", "technology products", "artificial intelligence", "FinTech", "digital health", "travel technology", "education technology", "RestYar", "PrimeSYS", "LinkResan", "Farsio", "Fahmio", "Zobdino", "IdehJo", "Tasvia", "Vayran", "Darmic", "FilmTrack"],
    alternates: {
      canonical: `/${locale}`,
      languages: { "fa-IR": "/fa", "en-US": "/en", "x-default": "/en" },
    },
    openGraph: {
      type: "profile",
      locale: fa ? "fa_IR" : "en_US",
      alternateLocale: fa ? ["en_US"] : ["fa_IR"],
      url: `${base}/${locale}`,
      siteName: fa ? "امیر متفکر" : "Amir Motefaker",
      title,
      description,
      images: [{ url: "/assets/profile/amir-motefaker.png", width: 1024, height: 1024, alt: fa ? founder.nameFa : founder.nameEn }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/assets/profile/amir-motefaker.png"] },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: {
      "geo.region": "IR-07",
      "geo.placename": "Tehran, Iran",
      ICBM: "35.6892, 51.3890",
    },
  };
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const fa = locale === "fa";
  const personId = `${base}/${locale}/#person`;
  const websiteId = `${base}/${locale}/#website`;
  const aboutUrl = `${base}/${locale}/about`;
  const knowsAbout = fa
    ? ["کارآفرینی فناوری", "هوش مصنوعی", "طراحی و توسعه محصول دیجیتال", "فناوری مالی", "فناوری آموزشی", "فناوری سلامت", "فناوری گردشگری", "رسانه دیجیتال", "زیرساخت نرم‌افزار", "تجربه کاربری"]
    : ["Technology Entrepreneurship", "Artificial Intelligence", "Digital Product Development", "FinTech", "Education Technology", "Health Technology", "Travel Technology", "Digital Media", "Software Infrastructure", "User Experience"];

  const productRefs = finalPublicProductPortfolio.map((product) => ({
    "@id": `${base}/${locale}/products/${product.slug}#product`,
  }));

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: fa ? founder.nameFa : founder.nameEn,
        alternateName: fa ? founder.nameEn : founder.nameFa,
        url: aboutUrl,
        mainEntityOfPage: { "@id": `${aboutUrl}#profile` },
        image: { "@type": "ImageObject", url: `${base}/assets/profile/amir-motefaker.png` },
        description: fa
          ? "امیر متفکر، کارآفرین و سازنده مجموعه‌ای از محصولات مستقل فناوری در حوزه‌های هوش مصنوعی، فناوری مالی، آموزش، سلامت، گردشگری، رسانه و زیرساخت دیجیتال است."
          : "Amir Motefaker is an entrepreneur and builder of independent technology products across AI, FinTech, education, health, tourism, media and digital infrastructure.",
        jobTitle: fa ? "کارآفرین و سازنده محصولات فناوری" : "Entrepreneur and Technology Product Builder",
        sameAs: [
          founder.github,
          founder.linkedin,
          founder.x,
          founder.kaggle,
          founder.instagram,
          founder.telegram,
          founder.whatsapp,
          founder.bale,
          founder.rubika,
          founder.soroush,
        ].filter(Boolean),
        knowsAbout,
        memberOf: fa
          ? [
            "سازمان نظام صنفی رایانه‌ای",
            "اتاق بازرگانی، صنایع، معادن و کشاورزی ایران",
            "اتحادیه صنف خدمات رایانه‌ای",
            "اتحادیه کشوری کسب و کارهای فضای مجازی",
          ]
          : [
            "Computer Guild Organization",
            "Iran Chamber of Commerce, Industries, Mines and Agriculture",
            "Computer Services Guild Union",
            "National Union of Virtual-Business Enterprises",
          ],
        hasCredential: fa
          ? [
            "پروانه مشاوره نظام ملی مدیریت امنیت اطلاعات",
            "پروانه فعالیت شورای عالی انفروماتیک",
          ]
          : [
            "National Information Security Management System consultant license",
            "Supreme Council of Informatics activity license",
          ],
        owns: productRefs,
        subjectOf: productRefs,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: fa ? "وب‌سایت رسمی امیر متفکر" : "Official Website of Amir Motefaker",
        alternateName: fa ? "Amir Motefaker" : "امیر متفکر",
        url: `${base}/${locale}`,
        inLanguage: fa ? "fa-IR" : "en-US",
        publisher: { "@id": personId },
        about: { "@id": personId },
        hasPart: [
          { "@type": "CollectionPage", name: fa ? "پرتفوی محصولات" : "Product Portfolio", url: `${base}/${locale}/products` },
          { "@type": "ProfilePage", name: fa ? "درباره امیر متفکر" : "About Amir Motefaker", url: aboutUrl },
          { "@type": "CollectionPage", name: fa ? "اخبار فناوری" : "Technology News", url: `${base}/${locale}/news` },
          { "@type": "CollectionPage", name: fa ? "یادداشت‌ها" : "Notes", url: `${base}/${locale}/notes` },
        ],
      },
      ...finalPublicProductPortfolio.map((product) => ({
        "@type": "SoftwareApplication",
        "@id": `${base}/${locale}/products/${product.slug}#product`,
        name: getProductDisplayName(product, locale),
        url: `${base}/${locale}/products/${product.slug}`,
        description: fa ? product.shortDescriptionFa : product.shortDescriptionEn,
        applicationCategory: product.category,
        operatingSystem: "Web",
        isAccessibleForFree: true,
        ...(product.domain ? { sameAs: [`https://${product.domain}`] } : {}),
        creator: { "@id": personId },
        inLanguage: fa ? "fa-IR" : "en-US",
      })),
    ],
  };

  return (
    <FounderShell locale={locale}>
      {/* v26: the static export bakes lang="fa" dir="rtl" into every page from
          the root layout; this zero-dependency inline script corrects lang/dir
          for English pages before first paint (crawlers rely on hreflang,
          which every page already declares fa-IR / en-US / x-default). */}
      {fa ? null : (
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;if(d.getAttribute('lang')!=='en')d.setAttribute('lang','en');if(d.getAttribute('dir')!=='ltr')d.setAttribute('dir','ltr');})();",
          }}
        />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      {children}
    </FounderShell>
  );
}
