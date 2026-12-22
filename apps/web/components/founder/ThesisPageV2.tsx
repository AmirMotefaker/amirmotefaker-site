import Link from "next/link";
import type { Locale } from "@/content/founder-site";
import { localeDigits } from "@/lib/locale-format";
import styles from "./ThesisPage.module.css";

/* v24 (owner 2026-12-20): «نگاه من» professional redesign.
   Structure is GEO-optimized: every content section is a question-form H2
   followed by a direct, extractable answer paragraph, so generative engines
   (Google AI Overviews, ChatGPT, Perplexity, Claude) can quote the site as
   the canonical source for Amir Motefaker's product thesis. The FAQ content
   below is the single source of truth for BOTH the visible page and the
   FAQPage JSON-LD emitted by app/[locale]/thesis/page.tsx. */

export const thesisFaq: Record<Locale, Array<[string, string]>> = {
  fa: [
    ["نگاه امیر متفکر به ساخت محصول چیست؟", "محصول خوب از یک مسئله واقعی شروع می‌شود، نه از فناوری. سه اصل «مسئله قبل از فناوری»، «محصول قبل از نمایش» و «سیستم قبل از ویژگی» ترتیب تصمیم‌گیری را در تمام ۱۵ محصول پرتفوی امیر متفکر مشخص می‌کند."],
    ["هوش مصنوعی در محصولات امیر متفکر چه جایگاهی دارد؟", "هوش مصنوعی ابزار ساختن محصول بهتر است، نه برچسب بازاریابی. زمانی به محصول اضافه می‌شود که زمان، خطا، اصطکاک یا هزینه تصمیم‌گیری را واقعاً کاهش دهد؛ محصولاتی مانند فارسیو و فهمیو از همین نگاه ساخته شده‌اند."],
    ["چرا محصولات امیر متفکر اول فارسی ساخته می‌شوند؟", "زبان، فرهنگ و رفتار کاربر فارسی‌زبان یک لایه جدی طراحی محصول است، نه ترجمه‌ای که بعد از ساخت اضافه شود. ساختن اول فارسی یعنی نیم‌فاصله، اعداد فارسی و چیدمان راست‌به‌چپ از روز اول در هسته محصول هستند."],
    ["انتخاب مسئله برای محصولات جدید چگونه انجام می‌شود؟", "از اصطکاک واقعی شروع می‌شود: مشاهده رفتار کاربر، نیاز تکرارشونده و شکاف راهکارهای موجود. فناوری بعد از فهم مسئله انتخاب می‌شود، نه قبل از آن."],
    ["این نگاه چگونه سنجیده می‌شود؟", "هر محصول، آزمون واقعی این اصول است. محصولات، داده و بازخورد کاربر تعیین می‌کنند کدام فرضیه درست بوده و کدام باید اصلاح شود؛ این صفحه هم به‌تدریج با همین شواهد بروزرسانی می‌شود."],
  ],
  en: [
    ["What is Amir Motefaker's approach to building products?", "Good products start from a real problem, not from technology. Three principles — problem before technology, product before presentation, systems before features — set the decision order across all 15 products in Amir Motefaker's portfolio."],
    ["What role does AI play in Amir Motefaker's products?", "AI is a tool for building better products, not a marketing label. It enters a product only when it genuinely reduces time, error, friction or the cost of a decision; products like Farsio and Fahmio are built on exactly that principle."],
    ["Why are Amir Motefaker's products Persian-first?", "Language, culture and the behavior of Persian-speaking users are a serious product-design layer, not a translation added afterwards. Building Persian-first means half-spaces, Persian digits and RTL layout live in the product's core from day one."],
    ["How are problems for new products chosen?", "From real friction: observed user behavior, recurring needs and gaps in existing solutions. Technology is chosen after the problem is understood, never before."],
    ["How is this thesis tested?", "Every product is the real test of these principles. Products, data and user feedback decide which hypotheses held and which need revision; this page is updated over time with that evidence."],
  ],
};

