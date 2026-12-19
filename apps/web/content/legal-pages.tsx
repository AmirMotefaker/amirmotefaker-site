import type { ReactNode } from "react";
import { founder } from "@/content/founder-site";
import type { InfoSection } from "@/components/founder/InfoPage";

/*
 * Bilingual content for the four standalone footer pages:
 * privacy, terms, cookies, press kit. Facts kept strictly true for this
 * site: static export (no server-side processing), no analytics/tracking
 * scripts, no third-party ads, CDN edge caching by ArvanCloud, contact
 * via email/phone/messengers only.
 */

const UPDATED = { fa: "آذر ۱۴۰۵", en: "December 2026" };

/* ---------------- Privacy ---------------- */

export const privacySections: InfoSection[] = [
  {
    headingFa: "چه داده‌ای جمع‌آوری می‌شود؟",
    headingEn: "What data is collected?",
    bodyFa: (
      <>
        <p>این وب‌سایت یک سایت استاتیک شخصی است. داده‌ای که مستقیماً از شما دریافت می‌شود فقط اطلاعاتی است که خودتان برای برقراری ارتباط ارسال می‌کنید:</p>
        <ul>
          <li>ایمیل یا پیامی که به نشانی <strong dir="ltr">{founder.email}</strong> می‌فرستید؛</li>
          <li>اطلاعاتی که در پیام‌رسان‌ها یا شبکه‌های اجتماعی (لینکدین، تلگرام، واتس‌اپ و…) به اشتراک می‌گذارید.</li>
        </ul>
      </>
    ),
    bodyEn: (
      <>
        <p>This personal website is fully static. The only data received directly from you is what you choose to send:</p>
        <ul>
          <li>an email or message to <strong>{founder.email}</strong>;</li>
          <li>information you share via messengers or social profiles (LinkedIn, Telegram, WhatsApp, …).</li>
        </ul>
      </>
    ),
  },
  {
    headingFa: "لاگ‌های فنی شبکه توزیع محتوا",
    headingEn: "Technical CDN logs",
    bodyFa: (
      <p>سایت از طریق شبکه توزیع محتوا (CDN) سرو می‌شود. مانند همه وب‌سایت‌ها، این شبکه برای امنیت، مقابله با سوءاستفاده و بهبود کارایی، لاگ‌های استاندارد درخواست (مانند نشانی IP، زمان، صفحه درخواستی و مرورگر) را برای مدتی محدود نگهداری می‌کند. این لاگ‌ها فقط در سطح فنی و تجمیعی استفاده می‌شوند و برای شناسایی فردی شما به کار نمی‌روند.</p>
    ),
    bodyEn: (
      <p>The site is served through a CDN. Like every website, the CDN keeps standard request logs (IP address, time, requested page, user agent) for a limited period for security, abuse prevention and performance work. These logs are used only in aggregate and are not used to identify you personally.</p>
    ),
  },
  {
    headingFa: "چه کاری انجام نمی‌دهیم",
    headingEn: "What we never do",
    bodyFa: (
      <ul>
        <li>هیچ اسکریپت تحلیل‌گر یا ردیاب شخص ثالث (Google Analytics و مشابه آن) روی سایت نداریم؛</li>
        <li>داده شما را نمی‌فروشیم، اجاره نمی‌دهیم یا با اشخاص ثالث به اشتراک نمی‌گذاریم؛</li>
        <li>تبلیغات شخصی‌سازی‌شده نمایش نمی‌دهیم؛</li>
        <li>حساب کاربری، فرم ثبت‌نام یا پرداخت آنلاین روی این سایت وجود ندارد.</li>
      </ul>
    ),
    bodyEn: (
      <ul>
        <li>No third-party analytics or tracking scripts (Google Analytics or similar) run on this site;</li>
        <li>we never sell, rent or share your data with third parties;</li>
        <li>no personalized advertising is displayed;</li>
        <li>there are no user accounts, sign-up forms or online payments on this site.</li>
      </ul>
    ),
  },
  {
    headingFa: "لینک‌های خارجی و شبکه‌های اجتماعی",
    headingEn: "External links and social media",
    bodyFa: (
      <p>پیوندهایی به شبکه‌های اجتماعی و پیام‌رسان‌ها در سایت وجود دارد. پس از کلیک روی آن‌ها، از این وب‌سایت خارج می‌شوید و سیاست حفظ حریم خصوصی آن پلتفرم‌ها بر تعامل شما حاکم است. پیشنهاد می‌کنیم سیاست‌privacy هر پلتفرم را جداگانه بررسی کنید.</p>
    ),
    bodyEn: (
      <p>Links to social networks and messengers appear across the site. Once you click them you leave this website, and those platforms' own privacy policies govern the interaction. We recommend reviewing each platform's policy separately.</p>
    ),
  },
  {
    headingFa: "حقوق شما",
    headingEn: "Your rights",
    bodyFa: (
      <p>اگر ایمیل یا پیامی برایتان فرستاده‌اید و دیگر نمی‌خواهید آن نگهداری شود، کافی است درخواست حذف بدهید؛ پیام‌ها حذف می‌شوند. برای هر سؤال یا درخواستی درباره داده‌ها، به <strong dir="ltr">{founder.email}</strong> ایمیل بزنید.</p>
    ),
    bodyEn: (
      <p>If we have exchanged emails or messages and you no longer want them kept, simply ask and they will be deleted. For any data-related question or request, email <strong>{founder.email}</strong>.</p>
    ),
  },
  {
    headingFa: "تغییرات این سیاست",
    headingEn: "Changes to this policy",
    bodyFa: (
      <p>در صورت به‌روزرسانی این صفحه، تاریخ آخرین بازنگری در پایین صفحه تغییر می‌کند. نسخه فعلی همیشه همین نسخه منتشرشده در سایت است.</p>
    ),
    bodyEn: (
      <p>If this page is updated, the revision date at the bottom changes accordingly. The currently published version on this site is always the authoritative one.</p>
    ),
  },
];

