import HomeV14 from "@/components/founder/HomeV14";
import type { Locale } from "@/content/founder-site";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" ? "en" : "fa";
  return <HomeV14 locale={locale} />;
}
