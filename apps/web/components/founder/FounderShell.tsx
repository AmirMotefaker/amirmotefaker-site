import Image from "next/image";
import Link from "next/link";
import { founder, type Locale } from "@/content/founder-site";
import { brandRegistry } from "@/content/brand-registry";
import ThemeToggle from "@/components/founder/ThemeToggle";
import LocaleSwitch from "@/components/founder/LocaleSwitch";
import { SocialGlyph, getSocialBrands } from "@/components/founder/SocialIcons";
import MobileMenuCloser from "@/components/founder/MobileMenuCloser";
import { formatSiteYear, localeDigits } from "@/lib/locale-format";
import styles from "./FounderShell.module.css";
import megaFix from "./FounderMegaMenuFix.module.css";
import mobile from "./MobileFinal.module.css";

const labels = {
  fa: {
    home: "خانه", about: "درباره", products: "محصولات", thesis: "نگاه من", notes: "یادداشت‌ها",
    timeline: "مسیر حرفه‌ای", news: "اخبار فناوری", contact: "تماس با ما", login: "ورود", status: "وضعیت سایت",
    sitemap: "نقشه سایت", interest: "کارآفرین، علاقه‌مند به فناوری",
    footerText: "سازنده پرتفویی از ۱۵ محصول مستقل فارسی‌محور؛ با تمرکز بر مسئله واقعی، تجربه کاربر و هوش مصنوعی.",
    quickLinks: "دسترسی سریع", productLinks: "پرتفوی محصولات", contactBlock: "ارتباط", rights: "تمام حقوق محفوظ است.",
    featuredAll: "همه ۱۵ محصول",
    languageSwitch: "تغییر زبان", menu: "منو", soon: "به‌زودی", portfolioCount: "محصول مستقل",
    productMenuHint: "مشاهده صفحه اختصاصی محصول", explorePortfolio: "مشاهده همه محصولات",
    followMe: "همراه من در شبکه‌ها",
    privacy: "حریم خصوصی", terms: "شرایط استفاده", cookies: "خط‌مشی کوکی‌ها", press: "برای رسانه‌ها",
    rss: "خوراک RSS",
  },
  en: {
    home: "Home", about: "About", products: "Products", thesis: "Thesis", notes: "Notes",
    timeline: "Journey", news: "Technology News", contact: "Contact", login: "Sign in", status: "Site Status",
    sitemap: "Sitemap", interest: "Entrepreneur & Tech Enthusiast",
    footerText: "Builder of an independent 15-product Persian-first portfolio, focused on real problems, user experience and AI.",
    quickLinks: "Quick Links", productLinks: "Product Portfolio", contactBlock: "Contact", rights: "All rights reserved.",
    featuredAll: "All 15 products",
    languageSwitch: "Change language", menu: "Menu", soon: "Coming soon", portfolioCount: "independent products",
    productMenuHint: "Open dedicated product page", explorePortfolio: "Explore all products",
    followMe: "Follow me",
    privacy: "Privacy Policy", terms: "Terms of Use", cookies: "Cookie Policy", press: "Press & Media",
    rss: "RSS Feed",
  },
};

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8.7" />
    <path d="M3.3 12h17.4" />
    <path d="M12 3.3c2.8 2.4 4.2 5.3 4.2 8.7s-1.4 6.3-4.2 8.7c-2.8-2.4-4.2-5.3-4.2-8.7s1.4-6.3 4.2-8.7Z" />
    <path d="M5.4 6.1c1.9-1.3 4.1-2 6.6-2s4.7.7 6.6 2M5.4 17.9c1.9 1.3 4.1 2 6.6 2s4.7-.7 6.6-2" />
  </svg>
);
const MailIcon = () => <svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zM4 7l8 6 8-6"/></svg>;
const PhoneIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
const ArrowIcon = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M11 6l4 4-4 4"/></svg>;