/* ---------------- Terms ---------------- */

export const termsSections: InfoSection[] = [
  {
    headingFa: "پذیرش شرایط",
    headingEn: "Acceptance of terms",
    bodyFa: (
      <p>با دسترسی به وب‌سایت amirmotefaker.ir و استفاده از آن، این شرایط استفاده را می‌پذیرید. اگر با هیچ‌بخشی از این شرایط موافق نیستید، لطفاً از سایت استفاده نکنید.</p>
    ),
    bodyEn: (
      <p>By accessing and using amirmotefaker.ir you accept these terms of use. If you do not agree with any part of them, please do not use the site.</p>
    ),
  },
  {
    headingFa: "مالکیت محتوا",
    headingEn: "Content ownership",
    bodyFa: (
      <p>تمام محتوای این سایت — متن‌ها، مقالات، یادداشت‌ها، طراحی، لوگوها و تصاویر — متعلق به امیر متفکر است، مگر جایی که منبع دیگری ذکر شده باشد. مطالعه، اشتراک‌گذاری و ارجاع با ذکر نام منبع و پیوند به صفحه مربوطه آزاد است؛ اما بازنشر کامل، استفاده تجاری یا ایجاد اثر مشتق‌شده بدون اجازه کتبی مجاز نیست.</p>
    ),
    bodyEn: (
      <p>All content on this site — texts, articles, notes, design, logos and imagery — belongs to Amir Motefaker unless another source is credited. Reading, sharing and referencing with proper attribution and a link to the original page is welcome; full republication, commercial use or derivative works require written permission.</p>
    ),
  },
  {
    headingFa: "دقت اطلاعات",
    headingEn: "Accuracy of information",
    bodyFa: (
      <p>محتوای سایت — از جمله سوابق حرفه‌ای، اخبار فناوری و یادداشت‌های تحلیلی — با دقت تهیه می‌شود، اما «همان‌گونه که هست» ارائه می‌شود و هیچ تضمینی درباره کامل، به‌روز یا دقیق بودن لحظه‌ای آن داده نمی‌شود. اخبار از منابع عمومی گردآوری و منبع هر خبر در صفحه همان خبر ذکر می‌شود. مسئولیت تصمیم‌های تجاری یا مالی که بر پایه محتوای سایت گرفته شود، با خواننده است.</p>
    ),
    bodyEn: (
      <p>Site content — including career records, technology news and analytical notes — is prepared with care but provided "as is", without any warranty of momentary completeness, freshness or accuracy. News items are gathered from public sources and each item credits its source. Responsibility for business or financial decisions made on the basis of site content stays with the reader.</p>
    ),
  },
  {
    headingFa: "استفاده مجاز",
    headingEn: "Acceptable use",
    bodyFa: (
      <p>از این سایت نباید برای مقاصد غیرقانونی، ارسال محتوای مزاحم، تلاش برای نفوذ یا اختلال در دسترسی دیگران استفاده کرد. دسترسی خودکار انبوه (scraping سنگین) که عملکرد سایت یا سرویس‌دهی به دیگر کاربران را مختل کند مجاز نیست.</p>
    ),
    bodyEn: (
      <p>The site must not be used for unlawful purposes, sending abusive content, intrusion attempts or disrupting access for others. Heavy automated scraping that impairs site performance or availability for other visitors is not permitted.</p>
    ),
  },
  {
    headingFa: "پیوندهای خارجی",
    headingEn: "External links",
    bodyFa: (
      <p>سایت به وب‌سایت‌ها و پلتفرم‌های بیرونی پیوند می‌دهد. محتوای مقصدهای خارجی را بررسی و تضمین نمی‌کنیم؛ پیوند به منبع به معنی تأیید کامل آن نیست.</p>
    ),
    bodyEn: (
      <p>The site links to external websites and platforms. We do not review or guarantee the content of external destinations; a link is not a full endorsement of the destination.</p>
    ),
  },
  {
    headingFa: "قانون حاکم",
    headingEn: "Governing law",
    bodyFa: (
      <p>این شرایط بر پایه قوانین جمهوری اسلامی ایران تفسیر می‌شود و هر اختلاف احتمالی در مراجع قانونی ایران رسیدگی خواهد شد.</p>
    ),
    bodyEn: (
      <p>These terms are interpreted under the laws of the Islamic Republic of Iran, and any potential dispute will be handled in Iranian legal venues.</p>
    ),
  },
];

