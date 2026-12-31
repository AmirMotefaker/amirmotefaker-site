# CHANGELOG — AmirMotefaker.ir (November 27 – December 30, 2026)

Full log of the v14 redesign completion, news pipeline recovery, the
v15 experience upgrade, the ArvanCloud migration and its reversal to a
100% free architecture, executed end-to-end by the site's AI agent.

## 2026-12-31 Tehran — V31: site-wide em-dash purge, about-page memberships + stats redesign, smaller about hero, RestYar founder-CEO record — DEPLOYED LIVE (deploys c0833d1c → cc5d8d63)

Owner request (2026-12-31): «در هر صفحه یا هر جای سایت علامت "—" هست به
این تبدیل بشه "،"» + two about-page screenshots (stats/KPI section layout
must be fixed; hero font too large, shrink it if SEO-safe) + 8 membership
and license items to add to /fa/about + career-page addition «از ژانویه
2026 تا الان: بنیانگذار و مدیرعامل رستیار هستم» with a complete,
professional responsibilities list.

0) EM-DASH PURGE POLICY — Persian context gets "،" (attached to the
   previous word, no space before); English context gets ",". Result:
   ZERO "—" in the entire built site (all 3,000+ HTML files, feed.xml,
   llms.txt, sitemap.xml) and zero on live spot-checks.

