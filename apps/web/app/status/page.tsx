import type { Metadata } from "next";
import FounderShell from "@/components/founder/FounderShell";
import StatusDashboard from "@/components/status/StatusDashboard";

/*
 * Short URL: https://amirmotefaker.ir/status
 * Renders the Persian dashboard directly (the owner's primary language) —
 * no redirect hop, so it loads even under flaky conditions. The full
 * bilingual pair lives at /fa/status and /en/status.
 */

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

export const metadata: Metadata = {
  title: "وضعیت سایت | Amir Motefaker",
  description:
    "پایش لحظه‌ای وضعیت دسترسی، صفحات و زیرساخت amirmotefaker.ir — بررسی زنده از مرورگر شما + پایش خودکار هر ۱۵ دقیقه.",
  alternates: {
    canonical: `${base}/fa/status`,
    languages: {
      "fa-IR": `${base}/fa/status`,
      "en-US": `${base}/en/status`,
      "x-default": `${base}/en/status`,
    },
  },
  robots: { index: true, follow: true },
};

export default function StatusShortUrl() {
  return (
    <FounderShell locale="fa">
      <StatusDashboard locale="fa" />
    </FounderShell>
  );
}