const principles: Record<Locale, Array<[string, string, string]>> = {
  fa: [
    ["01", "مسئله قبل از فناوری", "ابتدا مسئله، رفتار و اصطکاک واقعی کاربر را می‌فهمم؛ بعد سراغ انتخاب فناوری می‌روم. فناوری‌ای انتخاب می‌شود که مسئله را با کمترین پیچیدگی ممکن حل کند، نه جدیدترین فناوری موجود."],
    ["02", "محصول قبل از نمایش", "قابلیت واقعی، تجربه کاربر و شواهد ساختن مهم‌تر از ادعاهای بزرگ و زبان تبلیغاتی هستند. چیزی اعلام می‌شود که کار می‌کند و قابل آزمودن است."],
    ["03", "سیستم قبل از ویژگی", "محصول باید بتواند رشد کند، یاد بگیرد، داده تولید کند و در صورت نیاز به اکوسیستم بزرگ‌تری متصل شود؛ حتی وقتی این اتصال یعنی هم‌کاری با محصولات دیگر."],
  ],
  en: [
    ["01", "Problem before technology", "I start with the real user problem, behavior and friction before choosing the technology. The technology chosen is the one that solves the problem with the least possible complexity, not the newest one available."],
    ["02", "Product before presentation", "Working capability, user experience and building evidence matter more than oversized claims and marketing language. Only what works and can be tested gets announced."],
    ["03", "Systems before features", "A product should be able to grow, learn, generate useful data and connect to a broader ecosystem when that creates value ، even when that means cooperating with other products."],
  ],
};

const beliefs: Record<Locale, Array<[string, string]>> = {
  fa: [
    ["هوش مصنوعی باید در محصول حل شود، نه فقط در پیام بازاریابی.", "هوش مصنوعی زمانی ارزش دارد که زمان، خطا، اصطکاک یا هزینه تصمیم‌گیری را کاهش دهد."],
    ["فارسی یک لایه محصولی جدی است.", "زبان، فرهنگ، رفتار و زیرساخت بازار فارسی فرصت ساخت تجربه‌هایی را ایجاد می‌کنند که ترجمه ساده محصولات خارجی نیستند."],
    ["پرتفوی باید از یادگیری مشترک سود ببرد.", "دانش محصول، زیرساخت، داده، توزیع و تجربه عملیاتی باید بین پروژه‌ها قابل انتقال باشد؛ بدون اینکه هویت مستقل هر محصول از بین برود."],
    ["انتشار، شروع ارزش‌گذاری است؛ نه پایان آن.", "هیچ محصولی در نسخه اول کامل نمی‌شود. ارزش واقعی در تماس با کاربر واقعی و داده واقعی سنجیده می‌شود و همین حلقه تعیین می‌کند مسیر بعدی هر محصول چیست."],
  ],
  en: [
    ["AI should disappear into the product, not dominate the marketing.", "AI earns its place when it reduces time, error, friction or the cost of making a decision."],
    ["Persian is a serious product layer.", "Language, culture, behavior and infrastructure in Persian-speaking markets create opportunities that are not solved by translating foreign products."],
    ["A portfolio should compound learning.", "Product knowledge, infrastructure, data, distribution and operating experience should transfer across projects without erasing each product's independent identity."],
    ["Shipping is where evaluation begins, not where it ends.", "No product is complete in its first version. Real value is measured through real users and real data, and that loop decides each product's next direction."],
  ],
};

const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" className={styles.aiCardArrow} aria-hidden="true"><path d="M4 10h11M10 5l5 5-5 5"/></svg>
);

export type ThesisRelatedNote = { href: string; title: string; excerpt: string; date: string };