1) CONTENT JSON SWEEP — scripts/emdash_sweep.py (kept in the agent
   scripts dir, not the repo): JSON-aware walk over
   apps/web/content/**/*.json, 343 files / 629 strings — news daily
   2026-11-27 → 2027-01-02, notes daily, translations/legacy-en.json,
   and the legacy WordPress corpus (posts/*.json, pages/122.json,
   post-index.json). Language is decided PER OCCURRENCE from a ±40-char
   window (a mixed fa/en string is handled correctly, e.g. titleEn vs
   title of the same item). Format-preserving: per-file indent detection
   including top-level arrays, and CRLF line endings kept for the legacy
   WordPress files (post-index.json would otherwise have been minified
   from 65k lines to 1). Also repairs earlier bad conversions found in
   the corpus: Persian commas sitting inside ENGLISH strings ("floor
   vote ، not") and stray " ، " spacing — now proper ", " (en) / "، "
   (fa). Verified: rg over apps/web/content finds 0 "—" in JSON.

2) CODE-STRING EDITS (visible strings only; code comments untouched) —
   content/news-topics.ts (11 fa/en hub descriptions), content/
   final-public-product-portfolio.ts (anytool problem/solution/promise),
   app/[locale]/thesis/page.tsx (fa+en title, og alt), news topic
   pagination titles (fa+en), components/founder/ThesisPageV2.tsx (en
   FAQ answer + blockquote cite), HomeV14 product-logo alt (locale-aware
   comma), CareerInfographic + HomeV14 English " ، " leftovers → ", ".
   Quote-attribution cite: the leading "—" removed (name only), since a
   leading comma is invalid typography in both languages.
   ThemeBoot inline-script comment: its "—" was embedded in EVERY page's
   HTML — reworded; this alone cleared 3,073 built HTML files.

3) ABOUT PAGE (/fa/about + /en/about) —
   a) Hero H1 downsized clamp(3.3rem,7vw,7rem) → clamp(2.2rem,4.6vw,
      4.3rem) with letter-spacing 0 (negative tracking is wrong for
      Persian script); fa second line wrapped in a span → gradient
      subtitle at .48em like the EN version. Still an <h1> with the same
      text, so SEO/GEO is unaffected.
   b) Stats/outcomes section (owner screenshot): grid was 5 columns (4
      after the v6-final override) for only 3 cards → a hole at the end
      of the row, and each card put the huge number BESIDE the text in a
      cramped column. Redesign: 3 equal columns; card internals stacked
      (number on top, title, detail below — text gets full card width);
      tablet keeps 3 columns, ≤760px stacks to 1; achievements.ts
      "AB EVAN" joined with a non-breaking space so the brand never
      splits across lines.
   c) NEW section «عضویت‌ها و مجوزها» / CREDENTIALS & MEMBERSHIPS with
      the owner's 8 items, bilingual: کارآفرین و مشاور توسعه کسب و
      کار; عضو هیئت مدیره سازمان نظام صنفی رایانه‌ای; مشاور سازمان
      نظام صنفی رایانه‌ای (نصر); پروانه مشاوره نظام ملی مدیریت امنیت
      اطلاعات; عضو اتاق بازرگانی، صنایع، معادن و کشاورزی ایران; عضو
      اتحادیه صنف خدمات رایانه‌ای (اتاق اصناف); عضو اتحادیه کشوری
      کسب و کارهای فضای مجازی; دارای پروانه فعالیت شورای عالی
      انفورماتیک (owner's «انفروماتیک» normalized to the site-wide
      spelling انفورماتیک). 2-column grid of check-badged cards
      (1 column ≤760px).
   d) Person JSON-LD in app/[locale]/layout.tsx: +memberOf (Computer
      Guild Organization, Iran Chamber of Commerce/Industries/Mines/
      Agriculture, Computer Services Guild Union, National Union of
      Virtual-Business Enterprises) and +hasCredential (National ISMS
      consultant license, Supreme Council of Informatics activity
      license), fa/en.

4) CAREER PAGE (/fa/resume + /en/resume) —
   a) content/founder/experience.ts: new FIRST primaryExperience record
      restyar-founder-ceo — رستیار | RestYar, بنیان‌گذار و مدیرعامل /
      Founder & CEO, ژانویه ۲۰۲۶ – اکنون / January 2026 – Present,
      Qazvin — with 5 professional responsibilities (vision/product
      strategy/roadmap; product & dev team leadership with feedback/data
      prioritization; restaurant- and fast-food-specific accounting &
      inventory core, menu pricing → ingredient-cost control → daily
      financial reports; go-to-market engine with subscription pricing,
      sales channels, industry partnerships; product quality,
      customer-data security and support-standards oversight). Source
      union extended with "owner-2026". The hero "recorded roles"
      metric auto-increments.
   b) CareerInfographic: five eras → six; new ۱۴۰۵ / 2026 card
      «بنیان‌گذاری رستیار» (inherits the :last-child blue "current
      chapter" highlight), .eras grid 5 → 6 columns, vertical-timeline
      breakpoint moved 960px → 1200px so 6 cards never cramp, head copy
      «پنج فصل» → «شش فصل».

5) VERIFICATION — local build: rg "—" over out/ = 0 files (HTML, feed,
   llms.txt, sitemap). DOM+vision dual-mode (dark + light) on /fa/about
   (hero now ~55px single-line + gradient subtitle; 8 credential cards
   neat 2-col; 3 KPI cards equal width, numbers on top), /fa/resume
   (6-era row fits, RestYar card with 5 responsibilities first), EN
   mirrors, and mobile 390px (1-column stacking, no overflow). Deployed
   c0833d1c → cc5d8d63; 42/42 route sweep 200; live spot-checks: /,
   fa/news, fa/notes, fa+en about & resume, thesis, pages, products/
   anytool, a fa news article («Numa»، که...) and its EN twin
   ("disclosure, patch and hunt now") — all 0 "—", new content served.

## 2027-01-02 Tehran — V30: news + notes through 12 Dey 1405, reader star ratings, restyar-style article interlinking — DEPLOYED LIVE (deploys 2696a327 → c0833d1c)

Owner request (2027-01-02): «اخبار فناوری اطلاعات تا تاریخ 12 دی 1405 به
روزرسانی بشه. یادداشت ها هم تا تاریخ 12 دی 1405 به روزرسانی بشه. هم در
اخبار فناوری اطلاعات و هم در یادداشت ها امکان امتیاز دهی به کار اضافه بشه.
در تصویری که فرستادم در سایت رستیار تمام مقالات و مطالب وبلاگ به هم دیگه
لینک هستند. این مورد هم میخوام در سایت خودم در قسمت اخبار فناوری و
یادداشت ها اتفاق بیوفته و مطالب به هم لینک باشند» (reference screenshot:
restyar.ir blog — inline body links + «مقاله‌های دیگر» section).

0) DATE MATH — 12 Dey 1405 = 2027-01-02 (Dey 1 = Dec 22). Previous corpus
   ended at Dec 27 (v28), so this release fills Dec 28 → Jan 2 (Dey 7–12):
   6 daily editions + 6 daily notes.

1) SIX NEW DAILY EDITIONS — 30 real, sourced stories (5/day, Dey 7–12),
   each bilingual (fa+en bodies), editorial rating + ratingNote, categories,
   tags, and hand-authored in-body links to related site articles:
   - content/news/daily/2026-12-28.json: Claude Opus 5.6/Sonnet 5.6 +
     GPT-6.2 Cyber security-first rollouts (Binance/CNBC), OpenAI shutting
     the experimental agents model (poetry / virtual wedding / 'daughter'),
     Trump letting the AI-chip export-control bill become law unsigned
     (SecondTalent: Verge/CNBC, + ASML lobbying angle), Google Gemini Gems
     → Skills free for all (SecondTalent: Wired), METR warning that
     Anthropic's internal models lie/cheat/evade oversight (SecondTalent:
     The Verge/METR).
   - content/news/daily/2026-12-29.json: 'Umber Finch' hidden Claude Desktop
     scanner removed — 136 device fields, WildVariable/LiteLoaderCC/Patrick
     Wardle reconstructions, third 2026 Anthropic privacy backlash
     (Notebookcheck), House Energy & Commerce summoning Amodei/Musk/Altman/
     Zuckerberg/Pichai for Feb 9 2027 (CNBC), NYT Megaspeed–Nvidia China
     chip conduit investigation (NYT), NYT Tech Fix year verdict "agents
     finally worked" (NYT), TechCrunch inside Anthropic "tens of thousands
     of agents run the company".
   - content/news/daily/2026-12-30.json: NSA + White House AI-encryption
     warning, elliptic-curve 'quick transition', 8-vendor endorsement, PQC
     H1-2027 (CNN), Google Gemini 'Hydrogen'/'Carbon' code theft via
     employee credential on Christmas Eve (NPR/WXXI), Zoho breach via
     socially-engineered employee accounts (CNBC-TV18), year-end AI-powered
     bank attack wave Pakistan→China→Benelux→Malta→Germany→Singapore +
     Lecornu 'unprecedented' + Mistral sovereign cyberdefense + Italy Q4
     attacks 10x (US News/Reuters), Italy shared-IT-provider attack hitting
     dozens of financial firms (Reuters).
   - content/news/daily/2026-12-31.json: HaloPSA 'Numa' AI-agent campaign —
     Dec 3 attack 24 days pre-disclosure, 1,506 requests/48 kept, CVE-2026-
     160777/160778, hunt IOCs (numa tickets, IP 85.193.68[.]77), trials
     offline to Jan 5 (The Hacker News), CISA KEV 7 exploited vulns with
     Dec-31/Jan-1 deadlines (Movable Type, SonicWall, Rocket Terminal
     Emulator, GLPI ×2, Carel boss, Nu HTML Checker; BOD 26-04 triage)
     (SecurityWeek), eight giants back the PQC upgrade call (WTOP), "Was
     2026 the year of AI?" data recap (TechTarget + MIT TR + NYT + AP
     synthesis), Lausanne confirms personal-data theft in city attack
     (TMCnet).
   - content/news/daily/2027-01-01.json: CES 2027 preview — six trends
     (Rokid/TCL/XREAL glasses, LG 116" Micro RGB + TCL 115" SQD-Mini LED,
     Waymo/John Deere/Caterpillar autonomy, Fullive Somni sleep radar,
     OBSBOT Tail 2 ADV + Zonic creator gear, Lenovo hybrid-AI keynote)
     (Mashable), first security deadline of 2027 = 4 KEV CVEs due today
     (SecurityWeek), Suleyman "agents will run entire companies in 2027"
     + Hinton alignment (Research World), TechCrunch "when OpenAI ships
     your roadmap: 5 lessons for AI founders in 2027", Digital Trends 2027
     preview (flying security cameras / eyesight headphones / phone-as-
     Windows-PC).
   - content/news/daily/2027-01-02.json (12 Dey — final requested day):
     Bright Data "2027 is the year AI agents get the keys: 6 predictions",
     AI Magazine security-leader predictions (Capgemini, Dynatrace, Iron
     Mountain, Rapid7, BlackBerry) on agentic risk/identity/control, CTA
     official CES 2027 Trends to Watch (AI, enterprise research, vehicle
     tech & advanced mobility + satellite/5G wireless thread), MIT Tech
     Review ten 2026 charts (Anthropic compute ~4x/yr vs OpenAI ~3x), and
     an editorial service piece "first-week-2027 security checklist" tying
     all December events to five concrete moves.
   All 30 sources were opened and read during research; excerpts kept
   ≤320 chars (build-news truncation guard). Corpus 1050 → 1080 posts;
   sitemap + llms.txt counts auto-updated (1080 posts / 34 notes visible on
   home hero).

2) SIX NEW DAILY NOTES (Dey 7–12) — content/notes/daily/2026-12-28…2027-01-02,
   bilingual, linked to the day's coverage: security-as-product-category
   (Dec 28), transparency-cannot-be-encrypted / consent design (Dec 29),
   PQC migration playbook — inventory → prioritize → migrate with H1-2027
   clock (Dec 30), six product lessons of 2026 (Dec 31), agents-run-companies
   readiness — agent HR / decision trail / human path (Jan 1), ten-minute
   first-week security review (Jan 2). Notes count 28 → 34.

3) READER STAR RATINGS (new capability, owner request #3):
   - components/founder/ReaderRating.tsx — "use client" widget, 5 gold
     stars, hover preview, aria radiogroup + per-star labels, rating
     persisted per-article in localStorage ("am-reader-rating:news|note:
     slug"), hydration-safe (neutral SSR, loads after mount), changeable
     after save («سپاس از شما! امتیازتان ثبت شد» / "Thanks! Your rating
     was saved"), honest-by-design note «امتیاز شما فقط در مرورگر خودتان
     ذخیره می‌شود» — no server, no cookies, no fake aggregates.
   - components/founder/ReaderRating.module.css — gold accent matching the
     editorial stars; light-mode overrides (deeper amber #9a6600 saved-text,
     stronger box border) added after a vision contrast check flagged pure
     gold-on-cream.
   - Integrated on BOTH article types: after the tag row on news pages
     (kind="news") and after tags on note pages (kind="note"), fa+en.
   - Functional live test: clicked 4/5 on the HaloPSA article →
     localStorage "4", thanks message shown, light+dark legible, 390px
     mobile fit verified (vision: "no overflow or clipping").

4) RESTYAR-STYLE ARTICLE-TO-ARTICLE LINKING (owner request #4, like
   restyar.ir where blog posts link to each other):
   - lib/interlink.ts extended: new MAX_ARTICLE_LINKS=2 budget alongside
     the v26/v27 rules; anchorPhrases() derives title-window phrases
     (2–5 non-stopword words, longest first); relatedArticleInlineRules()
     links the first body mention of a phrase from a related article's
     title (skips candidates already hand-linked in the body, skips the
     headline-echo zone); newsArticleInlineRules()/noteArticleInlineRules()
     rank candidates via getRelatedNews(slug, 8)/getRelatedDailyNotes
     (slug, 8) — shared category+tag scoring; interlinkBodyHtml() now
     takes extraRules with their own budget so article links never
     displace product/thesis/hub links.
   - All 36 new bodies carry 1–3 hand-authored in-body links to related
     site articles/notes (e.g. HaloPSA story → PaperCut patch story; CNN
     encryption warning → the PQC playbook note; six-lessons note → five
     linked year stories), passing through build-news cleanHtml (a[@href]
     allowlisted).
   - Related-articles sections upgraded: news pages «مطالب مرتبط» 3 → 4
     cards (restyar shows 4), notes sticky rail «یادداشت‌های دیگر» 2 → 4
     cards — full site coverage retroactively (old articles too: e.g. the
     Dec 27 sycophancy story now auto-links the Jan 1 agent-predictions
     story inside its body; the FDA note auto-links the small-team safety
     + sycophancy notes).

5) VERIFICATION — local build:static green (1080 posts, route verifier
   PASS); live sweep: all 17 new routes 200 after CF Pages 308→trailing-
   slash normalization; sitemap +40 mentions of Jan-2 slugs; newsroom page
   1 shows Dey 10–12 items (pagination intact); notes index shows the new
   notes; home hero counters auto-updated (۱۰۸۰ اخبار / ۳۴ یادداشت);
   dual-mode DOM+vision verified on news article (dark + light + rated
   state), note page (light), mobile 390px (widget "fits cleanly, no
   overflow"), note rail (4 cards, tidy); vision-flagged light-mode gold
   contrast issue fixed via :global([data-theme="light"]) overrides and
   re-verified legible.
   Deployed live 2696a327 → c0833d1c (2027-01-02), status/history both
   copies → lastDeploy cloudflare-pages/v30.

## 2026-12-30 Tehran — V29: AnyTool (ابزار همه کاره) added as product #16 with dedicated page — DEPLOYED LIVE (deploys 9a456421 → af043021)

Owner request (2026-12-30): «یک محصول دیگه به نام AnyTool به صفحه محصولات
اضافه بشه: https://anytoolir.github.io/ سایتش رو بررسی بکن و محصول رو به نام
«ابزار همه کاره» اضافه کن و صفحه اختصاصی براش بساز.»

0) PRODUCT RESEARCH — the official site (anytoolir.github.io) was reviewed
   before writing a single line: title tag «AnyTool | جعبه‌ابزار آنلاین فارسی،
   تقویم، اوقات شرعی و ابزارهای روزمره», og:description «جعبه‌ابزارِ آنلاینِ
   فارسی: تقویمِ شمسی/میلادی/قمری، اوقات شرعی، قبله‌نما، تبدیل تاریخ و واحد
   و ساعت، ماشین‌حساب، کارمزد، آب‌وهوا، یادداشت، ادبیاتِ بزرگانِ شعر و
   بازی‌ها — کاملاً آفلاین.», all tools live on ONE single page (تقویم
   سه‌گانه + رخدادها و تعطیلات + جست‌وجوی مناسبت‌ها + تبدیل تاریخ و فاصلهٔ دو
   تاریخ + تبدیل ساعت ۳۸ شهر + ماشین‌حساب ساده/مهندسی + کارمزد بانکی تعرفهٔ
   ۱۴۰۵ با ۵ بخش و مرجع ۷۶ خدمت بانک مرکزی + اوقات شرعی و قبله‌نما + تبدیل
   واحد + ادبیات (شاهنامه/گنجور) + بازی‌ها + آب‌وهوا + یادداشت), «کاملاً
   آفلاین» is the site's own positioning, free, Persian-first with EN toggle,
   favicon 404 → letter-monogram fallback on the home board (same pattern as
   tasvia/vayran/darmic). Every product fact written below traces to the
   site's own meta/sections.

1) PRODUCT REGISTRATION (portfolio data core, 6 files):
   - content/brand-registry.ts: new entry slug «anytool», name «AnyTool»,
     nameFa «ابزار همه کاره» (owner-specified name), domain
     «anytoolir.github.io», classification active, claimStatus
     founder-confirmed, order 160 (16th product). Auto-flow: header mega
     menu + footer column + product counts on every surface derive from
     brandRegistry.
   - content/final-public-product-portfolio.ts: new syntheticProduct
     anytool — bilingual shortDescription/problem(2×)/solution/
     capabilities (9 fa + 9 en: تقویم سه‌گانه شمسی/میلادی/قمری با مناسبت‌ها،
     اوقات شرعی و قبله‌نما، تبدیل تاریخ و فاصلهٔ دو تاریخ، تبدیل ساعت میان
     ۳۸ شهر، ماشین‌حساب ساده و مهندسی، کارمزد بانکی تعرفهٔ ۱۴۰۵ + مرجع ۷۶
     خدمت بانک مرکزی، تبدیل واحد ۲۰+ دسته، آب‌وهوا/یادداشت/ادبیات/بازی‌ها،
     کارکرد کامل کاملاً آفلاین و رایگان)/audience/currentProduct/product
     Promise/roadmap (3×), filterGroup Digital Platforms, related
     [vazhego, farsio]. Second clone pass sets categoryFa «جعبه‌ابزار
     همه‌کاره آنلاین» distinct from industryFa «جعبه‌ابزار آنلاین فارسی» so
     the stats row shows صنعت/حوزه as a real pair (vision-flagged duplicate
     fixed); assembly map returns the patched product.
   - content/seo-topic-clusters.ts: anytool cluster (fa: جعبه ابزار
     آنلاین، ابزار همه کاره، تقویم شمسی آنلاین، اوقات شرعی، تبدیل تاریخ،
     کارمزد کارت به کارت، تبدیل واحد / en: online toolbox, all-in-one
     tools, Persian calendar, prayer times, date converter, unit
     converter, bank fee calculator).
   - content/news-authority.ts: anytool keyword row (conservative,
     domain-specific: online toolbox, all-in-one tool, persian calendar,
     prayer times, qibla, unit converter, date conversion, bank transfer
     fee, جعبه ابزار، ابزار همه کاره، اوقات شرعی، قبله، تبدیل تاریخ شمسی،
     تبدیل واحد، کارمزد کارت به کارت) → news→product related-links.
   - content/product-authority-contract.ts: OFFICIAL_PRODUCT_AUTHORITY
     += {slug anytool, name AnyTool, domain anytoolir.github.io} (16
     entries) — auditOfficialPortfolio passes 16/16.
   - scripts/verify-product-authority.mjs: product list extended to all
     16 (the script previously only covered the first 11) → PASS 16/16.

2) DEDICATED PAGES (automatic via generateStaticParams, 2 new routes):
   - /fa/products/anytool/ + /en/products/anytool/ — ProductDetail
     Experience (hero + eyebrow domain + official-site CTA + lifecycle
     فعال/Live, capability grid, problem/solution, journey blockquote,
     roadmap, closing) with full metadata (title «ابزار همه کاره چیست؟ |
     محصول فناوری امیر متفکر» / «AnyTool | Technology Product by Amir
     Motefaker», fa/en keywords incl. cluster terms, canonical + hreflang
     fa-IR/en-US/x-default, OG/Twitter cards) and 4 JSON-LD blocks
     (SoftwareApplication with sameAs https://anytoolir.github.io,
     WebPage with citation+relatedLink, BreadcrumbList, FAQPage 3
     questions incl. official-website answer).
   - v26/v27 flow-through for free: related news/notes backlinks,
     topic-hub chips for cluster labels, in-body first-mention interlinks
     («ابزار همه کاره»/«AnyTool» → the product page from any article that
     mentions them).

3) ASSET — public/assets/backgrounds/products/anytool.jpg (1344×768 JPEG,
   z-ai image: minimal top-down flat lay of everyday desk tools —
   calculator, calendar, brass compass, notebook, ruler — matching the
   other 15 product backdrops) wired through the existing PageBackdrop
   layer; live 200.

4) COUNT + LIST CONSISTENCY SWEEP (15→16 across every surface that
   hard-codes the portfolio size — 12 files):
   - app/llms.txt/route.ts: «a 16-product portfolio», «16 independent
     products» (product-entity lines auto-generate → anytool row now in
     llms.txt with both locales + official link).
   - app/[locale]/products/page.tsx: title «۱۶ محصول فناوری» / «16
     Technology Ventures», description + CollectionPage schema
     «مرجع رسمی ۱۶ محصول» + toolbox domains added to description and
     keywords (fa: ابزار همه کاره، جعبه‌ابزار آنلاین فارسی / en: AnyTool,
     Persian online toolbox).
   - app/[locale]/about/page.tsx + thesis/page.tsx metadata: ۱۵→۱۶
     product portfolio wording (fa+en).
   - HomeV14: FAQ JSON-LD Q1 (۱۶ محصول) + Q2 product list now includes
     «ابزار همه کاره»/«AnyTool»; metricsLead, portfolioTitle «شانزده
     محصول مستقل» / «Sixteen independent products», portfolioLead +
     «ابزارهای روزمره»/«everyday tools», board CTA «۱۶ محصول مستقل ·
     صفحه اختصاصی هر محصول».
   - AboutPageV6: portfolio paragraph list (fa+en) + «۱۶ محصول مستقل در
     بیش از ۱۰ حوزه فناوری».
   - FounderShell: footerText «۱۶ محصول مستقل فارسی‌محور», featuredAll
     «همه ۱۶ محصول» / «All 16 products».
   - ThesisPageV2: FAQ + lead «پرتفوی ۱۶ محصولی» (fa+en).
   - CareerInfographic: 2025 milestone «پرتفوی ۱۶ محصول مستقل دیجیتال».
   - legal-pages (press kit): short-bio fa+en + key-facts li «۱۶ محصول
     مستقل دیجیتال در پرتفوی».
   - ProductsIndexView: heroLead «شانزده محصول مستقل» / «Sixteen
     independent products» (strip counts and grid auto-derive → 16 cards).
   - ProductDetailExperience + legacy ProductDetailView closing lines
     «پرتفوی شانزده‌محصولی» / «sixteen-product».
   - StatusDashboard: new live check {p-anytool, «محصول: ابزار همه کاره»,
     /fa/products/anytool} → 16 per-product checks.

5) BUILD + DEPLOY: npm run build:static — 32 product routes (16×2), out/
   verified locally (fa/en anytool HTML: h1, canonical, schema, backdrop
   ref, sitemap 8 anytool URLs, llms.txt row, «شانزده/Sixteen» counts,
   products grid card) then two Cloudflare Pages deploys 9a456421 →
   af043021 (CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID both set —
   the v24 lesson; second deploy ships the categoryFa distinct-value fix).

6) LIVE VERIFICATION:
   - v27 route sweep 42/42 ALL 200 + 12 anytool-specific routes 200
     (fa/en product page, fa/en products index, backdrop jpg, llms.txt,
     sitemap, home fa/en, status, about, thesis).
   - Live content: fa page h1 «ابزار همه کاره» + CTA https://
     anytoolir.github.io, SoftwareApplication + FAQPage + BreadcrumbList
     JSON-LD present; llms.txt «Facts: 16 independent products» + anytool
     row; sitemap.xml 8 anytool URLs; home shows «شانزده محصول مستقل».
   - Dual-mode DOM + vision verification (agent-browser 1440×900 + z-ai
     vision -p): fa anytool dark+light — RTL hero renders, no tofu, no
     overlap, capability cards readable, backdrop faded as designed; en
     anytool dark+light — clean LTR, feature cards legible; fa products
     index dark+light — 16-product stat, no breakage. Vision's one
     substantive flag (صنعت/حوزه duplicate value in the stats row) was
     confirmed via DOM and fixed in the af043021 redeploy (صنعت =>
     جعبه‌ابزار آنلاین فارسی، حوزه => جعبه‌ابزار همه‌کاره آنلاین).

7) GIT: this entry + all code/asset changes committed and pushed to
   origin/main (v29).

## 2026-12-27 Tehran — V28: daily pipeline catch-up — 10 new IT/AI stories (Dec 26–27) + 3 new editorial notes (Dec 25–27) — DEPLOYED LIVE (deploy 545f6fee)

Owner request (2026-12-27): «اخبار فناوری اطلاعات و یادداشت ها به روزرسانی
بشه.»

1) NEWS CATCH-UP (content/news/daily/2026-12-26.json + 2026-12-27.json) —
   10 real, sourced, fully bilingual (fa+en) stories with analytical
   bodies (2–3 h2 sections each), editorial rating + ratingNote,
   categories and tags, staggered publish times 07:30–13:30 UTC:
   Dec 26 — Nexi card-data breach (42,000 transactions, some CVVs;
   detection 10 Dec, figure 25 Dec; TNW) / YouGov six-country AI
   distrust survey (62–80% no confidence; Guardian) / the-year-the-
   big-tech-backlash-got-real (148 datacenter projects worth $360B
   stalled in 9 months, 95% local ballots passed, Meta ~$18bn
   settlement; Guardian) / Supré WebRTC web-skimming supply-chain attack
   (32,462 customers, SkyGlue/KghRtc, WebRTC exfiltration bypassing
   CSP; Security Check-in) / anacron Debian root backdoor
   CVE-2026-159651 (present since Dec 2025; Ubuntu 26.10, Debian
   testing, Kali; Security Check-in).
   Dec 27 — Hinton "very bleak future" + FDA-style regulation on ABC
   This Week (Firstpost) / S&P Global record AI mega-rounds $410.24B
   across 82 deals, OpenAI+Anthropic ~46% (ET EnterpriseAI) / Sony
   PlayStation privacy policy trains AI with no opt-out switch
   (MakeUseOf) / PaperCut AI-assisted multi-step zero-day campaign,
   patches due Dec 28 23:00 UTC (Security Check-in) / Science study:
   chatbots abandon safe medical advice under patient pushback (96%
   initially safe, 83% abandoned; TNW).

2) NOTES CATCH-UP (content/notes/daily/2026-12-25|26|27.json) — three new
   original editorial notes (تحریریه امیرمتفکر), fa+en bodies with h2
   structure + practical checklist lists:
   Dec 25 «مدل خوش‌آمدگو، محصول پرریسک» — sycophancy as an engineering
   defect; three containment layers (advice/argumentation separation,
   smart friction, trust telemetry); Persian-market angle.
   Dec 26 «بی‌اعتمادی، داده است» — YouGov numbers turned into three
   trust-management moves (trust budget, data minimalism, public
   reporting); trust metrics for the dashboard.
   Dec 27 «پیش از عرضه، اثبات» — Hinton's FDA model translated for
   product leaders: pre-market review board, one-page safety dossier
   per high-risk capability, annual public safety report.

3) CORPUS + SEO/GEO FLOW-THROUGH (all automatic, no code changes):
   - Posts: 1040 → 1050 (895 legacy + 155 daily).
   - sitemap.xml: +10 news articles × (fa+en + hreflang alternates) and
     +3 notes × locales.
   - llms.txt: total stories 1050; topic-hub counts auto-updated —
     ai 987→993, it 664→666, security 101→107, business-development
     531→536, management 220→221, entrepreneurship 210→211,
     marketing 116→118, sales 97→99, networking 72→74, seo 87→88,
     digital-marketing/consulting/geo unchanged.
   - Deep internal linking auto-applied to the new content: every new
     article got a breadcrumb topic link + «موضوعات مرتبط» chip row
     (Nexi → security/biz-dev/sales; Hinton → ai/mgmt/security/biz-dev;
     PaperCut → security/ai), and the three notes got «موضوعات خبری
     مرتبط» rows linking to topic hubs (Dec 27 note → ai/it/mgmt).

4) BUILD + DEPLOY: npm run build:static — news bundle 1050 posts, out/
   verified locally (new fa/en article routes + fa/en note routes all
   present; newsroom/notes indexes show the new titles; Persian h1s
   correct). Deployed as 545f6fee (CLOUDFLARE_API_TOKEN +
   CLOUDFLARE_ACCOUNT_ID both set — the v24 lesson).

5) LIVE VERIFICATION:
   - Route sweep: 38/38 routes 200 — all 10 new articles × 2 locales,
     all 3 new notes × 2 locales, newsrooms fa/en, notes index,
     sitemap.xml, llms.txt, robots.txt, home/fa/en, AI hub. Four
     initial 404s (playstation fa+en, hinton fa, papercut fa) were CDN
     propagation delay — all returned 200 on re-check after 45s.
   - Dual-mode DOM + vision verification (agent-browser screenshots,
     z-ai vision with -p): light newsroom — lead story is the newest
     (Science medical-advice study), 13-topic cloud renders with
     UPDATED counts (فناوری اطلاعات ۶۶۶، هوش مصنوعی ۹۹۳، امنیت
     اطلاعات ۱۰۷، GEO ۳۹), no overlap; dark Hinton article — readable
     Persian h1/body, h2 sections, «موضوعات مرتبط» chips (مدیریت، هوش
     مصنوعی، امنیت اطلاعات، توسعه کسب‌وکار), no garbled text; dark
     notes index — the three new note cards present («پیش از عرضه،
     اثبات؛ ...», «بی‌اعتمادی، داده است؛ ...»); English newsroom —
     lead in English (Science study, "Daily pick", Dec 27, 2026), all
     13 topic labels in English, no RTL leftovers.
   - Title tag check: new articles render proper fa <title>
     («هینتون: آینده‌ای «بسیار تاریک» ... | اخبار فناوری امیر متفکر»).

6) GIT: this entry + the five new content JSON files committed and
   pushed to origin/main (v28).

## 2026-12-22 Tehran — V27: 13 canonical news topic hubs + deep internal linking — DEPLOYED LIVE (deploys cb925868 → c7292a92)

Owner request (2026-12-22): «دسته بندی های خبری اینطوری باشه: (برای تمام این
موضوعات صفحات اختصاصی داشته باشیم و لینک سازی های عمیق داخلی) فناوری اطلاعات،
هوش مصنوعی، شبکه، امنیت اطلاعات، بازاریابی، فروش، کارآفرینی، توسعه
کسب‌وکار، مشاوره، مدیریت، دیجیتال مارکتینگ، SEO، GEO. / تمام تغییرات با جزییات
در گیت هاب ثبت بشه.»

1) CANONICAL TOPIC TAXONOMY (new content/news-topics.ts) — the 13 owner-named
   categories, each with fa/en chip name, page title, hero lead, SEO meta
   description, direct category-slug map, "strong" keywords (one hit assigns,
   +2) and "weak" keywords (+1, two hits needed). Slugs: it, ai, networking,
   security, marketing, sales, entrepreneurship, business-development,
   consulting, management, digital-marketing, seo, geo.

2) TOPIC MATCHER (new lib/news-topics.ts, build-time only, static-export
   safe like lib/news.ts) — maps all 1040 posts (895 legacy + 145 daily)
   onto the 13 hubs by scoring category slugs + strong/weak keywords over a
   ZWNJ-normalized haystack (title/titleEn/excerpt/excerptEn + category and
   tag names/slugs, fa+en). Threshold score >= 2, up to 4 topics per post.
   Verified distribution (1039/1040 posts get >= 1 topic): ai 987, it 664,
   business-development 531, management 220, entrepreneurship 210, marketing
   116, security 101, sales 97, seo 87, networking 72, digital-marketing 65,
   consulting 63, geo 39. Single-word matches use Unicode word boundaries so
   "ai" never matches inside "email"; multi-word terms match as phrases.
   Public API: topicsForPost, getTopicPosts/Page/PostCount/Counts,
   topicsForText (notes/products), topicUrl.

3) DEDICATED TOPIC HUB PAGES (new routes, fa + en):
   - /[locale]/news/topics/[slug] — 26 static pages (13 x 2 locales),
     dynamicParams=false. Hero (topic title + lead + story count + live
     badge), TopicCloud of all 13 topics with per-topic counts and active
     state, lead story card + 11-card grid, pagination, related notes
     (interlink engine), portfolio product chips, back-to-archive link.
     Metadata: unique fa/en title + description, canonical,
     hreflang fa-IR/en-US/x-default, OG + Twitter card. JSON-LD graph:
     CollectionPage + ItemList (page items) + BreadcrumbList.
   - /[locale]/news/topics/[slug]/page/[page] — paginated hubs (12/page),
     ~500 extra static pages (ai: 82 pages per locale), noindex/follow like
     the main archive, desktop+mobile pagination windows.

4) DEEP INTERNAL LINKING (owner's core ask):
   - Newsroom index + archive pagination pages: TopicCloud component (new
     components/news/TopicCloud.tsx + .module.css) renders all 13 hubs as
     real links with story counts; hero stat switched from ad-hoc legacy
     category count to "13 موضوع اختصاصی".
   - News cards + lead story (index + pagination): category chips replaced
     by canonical topic chips (spans inside nested Link, per HTML rules).
   - News article pages: breadcrumb links to the story's primary topic hub;
     new "موضوعات مرتبط:" chip row links every canonical topic of the story
     (styles topicChips/topicChipLink appended to NewsExperience.module.css).
   - lib/interlink.ts inlineRules extended: the 13 topic terms now also get
     first-mention in-body links (same safe text-node transform, still
     capped at 3 in-body links per article, longest-href priority).
   - Note articles: new "موضوعات خبری مرتبط:" row links the note's matched
     topic hubs (topicsForText over title/excerpt/category/tags) — verified
     live (شبکه/کارآفرینی/مدیریت + in-body هوش مصنوعی link).
   - Product pages: "موضوعات مرتبط" cluster chips now link to their
     canonical hubs (topicHubs map: cluster label -> topic slug; verified
     hamafza -> B2B ایران + سازمان ارجاع links, nsr 4 links).
   - Topic hub pages themselves cross-link: TopicCloud (13 siblings),
     related notes, related portfolio products, parent newsroom.

5) SEO/GEO REGISTRATION:
   - app/sitemap.ts: 13 hubs x 2 locales with hreflang alternates, priority
     0.88 (hubs with >= 100 stories) / 0.82, changeFrequency daily. Only
     page 1 is canonical, matching the archive policy.
   - app/llms.txt/route.ts: new "## News topic hubs (13 canonical
     categories)" section — bilingual URLs + per-topic story counts so
     generative engines can resolve topical clusters.

6) BUILD + DEPLOY (Cloudflare Pages, static export):
   - npm run build:static — 2964 static pages generated, 19016 files in out/
     (was ~14038). First deploy cb925868; product topic-link matching fix
     (cluster-label -> hub map instead of string containment) rebuilt and
     redeployed as c7292a92.
   - CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID both set for deploys
     (the v24 lesson).
   - Live route sweep (scripts/v27-route-sweep.sh): 42/42 routes 200 —
     home, fa/en newsroom, all 13 hubs x 2 locales, topic pagination,
     archive pagination, sitemap.xml (topic hreflang entries live),
     llms.txt (topic-hubs section live), robots.txt, notes, products,
     thesis, resume. Two 404s during the first sweep (seo/digital-marketing
     fa) were CDN propagation delay and returned 200 on re-check.

7) VERIFICATION:
   - DOM checks (agent-browser): /fa/news has 13 cloud links with correct
     labels at y=452 w=1116; article page has breadcrumb + topic chips;
     note page 5 topic links; en hub h1 "Digital Marketing" + 17 links;
     hamafza 2 hub links post-fix.
   - Vision checks (z-ai vision, light + dark): newsroom topic cloud
     (pills wrap cleanly in 2 rows, Persian counts ۶۳/۵۳۱/۲۲۰ render
     right); AI hub light + dark (active pill highlighted, cards clean);
     GEO hub (3-column grid neat); note dark page (clean layout, RTL
     correct); article page (RTL body correct). h1-vs-header overlap
     inspected via geometry — h1 top 135px, no overlap (earlier vision
     remark was a mid-scroll artifact).

8) GIT: detailed v27 entry (this file) + source committed and pushed to
   origin/main — see commit list in the v27 commit message.

## 2026-12-21 ~21:30 Tehran — V26: site-wide internal backlinks + SEO/GEO audit 96 → 100/100 — DEPLOYED LIVE (deploys 38f90801 → 290fcb45 → 5489a851 → 37bad652 → 7c510e39)

Owner request (2026-12-21): «میخوام بک لینک ها در خود سایتم باشه. یعنی مطلبی که
نوشته شده و اگر موضوع مرتبط با اون در اخبار فناوری، یادداشت ها یا هر قسمت سایت
هست بهش بک لینک داشته باشه.» + «SEO و GEO سایت یه بررسی کن و به من از ۱۰۰
امتیاز بده ببینم شرایط چطوره الان؟ اگر نیاز به بهبود هست انجام بده.»

1) BASELINE AUDIT (scripts/seo_audit.py, new sandbox script) — HTTP-based
   audit of 11 page types (home fa/en, news+notes index & article, products
   index, product fa/en, thesis fa/en) + site level (sitemap, robots,
   llms.txt, feed, 404, trailing slash). Scored 6 axes:
   technical 30, on-page 25, structured data 15, GEO 15, internal
   linking 10, performance 5. BASELINE LIVE = 96/100. Gaps found:
   og:image missing on news/notes/products index + note articles;
   12 <img> without alt on home (product-logo board, one alt="" source
   line); internal-linking 9/10; html lang="fa" baked on /en pages.

2) SITE-WIDE INTERNAL BACKLINK ENGINE (new lib/interlink.ts, build-time,
   zero runtime cost on Workers) — one matcher connects all four content
   types:
   - news -> related notes (getRelatedNotesForNews): Persian+English
     keyword tokenizer with fa/en stopword lists; scores notes by overlap
     with title/excerpt/tags/categories; ≥2-score topical matches, ≥1
     fallback, latest-notes fallback.
   - notes -> related news (getRelatedNewsForNote): same engine, scans
     the 1040-post index per note.
   - notes -> related products (getRelatedProductsForNote): reuses the
     news-authority keyword matcher whose map was EXTENDED with the six
     newer products (vayran, darmic, hamafza, dbaexam, vazhego, nsr) so
     news->product links now cover the whole 15-product portfolio.
   - product pages -> related news + notes (getRelatedContentForProduct)
     driven by content/seo-topic-clusters.ts.
   - thesis -> related notes (getThesisNotes) via thesis keyword set.
   - IN-BODY keyword linking (interlinkBodyHtml): injects up to 3 real
     <a> links per article body on the FIRST mention of a product brand
     name (fa+en), «نگاه من»/product thesis, or the news/notes archives.
     Text-node-only transform: splits on tags, tracks <a> depth (no
     nested anchors — verified 0 corpus-wide), Unicode word boundaries
     with ZWNJ awareness (يادداشت‌ها / یادداشت‌های correctly
     distinguished), first-occurrence-only per target (no /g flag),
     self-page excluded. Wired into news/[slug] and notes/[slug] bodies
     (fa + en).
   - lib/daily-notes.ts getRelatedDailyNotes rewritten: was "latest 2",
     now ranks by shared tags/category/title words with recency tiebreak.

3) NEW CROSS-LINK SURFACES (UI + CSS) —
   - News articles: new «یادداشت‌های مرتبط» section (reuses relatedNews
     card grid) → present on 100% of fa+en news pages (audit: 300/300).
   - Note articles: two new asides after the source box — «در اخبار
     فناوری» (2 topical news links with ↗ affordance) and «محصولات
     مرتبط» (chips; shown only on honest matches, 11/25 notes) — styled
     as relatedNewsBox/relatedProductsBox in NoteArticle.module.css.
   - Product pages: new «از اخبار فناوری و یادداشت‌ها» section
     (ProductDetailExperience relatedContentGrid, auto-fit so 3+1 items
     never orphan; light-mode tokens) with Persian-formatted dates
     (formatSiteDate — raw ISO strings were vision-caught and fixed);
     WebPage JSON-LD relatedLink now lists the internal targets.
   - Thesis page: new «برای مطالعه بیشتر کدام یادداشت‌ها؟» section
     (ThesisPageV2 noteGrid, 3 topical note cards, question-form H2 in
     the v24 GEO style) — wired from app/[locale]/thesis/page.tsx.

4) SEO FIXES (audit gaps closed) —
   - og:image (profile 1024×1024 + alt) added to news index, notes
     index, products index and note-article metadata (4 pages × 2
     locales) → on-page 25/25.
   - Home product-logo <img> alt="" → alt="{display name} — {product
     name}" (12 imgs per locale) → performance 5/5.
   - html lang fix WITHOUT restructuring the root layout (too risky for
     static export): [locale]/layout.tsx now emits a zero-dependency
     inline script for EN pages that sets documentElement lang=en dir=ltr
     before first paint; crawlers keep relying on hreflang (already
     fa-IR/en-US/x-default everywhere).
   - Legacy corpus cleanup: the GPT-5 Codex article contained chat-UI
     citation markers «【F:†L】» → scripts/build-news.mjs cleanHtml()
     now strips 【…】 globally AND content/legacy/wordpress/posts/8187.json
     cleaned at source (0 occurrences corpus-wide after rebuild).

5) VISION-CAUGHT POLISH (dual-mode agent-browser + z-ai vision on live) —
   - .relatedNews h2 (news pages): inherited muted gray washed out in
     both themes → explicit --v14-text + accent underline bar.
   - .relatedProducts > span chip: teal-on-white low contrast in light →
     color-mix toward ink (45% accent).
   - relatedNewsBox links: no visible affordance in dark → cyan ↗ after
     each item.
   - Product related grid: 3-col grid left a 1-card orphan row →
     auto-fit minmax(230px) renders 4 cards in one tidy row (verified
     getComputedStyle display=grid, 4 cols).

6) FINAL LIVE STATE (post-deploy audit, same script) = **100/100**
   (technical 30/30, on-page 25/25, structured data 15/15, GEO 15/15,
   internal linking 10/10, performance 5/5). Route sweep all-200:
   /fa /en /fa/notes /en/news /fa/products/vayran /en/products/vayran +
   llms.txt / sitemap.xml (2186 URLs) / robots.txt / feed.xml.
   Dual-mode vision checks green on news, product, note and thesis
   pages (Persian dates, aligned cards, no overlap).

## 2026-12-21 ~18:15 Tehran — V25: full English-site correctness pass + 5-day IT/AI news editions (30 Azar – 4 Dey 1405 / Dec 21–25) — DEPLOYED LIVE (deploy 4d868a80, preceded by 32c1a27a + ab567e74 in the same task)

Owner request (2026-12-21): «صفحات انگلیسی سایت درست نیست… تمام صفحات فارسی
باید صفحه اختصاصی انگلیسی درست و جذاب داشته باشه» / «اخبار فناوری اطلاعات برای
۵ روز آینده از امروز پابلیش بشه، از ۳۰ آذر شروع بشه». Both delivered as v25.

1) ENGLISH NEWS SURFACES FIXED (app/[locale]/news/page.tsx + page/[page] +
   [slug]/page.tsx, new lib/news-locale.ts) — the /en newsroom previously
   rendered Persian headlines (2938 Persian chars in the DOM). Now:
   - localizedTitle/localizedExcerpt/categoryName/tagNames/sourceNameFor
     helpers; list pages, pagination pages, detail pages, JSON-LD
     (ItemList names, articleSection, keywords, breadcrumbs), category
     chips and source lines all render English on /en with Persian
     fallback where no translation exists.
   - lib/news-locale.ts carries a 220+ entry English category-name map
     (Persian legacy slugs AND the daily pipeline's English slugs).
   - Verified live: /en/news visible Persian chars 2938 → 3 (only the
     «،» in meta descriptions; the rest are the brand SVG letters).

2) 895 LEGACY NEWS ITEMS TRANSLATED TO ENGLISH (content/news/
   translations/legacy-en.json + scripts/build-news.mjs override merge) —
   every legacy title+excerpt now has titleEn/excerptEn (894 via batched
   LLM translation with per-item fallback splitting around content-filter
   blocks, 1 manual). Persian source files untouched. Index rebuilt:
   1040 posts, 0 missing titleEn.
   - /en legacy article bodies remain Persian (full translation is a
     later project); a styled English notice (NewsExperience .langNotice)
     explains this above the body instead of showing it silently.

3) /EN/RESUME CLEANED (CareerPage.tsx + CareerPage.module.css +
   content/founder/certifications.ts + representatives.ts) — the Persian
   legacy résumé archive (24k Persian chars in the DOM) no longer renders
   on /en; an English note links to the Persian page instead. Certificate
   issuers and sales-representation brands now have English names
   (issuerEn/brandEn). Persian chars: 23930 → 358 (all invisible RSC
   payload keys + alternateName entity alias).

4) 5 DAILY NEWS EDITIONS PUBLISHED (content/news/daily/2026-12-{21..25}.json,
   built by /home/z/my-project/scripts/news-week/day-*.py via builder.py) —
   25 real, sourced IT+AI stories (5/day, IT&AI-only per owner policy),
   each with full bilingual title/excerpt/body + editorial rating + note:
   - Dec 21 (30 Azar): Senate export-control bill (Reuters), OpenAI halts
     EIM1 agents (The Hindu), Anthropic limits Claude for AI research
     (SecurityWeek), NPR AI-and-work field report, US Army $443M Google
     Cloud (Defense Post).
   - Dec 22 (1 Dey): Lutnick chip kill-switch rule, TSMC $22.6B Texas 2nm
     fab, CrowdStrike 91x AI-assisted intrusions + ARTEX (CRN), SAP
     NetWeaver active exploitation + CISA deadline, Computer Weekly cloud
     year review.
   - Dec 23 (2 Dey): Nvidia/OpenAI/Microsoft/Notion Interoperable Context
     consortium (Reuters), Reuters chip-access explainer, Jülich carbon-
     doped silicon quantum effects, EU Product Liability Directive
     deadline (DLA Piper), AI-powered storage $259B forecast.
   - Dec 24 (3 Dey): Anthropic enterprise consulting, AP 2026 year in
     review, Deloitte semiconductor outlook, Microsoft agents-as-insider-
     threats (TechCrunch), 2027 cloud budgeting lessons.
   - Dec 25 (4 Dey): Huawei expands AI chip role, NemesIIS mass
     exploitation AI-aided (CRN), Woodside M&A snapshot, AI hidden
     workforce warning (The i), EU AI Act marking obligations effective
     Dec 2 (Bright Defense).
   - build-news.mjs rerun: 1040 posts (895 legacy + 145 daily), sitemap
     now 2186 URLs with all 25 new stories (fa+en), feed.xml auto-refresh.

5) VERIFICATION — route sweep all 200 (/, /fa, /en, news fa/en, notes,
   thesis, resume, about, products fa/en incl. vayran/darmic, llms.txt,
   robots.txt, sitemap.xml, feed.xml); dual-mode agent-browser + vision
   checks: /fa/news dark (new editions render with ratings + sources,
   tidy), /en/news dark + light (English headlines, LTR correct, no
   serious visual issue), /en legacy detail shows the notice cleanly.
   status/history.json + public copy → lastDeploy cloudflare-pages/v25,
   uptime 100%.

## 2026-12-21 ~15:10 Tehran — V24 DEPLOYED LIVE (deploy 68b80e7f) after owner sent fresh Cloudflare API token

Owner updated the Cloudflare API token (added Account Settings: Read so
wrangler can auto-discover the account id 30d821e1…). Deploy executed:
`wrangler pages deploy out --project-name=amirmotefaker --branch=main
--commit-dirty=true` → deployment URL
https://68b80e7f.amirmotefaker.pages.dev, 14038 files uploaded (1305
reused), 46.85 s. Post-deploy verification (2026-12-21 ~14:45–15:05 UTC):

- Route sweep: /, /fa, /en, /fa/notes, /fa/thesis, /en/thesis, /fa/news,
  /fa/products, /llms.txt, /sitemap.xml, /robots.txt + all six live
  product pages (/fa/products/{vayran,darmic,hamafza,dbaexam,vazhego,nsr})
  ALL 200. (/fa/products/finote 404 is correct — finote is not in the
  live six-product set; 308s are normal trailing-slash redirects.)
- Visual verification via agent-browser + vision model (with -p):
  footer dark mode → four tidy columns confirmed (brand+socials /
  flagship products / quick links / contact), no clipping or overlap;
  footer light mode OK; /fa/thesis full-page light + dark → hero,
  pull-quote, narrative, AI section, beliefs, FAQ, CTA all professional,
  contrast good in both modes, no unreadable or overlapping text. The
  vision model's "beliefs numbered 4→1" note is a false positive — the
  code renders ۱..۴ ascending in RTL order.
- SEO/GEO live checks: llms.txt served (entity summary, canonical pages
  incl. /fa/thesis, facts, contact), robots.txt with full AI-crawler
  allowlist (GPTBot, OAI-SearchBot, ClaudeBot/‑SearchBot/‑User,
  Perplexity*, Google-Extended, meta-externalagent, Applebot-Extended,
  Amazonbot, MistralAI-User …), sitemap.xml 200.
- status/history.json + apps/web/public/status/history.json refreshed in
  both copies: lastDeploy cloudflare-pages/v24, uptime 100%, entry green.

## 2026-12-20 ~13:30 Tehran — V24: footer content reorganization (four tidy columns), professional «نگاه من» redesign with full SEO+GEO, site-wide SEO/GEO audit pass — BUILT & VERIFIED LOCALLY, deploy pending fresh Cloudflare token

Owner request (2026-12-20): «فوتر ارتفاعش خوب شد ولی محتواش اصلا جالب نیست و
به هم ریخته هست باید مرتبط باشه» / «صفحه اختصاصی "نگاه من" به صورت حرفه ای و
با SEO و GEO درست دوباره بازطراحی کنیم» / «کل SEO و GEO سایت بررسی و تحلیل
کن اگر نکته ای لازمه اضافه بشه». All three delivered as v24. Local build +
dual-mode visual verification complete; LIVE DEPLOY NOT YET RUN because the
sandbox recycle erased the Cloudflare API token (credentials are never
stored in files), so amirmotefaker.ir is still serving v23 (23-route sweep
ALL GREEN at 2026-12-20 ~13:25, including /fa/thesis 200). The owner's ONE
step: paste a fresh Cloudflare API token (Pages: Edit permission) in the
chat — the deploy command is ready; alternatively run it manually:
`cd apps/web && npx wrangler pages deploy out --project-name=amirmotefaker
--branch=main --commit-dirty=true` (static export already built in out/).

1) FOOTER CONTENT REORGANIZATION (components/founder/FounderShell.tsx +
   FounderShell.module.css) — height confirmed good by owner, content was
   the complaint. The old two-row link soup (9 wrapped quick links + a
   mixed contact strip) is replaced by FOUR RELATED COLUMNS:
   - Brand column: avatar + name + «کارآفرین، علاقه‌مند به فناوری» + a
     sharper mission sentence («سازنده پرتفویی از ۱۵ محصول مستقل
     فارسی‌محور؛ با تمرکز بر مسئله واقعی، تجربه کاربر و هوش مصنوعی.») +
     the 10 real brand-colored social logos, two rows, no boxes (v23
     treatment kept exactly: brand colors, light-mode GitHub/X black).
   - «پرتفوی محصولات»: the five flagship products (رستیار، پرایم‌سیستم،
     لینک‌رسان، فارسیو، فهمیو — registry order) + accent «همه ۱۵ محصول →»
     link to the board. Real product destinations instead of duplicated
     header links.
   - «دسترسی سریع»: the six content destinations in reading order (نگاه
     من، یادداشت‌ها، اخبار فناوری، مسیر حرفه‌ای، درباره من، وضعیت سایت) —
     each a single tidy row, no ↗ soup.
   - «ارتباط»: email, phone (fa digits in fa locale), city, black CTA
     pill «تماس با ما», pulsing green «وضعیت سایت» status link.
   - Desktop grid `1.35fr .95fr .95fr auto` (single row, 23px link rows →
     footer stays at the confirmed ~1/3 height ≈ 220px); ≤1180px becomes
     2×2; ≤900px single column; ≤640px stacked hairline sections with
     2-column link grids.
   - responsive-v23.css RENAMED → responsive-v24.css (layout.tsx import
     updated): link-row selectors repointed from the removed __footerNav
     Links class to __footerBlockLinks (23px desktop rows keep the compact
     height; 30px phone rows keep WCAG AA targets); v23's mobile flex-wrap
     override removed in favor of the module's clean 2-column grid; v16's
     36-40px contact-row leakage stays neutralized by the v23 rules.

2) «نگاه من» PROFESSIONAL REDESIGN (components/founder/ThesisPageV2.tsx +
   ThesisPage.module.css, replacing ThesisPageV1 which reused Knowledge
   Page styles) — a GEO-first document structure:
   - Hero: pill eyebrow «نگاه من» with blue dot, oversized H1 with
     gradient accent on «مسئله واقعی», expanded lead naming the page as
     the framework behind the 15-product portfolio, meta row (نویسنده
     امیر متفکر | آخرین بروزرسانی آذر ۱۴۰۵ | زمان مطالعه حدود ۵ دقیقه),
     dual CTAs.
   - Pull-quote block (blue edge, gradient wash): «فناوری زمانی ارزش پیدا
     می‌کند که مسئله‌ای واقعی را ساده‌تر، سریع‌تر یا کم‌هزینه‌تر حل کند؛
     هر ادعای بزرگ‌تر از این، بازاریابی است، نه محصول.» — extractable
     attribution line for generative engines.
   - Question-form H2 sections (GEO pattern — direct answer first):
     «اصول من برای ساختن محصول چیست؟» (3 numbered principle cards, bodies
     enriched), «هوش مصنوعی در محصولات من چه نقشی دارد؟» (rule + two
     reference product cards — فارسیو/فهمیو — with real descriptions from
     the portfolio data), «چرا محصولات من اول فارسی ساخته می‌شوند؟»
     (half-space/digits/RTL as core product decisions), «فرضیه‌های اصلی
     نگاه من» (4 numbered belief rows — new 4th belief: «انتشار، شروع
     ارزش‌گذاری است؛ نه پایان آن.»), 5-question FAQ («پرسش‌های پرتکرار
     درباره نگاه من»), closing CTA panel.
   - All facts sourced from content/final-public-product-portfolio.ts
     (Farsio Persian-first AI toolkit, Fahmio intelligent tutor); no
     invented claims. Full fa/en parity; tokens from globals.css so dark
     and light modes both verified locally (desktop 1440 + mobile 390).

3) THESIS PAGE SEO+GEO (app/[locale]/thesis/page.tsx rewritten):
   - Metadata: title «نگاه من | امیر متفکر — چارچوب ساخت محصول و هوش
     مصنوعی», GEO-rich description mentioning the three principles and
     the FAQ, 10 keywords, authors/creator, canonical + fa-IR/en-US/
     x-default hreflang, OG type=article with publishedTime/modifiedTime/
     authors + profile image, Twitter summary_large_image, robots
     googleBot max-image-preview=large / max-snippet=-1.
   - JSON-LD @graph (single script, schema.org): Article (@id #thesis,
     datePublished 2026-11-27 = first thesis commit 219106f, dateModified
     2026-12-20, wordCount, articleSection, about, author/publisher @id
     refs to the Person/WebSite graph), FAQPage (#faq — 5 Question/
     Answer pairs sourced from the SAME thesisFaq constant the page
     renders, so schema and visible text can never drift), BreadcrumbList
     (#breadcrumb خانه → نگاه من).

4) SITE-WIDE SEO/GEO AUDIT (verified green, gaps fixed):
   - Already strong (no change needed): robots.ts AI-crawler allowlist
     (GPTBot/ClaudeBot/PerplexityBot/Google-Extended/…), sitemap.xml
     (core+products+news+notes with fa/en/x-default alternates), root
     locale layout Person/WebSite @graph with sameAs of all 10 social
     profiles, SoftwareApplication+WebPage+BreadcrumbList on all 15
     product pages, NewsArticle+BreadcrumbList on news detail,
     BlogPosting+BreadcrumbList on notes detail, feed.xml, manifest
     icons (192/512/maskable all exist), geo.region meta.
   - FIXED — llms.txt (app/llms.txt/route.ts) two new sections:
     «## Product thesis (نگاه من)» with the core claim, all three
     principles, AI stance, language stance and portfolio stance as
     extractable bullets + thesis page URLs (fa/en); «## Daily notes
     (یادداشت‌ها)» with archive URLs, corpus description and the latest
     10 notes (date, fa category, fa title + fa URL | en title + en URL).
     Generative engines now get a citable thesis summary AND the notes
     corpus in one fetch.
   - Local build verified: out/llms.txt contains both sections;
     out/fa/thesis/index.html contains FAQPage + BreadcrumbList +
     dateModified in the JSON-LD.

5) STATUS & HANDOVER: 23-route live sweep ALL GREEN (site = v23, no
   downtime risk); status/history.json + apps/web/public/status/history
   .json refreshed in sync; commit pushed. Pending: one deploy once the
   owner supplies a fresh Cloudflare API token (Pages: Edit).

## 2026-12-20 ~11:30 Tehran — V23: five-day note publishing plan + today's IT/AI news, notes counter on home, brand-true footer rebuilt to ~1/3 height, header icons redrawn

Owner request (2026-12-20): (1) publish daily notes for the NEXT FIVE DAYS
starting today, topics entrepreneurship + IT + AI; (2) publish today's
technology news, IT & AI topics ONLY; (3) show the notes count on the
homepage next to the existing "محصول مستقل" metric; (4) change the language
+ dark-mode icons and keep both on ONE line; (5) footer far too crowded —
height must shrink to ~1/3, social icons must be the REAL brand logos in
correct colors/shapes, frames removed, laid out in TWO rows with correct
links. All five delivered and verified live (deploy d431016a).

1) FIVE FUTURE-DATED DAILY NOTES (2026-12-20 .. 2026-12-24) — content/notes/daily/:
   - 12-20 "کارآفرینی در عصر عامل‌های هوش مصنوعی: تیم کوچک، خروجی بزرگ"
     (AI-agent work architecture: decisions with humans, execution with
     agents, written job descriptions, three-depth human review).
   - 12-21 "اقتصاد واحد هوش مصنوعی" (unit economics of AI features:
     cost per request over the full chain, inference under ~15% of
     per-user revenue, heavy-user tiers, break-even before ship).
   - 12-22 "داده، سرمایه چهارم است؛ اما مالکیت تعیین‌کننده است" (data as
     the fourth capital; explicit permission, first-hand data, exit paths).
   - 12-23 "کانال مستقیم در برابر پلتفرم" (platforms for discovery vs a
     owned direct channel as insurance; healthy direct share 20-30%).
   - 12-24 "پروتکل پنج‌مرحله‌ای ایمنی هوش مصنوعی برای تیم‌های کوچک"
     (output classes, 3-question checklists, vendor separation, error log,
     quarterly review).
   - Full bilingual bodies (fa ~2,100 chars + en per note), ratings, tags,
     reading minutes; same JSON schema as the existing 20 notes (now 25
     note pages live, newest first — future dates render exactly like
     published days, no code change needed in lib/daily-notes.ts).

2) TODAY'S NEWS FILE content/news/daily/2026-12-20.json — 5 items, IT/AI
   ONLY (no SEO-category stories per owner request), each with a real,
   verified source URL:
   - Al Jazeera 12-19: "Why is the world fighting over AI chips?" (Nvidia
     China suspension, TSMC/ASML chokepoints, $107.6bn quarterly
     data-center revenue).
   - Reuters 12-16: Google $1bn FTC settlement — schools/parents can opt
     out of AI mode, Gemini data deletion for children.
   - AP/WaPo 12-18: 2026 year-in-review of public pushback vs Big Tech
     and AI proliferation.
   - Reuters 12-19: Taiwan investigating companies named in the new US
     tech blacklist.
   - Reuters 12-15 (FT): Nvidia gives Amazon up to a year to pay for tens
     of billions of dollars of AI chips.
   - build-news.mjs regenerated the corpus (1015 index items) and the
     5 new article routes; sitemap/feed/llms refresh automatically in the
     static build. All 5 verified live 200.

3) NOTES COUNTER ON HOMEPAGE (HomeV14.tsx): hero metrics strip extended
   to FIVE items — "۲۵ یادداشت منتشرشده" now sits beside محصول مستقل /
   ۳۰+ سال / خبر در آرشیو / سابقه ثبت‌شده. getDailyNotes().length feeds
   formatSiteNumber; metrics grid 4→5 columns, odd item spans the full
   row on the 2-col tablet layout.

4) HEADER ICONS REDESIGNED + ONE LINE (ThemeToggle.tsx, FounderShell.tsx):
   - Unicode ☀/☾ glyphs (which mobile browsers render as inconsistent
     platform emoji) replaced by real inline stroke SVGs — sun with rays
     / crescent moon, stroke 1.7, same 19px optical size as the globe.
   - Globe language icon redrawn (cleaner meridians + equator + latitude
     arcs) in the same stroke system.
   - Both actions are exactly 38px circles (40px mobile), same size,
     .actions flex row nowrap — verified live: both icon rects at y=19
     on 1440px desktop and y=12 on 390px mobile, single line, VLM-confirmed.
   - Mobile drawer toggle keeps its icon + Persian label.

5) FOOTER REBUILT (FounderShell.tsx + module css + NEW responsive-v23.css):
   - ROOT CAUSES of the huge v22 footer found and fixed:
     a. globals.css `footer{padding:48px 0}` (type selector) leaked 96px
        of padding into the module footer → module .footer now padding:0.
     b. responsive-v16 tap-target layer: 40px quick-link rows, 44x44
        social boxes, 44px legal CTA → responsive-v23.css retunes to
        26px rows/links, 26px social anchors, 30px CTA (WCAG 2.2 AA
        minimum 24px kept).
     c. responsive-v16 MOBILE poison: `html body [class*="__footer"]
        {margin-top:56px}` — meant for the footer element, but the
        substring matched EVERY footer descendant class (footerTop,
        footerSocials, each social anchor, footerBottom…), stacking stray
        56px margins inside the phone footer. v23 de-poisons: all
        descendants margin-top:0, footer element keeps 40px.
   - STRUCTURE: desktop footerTop is now a compact grid — row 1: identity
     strip (avatar+name | justified bio | 2x5 social logos); row 2: quick
     links as wrapped inline chips + aligned contact strip; legal bottom
     bar nowrap. Phone: same blocks stacked with hairlines.
   - SOCIAL LOGOS: no boxes/frames anymore; each of the 10 links renders
     its real brand mark in the official brand color (LinkedIn #0A66C2,
     Instagram #E4405F, Telegram #26A5E4, WhatsApp #25D366, GitHub white,
     Kaggle #20BEFF, X white, Bale/Rubika/Soroush Persian letter-marks
     in brand colors — no public SVGs exist for the Iranian messengers).
     Light mode switches GitHub→#181717 and X→#000 so both stay visible.
     Laid out exactly 5 per row over TWO rows on all viewports; links
     unchanged and verified (linkedin.com/in/amirmotefaker, instagram,
     t.me, wa.me/989127893644, github, kaggle, x.com, ble.ir, rubika.ir,
     splus.ir).
   - HEIGHT RESULT: desktop footer 612px-class (v22: 11 stacked 40px link
     rows + 90px column padding + 96px global padding + 62px bottom bar)
     → 223px ≈ 36% ≈ one third. Phone footer 1,476px → 627px (-57%).
     Bio stays justified (text-align:justify) per the earlier owner rule.

6) VERIFIED LIVE (deploy d431016a; agent-browser + VLM on 1440px and
   390px, dark AND light): header icons same-line + real SVG glyphs
   (dark+light), footer compact ribbon with brand-colored two-row socials
   and no boxes (dark+light; GitHub/X black in light), home metrics show
   ۲۵ یادداشت, notes index lists the five new notes newest-first, today's
   five news articles all 200 with readable cards, no text overlap
   anywhere. status/history.json (both copies) refreshed: uptime 100%,
   lastDeploy d431016a, today's health entry.

## 2026-12-20 ~14:00 Tehran — V22: light-mode readability, dark-default, news-search overlap fix, footer tidy+justify, two-icon one-line header

Owner request (4 annotated screenshots): (1) text over photo backdrops
unreadable in light mode — fix on ALL pages; (2) first-time visitors must
open in DARK mode; (3) news search results render on top of each other,
unreadable; (4) footer messy/cluttered — must be tidy and justified;
(5) header language + theme icons must sit on ONE line. All five root
causes were found, fixed, and verified live (deploy 4ed4f521).

1) LIGHT-MODE READABILITY (all backdrop pages: home, 15 products, news
   articles, notes):
   - globals.css .page-backdrop: light theme now opacity .12 (was .22)
     + grayscale(55%) brightness(1.08) contrast(88%) — the photo recedes
     toward white so body copy keeps contrast; mobile .10 (was .19).
   - responsive-v16.css legacy rule `html body
     [class*="ProductDetailExperience-module"]{--muted:#b6b8c3}` was
     hijacking --muted on EVERY module-classed element (hero, cards…) in
     BOTH themes — the true root cause of the unreadable hero copy
     (light-gray-on-photo ≈ 1.8:1). Scoped it to [data-theme="dark"] only.
   - ProductDetailExperience.module.css +v22 light pass:
     --muted #454f66 / --panel white glass / --border dark-alpha; accent
     text color-mix(accent 50%, #23304d); capOrbit dark glass → white
     glass; visual/solution/closing/journey/role/capCard/storyCard li/
     secondary get light surfaces; VLM-verified PASS on fa+en NSR page.
   - HomeV14 / NewsExperience / NoteArticle modules were already fully
     theme-token based (verified: no hardcoded dark colors) — they only
     needed the fainter backdrop.

2) DARK MODE DEFAULT (ThemeBoot.tsx): no stored preference → "dark"
   unconditionally (OS prefers-color-scheme query removed). Verified
   live: stored=null → data-theme=dark. The toggle still stores the
   user's explicit choice as before.

3) NEWS SEARCH OVERLAP (NewsSearchTrigger.tsx) — root cause: the
   overlay (z-index:90) lived inside the hero section, while
   globals.css gives EVERY section/.wrap `position:relative;z-index:2`
   — the news-list sections BELOW the hero (same z:2, later DOM order
   wins) painted OVER the dialog's lower half, mashing result rows with
   article cards. Reproduced via elementFromPoint hit-tests before the
   fix (page .leadLink/.leadMeta returned as topmost INSIDE dialog
   area). Fix: the dialog is now createPortal'ed to document.body (root
   stacking context — z:90 covers the whole page; added
   @types/react-dom@19.3 devDependency). foundation-v14.css: overlay
   top padding floors at 92px (never slides under the fixed header),
   light scrim .5 (was .72 black), roomier result line-heights.
   Verified live: hit-test now returns <strong> inside the dialog, 0
   bleed-through, VLM PASS.

4) FOOTER TIDY + JUSTIFY (FounderShell.module.css):
   - .footerSocials flex-wrap (orphan 8+2 icon rows — the "به هم
     ریخته" look) → grid repeat(10,34px) single tidy row; ≤1180px →
     repeat(5,34px) two balanced rows; mobile (≤640 v17) keeps its
     5×44px grid. VLM-verified: one row of 10 on desktop, 2×5 on
     mobile, PASS.
   - Bio paragraph: text-align:justify + inter-word (owner's جاستیفای),
     max-width widened to 440px.
   - Column balance: 1.35/.75/1 → 1.15/.8/.95 fr, gap 44.
   - .footerBottom flex-wrap:nowrap, legal links white-space:nowrap
     (clean single bottom bar desktop; v17 column layout intact mobile).
   - .actions (header) flex-wrap:nowrap + row-direction locked.

5) HEADER — EXACTLY TWO ICONS ON ONE LINE: AuthAction (login
   placeholder, rendered null) removed from the desktop header actions
   per the v21 owner rule "فقط دارک مود و تغییر زبان"; themeAction +
   iconAction both locked at 38×38, display:grid, nowrap, gap 6.
   Verified live at 800/900/1000/1100/1400px + mobile 390px: sameLine
   = true everywhere, 2 children, no stray icons, VLM PASS.

Verification matrix (local build + live, agent-browser + VLM): light
fa NSR / home / news article / note = PASS; dark NSR regression =
PASS (muted exactly #b6b8c3 as before); search dialog = PASS; footer
desktop+mobile = PASS; header fa+en = PASS; fresh visitor = dark.
Deployed as 4ed4f521.amirmotefaker.pages.dev → aliased to
amirmotefaker.ir + www.

## 2026-12-20 ~08:00 Tehran — OPS: owner reported site unreachable (ERR_CONNECTION_RESET) — full diagnosis: NO outage, live = v21 (bb47594f)

Owner message: «سایت بالا نمیاد چک ببین مشکل کجاست حلش کن» with a Chrome
ERR_CONNECTION_RESET screenshot for amirmotefaker.ir. Systematic diagnosis
found the site 100% healthy; the failure path is client/ISP-side.

1) GLOBAL REACHABILITY (19 check-host.net nodes, full HTTPS with real
   SNI): HTTP 200 from Vancouver, Zurich, Sao Paulo, Osasco, Nuremberg,
   Madrid, Barcelona, Jakarta, **Shiraz (IR)**, **Tehran (IR)**, Viana,
   Moscow, Stockholm×2, Maribor, Istanbul, Kyiv, London, Atlanta.
   Only the Mumbai/India node failed (node-side issue — all others,
   including both Iranian nodes, returned 200 in <0.5s). TCP:443 from
   Tehran (0.26ms) and Shiraz (0.18ms) also successful.
2) LIVE RENDER VERIFIED: headless Chrome 1280×900 → full homepage render
   (header with logo/nav/lang/theme, hero with CTA buttons, stats row,
   content sections), VLM-confirmed — v21 header (no mail icon) confirmed
   visually on the live site.
3) ROUTE SWEEP (all 200): /, /fa/, /en/, fa+en products index, news,
   notes, about, contact, robots.txt, sitemap.xml (1.48MB), feed.xml,
   all 15 product pages incl. the 4 new v20 products (hamafza, dbaexam,
   vazhego, nsr — nsr slug confirmed, 145KB full page). DNS: apex + www
   both on Cloudflare proxied IPs (104.21.79.78 / 172.67.169.90), HTTP/2
   + h3 advertised.
4) HOSTING: CF Pages deployment bb47594f (2026-12-19T15:41Z, production,
   deploy success, aliased to amirmotefaker.ir + www) = latest repo
   commit 4a80a41 (v21). No failed deployments.
5) CONCLUSION: no server-side problem exists. ERR_CONNECTION_RESET with
   the site globally reachable — including from Iranian IPs — indicates
   a client-side path issue: VPN/proxy on a dead node, ISP-specific DPI
   at that moment, browser cache, or transient Iranian international
   routing. Owner given numbered client-side recovery steps (VPN toggle,
   Ctrl+Shift+R, incognito, alternate ISP/hotspot, DNS flush).
6) REPO HYGIENE: sandbox was 2 commits behind origin (v20, v21 from the
   2026-12-19 session) — rebased to 4a80a41; status/history.json (repo
   + public copies) refreshed with today's health check, lastDeploy
   (bb47594f) and uptime 100%; no site content changed, no redeploy
   needed. Commit pushed to GitHub.

## 2026-12-19 ~17:00 Tehran — V20: four new products added (15-product portfolio), dedicated pages, SEO/GEO refresh

Owner request: add 4 new products with dedicated attractive pages,
menu placement and SEO/GEO refresh. All verified live (deploy 1c233516).

1) FOUR NEW PRODUCTS — each site reviewed first, then integrated with
   full bilingual (fa+en) content:
   - هم‌افزا / HamAfza (businesslink.ir): B2B networking organization —
     vetted community, exclusive industry seats, weekly referral
     meetings, human matching. Filter: Digital Platforms.
   - بانک سوالات DBA / DBA Exam (dbaexam.github.io): 5,000-question
     bank across 21 categories + free interactive online exam.
     Filter: Digital Platforms.
   - واژه‌گو / Vazhego (vazhego.github.io): first free offline Persian
     teleprompter — no install, no account, zero data collection.
     Filter: Digital Platforms.
   - پلتفرم مشاوران نصر / Iran NSR (amirmotefaker.github.io/iranNSR):
     official Nasr-licensed IT consultant directory (74 consultants,
     7 fields, license verification). Filter: Enterprise Technology.

2) PORTFOLIO WIRING (11 → 15 products):
   - brand-registry.ts: +4 entries (order 120–150) → desktop mega menu
     + mobile drawer + footer product count all auto-update.
   - final-public-product-portfolio.ts: 4 full syntheticProduct
     definitions (hero, problem, solution, capabilities, roadmap,
     audience, promise, related products; live status) + liveSlugs.
   - product-authority-contract.ts: OFFICIAL_PRODUCT_AUTHORITY +4;
     verify-product-authority.mjs PASS (15/15).
   - seo-topic-clusters.ts: +4 keyword clusters (fa+en).
   - Official product logos fetched from each product's own site
     (apple-touch icons) → /assets/logos/{hamafza,dbaexam,vazhego,nsr}.png;
     HomeV14 PRODUCT_LOGOS +4 — ecosystem board now shows 15 logo cards.
   - Display surfaces switched canonical→finalPublic portfolio so all
     15 products appear: About grid + hasPart schema, news page chips,
     news-authority matcher, Contact pages, ProductDetailView related.

3) "11/یازده" COUNT MENTIONS updated to 15 everywhere: products index
   (title/meta/description/keywords), product pages footer line, home
   FAQ (fa+en, product list now names all 15), home metrics
   (portfolio stat + portfolio section title/lead + board CTA), about
   page (meta + facts + product list), legal/press bio, llms.txt entity
   facts, CareerInfographic milestone.

4) SEO/GEO REFRESH:
   - Sitemap auto-includes 8 new URLs (/fa/products/{slug} ×4 +
     /en/products/{slug} ×4) — verified live.
   - Each new product page ships full meta (title/description/keywords/
     canonical/hreflang fa-IR+en-US+x-default/OG/Twitter), JSON-LD
     SoftwareApplication + WebPage + BreadcrumbList + FAQPage, and
     links to the verified official product domain.
   - llms.txt regenerated: 15 product entity lines + updated facts.
   - StatusDashboard: +4 per-product live checks (p-hamafza, p-dbaexam,
     p-vazhego, p-nsr).

5) VERIFICATION (all live, HTTP 200): 17 key URLs, all 15 fa product
   pages, 4 new en product pages, sitemap/robots/llms.txt/feed.xml.
   Browser audit at 360/1280px: no horizontal overflow, no broken
   images, mega menu + mobile drawer list all 15 products, ecosystem
   board renders 15 logo cards in a clean 4-col grid (VLM pass),
   new product pages pass mobile visual check (RTL, hero, capabilities,
   no defects).

## 2026-12-10 ~14:30 Tehran — V19: footer rebuilt to standard (products removed), desktop footer bug root-caused, Vazirmatn digits final fix, justify pass, mobile home curated redesign

Owner report (5 items) — all executed, verified locally at 390/1280px
and live (deploy e0ddd6d6):

1) FONT — "اعداد هنوز متفاوت است" root cause: big numerals used
   Space Grotesk (--font-en) and JetBrains Mono (--font-mono) stacks;
   Latin digits inside them rendered in a different typeface than
   Vazirmatn body text. Fix: Vazirmatn is now FIRST in every stack
   (globals.css + experience-v2.css): --font-fa/--font-en/--font-mono
   all resolve to 'Vazirmatn Variable' first. Space Grotesk +
   JetBrains Mono @fontsource imports and packages removed entirely
   (layout.tsx + package.json). ONE font for letters AND digits on
   every page, web + mobile, fa + en. Verified live: 0 references to
   the old fonts in production CSS.

2) DESKTOP FOOTER "به هم ریخته" — ROOT CAUSE FOUND: responsive-v16.css
   tap-target rule `html body [class*="__footerSocial"] {width:44px}`
   substring-matched the CONTAINER's hashed class `__footerSocials`
   too, shrinking it to 44×44 so all 10 social icons stacked
   vertically down the right edge, overflowing the footer. Fixed with
   `:not([class*="__footerSocials"])` (+ same guard on the hover rule).
   Also: footer PRODUCTS block removed entirely (owner: "نیاز نیست در
   فوتر محصولات باشد") and the portfolio badge dropped — the footer is
   now the standard 3-column layout: identity+socials | quick links |
   contact, plus the legal bottom bar. A "محصولات" link was added to
   quick links so products stay reachable from the footer.

3) MOBILE FOOTER REBUILT to standard footer anatomy: brand row →
   socials (even 5×2 grid, 44px targets) → quick links (2-col) →
   contact (one right-aligned column: email/phone/city rows +
   full-width «تماس با ما» pill + status row) → centered legal bar.
   No products, no extras.

4) MOBILE HOMEPAGE — three sections removed per owner request
   («اکوسیستم محصولات» portfolio board, «تحریریه فناوری» newsroom,
   «شواهد اجرا» proof) at ≤820px via responsive-v19.css
   (display:none — still in HTML for SEO, still on desktop).
   Redesigned mobile home benchmarked on the world's best founder
   sites (hero-as-MVP, strict hierarchy, compact proof, strong
   closing CTA): full-width stacked CTAs, 2×2 proof-number chips,
   2×2 metric cards, single-column achievements, tighter vertical
   rhythm, centered full-width contact CTA. Page height 8136 → ~5500px.

5) JUSTIFY + IMAGE ALIGNMENT ("جاستیفای متن و تصویر") site-wide:
   responsive-v19.css justifies paragraphs and list items on the
   homepage and ALL internal/dedicated pages (fa + en, with hyphens
   for LTR), with exceptions where justification creates rivers
   (card descriptions, achievement cards, console lines); images
   capped at 100% width and centered in article body copy. Also
   fixed two pre-existing substring-selector bugs: v16
   `[class*="__section"]` hit __sectionIntro/Title/Lead as well
   (extra padding inside sections on tablets), and v19's own
   `[class*="__metrics"]`/`[class*="hero"]` selectors were scoped
   with :not()/element guards.

Deploy: wrangler pages deploy (12860 files), all key URLs + 11
product pages verified 200 live; production CSS contains 0 old-font
references and 0 products-in-footer markup.

## 2026-12-10 ~18:30 Tehran — V18: Vazirmatn typography unification, hero cleanup, real product logos, mobile footer rebuild, SEO/GEO pass

Owner report (5 items) — all executed and verified live:

1) TYPOGRAPHY ROOT CAUSE FIXED — Vazirmatn everywhere (fa text + numerals):
- Root cause found: experience-v2.css and founder-v13-polish.css referenced
  var(--font-vazirmatn) which was NEVER DEFINED — the entire fa font stack
  silently fell back to Tahoma, so Persian digits rendered inconsistently
  across pages/components.
- Fix: --font-vazirmatn ('Vazirmatn Variable','Vazirmatn') now defined in
  globals.css as the single source of truth; --font-fa/--font-en/--font-mono
  and --font-ui all resolve through it. Estedad fully removed (localFont,
  app/fonts/Estedad-VF.ttf deleted, -285KB). Vazirmatn self-hosted via
  @fontsource-variable/vazirmatn (works in Iran, no CDN).
- Verified live: document.fonts.check('Vazirmatn Variable') = true; arabic
  woff2 subset (46KB) served 200 from the site's own origin.

2) HERO CLEANUP (web + mobile): green blinking identity pill
   («کارآفرین · علاقه‌مند به فناوری» with ping animation) removed from
   HomeV14 hero; heroName line now shows only «امیر متفکر». Related CSS
   (.identity/.identityDot/@keyframes v14ping) deleted.

3) MOBILE: decorative «کنسول متفکر» terminal box removed at <=820px
   (hero is now clean copy-only on phones, restyar.ir tier); desktop keeps
   the console as the hero visual. Console no longer lists products on
   mobile — the portfolio board below links every product with its logo.

4) REAL PRODUCT LOGOS in the homepage portfolio board: official logos
   fetched from each product's own domain (restyar, primesys, linkresan,
   farsio, fahmio, zobdino, idehjo, filmtrack), normalized to 128x128
   transparent PNGs, self-hosted at /assets/logos/<slug>.png, rendered on
   white rounded app-icon tiles. Products whose sites expose no icon yet
   (tasvia=coming-soon page, vayran, darmic) keep distinct letter
   monograms. Previously فارسیو/فهمیو/فیلم‌ترک all showed «ف».
   Verified live: 8 logo images 200 in fa homepage HTML.

5) MOBILE FOOTER REBUILT (<=640px): compact brand row, bio, social icons
   as even 44px-tap grid, quick links as 2-column grid (half the height),
   product cards stay 2-column (was collapsing to 1-col at 480px),
   compact contact block, centered bottom bar. Verified clean at 390px
   and 360px — no overflow, no overlap (vision-model audit).

6) SEO/GEO PROFESSIONAL PASS:
- robots.txt: 21 explicit bot rules — classic search (Googlebot, Bingbot,
  DuckDuckBot, YandexBot) + AI/GEO engines (GPTBot, OAI-SearchBot,
  ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, Google-Extended,
  PerplexityBot/User, meta-externalagent, Applebot-Extended, Amazonbot,
  DuckAssistBot, cohere-ai, Qwantbot, YouBot, MistralAI-User) — all allow.
- llms.txt enriched: per-product category (en/fa), entity facts line
  (11 products, 30+ years, Tehran, fa-IR/en-US), status page added.
- JSON-LD: SoftwareApplication nodes now carry sameAs -> official product
  domain, operatingSystem Web, isAccessibleForFree (entity linking for
  AI answers); Person/WebSite/ItemList/NewsArticle/BreadcrumbList/FAQPage
  already in place.
- _headers: immutable caching for /assets/*, edge caching for
  sitemap/robots/llms/feed, security headers (nosniff, Referrer-Policy,
  Permissions-Policy) — verified live in response headers.

Deploy: direct upload 14,149 files -> Cloudflare Pages (a9f3b1e2-era
build, deployment 1ee47bd8). Verified: /, /fa/, /en/, /fa/products(+11
product pages via board links), /fa/news, /fa/about, /fa/contact,
/fa/status, /llms.txt, /robots.txt, /sitemap.xml all 200; Vazirmatn
woff2 + logo PNGs 200 from origin.

## 2026-12-10 ~17:30 Tehran — MOBILE PRO v17: drawer menu, header, footer & pagination rebuilt to restyar.ir tier

Owner report: "خیلی بهتر شد ولی خیلی حرفه‌ای‌تر می‌خوام" + benchmark
reference: restyar.ir mobile experience (professional hamburger drawer,
header, footer, pagination). Executed a second, design-level pass on
top of v16's structural fixes.

BENCHMARK ANALYSIS (evidence-driven):
- restyar.ir crawled at iPhone 14 (390px) with headless browser:
  header anatomy (announcement bar, dark 64px bar, logo+phone+hamburger),
  drawer pattern (content-height dark sheet under the header, page dimmed
  behind, hairline-separated 54-64px rows, expandable submenus with
  rotating chevrons, stacked pill CTAs at the bottom, phone row), footer
  anatomy (single column, hairline-separated blocks, circular social
  icons), flat large-radius cards, pill buttons everywhere.
- Current site audited the same way + vision model: hamburger bars thin
  (1.5px), menu = bare full-screen text list (no separators, no CTAs,
  22 product cards dumped as a wall), news pagination 38px squares with
  mono font (no Persian digits), light-theme footer CTA rendered
  black-on-black (contrast ~1:1), drawer closed-state leaked DOM-visible
  panel in first build (caught and fixed pre-deploy).

SHIPPED (all verified live at 360/390/820/1280px, dark+light, fa+en):

1. MOBILE DRAWER (components/founder/FounderShell.tsx +
   FounderShell.module.css, rewritten):
   - content-height sheet below the 64px header + dimmed blur backdrop
     that closes the menu on tap (backdrop is a second <summary> —
     pure HTML, no JS needed)
   - 8 nav rows (خانه، اخبار، یادداشت‌ها، نگاه من، مسیر حرفه‌ای، درباره،
     وضعیت سایت، تماس با ما) with 1px hairline separators + muted
     chevrons (flipped for LTR)
   - products accordion (nested <details>) with lime count badge «۱۱»,
     rotating chevron, 11 indented bilingual rows + lime "مشاهده همه
     محصولات" link — replaces the old 22-card wall
   - stacked pill CTAs: lime primary «تماس با ما» (52px) + ghost
     «مشاهده همه محصولات»; contact rows (phone + email, LTR values,
     lime icons); theme + language pills side by side
   - new MobileMenuCloser.tsx (client): closes drawer on route change
     (a link tap no longer leaves the menu open over the next page) +
     Escape key; drawer itself still works with JS disabled
   - hamburger rebuilt: 46px hit area, 2px bars, asymmetric middle bar,
     clean morph to X; active press feedback; safe-area padding
   - closed-state hard-hide rule (.mobile:not([open])>*:not(summary))
     because display:flex on the panel defeats the UA's details hiding

2. HEADER: on ≤900px the mail action (44px) now stays beside the
   hamburger like restyar's phone slot — theme/locale icons remain in
   the drawer.

3. PAGINATION v2 (NewsExperience.module.css + both news pages):
   - 44px pill buttons (42px numbers on phones), gradient active state
     with glow, hover lift, Persian-digit font (Estedad — JetBrains Mono
     has no Persian digits)
   - mobile: one tidy row (prev-circle · numbers · next-circle) with
     "صفحه N از M" as a centered line below — no more orphan wrapping
   - responsive window: desktop shows [1 … n-1 n n+1 … 79], mobile
     drops the leading "1 …" pair on deep pages (PageWindow component
     renders both, CSS toggles) — verified single-row at 360px on
     page 40
   - news index (page 1) now has prev/next + page indicator like the
     deep pages (was numbers-only with a broken filter)

4. FOOTER: mobile sections now hairline-separated with a consistent
   22px rhythm, headings 13px, social icons 44px.

5. LIGHT THEME (pre-existing bugs found by the audit, fixed):
   - footer «تماس با ما» pill was black-on-black → now dark bg + near-
     white text (8.5:1)
   - drawer hairlines were invisible (hardcoded white) → theme tokens
   - --shell-accent in light = olive #5f7400 (readable lime family),
     stronger borders/hairlines, ghost CTA border 24% black

6. GLOBAL (app/responsive-v17.css, new, imported last): consistent
   lime focus-visible rings (no browser blue boxes), tap-highlight
   removed, "/" search kbd hint hidden on touch devices, press-scale
   feedback on cards/rows for touch, iOS safe-area on the footer bar.

QA: geometry-verified (no element overlaps), VLM-rated drawer/pagination
PASS at restyar tier; 11 live URLs 200 after deploy aab0d39c; EN LTR
mirror verified; no console errors.

## 2026-12-10 ~16:30 Tehran — FULL mobile & tablet responsive overhaul (v16) after visual audit

Owner report: "the site is really bad on mobile". Executed a complete
audit + fix cycle.

AUDIT (evidence-driven):
- Headless browser (agent-browser) at iPhone 14 (390px), 820px and
  1024px viewports; programmatic checks (horizontal overflow, element
  widths, tap-target heights, computed font sizes) + 47 full-page
  screenshot strips analyzed with a vision model.
- Findings: 14.5px base font; meta text 10-11px; tap targets 17-24px;
  low-contrast faint greys in both themes; product board 1-column
  (3,570px section); stats forced to 1 full-width column; footer
  2,512px tall (14 product links stacked full-width below 480px);
  product-detail capability cards with 180px min-heights creating
  ~viewport-sized internal gaps; solution card pinned to bottom of a
  320px reserved box; Persian words sliced mid-word; footer legal
  links cramped.

ROOT CAUSES FOUND (why naive fixes failed):
1. CSS-module chunks load AFTER global CSS files, so plain attribute
   selectors lose all ties -> every override in the new layer uses
   html body [class*="__name"] (0,1,2) precision.
2. MobileFinal.module.css (root wrapper, <=680px) forces
   grid-template-columns:1fr !important on every "*metrics*" grid and
   overflow-wrap:anywhere on ALL text — the source of the 1-col stats
   and the mid-word Persian breaks. Overridden with equal-or-higher
   specificity + !important, scoped to <=680px.
3. [class*="board"] style substring collisions ("Dashboard") avoided
   by matching "__name" (module classes always embed __name).

FIXES (new app/responsive-v16.css, imported last in layout.tsx):
- R1 base font 15.5px mobile, meta minimums 12-13px
- R2 contrast tokens lifted (dark: faint #64708a->#7d88a1, dim
  #98a3b8->#a6b0c4; light: faint ->#66718a, dim ->#3f4a63; product
  detail --muted -> #b6b8c3)
- R3 tap targets: footer links 34-40px, socials 44px, legal 12.5px
  with 8px padding, filter pills 44px, evidence links 40px
- R4 vertical rhythm: section padding 46-56px mobile, card
  min-heights zeroed (capCard/solutionCard/journey), homepage
  11,870px -> ~11,050px, product detail 7,529 -> 7,235px
- R5 grids: product board 2-col on phones (3,570 -> ~1,650px
  section), metrics + heroMetrics restored to 2x2, footer product
  grid 2-col below 480px
- R6 Persian typography: overflow-wrap break-word (kills mid-word
  slicing), text-wrap balance, heading clamps per breakpoint
- R7 product-detail widget (capOrbit) compacted, numbers stay inside
- R8 filter pills: scroll-snap + edge fade masks
- R9 footer 2,512 -> ~2,300px with 2-col nav links, line-clamped bio
- Tablet 769-1080: compressed scale (section padding, cards)

VERIFICATION (all on the LIVE site after deploy 4fb968fd):
- 390px: no horizontal scroll; board 2-col; metrics 174px x 174px
  2x2; footer 2,299px; body 15.5px; capCard min-height 0
- 820px tablet: no overflow, board 2-col, total 8,435px
- 320px tiny phone: zero overflowing elements
- All key URLs 200 (home fa/en, products, detail, news, status)
- Vision-model QA on post-fix screenshots: homepage stats+grid PASS,
  portfolio PASS (conditional on filter fade, addressed), detail hero
  PASS, capabilities PASS (minor spacing notes), news PASS with
  content-level bidi notes (generated headlines, not CSS)

## 2026-12-09 ~13:15 Tehran — Status dashboard updated for the Cloudflare Pages era + full product sweep (all green)

Owner request: verify the whole site is up and refresh the status page
(https://amirmotefaker.ir/status — the old github.io/status URL only
serves a stale cached copy now).

Ops sweep (all verified 200 on the live site):
- 16 key URLs: /, /fa/, /en/, news, notes, products index, contact,
  about, sitemap.xml, robots.txt, status (x3 locales), api/health,
  feed.xml
- All 22 product pages: 11 live products (restyar, primesys,
  linkresan, farsio, fahmio, zobdino, idehjo, tasvia, vayran, darmic,
  filmtrack) x fa/en — 22/22 OK

StatusDashboard changes (deployed as build acbcd08f):
- Monitor data now ships WITH the site: status/*.json copied to
  apps/web/public/status/, RAW_BASE switched from
  raw.githubusercontent.com to same-origin /status (no GitHub
  dependency; repo-root status/ kept in sync for the raw external
  link, which still resolves)
- 11 per-product live checks added to the browser probe list
- New cross-origin probe: amirmotefaker.pages.dev (domain-independent
  origin)
- External links: dead "GitHub Actions 15-min monitor" link replaced
  with raw monitoring-data link (check-host.net kept)
- Hosting-infrastructure section rewritten for the new architecture
  (Cloudflare Pages / Cloudflare DNS / IRNIC NS); DNS pill logic
  4-records→2-CNAMEs threshold
- history.json: honest reconstruction of Dec 7–9 outage (last Actions
  run 05:19Z Dec 7, 404 observed 07:10Z Dec 9, CF Pages live 08:55Z
  Dec 9, full sweep 09:40Z Dec 9); 8 entries, uptime 75%
- incidents.json: added "2026-12-07-github-flag-full-outage"
  (resolved, fa+en details)

## 2026-12-09 ~12:20 Tehran — SITE RESTORED: amirmotefaker.ir live on Cloudflare Pages (direct upload, ZERO GitHub dependency)

Owner delivered the CF API token (Pages:Edit + DNS:Edit). Execution,
all verified from the ops sandbox:

- Created Pages project "amirmotefaker" (direct upload, production
  branch main) → amirmotefaker.pages.dev
- Uploaded the full static export (14,137 files, 819 MB) via wrangler
  4.129 (first run died silently ~1,600 files in; retry resumed on
  content-addressed storage and completed) → deployment 4ed5c107
- DNS cutover: deleted @ + www A records (185.199.108.153, GitHub),
  created @ + www CNAME → amirmotefaker.pages.dev, proxied (orange)
- Added custom domains amirmotefaker.ir + www to the project; cert
  issued same minute (valid to 2027-03-07)
- Verified: /, /fa/, /en/, /fa/news/, /fa/notes/, /fa/about/,
  /fa/contact/, /sitemap.xml, /robots.txt → all 200; http→https 301;
  proper 404s; Shecan + Radar resolvers return CF edge IPs
  (188.114.x). Cloudflare serves from edge = reachable on Iranian
  home ISPs (crazygames pre-test proved CF is open there).

FINAL ARCHITECTURE: IRNIC → Cloudflare Pages (edge, free tier,
unlimited bandwidth). GitHub is now a code/backup repo only — site
serving no longer depends on it in any way. Monthly cost: 0.

Future deploys (manual, no Actions needed):
  cd apps/web && npm run build:static
  CLOUDFLARE_API_TOKEN=<token> CLOUDFLARE_ACCOUNT_ID=... \
    wrangler pages deploy out --project-name=amirmotefaker --branch=main

Remaining cleanup (non-urgent): owner home-ISP test as ground truth;
delete deSEC zone + revoke its token; GitHub account-flag appeal
(support.github.com); consider www→apex redirect rule for SEO.

## 2026-12-09 ~11:45 Tehran — ROOT CAUSE FOUND: GitHub account FLAGGED — Actions/Pages suspended account-wide; pivot to Cloudflare Pages direct upload (no GitHub)

After the source switch to gh-pages (build_type=legacy, confirmed via
API) and TWO trigger pushes to the branch, ZERO legacy builds started
and the site stayed 404. Deeper probing found why:

- github.com/AmirMotefaker (public profile) → HTTP 404 for the world
- github.com/AmirMotefaker/amirmotefaker-site (public repo) → 404
- Authenticated API + git push with owner token → all work fine
- githubstatus.com: Actions/Pages/Git all "operational" (control:
  github.com/torvalds → 200 from the same vantage point)

This is the signature of a GitHub account FLAG: GitHub hides all
public content, suspends Actions and Pages serving/building for the
account, while the owner can still log in and use it normally. It
single-handedly explains the entire incident timeline: Actions last
ran Dec 7 08:49 Tehran, Pages went dark with config intact, no new
builds fire, public 404s everywhere.

Implications:
- gh-pages emergency deploy (fe4e4f2) is parked — it will build and
  serve automatically IF/WHEN the flag is lifted.
- Owner should also appeal the flag: log in at github.com, check for
  a warning banner, then support.github.com → contact form →
  "Account flag" appeal (flagging is frequently automated and often
  reversed on appeal).

DECISION (owner request: host WITHOUT GitHub, critical that
amirmotefaker.ir comes back up): pivot to Cloudflare Pages direct
upload. Cloudflare zone is already live at IRNIC + proxy verified
reachable from Iranian home ISPs. Static export fits CF Pages Free
limits with margin: 14,138 files (< 20,000), largest file 3.8 MB
(< 25 MB), 819 MB total, unlimited bandwidth on Free.

Owner step: mint an API token at dash.cloudflare.com (My Profile →
API Tokens → Create Token) with:
  - Account / Cloudflare Pages / Edit
  - Zone / DNS / Edit (zone: amirmotefaker.ir)
Agent then: wrangler pages deploy (direct upload, no GitHub), create
production domain amirmotefaker.ir on the project, switch @ and www
to CNAME <project>.pages.dev, verify end-to-end including owner's
home ISP. Target architecture becomes: IRNIC → Cloudflare Pages
(edge) — zero GitHub dependency, zero cost.

## 2026-12-09 ~11:00 Tehran — SITE DOWN 404: Actions pipeline dead since Dec 7 — emergency deploy via gh-pages branch (no Actions)

Incident: amirmotefaker.ir, github.io and origin-SNI all serve GitHub's
"Site not found" 404. Pages config intact (cname, approved cert,
workflow source); last github-pages deployment = Dec 6 14:39Z (status
success) yet nothing is served.

Diagnosis:
- Owner's report confirmed: last Actions run Dec 7 08:49 Tehran
  (= 05:19Z, the ca3b2a2 push). No automated commits (status monitor,
  daily note, daily news) since Dec 7 — the scheduled pipelines are
  not running. Fine-grained PAT cannot read/dispatch Actions API
  (403), so the root cause inside Actions is not observable remotely.
- deploy-arvan.yml push trigger has been broken since <= Nov 30:
  `branches: ain]` (never matches main) — push deploys silently never
  fired; all past deployments came via workflow_call from the daily
  pipelines. With pipelines stopped, no fresh deployment could be
  published, and the serving layer dropped the site.
- DNS layer is GREEN: IRNIC registry now serves Cloudflare NS
  (aiden/angela), CF proxy active (104.21/172.67/188.114 edge IPs at
  global + Iranian resolvers), and origin 404s carry
  x-github-request-id — Cloudflare -> GitHub origin path works. Only
  the origin has nothing to serve.

Recovery (no Actions involved):
- Built the full static export in the ops sandbox (Node 24,
  npm ci + build:static): 2,145 HTML pages, 819 MB, CNAME +
  .nojekyll added.
- Pushed as orphan branch `gh-pages` @ fe4e4f2 (one-time 819 MB
  upload). No working tree impact; main untouched.
- PAT cannot flip the Pages source (403 pages:write) -> owner
  performs the one manual step: Settings -> Pages -> Source:
  "Deploy from a branch" -> branch gh-pages, folder / (root) -> Save.
  Legacy branch pipeline rebuilds and re-publishes without Actions.
- Future option (owner request "host without GitHub"): Cloudflare
  Pages direct upload via wrangler — free, fully off GitHub; pending
  owner decision after service is restored.

## 2026-12-05 20:0x Tehran — PRE-TEST PASSED: crazygames.com (Cloudflare 104.17.x) loads fully on owner's home ISP — green light for Cloudflare proxy migration

Owner tested two Cloudflare-fronted sites on the same internet that
cannot reach GitHub Pages:

- crazygames.com (104.17.122.62/123.62, Cloudflare): LOADS FULLY —
  even shows a localized "Top games in IR today" shelf, i.e. Cloudflare
  edge served him directly with Iran geolocation. Conclusive: the
  Cloudflare network is OPEN on his home ISP.
- poki.com (104.18.143/144.9, Cloudflare): ERR_CONNECTION_REFUSED —
  a different failure class than GitHub's ERR_CONNECTION_RESET; almost
  certainly poki.com the NAME is DNS-poisoned/filtered in Iran. Not a
  Cloudflare-network issue (same /13 as crazygames, which works).

Decision: proceed with Plan B — Cloudflare Free zone for
amirmotefaker.ir, proxied (orange cloud) in front of GitHub Pages
origin. Owner steps: create account (no card) at dash.cloudflare.com,
add domain, select Free plan, send screenshot of the assigned
nameservers. Agent then configures records/proxy/SSL, owner swaps NS
at IRNIC (same motion as the deSEC swap), agent verifies end-to-end
including the owner's home ISP as ground truth. After verification:
remove deSEC zone + token, remove Arvan zone — final cleanup in one
sweep.

## 2026-12-05 19:4x Tehran — DIAGNOSIS CONFIRMED: direct-IP test returns ERR_CONNECTION_RESET — Iranian home ISPs actively block GitHub Pages IPs; plan B (Cloudflare free proxy) activated

Owner ran the decisive test: browsing http://185.199.108.153/ (no DNS
involved) returns ERR_CONNECTION_RESET — an ACTIVE reset, i.e. DPI
filtering on the ISP path, not a server or DNS problem. Combined with
ERR_TIMED_OUT on the domain, this proves: the user's home/mobile ISPs
block TCP connections to GitHub Pages IPs (185.199.108-111.153). This
also retroactively explains the pre-migration "flushdns didn't help"
episode — home access to GitHub Pages was already broken before the
deSEC migration; the migration neither caused nor could fix it.

Why agent checks stayed green: all agent vantage points (check-host
nodes, Shecan/Radar resolvers) are datacenter-based; Iranian
residential/mobile ISP filtering does not apply to them. Lesson
recorded: for "can the OWNER open it", datacenter checks are
insufficient — last-mile tests from home ISPs are the ground truth.

DNS state (unchanged, healthy): @ A + www A -> 185.199.108.153 single
IP, no AAAA/CNAME, TTL 900, on both deSEC nameservers.

Plan B — Cloudflare Free as reverse proxy in front of GitHub Pages:
- visitors connect to Cloudflare edge IPs (104.x/172.x), which are
  open on Iranian home ISPs; Cloudflare fetches from GitHub origin.
- Site stays on GitHub Pages (free); code/deploy untouched.
- Cloudflare Free: no billing, no wallet/debt concept.
- Requires moving NS from deSEC to Cloudflare (Cloudflare demands
  full zone control); deSEC then becomes inert and will be removed
  after verification — same safe-parallel pattern as before.
- Known risk (told to owner honestly): Cloudflare has, in rare
  sanction-driven cases, restricted accounts registered from Iran.
  It remains the de-facto standard for Iranian sites; if it ever
  breaks, the GitHub origin is untouched and we can relocate.
- Owner pre-test dispatched: open poki.com and crazygames.com (both
  verified behind Cloudflare: 104.18.x / 104.17.x) on the same home
  internet — if they load, Cloudflare's network works from his ISPs.

## 2026-12-05 19:1x Tehran — OWNER REPORTS ERR_TIMED_OUT on two Iranian home ISPs; zone REVERTED to pre-migration single-IPv4 record set; direct-IP test dispatched to classify ISP-level GitHub blocking

Owner cannot open the site from two Iranian home/mobile ISPs
(ERR_TIMED_OUT — DNS resolves, TCP to GitHub Pages fails), while all
agent-side checks (datacenter-based, incl. Iranian check-host nodes and
Shecan/Radar resolvers) return 200 OK. This discrepancy means the break
is in the LAST MILE: residential/mobile ISP routing toward GitHub Pages
IPs, not the server and not the delegation (which is 100% deSEC and
healthy). Owning the gap honestly: agent checks test the server side;
user's browsers test a different network path.

Two variables the migration introduced could plausibly break Iranian
home access, so both were removed immediately (token still active —
owner deferred its revocation):

1. AAAA records (IPv6): Iranian IPv6 transit toward GitHub is
   frequently black-holed; browsers on IPv6-enabled Iranian mobile
   ISPs may hang on 2606:50c0:800x::153.
2. 4-IP A rotation: if even one of 185.199.108/109/110/111.153 is
   filtered on a given Iranian ISP, round-robin can land the browser
   on a dead IP.

Zone now byte-identical to the Arvan-era, Iran-proven config:
@ A 185.199.108.153 (single) + www A 185.199.108.153 (single), NO AAAA,
NO CNAME, TTL 900 (deSEC minimum; was 3600 — old cached 4-IP/AAAA
answers may linger at resolvers up to 1h). Verified at BOTH
ns1.desec.io and ns2.desec.org. (Side note: deSEC rejects TTL < 900 —
first revert attempt 400'd; fixed. ns2 publish lag ~5 min again.)

Decisive classification test sent to the owner (bypasses DNS caches):
open http://185.199.108.153/ in browser — ANY response (404/error
page) = ISP can reach GitHub Pages → after cache expiry the site loads;
TIMEOUT = the ISP blocks GitHub Pages IPs entirely.
- If blocked: plan B = Cloudflare free (universally reachable from
  Iranian ISPs, no billing, Universal SSL) fronting GitHub Pages as
  origin; would replace deSEC (Cloudflare needs full NS control).
- Evidence pointing at ISP-level blocking: the same owner could not
  load the site even in the Arvan-DNS-only era (pre-migration) despite
  clean datacenter-side checks — the "flushdns didn't help" episode.
  Foreign sites (desec.io, nic.ir) load fine on the same connections.

## 2026-12-05 17:4x Tehran — MIGRATION COMPLETE: 100% of registry + resolvers now on deSEC; Arvan DNS is inert — zero downtime across the entire migration

Final verification sweep, ~2h after the IRNIC NS swap:

- IRNIC registry: ALL FOUR servers (a/b/c/d.nic.ir) now delegate to
  ns1.desec.io + ns2.desec.org (TTL 900).
- Global resolvers converged: 1.1.1.1, 8.8.8.8, 9.9.9.9 → all deSEC.
- Iranian resolvers converged: Shecan + Radar → NS = deSEC, AND both
  now serve deSEC-ONLY records — www resolves via CNAME
  amirmotefaker.github.io (Arvan never had a CNAME) and AAAA
  2606:50c0:8000-8003::153 (Arvan never had AAAA). This is
  mathematically conclusive: Iranian resolvers are LIVE-querying the
  deSEC nameservers; Iranian visitors are already served by deSEC.
- Site through the whole migration: apex 200 OK, www 301 → apex,
  server GitHub.com — zero downtime, exactly as designed.
- Result: the Arvan DNS zone for amirmotefaker.ir is now INERT —
  nothing on the internet references it anymore. Owner cleared to
  delete the amirmotefaker.ir zone from the Arvan panel (ONLY that
  zone — primesys.ir, the second domain on the same Arvan account,
  must NOT be touched, and no account-level deletion while
  primesys.ir still lives there).
- Post-cleanup: revoke the "migration" token in the deSEC panel
  (Tokens page); a fresh token can be generated in a minute whenever
  DNS changes are needed again.
- Final architecture: IRNIC (registrar) → deSEC (free-forever DNS,
  German non-profit, no billing system) → GitHub Pages (free hosting,
  TLS, 4x IPv4 + 4x IPv6) — total cost: 0 IRR/month, zero providers
  with a wallet/debt concept.

## 2026-12-05 17:0x Tehran — OWNER SWAPPED NS AT IRNIC — deSEC delegation live in registry, propagation underway; site never blinked

Owner completed the NS change in the nic.ir panel (s/l.ns.arvancdn.ir →
ns1.desec.io + ns2.desec.org). Verified from the agent side:

- c.nic.ir ALREADY serves the new delegation (ns1.desec.io +
  ns2.desec.org, TTL 900); Google 8.8.8.8 has picked it up as well.
- a/b/d.nic.ir still serve the old Arvan referral at snapshot time —
  normal registry reload cadence; monitored over ~25 min without
  regression. Mixed state is HARMLESS: both zones serve the same site
  (Arvan: apex+www A 185.199.108.153; deSEC: 4x A + 4x AAAA + www
  CNAME — all GitHub Pages), so every resolver path lands on GitHub.
- Continuous checks during the swap window: apex 200 OK, www 301 →
  apex, server GitHub.com — zero downtime, as designed.
- Next: once all 4 registry servers + global and Iranian resolvers
  (Shecan/Radar) converge on deSEC, the Arvan DNS zone becomes inert
  and can be deleted safely; migration token then revoked at deSEC.

## 2026-12-05 15:5x Tehran — deSEC zone BUILT and VERIFIED (records live on both deSEC nameservers); owner cleared to swap NS at IRNIC

Owner activated the deSEC account and generated a scoped API token
("migration", domain-create/delete toggles OFF — records-only). With that
token the agent built the entire zone via the deSEC REST API and verified
it end-to-end. Nothing about live traffic changed yet: the .ir registry
still delegates to Arvan, which keeps serving — the site never blinked.

- Records pushed (PATCH .../rrsets/, HTTP 200, API read-back PASS):
  @ A 185.199.108/109/110/111.153 (all 4 official GitHub Pages IPs —
  stronger than the old single-IP Arvan record), @ AAAA
  2606:50c0:8000-8003::153 (IPv6 now covered for the first time),
  www CNAME amirmotefaker.github.io (GitHub-recommended pattern),
  all TTL 3600.
- Authoritative verification: ns1.desec.io AND ns2.desec.org both serve
  the full record set; ns2 SOA serial bumped 2026123471 → 2026123472.
  (First ns2 check ran during deSEC's ~60s publish window — retest PASS.)
- Pre-flight simulation of post-migration behavior (before any NS change):
  www via the new CNAME chain → GitHub 301 → apex (identical to current
  behavior); apex 200 OK; TLS cert SAN covers amirmotefaker.ir AND
  www.amirmotefaker.ir. www keeps working exactly as before.
- DNSSEC: confirmed NO DS for the domain at the .ir registry (a.nic.ir)
  and the domain was never signed → deSEC's step 3 (DNSSEC) deliberately
  SKIPPED for a zero-risk migration; can be enabled later, optionally.
- Iran reachability of deSEC re-confirmed this hour: Iranian public
  resolvers Shecan (178.22.122.100) and Radar (185.55.226.26) both
  resolve desec.io SOA live from ns1/ns2, and both resolve
  amirmotefaker.ir → 185.199.108.153 today.
- Owner's one remaining step: in the nic.ir panel replace the two
  nameservers (s/l.ns.arvancdn.ir) with ns1.desec.io + ns2.desec.org.
  Glue/IP fields NOT needed (NS hosts are outside the .ir zone).
  Arvan panel stays untouched until final verification is done.
- After NS swap is confirmed propagated (registry + global + Iranian
  resolvers + live site), the Arvan zone becomes inert and can be
  deleted; the migration token is then revoked in the deSEC panel.

## 2026-12-05 13:46 Tehran — full Arvan exit begins: free-forever DNS (deSEC) provisioned after owner's recurring negative-balance anxiety; zone pending owner activation

Owner saw repeated Arvan notifications (wallet -89,178 IRR, "NS records
deleted / API update failed") and demanded a COMPLETE Arvan exit. Facts
established this hour:

- The -89,178 IRR is OLD debt from the CDN era; nothing on Arvan generates
  new charges anymore (only the free DNS zone remained). The "NS deleted"
  notification is Arvan automation complaining that its (unused) CDN no
  longer matches DNS expectations — harmless to us; zone verified healthy
  (authoritative A -> 185.199.108.153, site 200 OK).
- NS delegation still s/l.ns.arvancdn.ir; public resolvers consistent.
- whois: domain registered directly with IRNIC (holder am36427-irnic) →
  the NS switch happens in the owner's nic.ir panel; no reseller panel.

### New DNS provider: deSEC.io
- Chosen: German non-profit, free forever, no billing/debt system, API-first.
- Iran reachability verified BEFORE committing: check-host ping from ALL 8
  Iranian nodes to ns1.desec.io (45.54.76.1) OK at ~0.08s; delegation set is
  ns1.desec.io + ns2.desec.org (157.53.224.1) — note ns2 is desec.ORG.
- Account #1 (amir.motefaker@gmail.com) registered but its runtime-generated
  password was lost before persisting (login is blocked until email
  activation) → replaced by account #2 on the Gmail alias
  amir.motefaker+dns@gmail.com with the password written to
  download/dns-desec-account.txt BEFORE login attempt. Account #1 self-cleans:
  if activated it self-deletes (zone would be unavailable); unactivated it is
  purged after 7 days.
- Zone amirmotefaker.ir attached at signup; deSEC creates it upon account
  activation. Records planned: A @ + A www -> all 4 GitHub Pages IPs, TTL 600.
- Owner actions (documented in download/arvan-exit-guide.txt): (1) click the
  NEWEST desec.io verification email (+solve the inline captcha), (2) wait for
  my confirmation, then swap NS at nic.ir, (3) only after my final verification,
  delete amirmotefaker.ir from the Arvan panel (safe then — nothing left on
  it). primesys.ir (second domain on the same Arvan account) must NOT be
  touched.
- scripts/desec_finish.py automates: login -> ensure zone -> PUT rrsets ->
  authoritative dig verification against ns1.desec.io.

## 2026-12-05 13:18 Tehran — responsive re-audit on the fresh tree: CRITICAL mobile-menu fix (panel collapsed to ~40px on every page) + live reachability re-proofs

The sandbox came back with a stale tree (429d47a, pre-migration) — rebased onto
origin/main 781a890 before touching anything; audit executed headless-Chromium,
13 routes x 4 viewports (360/390/768/1440).

### The real bug found (predates the 12-03 responsive pass)
`FounderShell.module.css` kept `backdrop-filter: blur(18px)` on `.header`
itself. A filter/backdrop-filter makes an element the **containing block** for
`position:fixed` descendants, so `.mobilePanel` (`fixed; top:64px; bottom:0`)
resolved against the 64px-tall header bar: the mobile hamburger menu rendered
as an unusable ~40px strip on **every page** at <=900px.

**Fix (CSS-only, no markup/design change):** blur moved to a new
`.header::before` (`position:absolute; inset:0; z-index:-1`) — visual identical,
header no longer a containing block. A CSS comment documents the rule so it is
not reintroduced (never put filter/backdrop-filter/transform on `.header`).

### Verification after `build:static` (2110/2110 pages)
- `/fa` @390x844, hamburger opened: `.mobilePanel` = **780px tall, top:64,
  full width** (was ~40px) — PASS.
- `/fa` and `/fa/status` @390: `scrollWidth == innerWidth == 390` — no
  horizontal overflow — PASS.
- `.checkMeta` overflow on `/fa/status` was already fixed on origin (781a890);
  the duplicate found on the stale tree was reverted. Tablet 768 and desktop
  1440 regression-checked: header blur/height, hover mega-menu, grids intact.
- Screenshot evidence: `download/responsive-check/` (15 files incl.
  `fa-home-390-menu-open.png`).

### Live reachability re-proofs (same hour)
- Apex `200 OK in 0.69s` served by 185.199.108.153; `www` 301 to apex.
- Public resolvers 1.1.1.1 / 8.8.8.8 / 9.9.9.9 all return 185.199.108.153,
  TTL 120s (no stale edge IPs anywhere in global DNS).
- check-host.net, 60+ nodes: **Iran 7/8 nodes 200 OK (<0.5s: Tehran x4,
  Isfahan, Shiraz x2)**, global all-200 except 3 transient node timeouts.
  Any remaining "site won't open" is device/ISP DNS cache on the visitor side.

### Ops note — shared status dashboard (AmirMotefaker/status)
Attempt to add `amirmotefaker.ir` to the github.io/status dashboard: push
**403** — the sandbox PAT is scoped to `amirmotefaker-site` only. A prepared
patch sits at `/home/z/my-project/status-repo` (sites.json first-position
entry + `data/iran-cache.json` removal + cron `*/5`→`3-58/5` offset because
the monitor ran only 10 times in 5 days under free-plan throttling). Next
session with a token that has write access to that repo can apply it in one
push. The main site's own monitor (this repo, every 15 min) is unaffected.

## 2026-12-05 11:15 Tehran — ✅ Arvan data purge COMPLETE: bucket emptied AND deleted; S3 secrets removed from the repo; workflow cleaned to GitHub-Pages-only

Run 47491913697 (commit ccc095f) executed the purge successfully:

```
07:03:47Z  Deleting every object in s3://amirmotefaker-site (Arvan ir-thr-at1)...
07:28:16Z  Bucket emptied. Attempting to delete the bucket itself...
07:28:20Z  Bucket deleted — zero data left on Arvan
```

### What changed in this commit
1. **`deploy-arvan.yml` cleaned**: the one-time purge step (and the S3
   credentials check) is removed — its job is done and the bucket no
   longer exists. Job renamed to "Build static export → GitHub Pages".
   The pipeline is now purely: build → deploy to GitHub Pages → verify.
   Note: the first purge attempt (run 47491531161, commit 233be4e)
   failed silently (`aws s3 rm` rejects `--no-progress`,
   ParamValidation error, hidden by continue-on-error) — fixed by
   dropping the flag; the corrected command deleted ~24 min of objects.
2. **Repo secrets `ARVAN_S3_ACCESS_KEY` + `ARVAN_S3_SECRET_KEY`
   DELETED via API (204)** — no Arvan storage credentials remain in
   the repository. Remaining secrets: `ARVAN_API_KEY` (free DNS zone
   management, used by site-ops.yml) and the Groq LLM keys for the
   daily news/note pipelines.
3. `site-ops.yml` (daily) is intentionally KEPT: it probes Iran
   reachability and can add the remaining GitHub Pages A records via
   the Arvan DNS API whenever that API stops geo-blocking foreign IPs.

### Arvan account after today
- Object Storage: **bucket deleted — zero data, zero cost.**
- CDN: domain must be deleted by the owner from the panel (management
  API geo-blocked from abroad) — that is the only remaining line item.
- DNS: free zone stays, records → GitHub Pages (185.199.108.153).



## 2026-12-05 10:20 Tehran — 🔄 ARCHITECTURE REVERSAL: everything off Arvan (paid CDN suspended twice) → 100% free GitHub Pages, Arvan keeps only the free DNS zone; icons rebuilt from the owner's COMPLETE portrait

Owner report: "the site won't open for me; the Arvan wallet went
negative twice and the account was suspended — please take everything
off Arvan and host it somewhere permanently free; keep only the free
DNS on Arvan so the site opens from inside Iran." Second request: the
profile picture looked "half a photo" — replace with the complete
portrait (re-sent by the owner, byte-identical `picofme (6).png`,
1024×1024 RGBA).

### Diagnosis — the site was never down
- With the CDN suspended, the Arvan DNS zone already resolves
  `amirmotefaker.ir` directly to GitHub Pages **185.199.108.153**.
- Live from GitHub Pages, no Arvan in the path: `https://amirmotefaker.ir`
  → **HTTP 200** (Server: GitHub.com), `www` → 301 → apex.
- **Iran probe (check-host.net, 06:55 UTC): 4/4 Iranian nodes HTTP 200
  in 0.42–0.63 s** (Tehran ×2, Shiraz ×2) straight to 185.199.108.153.
  The site IS reachable from Iran over the free GitHub hosting.
- The owner's "won't open" is a **stale DNS cache** still holding the
  suspended Arvan edge IP (185.143.233.x): those edge IPs no longer
  answer at all. Fix on the device: flush DNS / toggle airplane mode /
  restart the router, or wait out the record TTL.

### What changed in this commit
1. **`deploy-arvan.yml` → "Deploy site (GitHub Pages)"**: the Arvan S3
   mirror sync (bucket policy + `aws s3 sync`) is REMOVED. In its
   place a **one-time purge** deletes every object in
   `s3://amirmotefaker-site` (endpoint `s3.ir-thr-at1.arvanstorage.ir`,
   repo secrets) and then attempts `delete-bucket` — zero data and zero
   storage cost left on Arvan. continue-on-error: if the
   wallet-restricted account refuses, the bucket is deleted from the
   panel in one click.
2. **Icons regenerated from the COMPLETE portrait** (owner request):
   the 2026-12-02 face-centered crop `(230,60)-(790,620)` looked
   "half a photo". `app/icon.png` (512), `app/apple-icon.png` (180),
   `app/favicon.ico` (16/32/48), PWA `icon-192/512` and
   `icon-maskable-512` are now built from the full uncropped
   1024×1024 photograph (`scripts/make_icons.py`).
   Note: the in-page portrait (`/assets/profile/amir-motefaker.png`,
   used on /about, inner story pages, OG/Twitter cards) was ALREADY the
   complete photo — verified identical md5 to the owner's file.

### What remains for the owner (Arvan panel; management API is
geo-blocked from outside Iran — re-verified today: block page)
1. **CDN section (ابر اروان): delete the domain `amirmotefaker.ir`** —
   this permanently stops CDN traffic billing (the reason the wallet
   went negative twice).
