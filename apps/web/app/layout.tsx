import type { Metadata } from "next";
/* v19 typography: Vazirmatn is the ONLY font (letters + digits, fa + en,
   web + mobile) ، Space Grotesk / JetBrains Mono imports removed. */
import "@fontsource-variable/vazirmatn/wght.css";
import "./globals.css";
import "./foundation-v14.css";
import "./experience-v2.css";
import "./founder-v13-polish.css";
import "./responsive-v16.css"; // mobile & tablet overhaul (2026-12)
import "./responsive-v17.css"; // mobile pro: focus rings, tap feedback, drawer/pagination companion (2026-12)
import "./responsive-v19.css"; // v19: Vazirmatn-only typography, justify, image alignment, mobile home redesign (2026-12) ، keep LAST
import "./responsive-v23.css"; // v23: compact footer pass — owner wants footer height ~1/3 (2026-12-20) ، keep LAST
import ThemeBoot from "@/components/founder/ThemeBoot";

/*
 * Persian: Vazirmatn ، the reference Persian UI typeface
 * (SIL OFL 1.1, https://github.com/rastikerdar/vazirmatn).
 * Used for ALL Persian text AND Persian numerals site-wide, so digits and
 * letters are typographically consistent on every page, web and mobile.
 * English: Space Grotesk (via @fontsource-variable).
 * Mono: JetBrains Mono, with Vazirmatn fallback for Persian glyphs.
 */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://amirmotefaker.ir";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "امیر متفکر | کارآفرین، علاقه‌مند به فناوری",
    template: "%s | امیر متفکر",
  },
  description:
    "Amir Motefaker ، entrepreneur and technology enthusiast building technology products and digital ventures across AI, FinTech, education, health, tourism and digital infrastructure. (کارآفرین، علاقه‌مند به فناوری)",
  keywords: [
    "Amir Motefaker",
    "amirmotefaker",
    "امیر متفکر",
    "امیرمتفکر",
    "Technology",
    "کارآفرین",
    "کارآفرینی",
    "کارآفرینی فناوری",
    "کسب و کار",
    "کسب‌وکار دیجیتال",
    "استارتاپ",
    "علاقه‌مند به فناوری",
    "Tech Enthusiast",
    "Entrepreneur",
    "Entrepreneurship",
    "Business",
    "Startup",
    "Iranian Entrepreneur",
    "AI",
    "هوش مصنوعی",
    "FinTech",
    "Digital Products",
    "Software",
    "Technology News",
  ],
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
  // Geographic signals (geo meta tags) ، the founder and the business are
  // based in Tehran, Iran; helps local/geo search ranking.
  other: {
    "geo.region": "IR-07",
    "geo.placename": "Tehran, Iran",
    ICBM: "35.6892, 51.3890",
  },
  authors: [{ name: "Amir Motefaker" }],
  creator: "Amir Motefaker",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "امیر متفکر | Amir Motefaker",
    title: "Amir Motefaker | Entrepreneur & Tech Enthusiast",
    description:
      "Technology products and digital ventures across AI, FinTech, education, health, tourism and digital infrastructure.",
    images: [
      {
        url: "/assets/profile/amir-motefaker.png",
        width: 1024,
        height: 1024,
        alt: "Amir Motefaker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amir Motefaker | Entrepreneur & Tech Enthusiast",
    description:
      "Technology products, digital ventures and technology news.",
    images: ["/assets/profile/amir-motefaker.png"],
  },
  alternates: {
    canonical: "/",
    languages: {
      "fa-IR": "/fa",
      "en-US": "/en",
      "x-default": "/en",
    },
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
    >
      <body>
        {/* Automatic http → https upgrade. GitHub Pages' "Enforce HTTPS"
            checkbox cannot be flipped via API with the current token
            (needs Pages+Administration write), so every page carries this
            zero-dependency client-side redirect instead. It is a no-op on
            https, localhost and preview hosts. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){if(location.protocol==='http:'&&!/^(localhost|127\\.0\\.0\\.1|\\[::1\\])(:|$)/.test(location.hostname)){location.replace(location.href.replace(/^http:/,'https:'))}})();",
          }}
        />
        <ThemeBoot />
        {children}
      </body>
    </html>
  );
}