/* ---------------- Cookies ---------------- */

export const cookiesSections: InfoSection[] = [
  {
    headingFa: "کوکی نداریم — سایت استاتیک است",
    headingEn: "No tracking cookies — the site is static",
    bodyFa: (
      <p>این وب‌سایت یک خروجی استاتیک است: نه کوکی تبلیغاتی دارد، نه پیکسل ردیابی و نه اسکریپت تحلیل رفتار کاربران. هیچ شرکت تبلیغاتی یا تحلیل‌گر شخص ثالثی رفتار شما را دنبال نمی‌کند.</p>
    ),
    bodyEn: (
      <p>This website is a static export: it carries no advertising cookies, no tracking pixels and no behavioral analytics scripts. No third-party advertiser or analytics company follows you around this site.</p>
    ),
  },
  {
    headingFa: "تنظیمات نمایش روی دستگاه خودتان",
    headingEn: "Display preferences stored on your own device",
    bodyFa: (
      <p>تنظیم حاله نمایش (پوسته روشن یا تاریک) روی دستگاه خودتان و در حافظه محلی مرورگر (localStorage) ذخیره می‌شود تا سایت همان حالتی که انتخاب کرده‌اید باز شود. این داده هرگز به سرور ارسال نمی‌شود و با پاک کردن داده مرورگر به‌طور کامل حذف می‌شود.</p>
    ),
    bodyEn: (
      <p>Your display preference (light or dark theme) is saved on your own device in the browser's localStorage so the site opens the way you chose. This data is never sent to a server and is fully removed when you clear your browser data.</p>
    ),
  },
  {
    headingFa: "کش شبکه توزیع محتوا",
    headingEn: "Content delivery network caching",
    bodyFa: (
      <p>برای سرعت بیشتر، صفحات در کش لبه‌های شبکه توزیع محتوا نگهداری می‌شوند. این کش فقط نسخه‌ای از صفحات عمومی است — هیچ اطلاعاتی درباره شما در آن ذخیره نمی‌شود.</p>
    ),
    bodyEn: (
      <p>For speed, pages are cached on content delivery network edge servers. That cache holds only copies of public pages — nothing about you is stored in it.</p>
    ),
  },
  {
    headingFa: "مدیریت داده مرورگر",
    headingEn: "Managing your browser data",
    bodyFa: (
      <p>اگر مایل باشید، از تنظیمات مرورگر می‌توانید همه داده ذخیره‌شده سایت (کوکی‌ها و حافظه محلی) را پاک کنید؛ سایت بدون آن هم به‌درستی کار می‌کند و فقط حالت نمایش به پیش‌فرض برمی‌گردد.</p>
    ),
    bodyEn: (
      <p>Whenever you wish, you can clear all site data stored by the browser (cookies and local storage) from your browser settings; the site keeps working correctly and only the theme preference returns to its default.</p>
    ),
  },
];

/* ---------------- Press kit ---------------- */