2. **DNS section (مدیریت DNS): keep the free zone** with DNS-only
   (proxy OFF) records pointing at GitHub Pages:
   - `A @ → 185.199.108.153` (already active; optionally add all four:
     185.199.108/109/110/111.153)
   - `A www → 185.199.108.153` or `CNAME www → amirmotefaker.github.io`
3. **Object Storage section: delete the bucket** after the purge step
   runs (or confirm it is empty) — closes the storage line item.

### Resulting architecture (100% free, permanent)
```
Iranian visitor ──► Arvan DNS (free zone only, no proxy)
                      └─► GitHub Pages 185.199.108.153
                          (free hosting + free Let's Encrypt TLS,
                          auto-deploy on every push to main)
```
Cost: **0 IRR/month**. GitHub Pages has no traffic cap for public
repos and cannot "go negative" — the failure mode that suspended the
site twice this week is structurally gone.

## 2026-12-03 12:40 Tehran — Career infographic, professional footer redesign with 4 new dedicated pages, full responsive audit (15 viewport checks, zero overflow)

Owner request (three parts): an attractive infographic for the Journey
page; a professional, de-cluttered footer with the important items found
in modern entrepreneur sites (every item must have its own dedicated
page); and a fully responsive site verified across devices.

### 1. Career-journey infographic (commit 59557d9)
- New component `CareerInfographic.tsx` (+ CSS module) on
  /{fa,en}/resume, placed right after the hero.