export default function ThesisPageV2({ locale, relatedNotes = [] }: { locale: Locale; relatedNotes?: ThesisRelatedNote[] }) {
  const fa = locale === "fa";
  const productsBase = `/${locale}/products`;
  return (
    <main className={styles.page}>
      <section className="wrap">
        <div className={styles.hero}>
          <span className={styles.eyebrow}><span className={styles.eyebrowDot} aria-hidden="true"/>{fa ? "نگاه من" : "PRODUCT THESIS"}</span>
          <h1>
            {fa
              ? <>محصول خوب از فناوری شروع نمی‌شود؛ از <span className={styles.grad}>مسئله واقعی</span> شروع می‌شود.</>
              : <>Good products don't start with technology. They start with a <span className={styles.grad}>real problem</span>.</>}
          </h1>
          <p className={styles.lead}>
            {fa
              ? "این صفحه، چارچوب فکری‌ای است که پرتفوی ۱۵ محصولی امیر متفکر با آن ساخته می‌شود: از انتخاب مسئله و اولویت‌بندی تا نقش هوش مصنوعی، زبان فارسی و یادگیری مشترک بین محصولات. این چارچوب قانون نیست؛ با شواهد، رفتار کاربر و بازخورد واقعی دائماً سنجیده و اصلاح می‌شود."
              : "This page is the thinking framework behind Amir Motefaker's 15-product portfolio: from problem selection and prioritization to the role of AI, the Persian language and shared learning across products. It is not a set of immutable rules; it is continuously tested and revised against evidence, user behavior and real feedback."}
          </p>
          <div className={styles.metaRow}>
            <span className={styles.metaItem}><strong>{fa ? "نویسنده" : "Author"}</strong>{fa ? "امیر متفکر" : "Amir Motefaker"}</span>
            <span className={styles.metaSep} aria-hidden="true">|</span>
            <span className={styles.metaItem}><strong>{fa ? "آخرین بروزرسانی" : "Last updated"}</strong>{fa ? "آذر ۱۴۰۵" : "December 2026"}</span>
            <span className={styles.metaSep} aria-hidden="true">|</span>
            <span className={styles.metaItem}><strong>{fa ? "زمان مطالعه" : "Reading time"}</strong>{fa ? "حدود ۵ دقیقه" : "about 5 minutes"}</span>
          </div>
          <div className={styles.actions}>
            <Link href={productsBase} className="btn btn-primary">{fa ? "مشاهده محصولات" : "Explore products"}</Link>
            <Link href={`/${locale}/notes`} className="btn btn-ghost">{fa ? "مطالعه یادداشت‌ها" : "Read notes"}</Link>
          </div>
        </div>

        <blockquote className={styles.quote}>
          <p>{fa
            ? "«فناوری زمانی ارزش پیدا می‌کند که مسئله‌ای واقعی را ساده‌تر، سریع‌تر یا کم‌هزینه‌تر حل کند؛ هر ادعای بزرگ‌تر از این، بازاریابی است، نه محصول.»"
            : "\u201CTechnology earns its value when it solves a real problem simpler, faster or cheaper; any claim bigger than that is marketing, not a product.\u201D"}</p>
          <cite>{fa ? "— امیر متفکر" : "— Amir Motefaker"}</cite>
        </blockquote>

        <section className={styles.section} aria-labelledby="thesis-principles">
          <div className={styles.sectionHead}>
            <h2 id="thesis-principles">{fa ? "اصول من برای ساختن محصول چیست؟" : "What are my principles for building products?"}</h2>
            <p className={styles.answer}>{fa
              ? <>سه اصل، ترتیب تصمیم‌های من را در همه محصولات مشخص می‌کند: اول مسئله، بعد محصول، بعد سیستم. فناوری در این ترتیب <strong>ابزار</strong> است، نه نقطه شروع.</>
              : <>Three principles set the order of every decision across all products: first the problem, then the product, then the system. In that order, technology is the <strong>tool</strong>, never the starting point.</>}</p>
          </div>
          <div className={styles.grid}>
            {principles[locale].map(([index, title, body]) => (
              <article className={styles.card} key={title}>
                <span className={styles.cardIndex}>{fa ? localeDigits(index, locale) : index}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="thesis-ai">
          <div className={styles.sectionHead}>
            <h2 id="thesis-ai">{fa ? "هوش مصنوعی در محصولات من چه نقشی دارد؟" : "What role does AI play in my products?"}</h2>
            <p className={styles.answer}>{fa
              ? "هوش مصنوعی ابزار ساختن محصول بهتر است، نه برچسب بازاریابی؛ زمانی به محصول اضافه می‌شود که زمان، خطا، اصطکاک یا هزینه تصمیم‌گیری را واقعاً کاهش دهد."
              : "AI is a tool for building better products, not a marketing label; it enters a product only when it genuinely reduces time, error, friction or the cost of a decision."}</p>
          </div>
          <div className={styles.aiGrid}>
            <div className={styles.aiBody}>
              <p>{fa
                ? "در پرتفوی من، هوش مصنوعی از یک قاعده ساده عبور می‌کند: اگر یک قابلیت را نتوان با مشکل مشخصی توضیح داد که کاربر امروز با آن روبه‌روست، اولویت ندارد. برعکسش هم درست است؛ وقتی مدل یا ابزار هوشمند می‌تواند یک کار تکراری، پرخطا یا زمان‌بر را از کاربر بگیرد، باید در عمق محصول حل شود، نه فقط در صفحه اصلی سایت."
                : "In my portfolio, AI passes through one simple rule: if a capability cannot be explained by a specific problem a user faces today, it has no priority. The inverse is also true; when an intelligent tool can take a repetitive, error-prone or time-consuming task away from the user, it must be solved deep inside the product, not only on the homepage."}</p>
              <p>{fa
                ? <>نتیجه این نگاه، محصولاتی است که هوش مصنوعی در آن‌ها کارکرد اصلی دارند: <strong>فارسیو</strong> ابزارهای نوشتن، فهم و ترجمه فارسی را با هوش مصنوعی فارسی‌محور یک‌جا می‌آورد و <strong>فهمیو</strong> با معلم هوشمند، آموزش و مسیر یادگیری را با نیاز هر دانش‌آموز تطبیق می‌دهد.</>
                : <>The result is products where AI is a core function: <strong>Farsio</strong> brings Persian writing, comprehension and translation tools together with Persian-first AI, and <strong>Fahmio</strong> aligns lessons and learning paths with each learner through an intelligent tutor.</>}</p>
            </div>
            <div className={styles.aiProducts}>
              <Link href={`${productsBase}/farsio`} className={styles.aiCard}>
                <span className={styles.aiCardCopy}><strong>{fa ? "فارسیو" : "Farsio"}</strong><p>{fa ? "ابزارهای هوش مصنوعی فارسی‌محور برای نوشتن، اصلاح، ترجمه و خلاصه‌سازی." : "Persian-first AI toolkit for writing, correcting, translating and summarizing."}</p></span>
                <ArrowIcon />
              </Link>
              <Link href={`${productsBase}/fahmio`} className={styles.aiCard}>
                <span className={styles.aiCardCopy}><strong>{fa ? "فهمیو" : "Fahmio"}</strong><p>{fa ? "یادگیری تطبیقی با معلم هوشمند؛ هماهنگ با نیاز هر دانش‌آموز." : "Adaptive learning with an intelligent tutor, aligned with each learner."}</p></span>
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="thesis-persian">
          <div className={styles.sectionHead}>
            <h2 id="thesis-persian">{fa ? "چرا محصولات من اول فارسی ساخته می‌شوند؟" : "Why are my products Persian-first?"}</h2>
            <p className={styles.answer}>{fa
              ? "زبان، فرهنگ و رفتار کاربر فارسی‌زبان یک لایه جدی طراحی محصول است، نه ترجمه‌ای که بعد از ساخت اضافه شود."
              : "Language, culture and the behavior of Persian-speaking users are a serious product-design layer, not a translation added after the build."}</p>
          </div>
          <p className={styles.answer}>{fa
            ? "بیشتر محصولات بین‌المللی فارسی را به‌عنوان زبانی ثانویه پشتیبانی می‌کنند؛ نیم‌فاصله، اعداد فارسی و چیدمان راست‌به‌چپ در بهترین حالت بعد از فکر کردن به محصول اضافه می‌شوند. ساختن اول فارسی یعنی این جزئیات از روز اول در هسته محصول هستند؛ تجربه‌ای که ترجمه یک محصول خارجی هرگز به آن نمی‌رسد. بازار فارسی‌زبان بزرگ و کم‌اشباع است و همین ترکیب، فرصت اصلی پرتفوی من است."
            : "Most international products treat Persian as a secondary language; half-spaces, Persian digits and right-to-left layout are, at best, added after the product is already thought through. Building Persian-first means these details live in the product's core from day one ، an experience no translation of a foreign product ever reaches. The Persian-speaking market is large and underserved, and that combination is the core opportunity of my portfolio."}</p>
        </section>

        <section className={styles.section} aria-labelledby="thesis-beliefs">
          <div className={styles.sectionHead}>
            <h2 id="thesis-beliefs">{fa ? "فرضیه‌های اصلی نگاه من" : "The core beliefs of my thesis"}</h2>
            <p className={styles.answer}>{fa
              ? "این‌ها فرضیه‌های کاری‌اند، نه ادعاهای اثبات‌شده؛ هر کدام باید با محصول، داده و تجربه واقعی پشتیبانی یا اصلاح شوند."
              : "These are working hypotheses, not proven claims; each should be supported or revised through products, data and first-hand experience."}</p>
          </div>
          <div className={styles.list}>
            {beliefs[locale].map(([title, body], i) => (
              <div className={styles.listItem} key={title}>
                <span className={styles.beliefIndex}>{fa ? localeDigits(String(i + 1), locale) : String(i + 1).padStart(2, "0")}</span>
                <div className={styles.listItemCopy}><strong>{title}</strong><p>{body}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="thesis-faq">
          <div className={styles.sectionHead}>
            <h2 id="thesis-faq">{fa ? "پرسش‌های پرتکرار درباره نگاه من" : "Frequently asked questions about my thesis"}</h2>
          </div>
          <div className={styles.faq}>
            {thesisFaq[locale].map(([q, a], i) => (
              <div className={styles.faqItem} key={q}>
                <h3><span className={styles.faqBadge}>{fa ? localeDigits(String(i + 1), locale) : String(i + 1).padStart(2, "0")}.</span>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </section>

        {relatedNotes.length ? (
          <section className={styles.section} aria-labelledby="thesis-notes">
            <div className={styles.sectionHead}>
              <h2 id="thesis-notes">{fa ? "برای مطالعه بیشتر کدام یادداشت‌ها؟" : "Which notes are worth reading next?"}</h2>
              <p className={styles.answer}>{fa
                ? "این یادداشت‌ها هر یک، یکی از اصول این صفحه را در یک موضوع واقعی می‌آزمایند: از اقتصاد واحد قابلیت‌های هوش مصنوعی تا ایمنی مدل در تیم‌های کوچک."
                : "Each of these notes tests one of the principles on this page against a real topic: from the unit economics of AI features to model safety in small teams."}</p>
            </div>
            <div className={styles.noteGrid}>
              {relatedNotes.map((note) => (
                <Link key={note.href} href={note.href} className={styles.noteCard}>
                  <span>{note.date}</span>
                  <strong>{note.title}</strong>
                  <p>{note.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <section className={styles.cta} aria-labelledby="thesis-cta">
          <h2 id="thesis-cta">{fa ? "محصولات، آزمون واقعی این نگاه هستند." : "Products are where this thesis gets tested."}</h2>
          <p>{fa
            ? "هر محصول این پرتفوی جایی است که این اصول در یک مسئله، بازار و تجربه واقعی اجرا می‌شوند؛ صفحات محصول و یادداشت‌ها، نمونه‌های این آزمون‌اند."
            : "Every product in this portfolio is where these principles run against a real problem, market and user experience; the product pages and notes are the documented examples of those tests."}</p>
          <div className={styles.actions}>
            <Link href={productsBase} className="btn btn-primary">{fa ? "مرور پرتفوی" : "Review the portfolio"}</Link>
            <Link href={`/${locale}/notes`} className="btn btn-ghost">{fa ? "خواندن یادداشت‌ها" : "Read notes"}</Link>
          </div>
        </section>
      </section>
    </main>
  );
}
