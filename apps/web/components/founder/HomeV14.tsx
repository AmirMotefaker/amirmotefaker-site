import Link from "next/link";
import type { Locale } from "@/content/founder-site";
import { getVerifiedEvidence } from "@/content/evidence-registry";
import { getProductCategory, getProductDisplayName, type Product } from "@/content/product-portfolio";
import { finalPublicProductPortfolio as products } from "@/content/final-public-product-portfolio";
import { primaryExperience, historicalResumeExperience, salesRepresentations, historicalMilestones, selectedAchievements } from "@/content/founder";
import { formatSiteDate, formatSiteNumber, localeDigits } from "@/lib/locale-format";
import { getLatestNews, getNewsCount } from "@/lib/news";
import styles from "./HomeV14.module.css";

const thesisPrinciples = {
  fa: [
    ["۰۱", "مسئله، قبل از فناوری", "ابتدا مسئله واقعی و رفتار کاربر را می‌فهمم؛ بعد سراغ ابزار می‌روم."],
    ["۰۲", "محصول، قبل از ادعا", "خروجی قابل استفاده از هر روایت بازاریابی مهم‌تر است."],
    ["۰۳", "سیستم، قبل از ویژگی", "محصول باید بتواند رشد کند، یاد بگیرد و به اکوسیستم بزرگ‌تری متصل شود."],
  ],
  en: [
    ["01", "Problem before technology", "Understand the real problem and user behavior before choosing the tool."],
    ["02", "Product before claims", "A working product matters more than oversized marketing."],
    ["03", "Systems before features", "Products should be able to grow, learn and connect into a wider ecosystem."],
  ],
} as const;

const lifecycleLabels = {
  fa: { live: "فعال", development: "در حال توسعه", discovery: "بررسی", concept: "ایده اولیه", "to-confirm": "در حال تأیید" },
  en: { live: "Live", development: "In development", discovery: "Discovery", concept: "Concept", "to-confirm": "To confirm" },
} as const;

/** Official product logos (fetched from each product's own domain, self-hosted
 *  under /assets/logos/<slug>.png). Products whose sites expose no icon yet
 *  (tasvia, vayran, darmic) fall back to a distinct letter monogram. */
const PRODUCT_LOGOS = new Set([
  "restyar",
  "primesys",
  "linkresan",
  "farsio",
  "fahmio",
  "zobdino",
  "idehjo",
  "filmtrack",
  "hamafza",
  "dbaexam",
  "vazhego",
  "nsr",
]);

function lifecycle(status: Product["status"], locale: Locale) {
  return lifecycleLabels[locale][status];
}

const faqJsonLd = {
  fa: [
    ["امیر متفکر کیست؟", "امیر متفکر کارآفرین و علاقه‌مند به فناوری است؛ بیش از ۳۰ سال در صنعت فناوری فعالیت کرده و مجموعه‌ای از ۱۵ محصول مستقل فناوری را در حوزه‌های هوش مصنوعی، فناوری مالی، آموزش، سلامت، گردشگری، شبکه‌سازی B2B و ابزارهای فارسی ساخته است."],
    ["امیر متفکر چه محصولاتی ساخته است؟", "پرتفوی او شامل رستیار، پرایم‌سیستم، لینک‌رسان، فارسیو، فهمیو، زبدینو، ایده‌جو، تسویا، وایران، دارمیک، فیلم‌ترک، هم‌افزا، بانک سوالات DBA، واژه‌گو و پلتفرم مشاوران نصر است؛ هر محصول صفحه اختصاصی خود را در همین سایت دارد."],
    ["اخبار فناوری این سایت چطور به‌روز می‌شود؟", "تحریریه فناوری سایت هر روز به صورت خودکار ۵ خبر برتر فناوری و هوش مصنوعی را از منابع معتبر جهانی گردآوری، خلاصه‌سازی و دوزبانه (فارسی/انگلیسی) منتشر می‌کند و آرشیو تاریخی آن نیز به‌صورت کامل حفظ شده است."],
    ["چگونه با امیر متفکر در تماس باشم؟", "از صفحه «تماس با ما» در همین سایت می‌توانید برای همکاری، مشاوره یا ساخت محصولات جدید پیام بگذارید."],
  ],
  en: [
    ["Who is Amir Motefaker?", "Amir Motefaker is an entrepreneur and technology enthusiast with 30+ years in technology, building a 15-product portfolio across AI, FinTech, education, health, tourism, B2B networking and Persian-language tools."],
    ["What products has Amir Motefaker built?", "His portfolio includes RestYar, PrimeSYS, LinkResan, Farsio, Fahmio, Zobdino, IdehJo, Tasvia, Vayran, Darmic, FilmTrack, HamAfza, DBA Exam, Vazhego and the Iran NSR consultants platform — each with its own dedicated page on this site."],
    ["How is the technology news updated?", "The newsroom automatically gathers, summarizes and publishes the top 5 technology and AI stories every day in both Persian and English, while the full historical archive remains available."],
    ["How can I contact Amir Motefaker?", "Use the Contact page on this site for collaboration, consulting or new product conversations."],
  ],
} as const;