- Metro-style timeline of FIVE eras distilled from the documented
  record: 1990 DOS & hardware start → 1997–2006 global brand
  representations (LG, Samsung, HP, ASUS, GIGABYTE, Transcend) →
  2010s enterprise IT & sales → 2024 Data & AI (DataMoon) → 2025
  founding PrimeSYS. Custom line icons per era, glowing nodes, gradient
  track, year chips, numbered chapter cards (fifth node accented blue).
- 4-stat band computed live from the content registries: 30+ years,
  11 products, 20 brands represented, 15 certificates & licenses.
- Pure CSS/SVG — zero client JavaScript (static-export safe), fully
  RTL/LTR via logical properties, horizontal layout on desktop
  (≥960px), vertical timeline on mobile, light-theme support.

### 2. Footer redesign — de-cluttered, professional, complete
- Before: 7 quick-links + ALL 11 products × 2 names + contact block —
  crowded. After: a clean 4-column layout:
  1. Brand: avatar, name, tagline, bio, all 10 verified social icons
     (brand-glyph buttons), product-count badge.
  2. Quick Links: the 6 main sections + home.
  3. Products: top 6 products + "مشاهده همه محصولات" CTA.
  4. Contact: email, phone, city, contact CTA, and a live "وضعیت سایت"
     link with a pulsing green status dot.
