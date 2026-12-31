import type { Locale } from "@/content/founder-site";
import { certifications, salesRepresentations } from "@/content/founder";
import { finalPublicProductPortfolio } from "@/content/final-public-product-portfolio";
import { localeDigits } from "@/lib/locale-format";
import styles from "./CareerInfographic.module.css";

/*
 * Career journey infographic ، pure CSS/SVG, no client JS (static export safe).
 * Six eras distilled from the documented record (content/founder/*):
 *   1990/1370 start (DOS & hardware) → global brand representations (LG,
 *   Samsung, HP, ASUS…) → enterprise IT & sales → AI & data (2024) →
 *   PrimeSYS founder + 16-product portfolio (2025) → RestYar founder-CEO (2026).
 * Desktop: horizontal metro-style timeline. Mobile: vertical timeline.
 * RTL/LTR via CSS logical properties.
 */

type Era = {
  year: string;
  yearEn: string;
  titleFa: string;
  titleEn: string;
  textFa: string;
  textEn: string;
  icon: "start" | "brands" | "enterprise" | "ai" | "founder";
};

const ERAS: Era[] = [
  {
    year: "۱۳۷۰", yearEn: "1990",
    titleFa: "آغاز مسیر", titleEn: "The Beginning",
    textFa: "ورود به دنیای فناوری با DOS، سخت‌افزار و شبکه؛ همان‌جا که ۳۰ سال عشق به تکنولوژی شروع شد.",
    textEn: "Entering technology through DOS, hardware and networking, the start of a 30-year passion.",
    icon: "start",
  },
  {
    year: "۱۳۷۶–۸۵", yearEn: "1997–2006",
    titleFa: "نمایندگی برندهای جهانی", titleEn: "Global Brand Partnerships",
    textFa: "نمایندگی و فروش LG، Samsung، HP، ASUS، GIGABYTE و Transcend در بازار ایران.",
    textEn: "Sales representation for LG, Samsung, HP, ASUS, GIGABYTE and Transcend in Iran.",
    icon: "brands",
  },
  {
    year: "۱۳۹۰s", yearEn: "2010s",
    titleFa: "زیرساخت و فروش سازمانی", titleEn: "Enterprise IT & Sales",
    textFa: "راه‌اندازی زیرساخت، امنیت و فروش سازمانی؛ از گیم‌سرور تا اتوماسیون و بهینه‌سازی بودجه IT.",
    textEn: "Building infrastructure, security and enterprise sales, from game servers to IT budget optimization.",
    icon: "enterprise",
  },
  {
    year: "۱۴۰۳", yearEn: "2024",
    titleFa: "داده و هوش مصنوعی", titleEn: "Data & AI",
    textFa: "مدیریت فروش و بازاریابی در شرکت دانش‌بنیان هوش مصنوعی دیتامون؛ تشخیص پلاک، چهره و کد کانتینر.",
    textEn: "Sales & marketing leadership at AI company DataMoon, plate, face and container-code recognition.",
    icon: "ai",
  },
  {
    year: "۱۴۰۴", yearEn: "2025",
    titleFa: "بنیان‌گذاری PrimeSYS", titleEn: "Founding PrimeSYS",
    textFa: "بنیان‌گذاری PrimeSYS با مدل شریک فناوری و ساخت پرتفوی ۱۶ محصول مستقل دیجیتال.",
    textEn: "Founding PrimeSYS as a technology partner and building a 16-product digital portfolio.",
    icon: "founder",
  },
  {
    year: "۱۴۰۵", yearEn: "2026",
    titleFa: "بنیان‌گذاری رستیار", titleEn: "Founding RestYar",
    textFa: "بنیان‌گذاری و مدیریت‌عاملی رستیار؛ نرم‌افزار هوشمند مدیریت کافه و رستوران با تمرکز بر حسابداری، موجودی و داده.",
    textEn: "Founding and leading RestYar, the intelligent cafe and restaurant management platform focused on accounting, inventory and data.",
    icon: "founder",
  },
];

