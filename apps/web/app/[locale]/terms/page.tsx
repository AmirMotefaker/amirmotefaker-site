import type { Metadata } from "next";
import InfoPage from "@/components/founder/InfoPage";
import { termsSections, legalUpdated } from "@/content/legal-pages";
import type { Locale } from "@/content/founder-site";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const fa = (await params).locale !== "en";
  const canonical = `${base}/${fa ? "fa" : "en"}/terms`;
  const title = fa ? "شرایط استفاده | امیر متفکر" : "Terms of Use | Amir Motefaker";
  const description = fa
    ? "شرایط استفاده از وب‌سایت amirmotefaker.ir — مالکیت محتوا، دقت اطلاعات، استفاده مجاز و قانون حاکم."
    : "Terms of use for amirmotefaker.ir — content ownership, accuracy, acceptable use and governing law.";
  return {
    title, description,
    alternates: { canonical, languages: { "fa-IR": `${base}/fa/terms`, "en-US": `${base}/en/terms`, "x-default": `${base}/en/terms` } },
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale: Locale = (await params).locale === "en" ? "en" : "fa";
  const fa = locale === "fa";
  return (
    <InfoPage
      locale={locale}
      eyebrow={fa ? "شرایط استفاده" : "TERMS OF USE"}
      title={fa ? "قواعد ساده و منصفانه استفاده از سایت" : "Simple, fair rules for using this site"}
      lead={fa
        ? "خواندن و اشتراک‌گذاری محتوا با ذکر منبع آزاد است؛ بازنشر کامل و استفاده تجاری نیاز به اجازه دارد. جزئیات کامل در ادامه آمده است."
        : "Reading and sharing with attribution is welcome; full republication and commercial use need permission. The details follow."}
      sections={termsSections}
      updatedLabel={fa ? "آخرین بازنگری" : "Last revised"}
      updatedValue={fa ? legalUpdated.fa : legalUpdated.en}
    />
  );
}