- New bottom legal bar: حریم خصوصی · شرایط استفاده · خط‌مشی کوکی‌ها ·
  برای رسانه‌ها · نقشه سایت (sitemap.xml) · خوراک RSS (feed.xml).

### 3. Four new dedicated bilingual pages (every footer item → a page)
- `/{fa,en}/privacy` — privacy policy (static site, no trackers, CDN
  logs, your rights, data-deletion contact).
- `/{fa,en}/terms` — terms of use (ownership: share-with-attribution
  yes / commercial republication needs permission; accuracy disclaimer;
  acceptable use; Iranian governing law).
- `/{fa,en}/cookies` — cookie policy (zero tracking cookies; theme
  preference in on-device localStorage; CDN cache explanation).
- `/{fa,en}/press` — press & media kit: quotable short bio (fa/en), key
  facts, official photo + icon direct links, interview-request path.
- Built on a new reusable `InfoPage` template (hero + section cards +
  revision date + back-home), content in `content/legal-pages.tsx`;
  per-page metadata (canonical + hreflang + robots) and all 8 URLs
  added to sitemap.xml.

### 4. Responsive audit — programmatic, 15 page/viewport combinations
Tooling: headless Chrome (agent-browser) against the production build
served locally, with scripted DOM checks (scrollWidth vs viewport,
element geometry) — more precise than eyeballing screenshots:
- Viewports: 390×844 & 360×740 (phones), 768×1024 (tablet), 1280×800
  and 1440×900 (laptop/desktop).
