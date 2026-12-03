import type { Metadata } from "next";
import InfoPage from "@/components/founder/InfoPage";
import { pressSections, legalUpdated } from "@/content/legal-pages";
import type { Locale } from "@/content/founder-site";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const fa = (await params).locale !== "en";
  const canonical = `${base}/${fa ? "fa" : "en"}/press`;
  const title = fa ? "برای رسانه‌ها | امیر متفکر" : "Press & Media | Amir Motefaker";
  const description = fa
    ? "کیت رسانه‌ای امیر متفکر — معرفی آماده نقل‌قول، آمار کلیدی، تصاویر رسمی و نحوه درخواست مصاحبه."
    : "Amir Motefaker press kit — quotable bio, key facts, official photos and how to request an interview.";
  return {
    title, description,
    alternates: { canonical, languages: { "fa-IR": `${base}/fa/press`, "en-US": `${base}/en/press`, "x-default": `${base}/en/press` } },
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale: Locale = (await params).locale === "en" ? "en" : "fa";
  const fa = locale === "fa";
  return (
    <InfoPage
      locale={locale}
      eyebrow={fa ? "برای رسانه‌ها" : "PRESS & MEDIA"}
      title={fa ? "کیت رسانه‌ای امیر متفکر" : "Amir Motefaker press kit"}
      lead={fa
        ? "هر آنچه برای معرفی، مصاحبه و انتشار لازم است: بیوگرافی آماده، آمار کلیدی، تصاویر رسمی و مسیر ارتباط مستقیم."
        : "Everything needed to feature, interview or publish: ready-made bio, key facts, official photos and a direct line."}
      sections={pressSections}
      updatedLabel={fa ? "آخرین بازنگری" : "Last revised"}
      updatedValue={fa ? legalUpdated.fa : legalUpdated.en}
    />
  );
}
