import Link from "next/link";
import type { Locale } from "@/content/founder-site";
import { noteCategoryLabels, publishedNotes } from "@/content/notes";
import { getDailyNotes } from "@/lib/daily-notes";
import { formatSiteDate, localeDigits } from "@/lib/locale-format";
import styles from "./KnowledgePage.module.css";

const noteTypes = {
  fa: [
    ["01", "تصمیم‌های محصول", "چرا یک قابلیت ساخته شد، حذف شد یا به تعویق افتاد و چه چیزی از آن تصمیم یاد گرفتیم."],
    ["02", "هوش مصنوعی و فناوری", "مشاهده‌های دست‌اول از ابزارها، مدل‌ها، معماری‌ها و محدودیت‌هایی که در ساخت محصول واقعی دیده می‌شوند."],
    ["03", "بازار و رفتار کاربر", "فرضیه‌ها و مشاهداتی درباره بازار، توزیع، قیمت‌گذاری، اعتماد و رفتار کاربران فارسی‌زبان."],
    ["04", "آزمایش‌ها و یادگیری", "نتیجه آزمایش‌ها، شکست‌ها و تغییر مسیرهایی که بتوانند برای تصمیم بعدی مفید باشند."],
  ],
  en: [
    ["01", "Product decisions", "Why a capability was built, removed or delayed, and what that decision taught us."],
    ["02", "AI and technology field notes", "First-hand observations from tools, models, architectures and constraints encountered while building real products."],
    ["03", "Market and user behavior", "Hypotheses and observations about markets, distribution, pricing, trust and Persian-speaking user behavior."],
    ["04", "Experiments and learning", "Results from experiments, failures and changes of direction that can improve the next decision."],
  ],
};

export default function NotesPageV1({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const dailyNotes = getDailyNotes();
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="wrap">
          <span className={styles.eyebrow}>{fa ? "یادداشت‌ها" : "NOTES"}</span>
          <h1>{fa ? "تصمیم‌ها، آزمایش‌ها و چیزهایی که در مسیر ساختن یاد می‌گیرم." : "Decisions, experiments and lessons from building."}</h1>
          <p className={styles.lead}>{fa ? "این بخش دو لایه دارد: یادداشت‌های روزانه تحلیلی که هر روز از گزارش‌های مرجع جهانی کسب‌وکار، بازاریابی و کارآفرینی بازخوانی و تحلیل می‌شوند، و یادداشت‌های دست‌اول از تجربه ساخت محصول. هدف هر دو، ثبت دانشی است که از ساختن و تحلیل به‌دست می‌آید." : "This section has two layers: daily analytical notes re-read from the world's reference business, marketing and entrepreneurship reports, and first-hand notes from building products. Both exist to document knowledge earned through building and analysis."}</p>
          <div className={styles.actions}>
            <Link href={`/${locale}/thesis`} className="btn btn-primary">{fa ? "نگاه من به ساخت محصول" : "Read the thesis"}</Link>
            <Link href={`/${locale}/products`} className="btn btn-ghost">{fa ? "مشاهده محصولات" : "Explore products"}</Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="wrap">
          <div className={styles.sectionIntro}>
            <h2>{fa ? "یادداشت‌های روزانه تحلیلی" : "Daily analytical notes"}</h2>
            <p>{fa ? "هر روز یک گزارش برتر از منابع مرجع مانند McKinsey، Kantar، Interbrand، Brand Finance و Forbes بررسی، تحلیل و به‌صورت یک یادداشت حرفه‌ای دوزبانه منتشر می‌شود؛ با تحلیل مستقل تحریریه، نه ترجمه." : "Every day, one top report from reference sources such as McKinsey, Kantar, Interbrand, Brand Finance and Forbes is reviewed and analyzed, then published as a professional bilingual note — independent editorial analysis, not translation."}</p>
          </div>
          {dailyNotes.length > 0 ? (
            <div className={styles.grid}>
              {dailyNotes.slice(0, 12).map((note) => (
                <Link href={`/${locale}/notes/${note.slug}`} className={styles.card} key={note.slug} style={{ display: "block" }}>
                  <span className={styles.cardIndex}>{fa ? formatSiteDate(note.publishedAt, locale) : note.date}</span>
                  <h3>{fa ? note.titleFa : note.titleEn}</h3>
                  <p>{fa ? note.excerptFa : note.excerptEn}</p>
                  <em style={{ fontStyle: "normal", fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--purple)", display: "inline-block", marginTop: 12 }}>
                    {note.sourcePublisher}
                  </em>
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.cta}>
              <h2>{fa ? "اولین یادداشت روزانه به‌زودی منتشر می‌شود." : "The first daily note is coming soon."}</h2>
              <p>{fa ? "خط تولید یادداشت روزانه آماده است و هر روز یک گزارش مرجع را تحلیل می‌کند." : "The daily note pipeline is ready and analyzes one reference report every day."}</p>
            </div>
          )}
        </div>
      </section>

      <section className={styles.section}>
        <div className="wrap">
          <div className={styles.sectionIntro}>
            <h2>{fa ? "چه چیزهایی اینجا منتشر می‌شود" : "What belongs here"}</h2>
            <p>{fa ? "هر یادداشت باید زاویه دست‌اول روشن، تاریخ انتشار، منابع لازم برای واقعیت‌های بیرونی و ارتباط مشخص با یک دیدگاه یا محصول داشته باشد." : "Every note should have a clear first-hand angle, publication date, sources for external facts and an explicit connection to a thesis or product when relevant."}</p>
          </div>
          <div className={styles.grid}>
            {noteTypes[locale].map(([index, title, body]) => (
              <article className={styles.card} key={title}>
                <span className={styles.cardIndex}>{fa ? localeDigits(index, locale) : index}</span><h3>{title}</h3><p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="wrap">
          <div className={styles.sectionIntro}>
            <h2>{fa ? "یادداشت‌های منتشرشده" : "Published notes"}</h2>
            <p>{fa ? "فقط یادداشت‌هایی که از فرایند محتوایی نهایی عبور کرده و وضعیت انتشار گرفته‌اند اینجا نمایش داده می‌شوند." : "Only notes that pass through the canonical content model with Published status appear here."}</p>
          </div>
          {publishedNotes.length > 0 ? (
            <div className={styles.grid}>
              {publishedNotes.map((note) => (
                <article className={styles.card} key={note.slug}>
                  <span>{noteCategoryLabels[locale][note.category]}</span>
                  <h3>{fa ? note.titleFa : note.titleEn}</h3>
                  <p>{fa ? note.summaryFa : note.summaryEn}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className={styles.cta}>
              <h2>{fa ? "هنوز یادداشت دست‌اولی منتشر نشده است." : "No first-hand notes have been published yet."}</h2>
              <p>{fa ? "این وضعیت عمداً خالی است؛ صفحه با مقاله ساختگی، بازنویسی خبر یا محتوای پرکننده پر نمی‌شود." : "This state is intentionally empty. The page will not be filled with fabricated articles, rewritten news or placeholder content."}</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