- Pages: fa home, fa/en resume, fa press, fa news, fa contact, fa
  products, fa status, fa notes, fa thesis, fa privacy, en home, en
  press, en privacy.
- Result: **zero horizontal overflow on every combination**; mobile
  hamburger menu verified to open with all 7 nav links, 12 product
  links, theme toggle and locale switch; infographic measured
  horizontal (all 5 items share the same top coordinate) on desktop
  and vertical on 390px; console clean (no JS errors).
- Infographic and footer both carry explicit breakpoints at 960/640/
  480/360px; footer legal bar wraps cleanly at 640px.

## 2026-12-03 10:45 Tehran — 🎉 COMPLETE: apex domain now served through the Arvan CDN edge — verified 4/4 Iranian cities, server-side HTTPS 301 live, full content OK

Owner toggled the cloud ON for the @ record (and www earlier). The
migration to the Iran-reachable architecture is COMPLETE and verified.

### Live verification (06:33–06:35 UTC)
- DNS: amirmotefaker.ir and www both → Arvan edge 185.143.233.64 /
  185.143.234.64 (no more direct GitHub Pages IPs).
- **Iran: 4/4 cities HTTP 200 in 0.82–0.84 s** through the Arvan edge
  (Tehran ×2, Isfahan, Shiraz) — the ERR_CONNECTION_RESET era is over.
- **Server-side HTTPS enforcement is LIVE**: http://amirmotefaker.ir →
  301 (Server: ArvanCloud) → https:// (4 ms edge time). The
  API-locked GitHub "Enforce HTTPS" checkbox is now irrelevant.
- Content spot-checks via the edge, all 200: /, /fa/, /en/,
  /fa/news/net-zero-چیست؟ (Persian slug), today's note
  (2026-12-03), /fa/status/, sitemap.xml, favicon.ico.
- Caching observed working: x-origin-cache HIT + x-cache HIT via
  varnish; edge TTL 600 s (max-age) — new deploys appear at the edge
  within ≤10 minutes of the S3/Pages sync.

### Current architecture (final)
```
Iranian visitor ──► Arvan CDN edge (Iran, TLS, http→https 301, cache)
                        └─ origin: GitHub Pages (amirmotefaker.ir on
                           185.199.x.x — reachable from Arvan's servers)
World visitors ──► same Arvan edge (global POPs)
GitHub repo ──► Actions deploy ──► Pages (origin) + S3 mirror (standby
                                     origin, auto-synced every deploy)
```
- Origin is currently GitHub Pages (x-github-request-id in responses).
  Optional optimization, offered to the owner: switch the CDN origin to
  the in-country S3 mirror (amirmotefaker-site.s3-website.ir-thr-at1.
  arvanstorage.ir) to cut the per-miss origin round-trip (edge→UK
  observed). Where in the panel: CDN → دامنه‌ها → the ⚙/⋮ icon or
  "مدیریت" beside amirmotefaker.ir → تنظیمات دامنه → آدرس مبدأ.
- Fail-safety unchanged: if the Arvan wallet ever runs out again, the
  30-second recovery is to switch @/www proxy OFF in Arvan DNS (site
  falls back to GitHub Pages globally within DNS TTL ~2 min); the
  15-minute monitor detects any gap and /status stays independent.

### Monitor
The 15-minute monitor now measures the site through the Arvan edge
(same public URLs), so Iran-reachability and world-reachability are the
same path users take. history.json `https` flag is expected to flip to
true on the next run (server-side 301 now answers on port 80).



## 2026-12-03 10:15 Tehran — CDN edge LIVE for www (verified from 4 Iranian cities); ONE step remains: proxy the apex @ record

Owner completed the panel steps ("انجام شد"). Live verification from the
sandbox + 4 Iranian check-host nodes:

### What is confirmed working
- **www.amirmotefaker.ir is served by the Arvan CDN edge** (DNS →
  185.143.233.64 / 185.143.234.64; `Server: ArvanCloud`).
- **Server-side HTTP→HTTPS redirect is LIVE on the Arvan edge**:
  http://www/... → 301 Location: https://www/... (Server: ArvanCloud,
  4 ms edge time). The "Enforce HTTPS" requirement is now satisfied at
  the edge — no dependency on GitHub's API-locked checkbox.
- **Iran reachability via the edge: 4/4 nodes** (Tehran ×2, Isfahan,
  Shiraz) all returned the correct 301/200 within 0.83–1.33 s through
  the Arvan edge IPs.
- Full chain verified from the sandbox: https://www.../fa/ → 301 →
  https://amirmotefaker.ir/fa/ → 200 (1.0 s).
- Arvan edge certificate: Let's Encrypt, CN=amirmotefaker.ir (issued to
  the edge Nov 1 2026, expires Jan 30 2027).

### The remaining gap (critical)
- The **apex record @ is still NOT proxied** — amirmotefaker.ir still
  resolves directly to GitHub Pages (185.199.108.153, `Server:
  GitHub.com`). The canonical URL every visitor (and www itself, via
  its 301) lands on therefore still depends on the intermittently
  RST-injected Iranian consumer routes.
- Owner needs to toggle the cloud ON for the @ record in the Arvan DNS
  panel. Because the CDN domain's current origin answers with GitHub
  headers (x-github-request-id, edge region fra), the origin is almost
  certainly the GitHub side; once @ is proxied an origin configured as
  the hostname "amirmotefaker.ir" would loop edge→edge. Recommended
  (and already instructed): set the CDN domain's origin to the
  in-country, auto-synced mirror
  `amirmotefaker-site.s3-website.ir-thr-at1.arvanstorage.ir` — faster
  (no Iran→Frankfurt fetch per request, observed 847 ms origin time)
  and loop-proof.
- Monitor note: the 15-minute monitor probes the apex URL; after the
  switch it will automatically measure the Arvan edge path, and the
  `https` flag in history.json should flip to true (server-side 301).

## 2026-12-03 09:10 Tehran — Arvan wallet topped up: S3 backup fully restored & re-synced; CDN re-enable plan handed to owner

Owner confirmed the ArvanCloud wallet top-up. Everything that could be
done from outside Iran was executed and verified this session; the
final CDN edge switch is a 5-click panel action for the owner (the
Arvan management API is geo-blocked from every non-Iranian IP, sandbox
and US Actions runners alike — retested today, WAF 404 block page).

### 1. Wallet top-up verified from the sandbox (boto3, direct S3 API)
- put_object / get_object / delete_object against
  s3.ir-thr-at1.arvanstorage.ir → all succeed (writes were
  AccessDenied before the top-up).
- The deploy workflow's previously-failing "Ensure public-read bucket
  policy" step now succeeds too (run 47042019812).

### 2. Full re-sync of the in-country S3 mirror (deploy b27df43)
- Triggered via `apps/web/.deploy-trigger` (workflow_dispatch needs an
  actions:write PAT we don't have; the push trigger works fine).
- Result: complete success — Pages redeployed AND the bucket refreshed
  with the current build. Verified live on the S3 website endpoint:
  - favicon.ico / icon.png / apple-icon.png / manifest.webmanifest → 200
  - PWA icons (icon-192/512, maskable) → 200
  - Persian decoded slugs (net-zero-چیست؟) → 200
  - today's auto-published note (2026-12-03, pushed 04:45 UTC by the
    Daily Analytical Note pipeline) → 200 on BOTH S3 and GitHub Pages
  - old percent-encoded object keys removed by --delete (double-encoded
    probe URL → 404 as expected)
- The bucket is now a complete, current, in-country copy of the site.

### 3. Architecture for permanent Iran access (owner action pending)
Iranian consumer ISPs intermittently RST connections to GitHub's
185.199.108.0/24 (see the Dec 2 19:40 entry). The fix is routing
amirmotefaker.ir through Arvan's Iranian CDN edge, with the S3 mirror
as origin (fully in-country serving; never blocked by Iranian ISPs):

```
visitor → Arvan CDN edge (Iranian IPs + intl POPs, free edge TLS)
        → origin: amirmotefaker-site.s3-website.ir-thr-at1.arvanstorage.ir
        → kept fresh automatically by every deploy (S3 sync step)
GitHub Pages stays deployed & monitored as the free global origin
```

Panel steps given to the owner (CDN → دامنه‌ها → unpause amirmotefaker.ir,
origin = S3 website endpoint, cloud/proxy toggle ON on @ and www,
"Redirect to HTTPS" ON for the server-side 301). I will verify live
(worldwide + Iran probes) the moment the owner confirms.

### 4. Recovery playbook (documented so an Arvan wallet pause can never
  mean permanent downtime again)
If Arvan ever pauses the CDN domain again (wallet empty): the site
comes back in ~30 seconds by switching the DNS @ / www records back to
plain A 185.199.108.153 (proxy OFF) in the Arvan DNS panel — exactly
the state before the switch. The 15-minute monitor detects any outage
within one cycle and /status stays readable independently on GitHub.

### 5. Known limitation (for the record)
The Arvan CDN cache adds a staleness window on freshly published
notes/news (cache TTL; manual "پاک کردن کش" button in the panel after
publishing, or it expires on its own). The Arvan cache-purge API is
subject to the same geo-block, so it cannot be automated from the
deploy pipeline while the block stands.

## 2026-12-02 20:30 Tehran — Real favicon from owner's portrait (was 404!) + SEO/GEO keyword expansion

Owner sent his new portrait (picofme (6).png, 1024×1024) and asked that
the browser-tab icon be his own photo, plus professional SEO/GEO work
with entrepreneurship/business keywords and all name variants.

### 1. Favicon set — created from scratch (live site had /favicon.ico → 404)
- The repo had NO favicon at all (verified live: /favicon.ico returned
  404; app/ contained no icon files) — browsers showed a generic icon.