/** 09127893644 -> "0912 789 3644" (groups read naturally in LTR) */
const formatPhoneDisplay = (phone: string) => phone.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3");

export default function FounderShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const l = labels[locale];
  const fa = locale === "fa";
  const title = fa ? founder.titleFa : founder.titleEn;
  // "خانه" (Home) is intentionally NOT in the header nav: the founder brand
  // (avatar + name, top corner of every page) is the universal home link.
  const navigation = [
    { href: `/${locale}/news`, label: l.news },
    { href: `/${locale}/notes`, label: l.notes },
    { href: `/${locale}/thesis`, label: l.thesis },
    { href: `/${locale}/resume`, label: l.timeline },
    { href: `/${locale}/about`, label: l.about },
    { href: `/${locale}/contact`, label: l.contact },
  ];
  // v21: product menu shows the localized name only ، row numbers and the
  // secondary (English/Persian) name were removed per owner request.
  const productName = (p: (typeof brandRegistry)[number]) => fa ? p.nameFa : p.name;
  const productCount = fa ? localeDigits(String(brandRegistry.length), locale) : String(brandRegistry.length);
  // v24: footer product column lists the five flagship products (registry
  // order = established flagship order) plus a link to the full portfolio.
  const featuredProducts = brandRegistry.slice(0, 5);
  // v24: footer quick links = the six content destinations that are NOT the
  // product mega-menu, in reading order.
  const contentLinks = [
    { href: `/${locale}/thesis`, label: l.thesis },
    { href: `/${locale}/notes`, label: l.notes },
    { href: `/${locale}/news`, label: l.news },
    { href: `/${locale}/resume`, label: l.timeline },
    { href: `/${locale}/about`, label: l.about },
    { href: `/${locale}/status`, label: l.status },
  ];

  return (
    <div className={`founder-site ${styles.shell} ${mobile.mobileFinal}`} lang={locale} dir={fa ? "rtl" : "ltr"}>
      <header className={styles.header}>
        <nav className={`wrap ${styles.nav}`}>
          <Link href={`/${locale}`} className={styles.brand}>
            <span className={styles.avatar}><Image src="/assets/profile/amir-motefaker.png" alt={fa ? founder.nameFa : founder.nameEn} width={40} height={40} priority /></span>
            <span className={styles.brandCopy}><strong>{fa ? founder.nameFa : founder.nameEn}</strong><small>{l.interest}</small></span>
          </Link>

          <div className={styles.links}>
            <div className={`${styles.productsMenu} ${megaFix.menu}`}>
              <Link href={`/${locale}/products`} className={styles.productsTrigger} aria-haspopup="true">
                {l.products}<span className={styles.chevron}/>
              </Link>
              <div className={styles.megaBridge} aria-hidden="true" />
              <div className={styles.megaMenu}>
                <div className={styles.megaHead}>
                  <div>
                    <strong>{l.productLinks}</strong>
                    <span>{productCount} {l.portfolioCount}</span>
                  </div>
                  <Link href={`/${locale}/products`} className={styles.megaAll}>{l.explorePortfolio}<ArrowIcon /></Link>
                </div>
                <div className={styles.megaGrid}>
                  {brandRegistry.map((product) => (
                    <Link key={product.slug} href={`/${locale}/products/${product.slug}`} className={styles.megaProduct}>
                      <span className={styles.megaProductCopy}>
                        <strong>{productName(product)}</strong>
                      </span>
                      <span className={styles.megaArrow}><ArrowIcon /></span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>

          <div className={styles.actions}>
            {/* v21: header actions kept to dark-mode toggle + language switch
                only (email icon removed per owner request).
                v22 (owner 2026-12-20): AuthAction also dropped from the
                desktop header (it rendered null) so the left side holds
                EXACTLY two icons, strictly on one line, same size. */}
            <span className={styles.themeAction}><ThemeToggle locale={locale}/></span>
            <LocaleSwitch locale={locale} className={styles.iconAction} ariaLabel={l.languageSwitch}><GlobeIcon/></LocaleSwitch>
          </div>

          <details className={`${styles.mobile} mobile-menu-details`}>
            <summary className={styles.menuSummary} aria-label={l.menu}>
              <span className={styles.menuIcon} aria-hidden="true"><i/><i/><i/></span>
            </summary>
            {/* second <summary>: a tap anywhere on the dimmed backdrop closes the menu (pure HTML, no JS) */}
            <summary className={styles.mobileBackdrop} aria-hidden="true" tabIndex={-1} />
            <div className={styles.mobilePanel}>
              <div className={styles.mobilePanelScroll}>
                <nav className={styles.mobileNav} aria-label={l.menu}>
                  <Link href={`/${locale}`}>{l.home}<span className={styles.mobileNavArrow} aria-hidden="true"><ArrowIcon/></span></Link>
                  <Link href={`/${locale}/news`}>{l.news}<span className={styles.mobileNavArrow} aria-hidden="true"><ArrowIcon/></span></Link>
                  <Link href={`/${locale}/notes`}>{l.notes}<span className={styles.mobileNavArrow} aria-hidden="true"><ArrowIcon/></span></Link>
                  <Link href={`/${locale}/thesis`}>{l.thesis}<span className={styles.mobileNavArrow} aria-hidden="true"><ArrowIcon/></span></Link>
                  <Link href={`/${locale}/resume`}>{l.timeline}<span className={styles.mobileNavArrow} aria-hidden="true"><ArrowIcon/></span></Link>
                  <Link href={`/${locale}/about`}>{l.about}<span className={styles.mobileNavArrow} aria-hidden="true"><ArrowIcon/></span></Link>
                  <Link href={`/${locale}/status`}>{l.status}<span className={styles.mobileNavArrow} aria-hidden="true"><ArrowIcon/></span></Link>
                  <Link href={`/${locale}/contact`}>{l.contact}<span className={styles.mobileNavArrow} aria-hidden="true"><ArrowIcon/></span></Link>
                </nav>

                <details className={styles.mobileProducts}>
                  <summary>
                    <span className={styles.mobileProductsLabel}>{l.products}</span>
                    <b className={styles.mobileProductsCount}>{productCount}</b>
                    <span className={styles.productsChevron} aria-hidden="true" />
                  </summary>
                  <div className={styles.mobileProductsList}>
                    {brandRegistry.map(product => (
                      <Link key={product.slug} href={`/${locale}/products/${product.slug}`}>
                        <strong>{productName(product)}</strong>
                      </Link>
                    ))}
                    <Link href={`/${locale}/products`} className={styles.mobileProductsAll}>{l.explorePortfolio}<ArrowIcon/></Link>
                  </div>
                </details>

                <div className={styles.mobileCtas}>
                  <Link href={`/${locale}/contact`} className={styles.mobileCtaPrimary}>{l.contact}<MailIcon/></Link>
                  <Link href={`/${locale}/products`} className={styles.mobileCtaGhost}>{l.explorePortfolio}<ArrowIcon/></Link>
                </div>

                <div className={styles.mobileContact}>
                  <a href={`tel:${founder.phoneHref}`}><PhoneIcon/><span className={styles.ltrValue}>{fa ? localeDigits(formatPhoneDisplay(founder.phone), locale) : formatPhoneDisplay(founder.phone)}</span></a>
                  <a href={`mailto:${founder.email}`}><MailIcon/><span className={styles.ltrValue}>{founder.email}</span></a>
                </div>

                <div className={styles.mobileUtils}>
                  <ThemeToggle locale={locale}/>
                  <LocaleSwitch locale={locale} className={styles.mobileUtilLink} ariaLabel={l.languageSwitch}><GlobeIcon/><span>{l.languageSwitch}</span></LocaleSwitch>
                </div>
              </div>
            </div>
          </details>
        </nav>
      </header>

      <MobileMenuCloser />

      {children}

      <footer className={styles.footer}>
        <div className={`wrap ${styles.footerTop}`}>
          <div className={styles.footerIdentity}>
            <div className={styles.footerBrandTop}>
              <span className={styles.footerAvatar}><Image src="/assets/profile/amir-motefaker.png" alt={fa ? founder.nameFa : founder.nameEn} width={52} height={52}/></span>
              <div className={styles.footerBrandCopy}><strong>{fa ? founder.nameFa : founder.nameEn}</strong><small>{l.interest}</small></div>
            </div>
            <p>{l.footerText}</p>
            <div className={styles.footerSocials} aria-label={l.followMe}>
              {/* v23 (owner 2026-12-20): no boxes around social logos —
                  every glyph renders as the real brand mark in its own official
                  brand color, five per row over two rows. */}
              {getSocialBrands(locale).map(brand => (
                <a key={brand.name} href={brand.href} target="_blank" rel="noopener noreferrer" className={`${styles.footerSocial} ${styles[`social_${brand.name}`]}`} title={fa ? brand.labelFa : brand.labelEn} aria-label={fa ? brand.labelFa : brand.labelEn}>
                  <SocialGlyph name={brand.name} size={20}/>
                </a>
              ))}
            </div>
          </div>

          {/* v24 (owner 2026-12-20): footer content reorganized into four
              related columns — brand+socials | flagship products | quick
              links | contact ، replacing the two-row link soup. */}
          <nav className={`${styles.footerBlock} ${styles.footerBlockProducts}`} aria-label={l.productLinks}>
            <h3>{l.productLinks}</h3>
            <div className={styles.footerBlockLinks}>
              {featuredProducts.map(product => (
                <Link key={product.slug} href={`/${locale}/products/${product.slug}`}>{productName(product)}</Link>
              ))}
              <Link href={`/${locale}/products`} className={styles.footerBlockAll}>{l.featuredAll}<ArrowIcon /></Link>
            </div>
          </nav>

          <nav className={`${styles.footerBlock} ${styles.footerBlockNav}`} aria-label={l.quickLinks}>
            <h3>{l.quickLinks}</h3>
            <div className={styles.footerBlockLinks}>
              {contentLinks.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            </div>
          </nav>

          <div className={styles.footerContact}>
            <h3>{l.contactBlock}</h3>
            <a href={`mailto:${founder.email}`} dir="ltr">{founder.email}</a>
            <a href={`tel:${founder.phoneHref}`} dir="ltr">{fa ? localeDigits(founder.phone, locale) : founder.phone}</a>
            <span>{fa ? founder.cityFa : founder.cityEn}</span>
            <Link href={`/${locale}/contact`} className={styles.footerContactCta}>{l.contact}<ArrowIcon /></Link>
            <Link href={`/${locale}/status`} className={styles.footerStatusLink}><span className={styles.statusDot} aria-hidden="true" />{l.status}</Link>
          </div>
        </div>
        <div className={`wrap ${styles.footerBottom}`}>
          <span>© {formatSiteYear(new Date(), locale)} {title}. {l.rights}</span>
          <nav className={styles.footerLegal} aria-label={fa ? "صفحات حقوقی" : "Legal"}>
            <Link href={`/${locale}/privacy`}>{l.privacy}</Link>
            <Link href={`/${locale}/terms`}>{l.terms}</Link>
            <Link href={`/${locale}/cookies`}>{l.cookies}</Link>
            <Link href={`/${locale}/press`}>{l.press}</Link>
            <a href="/sitemap.xml">{l.sitemap}</a>
            <a href="/feed.xml">{l.rss}</a>
          </nav>
          <span className={styles.footerDomain}>AmirMotefaker.ir</span>
        </div>
      </footer>
    </div>
  );
}
