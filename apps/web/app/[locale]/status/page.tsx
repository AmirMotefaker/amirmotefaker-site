import type { Metadata } from "next";
import StatusDashboard from "@/components/status/StatusDashboard";
import type { Locale } from "@/content/founder-site";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const fa = raw !== "en";
  const title = fa ? "وضعیت سایت | Amir Motefaker" : "Site Status | Amir Motefaker";
  const description = fa
    ? "پایش لحظه‌ای وضعیت دسترسی، صفحات و زیرساخت amirmotefaker.ir — بررسی زنده از مرورگر شما + پایش خودکار هر ۱۵ دقیقه."
    : "Real-time availability, page and infrastructure monitoring for amirmotefaker.ir — live browser checks plus automated 15-minute monitoring.";
  const canonical = `${base}/${fa ? "fa" : "en"}/status`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "fa-IR": `${base}/fa/status`,
        "en-US": `${base}/en/status`,
        "x-default": `${base}/en/status`,
      },
    },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: canonical, type: "website" },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  return <StatusDashboard locale={locale} />;
}