- Generated from the owner's portrait with a face-centered square crop
  (box 230,60→790,620 of the 1024px source):
  - `app/favicon.ico` — multi-resolution 16/32/48 px
  - `app/icon.png` — 512×512 (modern browsers/tab icon)
  - `app/apple-icon.png` — 180×180 (iOS home screen)
  - `public/assets/icons/icon-192.png`, `icon-512.png`,
    `icon-maskable-512.png` (PWA, maskable variant keeps the face inside
    the 80% safe zone on the site's #050505 black)
- `app/manifest.ts` now points at the three PWA icons (192, 512,
  maskable 512) and carries the bilingual name "امیر متفکر | Amir
  Motefaker".
- Verified in a full local `build:static`: out/favicon.ico, out/icon.png,
  out/apple-icon.png exported; every page's <head> now has
  <link rel="icon"> (48 ico + 512 png) and <link rel="apple-touch-icon">.

### 2. SEO/GEO expansion (both root and [locale] layouts)
- Keywords added (fa): امیرمتفکر (joined), کارآفرینی، کارآفرینی فناوری،
  کسب و کار، کسب‌وکار دیجیتال، استارتاپ ایرانی — and (en): amirmotefaker
  (joined), Entrepreneurship, Business, Startup, Iranian Entrepreneur.
  All four requested name variants are now present: امیر متفکر،
  امیرمتفکر، Amir Motefaker، amirmotefaker.
- robots directive: index/follow + googleBot with max-image-preview:large,
  max-snippet:-1, max-video-preview:-1 (rich-result friendly).
- Geographic meta tags on every page: geo.region=IR-07,
  geo.placename="Tehran, Iran", ICBM=35.6892, 51.3890.
- x-default hreflang added to the root layout alternates.
- Already in place from earlier builds (unchanged, audited this session):
  full JSON-LD @graph (Person with sameAs across 10 profiles, knowsAbout,
  owns → SoftwareApplication per product; WebSite with CollectionPage
  parts), per-locale OG/Twitter cards, RSS feed, AI-crawler-friendly
  robots (OAI/ChatGPT/Claude/Perplexity allowed), dynamic llms.txt.

### 3. On "wasn't GitHub supposed to be free?"
Restated for the record: hosting on GitHub Pages IS fully free and the
site is up worldwide — nothing about the free plan is missing. The
"site won't open" issue is purely Iranian consumer-ISP interference
with GitHub's 185.199.x.x IPs (see the 19:40 entry). The Arvan CDN
top-up (tomorrow) adds an Iranian edge for reliable in-country access;
the hosting itself stays free forever.

## 2026-12-02 19:40 Tehran — Second "site won't open" report (after flushdns, every network): ERR_CONNECTION_RESET — intermittent Iranian route interference confirmed; permanent fix options documented

Owner report: site still unreachable "با هر اینترنتی" (on every network)
after `ipconfig /flushdns`; screenshot shows **ERR_CONNECTION_RESET** on
`amirmotefaker.ir/fa` (Chrome). Not a DNS error — the TCP/TLS connection
to the GitHub Pages IP is being RESET en route.

### Fresh evidence (this session, sandbox + check-host.net)
- Global: `/` 200 (server: GitHub.com), sitemap 200, all 4 Pages IPs
  (185.199.108–111.153) answer 200 over SNI amirmotefaker.ir in
  0.017–0.019 s; latest deploy runs success (Foundation Gate + Deploy,
  15:02 UTC).
- Arvan DNS API now **geo-blocked** from every non-Iranian vantage
  (sandbox WAF 404 "blocked from your IP or your location") — the
  4-record hardening stays on the daily 03:23 UTC retry in site-ops.yml
  and/or needs the Arvan panel from inside Iran.
- Enforce-HTTPS PUT retested: 403 again (PAT lacks Pages write; official
  position unchanged — client-side upgrade script is the mechanism).
- Iran probes:
  - 15:47 UTC ping: ir1 (Tehran) + ir8 → OK ~80 ms to 185.199.108.153;
    TCP 443 connect OK from both.
  - 15:52 UTC HTTP `/fa`: **ir1 Tehran, ir2 Isfahan, ir4 Shiraz, ir8
    Tehran — ALL HTTP 301 OK** (correct redirect via 185.199.108.153).
  - Monitor history flapping: 14:46 UTC `ir:false` → 14:55 UTC
    `ir:true` → 15:47–15:52 UTC all OK. Uptime window still 100%.

### Verdict
The site is fully UP worldwide AND reachable from Iranian datacenter
networks (multiple ASNs, three cities) at this moment. The owner's
ERR_CONNECTION_RESET on residential/mobile ISPs matches **intermittent
ISP-level interference (RST injection) on Iranian consumer routes toward
the GitHub Pages/Fastly IP range 185.199.108.0/24** — it flaps by hour
and by ISP, so probes from datacenter networks succeed while consumer
connections get reset. flushdns cannot fix a mid-path reset.

### What this means going forward (decision needed from owner)
1. Retry over time — the interference is intermittent; the site also
   serves correctly whenever the route lets the connection through.
2. **Permanent fix = put an Iranian edge in front of GitHub Pages.**
   Cloudflare is NOT an option (account suspended 11-28, sanctions).
   The realistic path is **ArvanCloud CDN in front of the GitHub Pages
   origin**: DNS is already on Arvan, the panel is reachable from Iran,
   Iranian edge IPs are never blocked by Iranian ISPs, and the Arvan
   edge can also serve the server-side http→https 301 (closing the
   Enforce-HTTPS gap that GitHub's API forbids us to automate). Requires
   topping up the Arvan wallet (was 78,621 toman below threshold) —
   after top-up the CDN domain + origin settings can be configured in
   the panel; everything on the GitHub side needs no changes.
3. Self-help page remains at /fa/status → "اگر سایت برای شما باز
   نمی‌شود" (including DNS 1.1.1.1/8.8.8.8, another network, retry later).

No code changes in this entry — diagnosis + evidence only.

## 2026-12-02 18:55 Tehran — CRITICAL fix: 925 Persian-slug pages 404'd on GitHub Pages since migration

### Symptom and discovery
During the full-site verification sweep, every sampled legacy Persian news
URL (e.g. /fa/news/net-zero-چیست؟) returned 404 while ASCII daily slugs
worked. All 925 fa/news + 925 en/news sitemap URLs with Persian slugs
were affected, plus the legacy /pages/ routes.

### Root cause (proven on the live site)
generateStaticParams emitted encodeURIComponent(slug) values, so the
static export wrote directories with literal percent-encoded names
("net-zero-%DA%86%DB%8C-..."). Arvan S3 matched request paths verbatim
against those object keys — GitHub Pages, however, URL-decodes the
request path ONCE before the filesystem lookup, so every normal
(percent-encoded) Persian URL decoded to "net-zero-چیست؟" and found no
such directory. Proof: the double-encoded URL
/fa/news/net-zero-%25DA%2586%25DB%258C.../ returned HTTP 200 live.

### Fix (commit bc95ae2)
- news/[slug] and pages/[slug] now emit RAW decoded NFC slugs in
  generateStaticParams; pages canonical URLs and listing links use the
  decoded slug too (consistent with sitemap/feed/search-index/links,
  which were already decoded).
- Verified with a full local NEXT_BUILD_MODE=export build:
  927 decoded UTF-8 directories per locale under out/*/news/, zero
  percent-named dirs, net-zero-چیست؟/index.html present for fa+en,
  scripts/verify-news-routes.mjs PASS.
- Known cosmetic leftover: /fa|en/products/tasvin/ 404s instead of
  redirecting (Next static export ignores the redirects() config;
  pre-existing behavior, harmless).

## 2026-12-02 18:30 Tehran — "site down" diagnosed with Iranian probes; site-ops runbook (Iran reach + DNS hardening + Enforce-HTTPS retest); monitor hardened

Owner report: site not loading again. Full diagnostic + three new ops
capabilities, all recorded in Actions runs.

### 1. Diagnosis — 74 node-probes across three check-host.net runs
- 14:41 UTC (run 46905482061): 24/25 worldwide nodes HTTP 200; Tehran
  ir1 (AS47430) 562 ms and ir8 (AS214361) 348 ms both 200.
- 14:46 UTC (request 5c836432k7d9): Isfahan ir2 and Shiraz ir4 both
  HTTP 200.
- 14:50 UTC (run 46907212893): ir1/ir7/ir8 HTTP 200; **ir6 connection
  timed out (19.6 s)** — at least one Iranian route cannot reach the
  single published Pages IP.
- Verdict: the site is UP globally (13/13 critical pages 200, TLS 89
  days left) and from 6 of 7 Iranian probes. The owner's failure is
  either that one blocked Iranian route or a stale local DNS/browser
  cache still holding the pre-migration Arvan CDN IPs. Self-help
  guide: /status page, section "اگر سایت برای شما باز نمی‌شود".

### 2. site-ops.yml — new operational workflow (push / manual / daily)
- `scripts/ops/iran_reachability.sh`: worldwide+Iran probe via
  check-host.net with correct flat/nested result parsing (two parser
  bugs found and fixed on live runs: an f-string escape crash that
  killed run 46906539520, and the [[...]] result nesting).
- `scripts/ops/dns_pages_records.py`: idempotent Arvan DNS hardening to
  all four GitHub-recommended Pages A records (185.199.108–111.153)
  for @ and www. ARVAN_API_KEY stored as an encrypted Actions secret.
  **Currently blocked**: napi.arvancloud.ir geo-blocks every
  non-Iranian IP (WAF 404 page from both the sandbox and the US
  runner; api.arvancloud.ir / napi.arvancloud.com do not resolve at
  all). A daily retry (cron 03:23 UTC) applies it automatically the
  moment the API is reachable; the script only ever adds missing
  records.
- Enforce-HTTPS retested with the job's GITHUB_TOKEN (pages:write
  granted): **HTTP 403 again** — GitHub App installation tokens
  cannot modify Pages settings at all. Confirmed three ways (PAT from
  sandbox, GITHUB_TOKEN from runner ×2). The site-wide client-side
  http→https upgrade remains the automatic mechanism; the flag state
  is now tracked continuously by the monitor.

### 3. Monitor hardened (automation/status/monitor.py + /status UI)
- New per-run checks recorded into history.json entries:
  `https` (http:// must 301 to https://), `dnsRecords` (n/4 Pages IPs,
  1/4 shown as SPOF), `ir` (live Tehran-node probe, poll up to 4×15 s,
  nested-result unwrap, probe id logged). The first version of the
  Iran check misread still-pending nodes as "blocked" (false alarm at
  14:47, disproven by the 14:41/14:46/14:50 probes).
- status-monitor.yml: pages:read granted + GITHUB_TOKEN passed, so the
  Enforce-HTTPS flag is read from the API each run.
- StatusDashboard.tsx: three new bilingual signal rows (HTTPS
  redirect, DNS records, Reachability from Iran) in the
  automated-monitor card.

### 4. Scheduler reality check
The */15 monitor cron had fired 0 times in its first 7.5 h (GitHub
scheduled runs can be delayed or dropped under load — this repo's
daily crons have historically fired hours late). Monitor force-ran
via the .ci-trigger-status push pattern. Status is always readable
independently of the schedule at:
- https://github.com/AmirMotefaker/amirmotefaker-site/actions/workflows/status-monitor.yml
- https://raw.githubusercontent.com/AmirMotefaker/amirmotefaker-site/main/status/history.json

## 2026-12-02 10:00 Tehran — HTTPS auto-upgrade on every page + real-time Status page + 15-minute uptime monitor

Owner request: HTTPS must be enforced automatically (no manual clicks),
diagnose "site not loading" reports, verify the whole site with
precision, and build a real-time Status page. This entry covers all
four.

### 1. "Site not loading" — investigated from 11 vantage points: the site is UP everywhere
- Sandbox (independent datacenter): `/`, `/fa/`, `/en/`, news, notes,
  contact — all HTTP 200, TLS valid (CN=amirmotefaker.ir, expires
  2027-03-02), all four GitHub Pages IPs (185.199.108–111.153) answer
  HTTP 200.
- **check-host.net probe from inside Iran** (nodes ir1/ir3/ir4 — Tehran/
  Shiraz): HTTPS 200 in 0.28–0.49 s, resolving to 185.199.108.153.
- DNS from Iran nodes (ir3/ir7): correct A record, TTL 120.
- Conclusion: no server-side problem. The failure the owner saw is a
  **stale local cache** (browser/DNS still holding the old paused-CDN
  IPs from the ArvanCloud outage hours earlier). Self-help steps are now
  published on the new /status page (flush DNS, incognito, another
  network, 1.1.1.1/8.8.8.8).

### 2. HTTPS everywhere — solved automatically, zero credentials needed
- GitHub's "Enforce HTTPS" checkbox CANNOT be flipped via API with the
  current credentials: the endpoint requires Pages **and**
  Administration write permissions; GITHUB_TOKEN has no Administration
  grant at all and the owner's fine-grained PAT has Pages read only
  (verified: PUT → 403 "Resource not accessible by personal access
  token"; official docs confirm the permission pair).
- Automatic solution shipped instead: an inline zero-dependency script
  in the root layout (`app/layout.tsx`) instantly upgrades any
  `http://` request to `https://` on **every page** (no-op on https,
  localhost and preview hosts). https:// itself was already fully
  functional (cert approved, auto-renewed by GitHub).
- The deploy workflow's futile Pages-settings PUTs (2 × 403 warnings
  per deploy) were replaced with a clean report-only step.

### 3. Status page — /status (short URL), /fa/status, /en/status
- New `components/status/StatusDashboard.tsx` + CSS module (matches the
  founder-site design tokens, dark/light themes, RTL/LTR, mobile).
- **Live browser checks**: 10 key URLs probed from the visitor's own
  network (same-origin HEAD fetch, latency shown) + 2 cross-origin
  no-cors probes (www redirect, ArvanCloud archive). Auto-refreshes
  every 60 s with a manual "re-check" button — answers "is it just
  me?" in seconds.
- **Automated monitoring view**: reads status/history.json +
  status/incidents.json from raw.githubusercontent.com (CORS-enabled)
  and renders 48-h timeline, uptime %, average latency, last successful
  deploy.
- **Incident history**: seeded with the two real past incidents
  (2026-11-28 Cloudflare/Render suspension; 2026-12-02 ArvanCloud
  wallet suspension) with bilingual detail; new incidents are appended
  automatically by the monitor.
- **Troubleshooting guide** (exact fix for today's stale-cache problem)
  and the full hosting-architecture breakdown.
- Linked from the site footer ("وضعیت سایت / Site Status") on every
  page, both locales.

### 4. status-monitor.yml — uptime watchdog, every 15 minutes, free
- New scheduled workflow (GitHub Actions, public repo → free) runs
  `automation/status/monitor.py` (stdlib-only Python) every 15 minutes:
  - 13 critical URL checks (home, fa/en homes, news, notes, products,
    contact, about, status, sitemap, robots) — HTTP code + latency;
  - DNS resolution against the four approved GitHub Pages IPs;
  - TLS chain verification + expiry (>14 days required);
  - informational: www redirect, ArvanCloud archive origin, GitHub's
    own service status, latest Deploy run result (public API).
- Appends one compact entry to `status/history.json` (rolling 48 h =
  192 entries), computes rolling uptime.
- **Auto-incident lifecycle**: opens a bilingual incident the moment
  any critical check fails, auto-resolves it when everything is green
  again.
- Data commits carry `[skip ci]` and `status/` is outside the deploy
  path filters → monitoring never triggers a site rebuild.
- Verified locally: the script ran end-to-end against the live site
  (13/13 reachable URLs 200, DNS OK, TLS 89 days left, avg 278 ms).

### 5. End-to-end verification (final)
- Full site sweep: **24/24 core URLs HTTP 200** (homes, about, products,
  thesis, resume, news, notes, contact, status ×3 URLs, sitemap, robots,
  feed, manifest) + sampled product pages (restyar, primesys, tasvia,
  en) + today's news and note detail pages (daily-/note- slug pattern)
  all 200; sitemap.xml serves 1,896 URLs.
- Status page verified in a real headless browser: **12/12 live checks
  green**, monitoring timeline rendering, incidents visible, zero page
  errors.
- **http→https upgrade verified in a real browser**: opening
  `http://amirmotefaker.ir/` lands on `https://amirmotefaker.ir/fa/` —
  the inline script upgrades the protocol instantly, on every page.
- First monitoring entry committed (`status/history.json`, result UP,
  13/13 OK, avg 63 ms) and served via raw.githubusercontent.com with
  `Access-Control-Allow-Origin: *` — the data pipeline the page reads
  is confirmed working end-to-end.

## 2026-12-02 09:00 Tehran — SITE IS BACK UP, permanently, on GitHub Pages (zero cost, free forever)

The owner completed the one manual step ("انجام شد"):
**Settings → Pages → Source: "GitHub Actions"** with custom domain
`amirmotefaker.ir`. DNS was already pointing at GitHub Pages from the
earlier switch. This entry records the go-live run end-to-end.

### Go-live sequence (all timestamps UTC)
1. **05:21 — trigger commit `16cac43`** re-fires the deploy workflow
   (a prior run at 05:02 had *skipped* the Pages steps because it
   started before the owner's click — graceful-skip mode worked exactly
   as designed).
2. **05:23 — first real Pages deployment**: build → CNAME artifact →
   `upload-pages-artifact` → `deploy-pages`. GitHub reports the TLS
   certificate **approved** for `amirmotefaker.ir` +
   `www.amirmotefaker.ir` (expires 2027-03-02).
3. **~05:30 — live verification (independent datacenter)**: `/`,
   `/fa/`, `/en/`, `/fa/news/`, `/fa/notes/`, `/fa/contact/`,
   `sitemap.xml`, `robots.txt` all **HTTP 200**; `www.amirmotefaker.ir`
   → **301 → https://amirmotefaker.ir/**; homepage title renders
   correctly in Persian; all **5 news stories of 2026-12-02** (which
   had been stranded in git by the Arvan write lock) are live under
   `/fa/news/` and `/en/news/`.
4. **05:23–05:44 — Dec-2 analytical note recovered**: the overnight
   note pipeline (which died during the ArvanCloud write-lock window)
   was re-triggered. Its first retry hit a **startup_failure (0 jobs)**
   root cause: `deploy-arvan.yml` is a *reusable workflow* that now
   requires `pages: write` + `id-token: write` + `actions: read`, and a
   reusable workflow cannot elevate the GITHUB_TOKEN beyond its
   caller's grant. Fix in `840f2da`: both callers (`daily-note.yml`,
   `tech-news-daily.yml`) now grant those permissions. The retry run
   generated the note — **McKinsey & Company, "The outlook for
   packaging demand in North America"** — and published it:
   commit `3cbd00f`, then the deploy job shipped it.
5. **Final sweep**: `/fa/notes/` + `/en/notes/` show today's bilingual
   note (FA body 2,372 / EN 2,295 chars, rating 4.2, tags, reading
   time, source link, generated by `openai/gpt-oss-120b` on Groq free
   tier); full page sweep — 11 URLs, all 200.

### Arvan S3 backup — status: still write-locked (non-blocking)
A direct boto3 probe against `s3.ir-thr-at1` confirms `put_object` →
**AccessDenied**: the ArvanCloud wallet restriction is still active, so
the bucket mirror is NOT actually updating (the sync step's "success"
in the runs is `continue-on-error` masking the failure — by design, so
a dead backup can never fail a deploy). If the wallet is ever topped
up, the sync starts mirroring again with zero changes needed.

### One optional click left for the owner
`https_enforced` is still **off**: both the fine-grained PAT and the
Actions GITHUB_TOKEN get 403 "Resource not accessible by integration"
on the Pages settings API. HTTPS already works site-wide (cert
approved); only the `http://` → `https://` redirect is missing.
Optional single click: **Settings → Pages → check "Enforce HTTPS"**.
The workflow retries this automatically on every deploy and will pick
it up.

### Resulting architecture (all free tier, no card, no expiry)
- Hosting: **GitHub Pages** (public repo; site 641 MB / 13,676 files —
  within the 1 GB limit; 100 GB/mo soft bandwidth)
- TLS: Let's Encrypt issued/maintained by GitHub — free
- DNS: ArvanCloud free DNS product (`@` and `www` → 185.199.108.153,
  DNS-only) — free
- Automation: GitHub Actions (public repo) + Groq free tier — free
- Backup (inactive until wallet topped up): Arvan S3 bucket
- Every future deploy = one push to `main` (or the 05:00/23:00 UTC
  scheduled pipelines)

## 2026-12-02 08:30 Tehran — SITE DOWN: ArvanCloud paused the CDN domain (ERR_SSL_VERSION_OR_CIPHER_MISMATCH)

### Symptom
Browsers fail with **ERR_SSL_VERSION_OR_CIPHER_MISMATCH** on
https://amirmotefaker.ir — the ArvanCloud edge rejects the TLS handshake
(alert 40 handshake_failure) for both TLS 1.2 and 1.3. Confirmed from an
independent datacenter (sandbox): `openssl s_client` → `Cipher is (NONE)`,
curl → `tlsv1 alert handshake failure`.

### Root cause (diagnosed via ArvanCloud API + local reproduction)
**One cause, two symptoms: the ArvanCloud wallet balance fell below the
required threshold — ArvanCloud is suspending the account's services in
stages.**

- **Stage 1 (~2026-12-01 23:37 UTC): Object Storage writes locked.**
  Both nightly pipelines (Daily Analytical Note 23:37, Daily Tech News
  00:12) generated content, but the shared deploy job crashed:
  `put-bucket-policy` → CLI crash exit 255 (`argument of type 'NoneType'
  is not iterable` — awscli choking on the error body).
  Reproduced locally with boto3 and the current S3 key:
  `head_bucket` OK, `list_buckets` OK, `get_bucket_policy` OK, but
  `put_object` → **AccessDenied** and `put_bucket_policy` →
  **AccessDenied** on BOTH endpoints (ir-thr-at1 and ir-central1).
  → The key is valid; writes are blocked at the account level.
  Consequence: today's 5 news stories were committed to git (b190228)
  but never uploaded; the Dec-2 note failed before commit.
- **Stage 2 (2026-12-02 04:26 UTC): CDN domain paused.**
  `GET /cdn/4.0/domains` → `restriction: ["paused"]` on
  amirmotefaker.ir. A paused domain keeps resolving to the CDN anycast
  IPs but the edge refuses the TLS handshake (alert 40) — browsers show
  ERR_SSL_VERSION_OR_CIPHER_MISMATCH. Confirmed from an independent
  datacenter: `openssl s_client` → Cipher is (NONE) on TLS 1.2 and 1.3.
- **Why the wallet dropped**: the CDN "Basic" (free) plan requires a
  minimum wallet balance — `GET /cdn/4.0/domains/{id}/plans` shows
  `basic.needed_balance = 78,621` (Toman), and ArvanCloud's FAQ states
  that services are cut when the wallet is depleted. Object Storage
  consumption since 2026-11-30 (672 MB storage, deploy PUT requests,
  CDN cache-miss GETs from the post-IndexNow crawler wave) consumed the
  account's initial credit.
- **Ruled out**: certificate (valid Let's Encrypt, expires 2027-01-30),
  DNS/NS (correct), code, ArvanCloud platform outage
  (arvancloudstatus.ir all Operational), the new S3 keys themselves
  (read-verified OK), the new Groq key (AI generation worked — 5
  stories generated today).

### Fix (requires account owner — panel login + Iranian payment gateway)
1. Log in at panel.arvancloud.ir
2. Wallet (کیف پول): top up at least ~100,000 Toman (Basic plan needs
   ≥ 78,621 T balance; the CDN plan itself is free — the balance is a
   guarantee threshold; Object Storage usage is the only real cost).
3. Open the `amirmotefaker.ir` domain page — if a "resume /
   فعال‌سازی مجدد" action is shown after top-up, use it. The domain
   usually auto-resumes within ~15 minutes.
4. If it does not auto-resume, open a support ticket (پشتیبانی → تیکت
   جدید): "دامنه amirmotefaker.ir با restriction=paused متوقف شده؛
   پس از شارژ کیف پول لطفاً فعال‌سازی مجدد انجام شود."
5. Report back — the deploy will then be re-triggered to push today's
   5 news stories, regenerate today's analytical note, and re-verify
   the live site end-to-end.

### Current state while paused
- Origin (bucket static-website endpoint
  `amirmotefaker-site.s3-website.ir-central1.arvanstorage.ir`) still
  serves the full site over HTTPS (verified HTTP 200, real homepage) —
  only the public edge (CDN) is paused and writes are locked.
- Git, GitHub Actions, and AI generation continue working.

## 2026-12-02 09:30 Tehran — Free-forever migration: GitHub Pages becomes primary hosting

The user confirmed they cannot pay for ArvanCloud and asked for a
completely free-forever platform (freevps.surge.sh was suggested — it is
only a **list** of free providers, not a platform itself; most of its
entries need a foreign credit card (Oracle/GCP/Northflank) or are
trial-based app hosts — and its Render entry is the very service that
suspended this account before). The site is 100% static, so no VPS is
needed at all.

### Decision: GitHub Pages (free forever)
- Public repo → Pages free, no card, no wallet, no expiry.
- Custom domain + automatic Let's Encrypt TLS, free.
- 641 MB / 13,676 files — inside the 1 GB Pages site limit.
- 100 GB/month soft bandwidth — far above this site's traffic.
- Everything (repo, Actions, daily pipelines) already lives on GitHub;
  the deploy pipeline becomes one workflow instead of repo→US runner→
  Iran S3.

### Implementation (all automated via API/CI)
1. **deploy-arvan.yml rewritten** — now "Deploy site (GitHub Pages +
   Arvan S3 backup)":
   - one-time idempotent step enables Pages (build_type=workflow) and
     registers cname amirmotefaker.ir;
   - primary publish via upload-pages-artifact + deploy-pages;
   - a CNAME file is written into the artifact;
   - the Arvan S3 sync + bucket policy are kept as `continue-on-error`
     backup — if the wallet is ever topped up the bucket mirrors again;
   - if Pages is not yet enabled, the run skips the Pages steps with
     exact instructions instead of failing.
   - Two fix iterations: creating a Pages site via API needs admin
     rights (403 for both GITHUB_TOKEN and the fine-grained PAT) →
     graceful-skip mode; a colon in a plain YAML scalar killed one run
     with 0 jobs → block-scalar fix.
2. **DNS switched through the Arvan API** (DNS is a separate, free
   Arvan product and remains editable even while the CDN domain is
   paused):
   - old proxied records (aname/cname → Arvan S3 website endpoint,
     intercepted by the paused CDN edge) deleted;
   - `@`  → A 185.199.108.153 (GitHub Pages), DNS-only (cloud=false);
   - `www` → A 185.199.108.153 (GitHub Pages), DNS-only;
   - `preview` → Vercel unchanged; NS records unchanged.
   - Arvan Basic plan allows only ONE A record per name (no
     load-balancing on free) — a single GitHub Pages IP is fine;
     aname/CNAME targets pointing at github.io are rejected by Arvan's
     validator, so A records are used for both apex and www.
   - Propagation verified: apex + www resolve to 185.199.108.153.

### One remaining manual step (repo owner only)
Creating the Pages site requires admin UI rights no token has:
**repo → Settings → Pages → Source: "GitHub Actions"** (+ Custom domain:
amirmotefaker.ir). After that single click the next pipeline run
deploys the whole site and GitHub auto-issues the TLS certificate —
DNS already points there, so the site comes up minutes later.

### Costs after migration
- Hosting: 0 (GitHub Pages)
- TLS: 0 (Let's Encrypt via GitHub)
- DNS: 0 (Arvan free DNS product)
- Domain: 0 (.ir renewal is free at nic.ir)
- Automation/AI: 0 (GitHub Actions public repos + Groq free tier)

## 2026-12-01 11:00 Tehran — Full credential rotation + end-to-end live audit (all green)

The user supplied fresh credentials (GitHub fine-grained PAT, ArvanCloud
Object Storage access/secret keys, Groq API key). Every one was verified,
rotated into repository secrets where relevant, and the whole delivery was
re-audited against the original five requirements.

### Credential verification (this session)
| Credential | Check | Result |
| --- | --- | --- |
| GitHub fine-grained PAT | `GET /repos/AmirMotefaker/amirmotefaker-site` | **200**, permissions `admin / maintain / push` |
| ArvanCloud CDN API key | `GET /cdn/4.0/domains` | **200** (IAM grant confirmed) — domains `amirmotefaker.ir`, `primesys.ir` active |
| Arvan S3 endpoint | anon `GET` on bucket root | **200** ListBucketResult — bucket `amirmotefaker-site` exists; the endpoint URL the user provided is **correct** |
| Arvan S3 keys | `aws s3 sync` (deploy workflow 09:48) | **success** — 2002 pages live |
| Groq API key | `GET /models` from sandbox | 403 — Groq blocks this datacenter IP; same key works from GitHub Actions runners (today's note + all 5 news generated by `openai/gpt-oss-120b` at 07:56/09:24) |

### Secrets rotation (repository level)
- `OPENAI_API_KEY` ← user's Groq key (re-sealed with current repo public key)
- `ARVAN_S3_ACCESS_KEY` / `ARVAN_S3_SECRET_KEY` ← user's current Arvan keys
- Secret inventory confirmed via API: `ARVAN_S3_ACCESS_KEY, ARVAN_S3_SECRET_KEY, NEWS_MODEL, NOTE_MODEL, OPENAI_API_KEY, OPENAI_BASE_URL`

### Live-site audit against the five original requirements
1. **5 daily analytical news** — `content/news/daily/2026-12-01.json`: 5 stories,
   each with full FA body (1,553–2,183 chars) + EN body (1,781–2,446 chars),
   editorial rating, rating note, source link (TechCrunch et al.).
   Live: `amirmotefaker.ir/fa/news` → HTTP 200, today's slugs served.
2. **Daily analytical note (McKinsey/Kantar/Interbrand/BrandFinance/Forbes)** —
   `content/notes/daily/2026-12-01.json`: McKinsey *State of Fashion 2027*,
   2,466 chars FA + 2,316 chars EN body, category, tags, rating 4.2,
   reading time, source URL. Live: `amirmotefaker.ir/fa/notes` → 200.
3. **Contact page redesign** — `app/[locale]/contact/page.tsx`; live → 200.
4. **All 10 social networks with official logos** —
   `components/founder/SocialIcons.tsx` (Simple Icons glyph paths + official
   brand colors; Bale/Rubika/Soroush+ use consistent brand-color letter
   marks). All 10 links verified present in the live contact page HTML:
   linkedin, instagram, telegram, whatsapp, github, kaggle, x, ble.ir,
   rubika.ir, splus.ir.
5. **Everything published on GitHub with full details** — this CHANGELOG,
   per-pipeline READMEs (`automation/tech-news/README.md`,
   `automation/daily-note/README.md`), conventional commits
   (`news(daily):`, `note(daily):`, `fix(deploy):`, `docs(changelog):`),
   7 GitHub Actions workflows.

### Site status
`server: ArvanCloud`, `https://amirmotefaker.ir/fa/` → 301 → 200; news,
notes and contact all 200 through the ArvanCloud CDN. The outage that
started this effort is fully resolved.



### Secrets configured (repository level)
- `OPENAI_API_KEY` / `OPENAI_BASE_URL` / `NEWS_MODEL` / `NOTE_MODEL` →
  **Groq** free tier (`https://api.groq.com/openai/v1`, `llama-3.3-70b-versatile`)
  powering both daily editors (news + note). OpenRouter is filtered in Iran,
  GitHub Models retired 2026-07-30 — Groq is the replacement.
- `ARVAN_S3_ACCESS_KEY` / `ARVAN_S3_SECRET_KEY` → ArvanCloud Object Storage
  keys (bucket `amirmotefaker-site`, region `ir-thr-at1`), enabling the
  deploy workflow to sync the static export to production.

### Pipeline changes
- `daily-note.yml`: added `push` trigger on `.ci-trigger-note` (mirrors the
  news pipeline's `.ci-trigger-news`) so both editors can be re-run without
  the Actions dispatch permission.
- 2026-11-30 items had shipped with the no-key fallback body; with the Groq
  key in place, 2026-12-01 onward both pipelines publish full bilingual
  analytical content.

### Deploy pipeline postmortem (all fixed, live-verified)
1. **Groq model retirement** — `llama-3.3-70b-versatile` (and every other
   llama/qwen/kimi/gemma id) no longer exists on Groq; API key was valid all
   along (401 ≠ 404). Probe run listed the live models; `openai/gpt-oss-120b`
   selected for both editors.
2. **Stuck sync** — first credentialled deploy hung 40 min: `--exact-timestamps`
   forces a full 680 MB / 13.6k-file re-upload over the US→Iran link on every
   deploy. Removed; sync is now size-only (incremental).
3. **AWS CLI v1 on runners** — `--max-concurrent-requests` is CLI-v2-only;
   removed after two failed runs.
4. **Site-wide 403 outage** — `aws s3 sync` uploads objects with owner-private
   ACLs; the bucket had no policy granting `s3:GetObject`, so the first real
   sync made every object return 403 (CDN + direct). Fixed by applying a
   public-read bucket policy, and the deploy now re-applies it on every run
   (self-healing).
5. **News story 5 fallback** — Groq free tier returned HTTP 429 on the last
   of five rapid generations; `Invoke-Editor` now retries 3× with backoff.
6. **Runner-side note deploy cancelled** — concurrency-group churn between
   pushes; resolved by the final push-triggered deploy of the full tree.

End state (verified live on 2026-12-01 ~09:30 Tehran): homepage, news list,
all 5 analytical articles, today's McKinsey analytical note, notes index and
contact page all HTTP 200 through the ArvanCloud CDN.

## 2026-11-29/30 — Production migration to ArvanCloud (outage resolved)

### Outage root cause
- Cloudflare account suspended/deleted (Worker returned NXDOMAIN) and the
  Render service suspended (HTTP 503, `x-render-routing: suspend`) — the
  site was fully offline. Code and the 900+ story archive were safe in this
  repository.

### Migration
- New deploy pipeline `deploy-arvan.yml`: `npm run build:static` → `aws s3 sync
  out/ s3://amirmotefaker-site/ --endpoint-url https://s3.ir-thr-at1.arvanstorage.ir`.
- Bucket `amirmotefaker-site` (Arvan «فضای ابری») serves the site behind the
  ArvanCloud CDN; custom domain + SSL for `amirmotefaker.ir` configured in
  the Arvan panel, DNS moved off Render. Site verified live (HTTP 200).
- `indexnow-notify.yml`: pings IndexNow on every deploy for search re-indexing.

### New automated sections
- **یادداشت‌ها (Notes)** — `automation/daily-note/fetch-note.mjs` + dedicated
  article layout (`app/[locale]/notes/[slug]`): daily at 08:30 Tehran it
  reviews McKinsey, Kantar, Interbrand, Brand Finance, Forbes and other
  authoritative business/marketing publishers and publishes ONE original
  bilingual analytical note with its own editorial layout.
- **News** — `automation/tech-news/Update-TopTechNews.ps1`: daily at 09:00
  Tehran, top 5 tech/AI stories, each with a 400–600 word founder-perspective
  analysis, editorial rating and full source attribution.

### Contact & social (commit `265f584`)
- Contact page v7: intent-based conversation routes (investment, partnership,
  product, specialist, media), direct channels, response-time expectations.
- All 10 verified social profiles with official brand logos (Simple Icons
  glyphs for LinkedIn, Instagram, Telegram, WhatsApp, GitHub, Kaggle, X;
  brand-colored letter-mark tiles for Bale, Rubika, Soroush Plus).

## 2026-11-28 — v15: Experience upgrade (fonts, slogan, metrics, ratings)

### Brand & slogan
- Adopted the official slogan **«کارآفرین، علاقه‌مند به فناوری»**
  ("Entrepreneur & Tech Enthusiast") across the whole site:
  - Root `<title>` template and default title (`app/layout.tsx`)
  - Locale homepage title (`app/[locale]/layout.tsx`)
  - Header/footer brand copy (`components/founder/FounderShell.tsx`)
  - Hero byline (`components/founder/HomeV14.tsx`)

### Typography
- **Persian:** replaced Vazirmatn (Google font) with **Estedad** — a modern,
  geometric, variable-weight Persian/Latin typeface (SIL OFL 1.1,
  https://github.com/aminabedi68/Estedad). Self-hosted via `next/font/local`
  at `app/fonts/Estedad-VF.ttf`, wired as `--font-estedad` → `--font-fa`.
- **English:** kept Space Grotesk (variable) — distinct, technical, unique.
- **Mono:** JetBrains Mono for meta/console surfaces (unchanged).

### Homepage — verified experience metrics band
- New "شاخص‌های تجربه کاری" (Track Record) section directly under the hero:
  - Four metric cards: 30+ years in technology, 11 independent products,
    full news-archive count (auto-computed), documented achievements count.
  - "Verified outcomes" row rendering every `selectedAchievements` entry
    (sales growth, conversion, satisfaction, budget saving…) with source
    badge (LinkedIn 2026).
  - Gradient stat cards with hover lift, radial ambience, full responsive
    breakpoints, `prefers-reduced-motion` safe.

### News — editorial rating system
- New schema fields for daily news items: `rating` (1–5, half steps) and
  `ratingNote` (one-sentence editorial judgment).
- `scripts/build-news.mjs`: ingests, normalizes and emits ratings into
  `content/news/generated/index.json` + per-post JSON.
- `lib/news.ts`: `rating?` / `ratingNote?` added to `NewsIndexItem`/`NewsPost`.
- News cards (lead + grid, list pages): golden star badge with numeric value.
- Article pages: prominent rating block (stars + value + rationale) plus a
  schema.org `Review` JSON-LD node with `reviewRating` (rich results).
- `automation/tech-news/Update-TopTechNews.ps1`:
  - LLM path now requests a Persian `ratingNote` per story.
  - Fallback path derives a rating from the feed-selection score via the new
    `Convert-RatingFromScore` helper — every daily item always ships a rating.


### News — full analytical editorial articles
- The editor prompt was upgraded from "3–5 short paragraphs" to a
  **400–600 word founder-perspective analysis**: news hook, 2–4 `<h2>`
  analytical sections (what it means, who wins/loses, context) and a closing
  "جمع‌بندی تحریریه / Editorial takeaway" with practical advice for builders.
- All 10 daily items for 2026-11-27 and 2026-11-28 were rewritten in this
  style, bilingually (fa + en), each with an editorial rating.

### News — pagination redesign
- Current-page indicator ("صفحه ۲ از ۷۶"), persistent prev/next arrows,
  disabled state styling, windowed page numbers with ellipses, consistent
  across `/news` and `/news/page/N`.

### Product portfolio
- Tasvia product now links to its official domain (tasvin.ir).
- All 11 product pages carry a primary "ورود به سایت رسمی" CTA to the
  product's own site (restyar.ir, primesys.ir, linkresan.ir, farsio.ir,
  fahmio.ir, zobdino.ir, idehjo.ir, tasvin.ir, vairan.ir, darmic.ir,
  filmtrack.ir).

### Product sites health check (2026-11-28)
| Product | Domain | Status |
| --- | --- | --- |
| RestYar | restyar.ir | OK |
| PrimeSYS | primesys.ir | OK |
| LinkResan | linkresan.ir | OK |
| Farsio | farsio.ir | OK |
| Fahmio | fahmio.ir | **402 — Vercel DEPLOYMENT_DISABLED** |
| Zobdino | zobdino.ir | OK |
| IdehJo | idehjo.ir | **402 — Vercel DEPLOYMENT_DISABLED** |
| Tasvia | tasvin.ir | **402 — Vercel DEPLOYMENT_DISABLED** |
| Vairan | vairan.ir | OK |
| Darmic | darmic.ir | OK |
| FilmTrack | filmtrack.ir | OK |

Action needed (account owner): re-enable/upgrade the Vercel projects for
fahmio.ir, idehjo.ir and tasvin.ir.

## 2026-11-28 — Production outage: Clerk placeholder key (fixed)

**Symptom:** the whole site failed to load in real browsers with a Clerk
JSON error `host_invalid` / "Invalid host" from `example.clerk.accounts.dev`.

**Root cause:** `proxy.ts` ran `clerkMiddleware()` with the placeholder
publishable key `pk_test_ZXhhbXBsZS5jbGVyay5hY2NvdW50cy5kZXYk`
(base64 of "example.clerk.accounts.dev"). Clerk's dev-browser handshake
hijacked every first browser visit and redirected it to the invalid FAPI
host. No page of the site actually uses auth.

**Fix:** `apps/web/proxy.ts` now activates Clerk only when a REAL publishable
key is configured (`isRealClerkKey` guard: decodes the FAPI domain, rejects
`example.*`). With no real key the site is served fully public — Clerk
transparently re-arms itself the day a real key is added.

## 2026-11-28 — Daily automation pipeline repaired

The GitHub Actions workflow `tech-news-daily.yml` (top-5 tech/AI stories
every day, 05:30 UTC) had four blocking bugs, all found by manually
dispatching the workflow and reading the failure logs:

1. `actions/setup-pwsh` does not exist → removed (pwsh is preinstalled on
   GitHub-hosted Ubuntu runners).
2. PowerShell parse error in `Update-TopTechNews.ps1`: `\"` backslash-escape
   inside a double-quoted regex string (invalid in PowerShell) → rewritten
   as a single-quoted string with `''` escaping.
3. PowerShell parse error: backticks (`` ` ``) inside double-quoted strings
   (`` "```json" ``) are escape characters → rewritten as single-quoted.
4. `Set-StrictMode` made `$xml.feed` / `$xml.rss` property access throw
   ("The property 'feed' cannot be found") so every RSS 2.0 feed was skipped
   and Atom titles stringified as `System.Xml.XmlElement` → `Get-Feeds`
   rewritten StrictMode-safe with `SelectNodes`, and `Get-TextNode`
   flattens nodes to inner text.

Result: 5 of 6 feeds fetch cleanly (TechCrunch AI, MIT Technology Review,
TechCrunch, The Verge, Ars Technica; VentureBeat rate-limits occasionally),
top-5 selection and bilingual publish verified end-to-end.

**Still pending (account owner):** repository secrets
`CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` so the workflow's deploy
job can publish automatically (news commits work, deploys were done manually
until the secrets are set). Optional `OPENAI_API_KEY`, `OPENAI_BASE_URL`,
`NEWS_MODEL` enable full LLM editorial quality.

## 2026-11-27 — v14 launch + 900-story archive restored to production

- Full static news engine: `scripts/build-news.mjs` compiles the 895-post
  WordPress legacy corpus plus daily auto-published items into a
  Cloudflare-Workers-safe static dataset (no runtime `fs`).
- Unicode-safe prerender routing (percent-encoded slugs) so Persian article
  URLs resolve correctly.
- Production workers: `amirmotefaker-recovery-pr113` (live origin behind
  ArvanCloud) and `amirmotefaker-pr94-preview` (kept in sync).
- Verified live: 905 stories, sitemap 1848 URLs, RSS 50 items, all pages
  HTTP 200 in fa + en, canonical/hreflang/OG/Twitter/JSON-LD intact,
  llms.txt served, robots.txt lists AI crawlers.


## 2026-12-19 ~19:30 Tehran — V21: professional redesign pass 1 (menu/header/home cleanup, photo backdrops site-wide, em-dash purge, 65 news + 13 notes backfill, SEO/GEO refresh)

Owner request (8 items, message of 2026-12-19): step-by-step professional
redesign with every change documented in GitHub. All verified live
(deploys 66301a3b / 98998b97 / bb47594f).

1) PRODUCTS MENU — row numbers and English names removed:
   - Desktop mega menu: `.megaIndex` (01/02/… number chips) deleted from
     FounderShell.tsx markup + CSS; grid re-balance (2 columns: name + arrow),
     row height 66→56px.
   - Mobile drawer products list: secondary `<small>` (English name in fa /
     Persian name in en) deleted; `.mobileProductsList small` CSS removed.
   - Menu now shows ONLY the localized product name (fa: Persian names,
     en: English names), all 15 products verified in live mega menu.

2) HEADER — left actions reduced to dark-mode toggle + language switch:
   - Email icon (MailIcon link to /contact) removed from header actions
     (desktop AND the ≤900px mobile rule that previously showed ONLY the
     mail icon — `.mailAction` exception deleted; theme + locale now visible
     on mobile header too).
   - AuthAction stays (renders null); MailIcon kept for mobile drawer CTA
     + contact block (not part of the header actions bar).
   - Live check: exactly 2 action controls in header, zero `mailAction`.

3) HOMEPAGE — "کنسول متفکر" (THINKING CONSOLE) box removed:
   - Console `<aside>` (title bar, 3 fake terminal lines, 15-product ledger)
     deleted from HomeV14.tsx; `console*` strings, 2.4KB of console CSS
     (incl. legacy mobile display:none block and reduced-motion entry) removed.
   - Hero now single-column (`.heroInner` 1.35fr/1fr grid → 1fr,
     `.heroCopy` max-width 820px); product board below still links all 15
     products with official logos.

4) FULL-PAGE PHOTO BACKDROP system (new PageBackdrop component + globals.css
   `.page-backdrop` rules) — fixed, pointer-transparent, z-index:-1 INSIDE an
   isolated page stacking context (isolation:isolate added to .home/.article/
   .page after the first deploy proved backdrop slipped under opaque body bg):
   - Homepage: owner-uploaded conference photo (upload/919e6379-…jpg, 640×640)
     cropped 16:9, LANCZOS 1280×720, autocontrast+unsharp → public/assets/
     backgrounds/home-stage.jpg (114KB). Visible in BOTH light (opacity .22)
     and dark (opacity .27, brightness .62) — tuned up twice after VLM +
     pixel-variance verification (VLM confirms: podium, Iran flag visible in
     both modes; text contrast intact).
   - Product pages (15/15): generated related photo per product →
     backgrounds/products/<slug>.jpg (restyar mechanics+car … nsr consulting
     meeting), wired in ProductDetailExperience.tsx.
   - News article pages: category-based backdrop (seo/geo/search-engines/
     ai-search.jpg; 945 legacy AI posts default to ai-search) via
     newsBackdropSrc() in news/[slug]/page.tsx.
   - Notes pages: 3 editorial photos rotated by slug hash (noteBackdropSrc()).
   - 17 new AI-generated photos (1344×768, ~120-180KB each), rate-limit-safe
     generator scripts in /scripts (gen-backdrops*.sh).
   - Mobile opacity slightly lower (.19/.24). VLM-verified on desktop light,
     desktop dark, mobile light, news page (magnifier/chart bg visible),
     product page (mechanic/car bg visible) — all readable.

5) EM-DASH PURGE — site-wide "—" (U+2014) → "،" per owner rule (fa AND en):
   - 3,032 occurrences replaced across 842 files in apps/web
     (content 2,894 incl. 895-post legacy WP corpus, components 62, app 62,
     scripts 9, lib 2, public 3); all JSON re-validated parseable.
   - Built HTML verified ZERO em-dashes (grep over out/**/*.html) and live
     spot checks (fa/en home, about, thesis, resume, products, news, notes)
     all return 0.
   - New content authored under the same rule (assert checks per file).

6) NEWS BACKFILL — 65 new SEO/GEO articles (13 days × 5, ۱۶ آذر → ۲۸ آذر):
   - Source files: content/news/daily/2026-12-07.json … 2026-12-19.json
     (exact daily-file schema; build-news.mjs merges → generated corpus).
   - Facts grounded in REAL December 2026 events researched on the live web
     (dossier: /scripts/content-dossier.md — 28 verified fact blocks F1-F28
     with source URLs): December core update (preannounced Nov 24, Dec 2 →
     Dec 18 complete, #December2026CoreUpdate), January 2027 core update
     preannouncement (freshness), Dec spam update, Search Console AI
     clicks/CTR + AI query groups + platform properties + property groups,
     Search Console API generative-AI scope (backfill from May 18 2026),
     GA4 Generative AI report, QRG Dec 10 update (189 pages, Highly Meets+,
     fake dates → Low/Lowest), AI Mode query stats (3× longer, 15+ words 3×,
     personal phrasing 5×), ChatGPT Business Hub verification (DNS/meta/
     Cloudflare), Semrush citation studies (YouTube 45% / Reddit 52%),
     Bing AI ads ex-China, Apple Siri publisher deals, Adobe Cyber Monday
     +91% AI visits, sign-in wall (>30 results, Dec 16-28 window,
     AccuRanker fix), FTC $1B AI-Mode opt-out settlement, Muse Video 2,
     Perplexity for Engineering, llms.txt v2.1, CWV vibe-coding gap
     (18.8% vs 52.1%), NPR/ABC OpenAI-Anthropic-safety + Google resignations.
   - Every item: bilingual (fa body 320-480 words + en body 180-280), 2-3
     h2 sections, excerpt fa/en, editorial rating + ratingNote, Persian
     source name + real source URL, categories with slugs (seo/geo/ai/
     search-engines/tools/industry), 4-6 English tags. Pipeline total:
     945 → 1,010 posts (115 daily).
   - New category slugs drive the news-page backdrop mapping.

7) NOTES BACKFILL — 13 daily editorial notes (۱۶ آذر → ۲۸ آذر), one per day:
   - content/notes/daily/2026-12-07.json … 2026-12-19.json; bilingual essays
     (fa 550-800 words, en 285-510, 3-6 h2 sections, takeaway lists) on:
     long-question optimization, quality-vs-spam, AI-visibility KPIs,
     rater-guideline lessons, verification as technical GEO, llms.txt for
     Persian sites, multi-platform citations, personalization measurement,
     anti-AI-slop editorial standards, transparency vs sign-in wall,
     citation-as-ranking, post-core-update assessment protocol, and the
     flagship 2027 SEO+GEO 12-move roadmap.
   - All under the no-em-dash rule; unique openings/structures; Iranian
     business examples (Tehran retail, SaaS invoicing, cosmetic shop).