export default function HomeV14({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const evidence = getVerifiedEvidence();
  const totalProducts = products.length;
  const careerRecords = primaryExperience.length + historicalResumeExperience.length + salesRepresentations.length + historicalMilestones.length;
  const verified = Math.max(careerRecords, evidence.length);
  const latestNews = getLatestNews(6);
  const newsCount = getNewsCount();

  const t = {
    name: fa ? "امیر متفکر" : "Amir Motefaker",
    headline: fa ? (
      <>
        محصول نمی‌سازم که فقط دیده شود؛ <em>سیستم‌هایی می‌سازم که اثر بگذارند.</em>
      </>
    ) : (
      <>
        I don’t build products just to be seen. <em>I build systems that create impact.</em>
      </>
    ),
    lead: fa
      ? "کارآفرین و سازنده مجموعه‌ای از محصولات مستقل فناوری؛ از هوش مصنوعی و فناوری مالی تا آموزش، سلامت و گردشگری — با نگاه سیستم‌محور به ساخت محصول."
      : "Entrepreneur and builder of independent technology products — from AI and FinTech to education, health and tourism, with a systems-first approach to product building.",
    ctaPrimary: fa ? "کاوش پرتفوی محصولات" : "Explore the portfolio",
    ctaSecondary: fa ? "آخرین اخبار فناوری" : "Latest tech news",
    statsProducts: fa ? "محصول مستقل" : "independent products",
    statsYears: fa ? "سال در فناوری" : "years in technology",
    statsNews: fa ? "خبر در آرشیو" : "stories in the archive",
    statsVerified: fa ? "سابقه ثبت‌شده" : "verified records",
    metricsEyebrow: fa ? "شاخص‌های تجربه کاری" : "TRACK RECORD",
    metricsTitle: fa ? "تجربه‌ای که با عدد ثابت می‌شود." : "Experience, proven by numbers.",
    metricsLead: fa
      ? "خلاصه‌ای از تجربه‌ها و دستاوردهای مستند در بیش از سه دهه فعالیت حرفه‌ای در فناوری؛ از رشد فروش و نرخ تبدیل تا پرتفوی ۱۵ محصول مستقل."
      : "A summary of documented experience and achievements across 30+ years in technology — from sales growth and conversion to a 15-product portfolio.",
    metricsYearsLabel: fa ? "سال تجربه حرفه‌ای در فناوری" : "years in technology",
    metricsProductsLabel: fa ? "محصول مستقل فعال" : "independent products",
    metricsNewsLabel: fa ? "خبر و تحلیل در آرشیو" : "news stories archived",
    metricsImpactLabel: fa ? "دستاورد مستند در حرفه" : "documented achievements",
    metricsImpactEyebrow: fa ? "دستاوردهای قابل استناد" : "VERIFIED OUTCOMES",
    metricsSource: fa ? "منبع: LinkedIn ۲۰۲۶" : "Source: LinkedIn 2026",
    portfolioEyebrow: fa ? "اکوسیستم محصولات" : "PRODUCT ECOSYSTEM",
    portfolioTitle: fa ? "پانزده محصول مستقل؛ یک نگاه مشترک به ساخت فناوری." : "Fifteen independent products. One product-building philosophy.",
    portfolioLead: fa
      ? "از زیرساخت و فروش تا آموزش، رسانه، سلامت، سفر، شبکه‌سازی B2B و فناوری مالی؛ هر محصول صفحه اختصاصی، وضعیت شفاف و مسیر رشد خودش را دارد."
      : "From infrastructure and commerce to education, media, health, travel, B2B networking and fintech — every product has its own case study, current state and growth path.",
    caseStudy: fa ? "مطالعه محصول" : "Case study",
    allProducts: fa ? "مشاهده پرتفوی کامل" : "Explore the full portfolio",
    newsEyebrow: fa ? "تحریریه فناوری" : "TECH NEWSROOM",
    newsTitle: fa ? "اخبار فناوری و هوش مصنوعی؛ هر روز، خودکار." : "Technology & AI news. Every day, automatically.",
    newsLead: fa
      ? "هر روز ۵ خبر تاپ فناوری و هوش مصنوعی از منابع معتبر، دوزبانه خلاصه و منتشر می‌شود — کنار آرشیو کامل مطالب تاریخی."
      : "The top 5 technology and AI stories of each day, summarized bilingually from trusted sources — beside the complete historical archive.",
    newsLive: fa ? "به‌روزرسانی خودکار روزانه" : "Updated automatically daily",
    newsDaily: fa ? "خبر روز" : "Daily pick",
    newsReading: fa ? "دقیقه مطالعه" : "min read",
    newsAll: fa ? "همه اخبار" : "All news",
    thesisEyebrow: fa ? "رویکرد" : "APPROACH",
    thesisTitle: fa ? "فناوری ابزار است؛ نقطه شروع، مسئله است." : "Technology is a tool. The starting point is the problem.",
    proofEyebrow: fa ? "شواهد اجرا" : "PROOF",
    proofTitle: fa ? "خروجی واقعی، مهم‌تر از ادعاست." : "Real output matters more than claims.",
    inspect: fa ? "بررسی مدرک" : "Inspect evidence",
    contactTitle: fa ? "برای همکاری و ساخت محصولات جدید گفتگو کنیم." : "Let’s talk about building and collaborating.",
    contactCta: fa ? "شروع گفتگو" : "Start a conversation",
    consoleTitle: fa ? "کنسول متفکر" : "THINKING CONSOLE",
    consoleLine1: fa ? "«مسئله واقعی را پیدا کن…»" : "scanning real problems…",
    consoleLine2: fa ? "«سیستم را بساز.»" : "building systems.",
    consoleLine3: fa ? "«اثر را اندازه بگیر.»" : "measuring impact.",
  };

  const faqJsonLdObject = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqJsonLd[locale].map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <main className={styles.home}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLdObject) }} />

      {/* ------------------------------------------------------------- HERO */}
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.heroName}>{t.name}</p>
            <h1 className={styles.headline}>{t.headline}</h1>
            <p className={styles.heroLead}>{t.lead}</p>
            <div className={styles.heroActions}>
              <Link href={`/${locale}/products`} className={styles.primaryAction}>
                {t.ctaPrimary} <b aria-hidden>↖</b>
              </Link>
              <Link href={`/${locale}/news`} className={styles.secondaryAction}>
                {t.ctaSecondary} <b aria-hidden>↖</b>
              </Link>
            </div>
          </div>

          <aside className={styles.console} aria-label={t.consoleTitle}>
            <div className={styles.consoleBar}>
              <span />
              <span />
              <span />
              <strong className="mono">{t.consoleTitle}</strong>
            </div>
            <div className={styles.consoleBody}>
              <p className={styles.consoleLine}><span className={styles.consolePrompt}>›</span> {t.consoleLine1}</p>
              <p className={styles.consoleLine}><span className={styles.consolePrompt}>›</span> {t.consoleLine2}</p>
              <p className={styles.consoleLine}><span className={styles.consolePrompt}>›</span> {t.consoleLine3}</p>
              <div className={styles.consoleLedger}>
                {products.map((product, index) => (
                  <Link
                    key={product.slug}
                    href={`/${locale}/products/${product.slug}`}
                    className={styles.consoleItem}
                    title={getProductDisplayName(product, locale)}
                  >
                    <em>{localeDigits(String(index + 1).padStart(2, "0"), locale)}</em>
                    <span>{getProductDisplayName(product, locale)}</span>
                    <i data-status={product.status} />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className={`wrap ${styles.metrics}`}>
          <div>
            <strong>{formatSiteNumber(totalProducts, locale)}</strong>
            <span>{t.statsProducts}</span>
          </div>
          <div>
            <strong>{fa ? "۳۰+" : "30+"}</strong>
            <span>{t.statsYears}</span>
          </div>
          <div>
            <strong>{formatSiteNumber(newsCount, locale)}</strong>
            <span>{t.statsNews}</span>
          </div>
          <div>
            <strong>{formatSiteNumber(verified, locale)}+</strong>
            <span>{t.statsVerified}</span>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------- VERIFIED METRICS */}
      <section className={`${styles.section} ${styles.metricsSection}`} aria-labelledby="metrics-title">
        <div className={`wrap ${styles.sectionIntro}`}>
          <span className={styles.eyebrow}>{t.metricsEyebrow}</span>
          <div>
            <h2 id="metrics-title" className={styles.sectionTitle}>{t.metricsTitle}</h2>
            <p className={styles.sectionLead}>{t.metricsLead}</p>
          </div>
        </div>
        <div className={`wrap ${styles.metricsGrid}`}>
          <article className={styles.metricCard}>
            <strong>{fa ? "۳۰+" : "30+"}</strong>
            <span>{t.metricsYearsLabel}</span>
          </article>
          <article className={styles.metricCard}>
            <strong>{localeDigits("15", locale)}</strong>
            <span>{t.metricsProductsLabel}</span>
          </article>
          <article className={styles.metricCard}>
            <strong>{formatSiteNumber(newsCount, locale)}+</strong>
            <span>{t.metricsNewsLabel}</span>
          </article>
          <article className={styles.metricCard}>
            <strong>{localeDigits(String(selectedAchievements.length), locale)}+</strong>
            <span>{t.metricsImpactLabel}</span>
          </article>
        </div>
        <div className={`wrap ${styles.achievementsRow}`} role="list" aria-label={t.metricsImpactEyebrow}>
          {selectedAchievements.map((achievement) => (
            <article key={achievement.titleEn} className={styles.achievementCard} role="listitem">
              <strong>{localeDigits(achievement.value, locale)}</strong>
              <h3>{fa ? achievement.titleFa : achievement.titleEn}</h3>
              <p>{fa ? achievement.detailFa : achievement.detailEn}</p>
              <em>{t.metricsSource}</em>
            </article>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- PORTFOLIO */}
      {/* v19: hidden on mobile (≤820px) — see responsive-v19.css */}
      <section className={`${styles.section} ${styles.portfolioSection}`}>
        <div className={`wrap ${styles.sectionIntro}`}>
          <span className={styles.eyebrow}>{t.portfolioEyebrow}</span>
          <div>
            <h2 className={styles.sectionTitle}>{t.portfolioTitle}</h2>
            <p className={styles.sectionLead}>{t.portfolioLead}</p>
          </div>
        </div>
        <div className={`wrap ${styles.board}`}>
          {products.map((product, index) => {
            const name = getProductDisplayName(product, locale);
            const monogram = name.trim().charAt(0);
            const hasLogo = PRODUCT_LOGOS.has(product.slug);
            return (
              <Link
                key={product.slug}
                href={`/${locale}/products/${product.slug}`}
                className={styles.boardCard}
                data-status={product.status}
              >
                <span className={styles.boardMonogram} data-hue={index % 6} data-has-logo={hasLogo ? "1" : undefined}>
                  {hasLogo ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={`/assets/logos/${product.slug}.png`} alt="" width={30} height={30} loading="lazy" decoding="async" />
                  ) : (
                    monogram
                  )}
                </span>
                <span className={styles.boardTitleRow}>
                  <strong className={styles.boardName}>{name}</strong>
                  <small className={styles.boardNameAlt} dir={fa ? "ltr" : "rtl"}>{fa ? product.name : name}</small>
                </span>
                <span className={styles.boardDomain} dir="ltr">{product.domain}</span>
                <p className={styles.boardDesc}>{fa ? product.shortDescriptionFa : product.shortDescriptionEn}</p>
                <span className={styles.boardFoot}>
                  <span className={styles.boardCategory}>{getProductCategory(product, locale)}</span>
                  <span className={styles.boardStatus} data-status={product.status}>
                    <i />
                    {lifecycle(product.status, locale)}
                  </span>
                </span>
              </Link>
            );
          })}
          <Link href={`/${locale}/products`} className={`${styles.boardCard} ${styles.boardCta}`}>
            <span className={styles.boardCtaPlus}>+</span>
            <strong className={styles.boardCtaTitle}>{t.allProducts}</strong>
            <span className={styles.boardCtaSub}>
              {fa ? `${localeDigits("15", locale)} محصول مستقل · صفحه اختصاصی هر محصول` : "15 independent products · dedicated case study each"}
            </span>
          </Link>
        </div>
      </section>

      {/* ------------------------------------------------------------- NEWS */}
      {latestNews.length ? (
        <section className={`${styles.section} ${styles.newsSection}`}>
          <div className={`wrap ${styles.sectionIntro}`}>
            <span className={styles.eyebrow}>{t.newsEyebrow}</span>
            <div>
              <h2 className={styles.sectionTitle}>{t.newsTitle}</h2>
              <p className={styles.sectionLead}>{t.newsLead}</p>
            </div>
            <Link href={`/${locale}/news`} className={styles.newsCta}>
              {t.newsAll} <b aria-hidden>↖</b>
            </Link>
          </div>
          <div className={`wrap ${styles.newsGrid}`}>
            {latestNews.map((post, index) => (
              <Link
                key={post.id}
                href={`/${locale}/news/${post.slug}`}
                className={`${styles.newsCard} ${index === 0 ? styles.newsLead : ""}`}
              >
                <div className={styles.newsMeta}>
                  <time dateTime={post.date}>{formatSiteDate(post.date, locale)}</time>
                  <span>
                    {formatSiteNumber(post.readingMinutes, locale)} {t.newsReading}
                  </span>
                  {post.origin === "daily" ? <b className={styles.dailyChip}>{t.newsDaily}</b> : null}
                </div>
                <h3>{fa ? post.title : post.titleEn || post.title}</h3>
                <p>{fa ? post.excerpt : post.excerptEn || post.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* ----------------------------------------------------------- THESIS */}
      <section className={styles.section}>
        <div className={`wrap ${styles.sectionIntro}`}>
          <span className={styles.eyebrow}>{t.thesisEyebrow}</span>
          <div>
            <h2 className={styles.sectionTitle}>{t.thesisTitle}</h2>
          </div>
        </div>
        <div className={`wrap ${styles.thesisGrid}`}>
          {thesisPrinciples[locale].map(([index, title, detail]) => (
            <article key={title} className={styles.thesisCard}>
              <em>{index}</em>
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ PROOF */}
      {/* v19: hidden on mobile (≤820px) — see responsive-v19.css */}
      {evidence.length ? (
        <section className={`${styles.section} ${styles.proofSection}`}>
          <div className={`wrap ${styles.sectionIntro}`}>
            <span className={styles.eyebrow}>{t.proofEyebrow}</span>
            <div>
              <h2 className={styles.sectionTitle}>{t.proofTitle}</h2>
            </div>
          </div>
          <div className={`wrap ${styles.proofGrid}`}>
            {evidence.slice(0, 6).map((item, index) => (
              <article key={item.id} className={styles.proofCard}>
                <span>{localeDigits(String(index + 1).padStart(2, "0"), locale)}</span>
                <h3>{fa ? item.titleFa : item.titleEn}</h3>
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {t.inspect} ↗
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {/* ---------------------------------------------------------- CONTACT */}
      <section className={styles.section}>
        <div className={`wrap ${styles.contactPanel}`}>
          <span className={styles.eyebrow}>{fa ? "ارتباط" : "CONTACT"}</span>
          <h2>{t.contactTitle}</h2>
          <Link href={`/${locale}/contact`} className={styles.primaryAction}>
            {t.contactCta} <b aria-hidden>↖</b>
          </Link>
        </div>
      </section>
    </main>
  );
}
