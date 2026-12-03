import type { Metadata } from "next";
import InfoPage from "@/components/founder/InfoPage";
import { privacySections, legalUpdated } from "@/content/legal-pages";
import type { Locale } from "@/content/founder-site";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const fa = (await params).locale !== "en";
  const canonical = `${base}/${fa ? "fa" : "en"}/privacy`;
  const title = fa ? "سیاست حفظ حریم خصوصی | امیر متفکر" : "Privacy Policy | Amir Motefaker";
  const description = fa
    ? "سیاست حفظ حریم خصوصی amirmotefaker.ir — چه داده‌ای جمع می‌شود، لاگ‌های فنی CDN، حقوق شما و نحوه ارتباط."
    : "The privacy policy of amirmotefaker.ir — what data is collected, technical CDN logs, your rights and how to get in touch.";
  return {
    title, description,
    alternates: { canonical, languages: { "fa-IR": `${base}/fa/privacy`, "en-US": `${base}/en/privacy`, "x-default": `${base}/en/privacy` } },
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale: Locale = (await params).locale === "en" ? "en" : "fa";
  const fa = locale === "fa";
  return (
    <InfoPage
      locale={locale}
      eyebrow={fa ? "سیاست حفظ حریم خصوصی" : "PRIVACY POLICY"}
      title={fa ? "حریم خصوصی شما، شفاف و ساده" : "Your privacy, plain and simple"}
      lead={fa
        ? "این سایت استاتیک است؛ نه ردیاب دارد، نه تبلیغات شخصی‌سازی‌شده و نه حساب کاربری. این صفحه دقیق توضیح می‌دهد چه داده‌ای درگیر است و چه چیزی هرگز جمع‌آوری نمی‌شود."
        : "This site is static — no trackers, no personalized ads, no accounts. This page explains exactly what data is involved and what is never collected."}
      sections={privacySections}
      updatedLabel={fa ? "آخرین بازنگری" : "Last revised"}
      updatedValue={fa ? legalUpdated.fa : legalUpdated.en}
    />
  );
}
