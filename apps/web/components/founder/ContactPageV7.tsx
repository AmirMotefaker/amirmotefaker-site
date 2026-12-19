import Link from "next/link";
import { contactIntents } from "@/content/contact-intents";
import { founder, type Locale } from "@/content/founder-site";
import { getProductDisplayName } from "@/content/product-portfolio";
import { finalPublicProductPortfolio as products } from "@/content/final-public-product-portfolio";
import { localeDigits } from "@/lib/locale-format";
import { SocialGrid } from "@/components/founder/SocialIcons";
import styles from "./ContactPageV7.module.css";

function mailtoForIntent(locale: Locale, intent: (typeof contactIntents)[number]) {
  const fa = locale === "fa";
  const subject = encodeURIComponent(fa ? intent.subjectFa : intent.subjectEn);
  const productPrompt = intent.productContext
    ? fa
      ? `\n\nمحصول مرتبط: ${products.map((product) => getProductDisplayName(product, locale)).join("، ")}`
      : `\n\nRelevant product: ${products.map((product) => getProductDisplayName(product, locale)).join(", ")}`
    : "";
  const body = encodeURIComponent(`${fa ? intent.bodyPromptFa : intent.bodyPromptEn}${productPrompt}`);
  return `mailto:${founder.email}?subject=${subject}&body=${body}`;
}

export default function ContactPageV7({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const generalSubject = encodeURIComponent(fa ? "گفت‌وگو از وب‌سایت امیر متفکر" : "Conversation from AmirMotefaker.ir");

  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="wrap">
          <span className={styles.eyebrow}>{fa ? "ارتباط و همکاری" : "CONTACT / COLLABORATION"}</span>
          <h1>
            {fa
              ? "برای یک گفت‌وگوی بهتر، از مسیر درست شروع کنیم."
              : "Start with the right context for a better conversation."}
          </h1>
          <p className={styles.lead}>
            {fa
              ? "سرمایه‌گذاری، شراکت، محصول، همکاری تخصصی و رسانه هرکدام زمینه متفاوتی دارند. مسیر مرتبط را انتخاب کنید تا موضوع از همان ابتدا روشن باشد."
              : "Investment, partnerships, product inquiries, specialist collaboration and media requests each need different context. Choose the relevant route so the conversation starts clearly."}
          </p>
          <div className={styles.heroActions}>
            <a href={`mailto:${founder.email}?subject=${generalSubject}`} className="btn btn-primary">
              {fa ? "ارسال ایمیل مستقیم" : "Direct email"}
            </a>
            <Link href={`/${locale}/products`} className="btn btn-ghost">
              {fa ? "مرور محصولات" : "Review products"}
            </Link>
          </div>

          {/* Direct channels */}
          <div className={styles.channelRow}>
            <a href={`mailto:${founder.email}`} className={styles.channel} dir="ltr">
              <span className={styles.channelLabel}>{fa ? "ایمیل" : "Email"}</span>
              <strong>{founder.email}</strong>
            </a>
            <a href={`tel:${founder.phoneHref}`} className={styles.channel} dir="ltr">
              <span className={styles.channelLabel}>{fa ? "تلفن و واتس‌اپ" : "Phone & WhatsApp"}</span>
              <strong>{fa ? localeDigits(founder.phone, locale) : founder.phone}</strong>
            </a>
            <div className={styles.channel}>
              <span className={styles.channelLabel}>{fa ? "موقعیت" : "Location"}</span>
              <strong>{fa ? `${founder.cityFa} — ${founder.addressFa}` : `${founder.cityEn} — ${founder.addressEn}`}</strong>
            </div>
            <div className={styles.channel}>
              <span className={styles.channelLabel}>{fa ? "زمان پاسخ" : "Response time"}</span>
              <strong>{fa ? "معمولاً تا ۲۴ ساعت کاری" : "Usually within 24 business hours"}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Conversation routes */}
      <section className="wrap">
        <div className={styles.panel}>
          <span className={styles.sectionEyebrow}>{fa ? "مسیر گفتگو" : "CONVERSATION ROUTES"}</span>
          <h2>{fa ? "موضوع شما به کدام مسیر نزدیک‌تر است؟" : "Which route best matches your intent?"}</h2>
          <p>{fa ? "هر مسیر یک ایمیل آماده با موضوع و راهنمای مناسب برای شروع گفتگو ایجاد می‌کند." : "Each route opens an email with the right subject and context prompt."}</p>

          <div className={styles.inquiryGrid}>
            {contactIntents.map((intent) => (
              <article key={intent.id} className={styles.inquiryCard}>
                <span>{fa ? "مسیر ارتباط" : intent.tag}</span>
                <h3>{fa ? intent.titleFa : intent.titleEn}</h3>
                <p>{fa ? intent.descriptionFa : intent.descriptionEn}</p>
                <a href={mailtoForIntent(locale, intent)} className={styles.textLink}>
                  {fa ? "شروع گفتگو ↗" : "Start this conversation ↗"}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Social networks with official brand logos */}
      <section className="wrap">
        <div className={styles.panel}>
          <span className={styles.sectionEyebrow}>{fa ? "شبکه‌های اجتماعی" : "SOCIAL NETWORKS"}</span>
          <h2>{fa ? "در هر پلتفرمی که راحت‌ترید، در دسترس هستم." : "Reach me on whichever platform suits you."}</h2>
          <p>{fa ? "همه لینک‌ها رسمی و تأییدشده‌اند؛ از شبکه‌های حرفه‌ای تا پیام‌رسان‌های داخلی." : "All links are official and verified — from professional networks to Iranian messengers."}</p>
          <SocialGrid locale={fa ? "fa" : "en"} className="social-grid" />
        </div>
      </section>

      {/* Products */}
      <section className="wrap">
        <div className={styles.panel}>
          <span className={styles.sectionEyebrow}>{fa ? "محصولات" : "PRODUCTS"}</span>
          <h2>{fa ? "اگر درباره یکی از محصولات نوشته‌اید، مستقیم از این‌جا وارد شوید." : "If your message is about a product, start here."}</h2>
          <div className={styles.networks}>
            {products.map((product) => (
              <Link key={product.slug} href={`/${locale}/products/${product.slug}`} className={styles.productLink}>
                {getProductDisplayName(product, locale)}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
