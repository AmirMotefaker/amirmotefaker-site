import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { Locale } from "@/content/founder-site";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  const fa = locale === "fa";

  return {
    title: fa ? "امیر متفکر" : "Amir Motefaker",
    description: fa ? "وب‌سایت رسمی امیر متفکر." : "Official website of Amir Motefaker.",
    alternates: { canonical: `${base}/${locale}` },
    robots: { index: false, follow: true },
  };
}

export default async function LoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  redirect(`/${locale}`);
}