function EraIcon({ name }: { name: Era["icon"] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "start":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="2.5" {...common} />
          <path d="M6.5 9l2.2 3-2.2 3M12 15h5" {...common} />
        </svg>
      );
    case "brands":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="8.5" cy="14" r="4.5" {...common} />
          <circle cx="15.5" cy="14" r="4.5" {...common} />
          <path d="M6 6.5c1.8-2 4.2-3 6.7-3m4.6 2.4c.9.8 1.7 1.8 2.2 2.9" {...common} />
        </svg>
      );
    case "enterprise":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3.5" width="18" height="7" rx="2" {...common} />
          <rect x="3" y="13.5" width="18" height="7" rx="2" {...common} />
          <path d="M6.5 7h.01M6.5 17h.01M17 7h.01M17 17h.01" {...common} strokeWidth={2.4} />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a4.2 4.2 0 0 0-4.2 4.2c0 .5.1 1 .3 1.5A4.2 4.2 0 0 0 5 12.8a4.2 4.2 0 0 0 2.5 3.9c-.1.5-.2 1-.2 1.4A4.2 4.2 0 0 0 12 21a4.2 4.2 0 0 0 3.4-1.8" {...common} />
          <path d="M12 3a4.2 4.2 0 0 1 4.2 4.2c0 .5-.1 1-.3 1.5A4.2 4.2 0 0 1 19 12.8c0 1.4-.6 2.6-1.6 3.4M12 3v0" {...common} />
          <path d="M12 8.5v0M8.8 11.3v0M15.2 11.3v0M10 15.5v0M14 15.5v0" {...common} strokeWidth={2.3} />
        </svg>
      );
    case "founder":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.5c2.8 2.3 4.3 5.4 4.3 9.1 0 1.2-.15 2.4-.45 3.5l1.65 2.4c.6.9.2 2.1-.9 2.3l-1.9.4c-.9 1.1-2.3 1.8-3.8 1.8h-1.6c-1.5 0-2.9-.7-3.8-1.8l-1.9-.4c-1.1-.2-1.5-1.4-.9-2.3l1.65-2.4A12.6 12.6 0 0 1 7.7 11.6c0-3.7 1.5-6.8 4.3-9.1Z" {...common} />
          <circle cx="12" cy="10" r="2.2" {...common} />
        </svg>
      );
  }
}

export default function CareerInfographic({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const num = (n: number | string) => (fa ? localeDigits(String(n), locale) : String(n));
  const stats = [
    { value: `+${num(30)}`, labelFa: "سال همراهی با فناوری", labelEn: "Years in technology" },
    { value: num(finalPublicProductPortfolio.length), labelFa: "محصول مستقل دیجیتال", labelEn: "Independent digital products" },
    { value: num(salesRepresentations.length), labelFa: "برند نمایندگی‌شده", labelEn: "Brands represented" },
    { value: num(certifications.length), labelFa: "گواهی و مجوز حرفه‌ای", labelEn: "Certificates & licenses" },
  ];

  return (
    <section className={`wrap ${styles.section}`} aria-label={fa ? "اینفوگرافی مسیر حرفه‌ای" : "Career journey infographic"}>
      <div className={styles.head}>
        <span>{fa ? "اینفوگرافی" : "INFOGRAPHIC"}</span>
        <h2>{fa ? "۳۰ سال مسیر حرفه‌ای در یک نگاه" : "A 30-year professional journey at a glance"}</h2>
        <p>{fa ? "از ترمینال DOS تا هوش مصنوعی و بنیان‌گذاری؛ شش فصل از یک مسیر پیوسته." : "From the DOS terminal to AI and founding, six chapters of one continuous journey."}</p>
      </div>

      <div className={styles.timeline}>
        <div className={styles.track} aria-hidden="true">
          <i className={styles.trackGlow} />
        </div>
        <ol className={styles.eras}>
          {ERAS.map((era, i) => (
            <li key={era.yearEn} className={styles.era}>
              <div className={styles.node}>
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.nodeIcon}><EraIcon name={era.icon} /></span>
              </div>
              <div className={styles.card}>
                <span className={styles.year}>{fa ? era.year : era.yearEn}</span>
                <h3>{fa ? era.titleFa : era.titleEn}</h3>
                <p>{fa ? era.textFa : era.textEn}</p>
                <span className={styles.chapter}>{num(String(i + 1).padStart(2, "0"))}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.stats}>
        {stats.map((s) => (
          <div key={s.labelEn} className={styles.stat}>
            <strong>{s.value}</strong>
            <span>{fa ? s.labelFa : s.labelEn}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