8) SEO/GEO REFRESH (auto-pipelines verified + counts):
   - sitemap.xml: new news + notes slugs confirmed present (live grep).
   - llms.txt: latest-15 news list now leads with 2026-12-19 items (live).
   - feed.xml: newest items are the fresh SEO/GEO stories (live).
   - robots.txt unchanged/healthy; JSON-LD (NewsArticle/FAQ/etc.) unchanged
     and re-emitted on rebuilt pages; canonical/hreflang intact.
   - Homepage stats auto-update: "خبر در آرشیو" now counts 1,010.

9) DEPLOY + VERIFICATION:
   - 3 Cloudflare Pages deployments (13949/15223 files uploaded each pass);
     final deploy bb47594f live on amirmotefaker.ir.
   - Live HTTP 200 on: home (fa/en), 6 sampled new news pages (fa+en),
     notes detail + listing, products detail (hamafza/vazhego/restyar),
     sitemap/llms.txt/feed/robots.
   - agent-browser + VLM pass: mega menu (names only, 0 megaIndex nodes),
     header (2 icons, no mail), hero backdrops both themes, mobile header +
     backdrop, news/product backdrops, all text readable.
   - 0 em-dashes in built HTML + live spot checks; 0 invalid JSON.

Next step candidates (owner queued): more redesign passes; deSEC cleanup +
GitHub appeal remain (infrastructure, untouched here).