export const pressSections: InfoSection[] = [
  {
    headingFa: "معرفی کوتاه (آماده نقل‌قول)",
    headingEn: "Short bio (ready to quote)",
    bodyFa: (
      <>
        <p><strong>امیر متفکر</strong> کارآفرین و سازنده محصول در حوزه فناوری است که از سال ۱۳۷۰ (۱۹۹۰) در این عرصه فعال است؛ از DOS و سخت‌افزار تا داده، هوش مصنوعی و ساخت محصول. او بنیان‌گذار و مدیرعامل PrimeSYS است و پرتفویی از ۱۵ محصول مستقل دیجیتال در حوزه‌های هوش مصنوعی، فناوری مالی، آموزش، سلامت، گردشگری، رسانه، شبکه‌سازی B2B و زیرساخت دیجیتال ساخته است.</p>
        <p>پیش از آن، سال‌ها نمایندگی برندهای جهانی فناوری (LG، Samsung، HP، ASUS، GIGABYTE و Transcend) را در ایران بر عهده داشت و در سال‌های اخیر مدیریت فروش و بازاریابی شرکت دانش‌بنیان هوش مصنوعی دیتامون را هدایت کرده است.</p>
      </>
    ),
    bodyEn: (
      <>
        <p><strong>Amir Motefaker</strong> is an Iranian technology entrepreneur and product builder active since 1990 — from DOS and hardware to data, AI and product building. He is the founder & CEO of PrimeSYS and has built a portfolio of 15 independent digital products across AI, FinTech, education, health, tourism, media, B2B networking and digital infrastructure.</p>
        <p>Previously he represented global technology brands in Iran (LG, Samsung, HP, ASUS, GIGABYTE, Transcend) and, more recently, led sales and marketing at the AI knowledge-based company DataMoon.</p>
      </>
    ),
  },
  {
    headingFa: "آمار کلیدی",
    headingEn: "Key facts",
    bodyFa: (
      <ul>
        <li>بیش از ۳۰ سال حضور پیوسته در فناوری (از ۱۳۷۰ / ۱۹۹۰)</li>
        <li>۱۵ محصول مستقل دیجیتال در پرتفوی</li>
        <li>نمایندگی بیش از ۱۲ برند جهانی فناوری در بازار ایران</li>
        <li>بنیان‌گذار و مدیرعامل PrimeSYS (از ۲۰۲۵)</li>
        <li>موضوعات تخصصی: کارآفرینی فناوری، هوش مصنوعی کاربردی، تحول دیجیتال کسب‌وکارهای کوچک و متوسط</li>
      </ul>
    ),
    bodyEn: (
      <ul>
        <li>30+ continuous years in technology (since 1990)</li>
        <li>15 independent digital products in the portfolio</li>
        <li>Representation of 12+ global technology brands in Iran</li>
        <li>Founder & CEO of PrimeSYS (since 2025)</li>
        <li>Core topics: technology entrepreneurship, applied AI, digital transformation for SMBs</li>
      </ul>
    ),
  },
  {
    headingFa: "تصاویر و لوگو",
    headingEn: "Photos and logo",
    bodyFa: (
      <>
        <p>تصویر رسمی و به‌روز امیر متفکر برای استفاده رسانه‌ها در نشانی زیر در دسترس است (لینک مستقیم، کیفیت کامل):</p>
        <ul>
          <li>تصویر رسمی: <a href="/assets/profile/amir-motefaker.png" target="_blank" rel="noopener noreferrer">assets/profile/amir-motefaker.png</a></li>
          <li>آیکن سایت: <a href="/icon.png" target="_blank" rel="noopener noreferrer">icon.png</a></li>
        </ul>
        <p>در استفاده از تصاویر، ذکر نام منبع (amirmotefaker.ir) کافی است. برای فرمت یا کیفیت خاص، ایمیل بزنید.</p>
      </>
    ),
    bodyEn: (
      <>
        <p>Official, up-to-date photos for media use are available at these direct links:</p>
        <ul>
          <li>Official portrait: <a href="/assets/profile/amir-motefaker.png" target="_blank" rel="noopener noreferrer">assets/profile/amir-motefaker.png</a></li>
          <li>Site icon: <a href="/icon.png" target="_blank" rel="noopener noreferrer">icon.png</a></li>
        </ul>
        <p>Attribution to amirmotefaker.ir is all we ask when using the imagery. For a specific format or quality, drop an email.</p>
      </>
    ),
  },
  {
    headingFa: "درخواست مصاحبه",
    headingEn: "Interview requests",
    bodyFa: (
      <p>برای مصاحبه، پادکست، رویداد یا همکاری رسانه‌ای از طریق <strong dir="ltr">{founder.email}</strong> یا صفحه <a href="/fa/contact">تماس با ما</a> در تماس باشید. موضوعات پیشنهادی برای گفت‌وگو: کارآفرینی فناوری در ایران، ساخت محصول با منابع محدود، کاربردهای عملی هوش مصنوعی و تحول دیجیتال کسب‌وکارهای کوچک و متوسط.</p>
    ),
    bodyEn: (
      <p>For interviews, podcasts, events or media partnerships, reach out via <strong>{founder.email}</strong> or the <a href="/en/contact">contact page</a>. Suggested conversation topics: technology entrepreneurship in Iran, building products with limited resources, practical applications of AI, and digital transformation for SMBs.</p>
    ),
  },
];

export const legalUpdated = UPDATED;
