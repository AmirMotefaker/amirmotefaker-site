import type { Metadata } from "next";
import InfoPage from "@/components/founder/InfoPage";
import { cookiesSections, legalUpdated } from "@/content/legal-pages";
import type { Locale } from "@/content/founder-site";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const fa = (await params).locale !== "en";
  const canonical = `${base}/${fa ? "fa" : "en"}/cookies`;
  const title = fa ? "خط‌مشی کوکی‌ها | امیر متفکر" : "Cookie Policy | Amir Motefaker";
  const description = fa
    ? "خط‌مشی کوکی‌های amirmotefaker.ir — بدون کوکی ردیابی؛ فقط تنظیم نمایش روی دستگاه خودتان و کش استاندارد CDN."
    : "Cookie policy of amirmotefaker.ir — no tracking cookies; only your on-device theme preference and standard CDN caching.";
  return {
    title, description,
    alternates: { canonical, languages: { "fa-IR": `${base}/fa/cookies`, "en-US": `${base}/en/cookies`, "x-default": `${base}/en/cookies` } },
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale: Locale = (await params).locale === "en" ? "en" : "fa";
  const fa = locale === "fa";
  return (
    <InfoPage
      locale={locale}
      eyebrow={fa ? "خط‌مشی کوکی‌ها" : "COOKIE POLICY"}
      title={fa ? "بدون کوکی ردیابی، به‌کلی" : "Zero tracking cookies, period"}
      lead={fa
        ? "این صفحه شفاف توضیح می‌دهد چه چیزهایی (به جای کوکی‌های تبلیغاتی) روی این سایت وجود دارد و چطور همه را می‌توانید پاک کنید."
        : "This page transparently explains what does exist on this site (instead of advertising cookies) and how you can wipe all of it."}
      sections={cookiesSections}
      updatedLabel={fa ? "آخرین بازنگری" : "Last revised"}
      updatedValue={fa ? legalUpdated.fa : legalUpdated.en}
    />
  );
}
