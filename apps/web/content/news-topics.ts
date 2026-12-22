/**
 * content/news-topics.ts — v27 (2026-12-22): canonical news topic taxonomy.
 *
 * Owner request: the newsroom must be organized around 13 dedicated topic
 * hubs (فناوری اطلاعات، هوش مصنوعی، شبکه، امنیت اطلاعات، بازاریابی، فروش،
 * کارآفرینی، توسعه کسب‌وکار، مشاوره، مدیریت، دیجیتال مارکتینگ، SEO، GEO),
 * each with its own page at /fa|en/news/topics/<slug> and deep internal
 * links across notes, products and article bodies.
 *
 * Matching model (see lib/news-topics.ts):
 *   categorySlugs — legacy/daily category slugs that map directly (+2)
 *   strong        — unambiguous topic terms, one hit is enough   (+2)
 *   weak         — supporting terms, two hits needed             (+1 each)
 * A post joins a topic hub when its total score is >= 2.
 */

export type NewsTopic = {
  slug: string;
  /** Short chip name (cards, clouds). */
  nameFa: string;
  nameEn: string;
  /** Page H1 / display title. */
  titleFa: string;
  titleEn: string;
  /** Hero lead paragraph on the topic page. */
  leadFa: string;
  leadEn: string;
  /** SEO meta description. */
  descFa: string;
  descEn: string;
  categorySlugs: string[];
  strong: string[];
  weak: string[];
};

export const newsTopics: NewsTopic[] = [
  {
    slug: "it",
    nameFa: "فناوری اطلاعات",
    nameEn: "IT",
    titleFa: "فناوری اطلاعات",
    titleEn: "Information Technology",
    leadFa:
      "اخبار و تحلیل‌های فناوری اطلاعات؛ از نرم‌افزار و سرویس‌های ابری تا تراشه‌ها، زیرساخت و سیستم‌های سازمانی که ستون فقرات اقتصاد دیجیتال را می‌سازند.",
    leadEn:
      "Information-technology news and analysis: software, cloud services, chips, infrastructure and the enterprise systems that hold up the digital economy.",
    descFa:
      "آرشیو اخبار و تحلیل فناوری اطلاعات؛ نرم‌افزار، رایانش ابری، نیمه‌هادی‌ها، زیرساخت و سیستم‌های سازمانی — مرور تحریریه با امتیاز ۱ تا ۵.",
    descEn:
      "IT news and analysis archive: software, cloud, semiconductors, infrastructure and enterprise systems — with editorial ratings from 1 to 5.",
    categorySlugs: [
      "فناوری", "تکنولوژی", "نرمافزار", "سختافزار", "تراشه", "دیتاسنتر",
      "مراکز-داده", "اپلیکیشن", "برنامه-نویسی", "زیرساخت", "tools", "industry", "صنعت", "نوآوری",
    ],
    strong: [
      "فناوری اطلاعات", "information technology", "software", "cloud", "computing",
      "chip", "gpu", "hardware", "semiconductor", "data center", "datacenter",
      "دیتاسنتر", "مراکز داده", "پرونده", "پایگاه داده", "database", "saas",
      "linux", "windows", "open source", "متن باز", "microsoft", "github",
      "developer", "توسعه دهنده", "programming", "برنامه نویسی", "پلتفرم", "platform",
      "enterprise", "زیرساخت", "infrastructure", "supercomputer", "کوانتومی", "quantum",
    ],
    weak: [
      "فناوری", "technology", "app", "اپلیکیشن", "application", "api", "کوبر", "linux",
      "server", "servers", "distributed", "edge", "datalake", "big data", "کلان داده",
    ],
  },
  {
    slug: "ai",
    nameFa: "هوش مصنوعی",
    nameEn: "AI",
    titleFa: "هوش مصنوعی",
    titleEn: "Artificial Intelligence",
    leadFa:
      "پوشش اختصاصی هوش مصنوعی؛ مدل‌های زبانی بزرگ، عامل‌های هوشمند، مدل‌های مولد، تحقیقات پیشرو و اقتصادِ شرکتی که بر مدار هوش مصنوعی می‌چرخد.",
    leadEn:
      "Dedicated artificial-intelligence coverage: large language models, agents, generative models, frontier research and the AI-first economy.",
    descFa:
      "اخبار و تحلیل هوش مصنوعی؛ مدل‌های زبانی، عامل‌های هوشمند، مدل‌های مولد، تحقیقات و اقتصاد هوش مصنوعی — به‌روزرسانی روزانه با امتیاز تحریریه.",
    descEn:
      "AI news and analysis: language models, agents, generative models, research and the AI economy — updated daily with editorial ratings.",
    categorySlugs: [
      "هوش-مصنوعی", "ai", "هوش-مصنوعی-مولد", "عاملهای-هوشمند", "عاملهای-مستقل-هوش-مصنوعی", "چت-بات",
    ],
    strong: [
      "هوش مصنوعی", "artificial intelligence", "machine learning", "یادگیری ماشین",
      "deep learning", "یادگیری عمیق", "neural network", "شبکه عصبی", "llm", "large language model",
      "gpt", "chatgpt", "openai", "anthropic", "claude", "gemini", "deepmind", "deepseek",
      "xai", "grok", "chatbot", "چت بات", "generative", "مولد", "agentic", "agent",
      "عامل", "agi", "superintelligence", "ابزارهای هوشمند", "llama", "mistral",
      "copilot", "midjourney", "diffusion", "transformer", "پرامپت", "prompt",
    ],
    weak: [
      "ai", "الگوریتم", "algorithm", "training", "آموزش مدل", "fine-tuning", "dataset",
      "پرایم سیستم", "هوشمند", "intelligen",
    ],
  },
  {
    slug: "networking",
    nameFa: "شبکه",
    nameEn: "Networking",
    titleFa: "شبکه و ارتباطات",
    titleEn: "Networking & Connectivity",
    leadFa:
      "دنیای شبکه و ارتباطات؛ اینترنت، فیبر نوری، اینترنت ماهواره‌ای، شبکه‌های ۵G و زیرساخت انتقال داده که همه چیز را به هم وصل می‌کند.",
    leadEn:
      "Networking and connectivity: the internet backbone, fiber, satellite internet, 5G networks and the data-transfer infrastructure that connects everything.",
    descFa:
      "اخبار شبکه و ارتباطات؛ اینترنت، فیبر نوری، اینترنت ماهواره‌ای، 5G، پروتکل‌ها و زیرساخت انتقال داده با تحلیل تحریریه.",
    descEn:
      "Networking news: internet backbone, fiber, satellite internet, 5G, protocols and data-transfer infrastructure with editorial analysis.",
    categorySlugs: ["شبکه", "network", "حمل-و-نقل", "برق"],
    strong: [
      "networking", "اینترنت", "internet", "5g", "6g", "dns", "cdn", "vpn",
      "wi-fi", "wifi", "router", "روتر", "سوئیچ", "switch", "bandwidth", "پهنای باند",
      "fiber", "فیبر نوری", "optical", "starlink", "satellite", "ماهواره", "protocol",
      "پروتکل", "packet", "پکت", "backbone", "cisco", "juniper", "isp",
      "connectivity", "اتصال", "latency", "تاخیر", "تأخیر", "transit",
    ],
    weak: [
      "شبکه", "network", "telecom", "مخابرات", "band", "پهنای", "edge network",
      "mesh", "gateway", "دروازه", "اینت", "lan",
    ],
  },
  {
    slug: "security",
    nameFa: "امنیت اطلاعات",
    nameEn: "Security",
    titleFa: "امنیت اطلاعات",
    titleEn: "Information Security",
    leadFa:
      "امنیت اطلاعات و فضای سایبری؛ آسیب‌پذیری‌ها، باج‌افزارها، حریم خصوصی، رمزنگاری و پاسخ صنعت به تهدیدهایی که هر روز جدی‌تر می‌شوند.",
    leadEn:
      "Information security and cyber defense: vulnerabilities, ransomware, privacy, encryption and how the industry answers ever-growing threats.",
    descFa:
      "اخبار امنیت اطلاعات و سایبری؛ آسیب‌پذیری‌ها، هک، باج‌افزار، حریم خصوصی و رمزنگاری — پوشش مستمر با امتیاز تحریریه.",
    descEn:
      "Information-security news: vulnerabilities, hacking, ransomware, privacy and encryption — continuously covered with editorial ratings.",
    categorySlugs: ["امنیت-و-هک", "سایبری", "امنیت"],
    strong: [
      "امنیت", "security", "cybersecurity", "cyber", "سایبری", "هک", "هکر", "hack",
      "hacker", "breach", "نفوذ", "vulnerability", "آسیب پذیری", "آسیب‌پذیری",
      "zero-day", "zero day", "ransomware", "باج", "phishing", "فیشینگ", "malware",
      "بدافزار", "exploit", "ddos", "backdoor", "trojan", "spyware", "password",
      "رمز عبور", "encryption", "رمزنگاری", "حریم خصوصی", "privacy", "gdpr",
      "امنیت اطلاعات", "information security", "authentication", "احراز هویت",
    ],
    weak: [
      "اطلاعات", "کلاهبرداری", "fraud", "steal", "سرقت", "leak", "افشا", "scam",
      "قفل", "lockbit", "keylogger",
    ],
  },
  {
    slug: "marketing",
    nameFa: "بازاریابی",
    nameEn: "Marketing",
    titleFa: "بازاریابی",
    titleEn: "Marketing",
    leadFa:
      "بازاریابی و برند؛ استراتژی‌های رساندن پیام به بازار، کمپین‌ها، برندسازی و تحلیل رفتار مشتری در دنیایی که فناوری قواعد بازی را تغییر داده است.",
    leadEn:
      "Marketing and brand: how messaging reaches the market — campaigns, positioning, brand building and customer-behavior analysis in a tech-driven world.",
    descFa:
      "اخبار و تحلیل بازاریابی و برندینگ؛ کمپین‌ها، پوزیشنینگ، رفتار مشتری و استراتژی بازار با نگاه تحریریه امیر متفکر.",
    descEn:
      "Marketing news and analysis: campaigns, positioning, customer behavior and market strategy through Amir Motefaker's editorial lens.",
    categorySlugs: ["تبلیغات", "بازاریابی"],
    strong: [
      "بازاریابی", "marketing", "برند", "brand", "advertising", "تبلیغات", "تبلیغ",
      "کمپین", "campaign", "branding", "برندینگ", "positioning", "پوزیشنینگ",
      "بازاریابی محتوایی", "content marketing", "market research", "تحقیقات بازار",
      "messaging", "پیام رسان", "audience", "مخاطب", "loyalty", "وفاداری",
    ],
    weak: [
      "بازار", "market", "promotion", "ترویج", "pr", "روابط عمومی", "sponsor",
      "حامی مالی", "ecommerce", "فروشگاه", "retail", "خرده فروشی", "خردهفروشی",
    ],
  },
  {
    slug: "sales",
    nameFa: "فروش",
    nameEn: "Sales",
    titleFa: "فروش و بازار",
    titleEn: "Sales",
    leadFa:
      "فروش و شاخص‌های بازار؛ قراردادهای بزرگ، درآمد شرکت‌ها، رشد فروش نیمه‌هادی و خدمات ابری و درس‌هایی که از اعداد بازار می‌توان گرفت.",
    leadEn:
      "Sales and market indicators: big contracts, company revenues, semiconductor and cloud sales growth — and the lessons hidden in the numbers.",
    descFa:
      "اخبار فروش و اعداد بازار؛ قراردادها، درآمد و رشد فروش شرکت‌های فناوری با جمع‌بندی تحریریه.",
    descEn:
      "Sales news and market numbers: contracts, revenue and sales growth across technology companies with editorial summaries.",
    categorySlugs: ["فروش"],
    strong: [
      "فروش", "sales", "selling", "فروشنده", "seller", "customer", "مشتری",
      "crm", "conversion", "نرخ تبدیل", "revenue", "درآمد", "قرارداد", "contract",
      "deal", "پایپلاین", "pipeline", "subscription", "اشتراک", "retention",
      "بازگشت مشتری", "upsell", "cross-sell", "سبد خرید", "cart", "checkout",
    ],
    weak: [
      "sell", "خریدار", "buyer", "purchase", "سفارش", "order", "قیمت", "price",
      "tariff", "تعرفه", "بها", "گرفت", "پرداخت", "payment",
    ],
  },
  {
    slug: "entrepreneurship",
    nameFa: "کارآفرینی",
    nameEn: "Entrepreneurship",
    titleFa: "کارآفرینی و استارتاپ",
    titleEn: "Entrepreneurship",
    leadFa:
      "کارآفرینی و دنیای استارتاپ‌ها؛ سرمایه‌گذاری خطرپذیر، شتاب‌دهنده‌ها، ارزش‌گذاری‌ها و مسیر بنیان‌گذارهایی که از ایده به محصول می‌رسند.",
    leadEn:
      "Entrepreneurship and the startup world: venture capital, accelerators, valuations and the founder journey from idea to product.",
    descFa:
      "اخبار کارآفرینی و استارتاپ؛ سرمایه‌گذاری خطرپذیر، ارزش‌گذاری، شتاب‌دهنده‌ها و درس‌های بنیان‌گذاری با امتیاز تحریریه.",
    descEn:
      "Entrepreneurship news: venture capital, valuations, accelerators and founder lessons with editorial ratings.",
    categorySlugs: ["استارتاپ", "کارآفرینی"],
    strong: [
      "کارآفرینی", "entrepreneur", "entrepreneurship", "استارتاپ", "startup",
      "founder", "بنیانگذار", "بنیان‌گذار", "venture", "vc", "سرمایه گذاری",
      "سرمایهگذاری", "accelerator", "شتاب دهنده", "شتاب‌دهنده", "incubator",
      "مرکز رشد", "unicorn", "شاخ", "valuation", "ارزش گذاری", "ارزش‌گذاری",
      "ipo", "عرضه اولیه", "seed", "بذر", "bootstrap", "pitch", "demo day",
      "crowdfunding", "سرمایه مردمی",
    ],
    weak: [
      "بنیان", "بوسه", "موسس", "مؤسس", "co-founder", "cofounder", "series a",
      "series b", "پیش‌بذر", "پیش بذر", "فرصت", "venture capital",
    ],
  },
  {
    slug: "business-development",
    nameFa: "توسعه کسب‌وکار",
    nameEn: "Business Dev",
    titleFa: "توسعه کسب‌وکار",
    titleEn: "Business Development",
    leadFa:
      "توسعه کسب‌وکار؛ استراتژی رشد، مدل‌های درآمدزایی، اتحادها و همکاری‌های استراتژیک و اقتصاد واحدی که پشت هر تصمیم کسب‌وکاری می‌نشیند.",
    leadEn:
      "Business development: growth strategy, monetization models, alliances and strategic partnerships — plus the unit economics behind every decision.",
    descFa:
      "اخبار و تحلیل توسعه کسب‌وکار؛ استراتژی رشد، مدل کسب‌وکار، همکاری‌ها، سرمایه‌گذاری و اقتصاد واحد.",
    descEn:
      "Business-development news and analysis: growth strategy, business models, partnerships, investment and unit economics.",
    categorySlugs: [
      "کسبوکار", "استراتژیک", "تجارت", "اقتصاد", "سرمایهگذاری", "بورس", "سهام", "صادرات", "اقتصاد-دیجیتال",
    ],
    strong: [
      "توسعه کسب", "business development", "business model", "مدل کسب", "مدل درآمدی",
      "growth", "رشد", "strategy", "استراتژی", "راهبرد", "expansion", "بسط",
      "partnership", "همکاری", "funding", "تامین مالی", "تأمین مالی", "investment",
      "سرمایه", "monetization", "درآمد زا", "درآمدزا", "unit economics", "اقتصاد واحد",
      "economy", "اقتصاد", "trade", "تجارت", "بازرگانی", "b2b", "b2c",
      "enterprise value", "ارزش افزوده", "profitability", "سود", "margin",
      "حاشیه سود", "valuation gap", "scale", "مقیاس",
    ],
    weak: [
      "business", "کسب و کار", "کسبوکار", "شرکت", "company", "corporate", "سازمانی",
      "industry", "merge", "ادغام", "acquisition", "تملیک", "خرید", "billion",
      "میلیارد", "trillion", "هزار میلیارد", "milliard", "تحریم", "sanction",
    ],
  },
  {
    slug: "consulting",
    nameFa: "مشاوره",
    nameEn: "Consulting",
    titleFa: "مشاوره و تحلیل",
    titleEn: "Consulting",
    leadFa:
      "مشاوره و تحلیل کسب‌وکار؛ گزارش‌های بزرگ مشاوران استراتژیک و تحلیلگران و آنچه مدیران را در تصمیم‌های فناورانه راهنمایی می‌کند.",
    leadEn:
      "Consulting and advisory coverage: the big strategy houses and analysts, and what they tell decision-makers about technology choices.",
    descFa:
      "اخبار و گزارش‌های مشاوره و تحلیل کسب‌وکار؛ مشاوران استراتژیک، تحلیلگران و روندهای تصمیم‌سازی.",
    descEn:
      "Consulting and advisory news: strategy consultants, analysts and the trends shaping executive decisions.",
    categorySlugs: ["مشاوره"],
    strong: [
      "مشاوره", "consulting", "consultant", "advisory", "advisor", "مشاور",
      "mckinsey", "gartner", "forrester", "bcg", "bain", "idc", "analyst",
      "تحلیلگر", "counsel", "roadmap تحلیل", "بزرگ گزارش",
    ],
    weak: [
      "گزارش", "report", "پیش بینی", "پیش‌بینی", "forecast", "پیمایش", "survey",
      "بررسی", "insight", "بینش",
    ],
  },
  {
    slug: "management",
    nameFa: "مدیریت",
    nameEn: "Management",
    titleFa: "مدیریت و رهبری",
    titleEn: "Management",
    leadFa:
      "مدیریت و رهبری؛ منابع انسانی، بهره‌وری، فرهنگ سازمانی، تصمیم‌های مدیران ارشد و ابزارهایی که تیم‌ها را هدایت می‌کنند.",
    leadEn:
      "Management and leadership: human resources, productivity, organizational culture, executive decisions and the tools that steer teams.",
    descFa:
      "اخبار مدیریت و رهبری؛ منابع انسانی، بهره‌وری، فرهنگ سازمانی و تصمیم‌های مدیران ارشد با تحلیل تحریریه.",
    descEn:
      "Management news: HR, productivity, organizational culture and executive decisions with editorial analysis.",
    categorySlugs: ["منابع-انسانی", "استخدام", "سازمان", "مدیریت", "آموزش"],
    strong: [
      "مدیریت", "management", "leadership", "رهبری", "hr", "human resources",
      "منابع انسانی", "organization", "سازمان", "hiring", "استخدام", "recruit",
      "کارمند", "employee", "workforce", "نیروی کار", "ceo", "مدیرعامل",
      "executive", "productivity", "بهره وری", "بهره‌وری", "project management",
      "مدیریت پروژه", "مدیریت ریسک", "risk management", "team", "تیم", "okr",
      "kpi", "budget", "بودجه", "workplace", "محیط کار", "remote work", "کار از راه دور",
      "فرهنگ سازمانی", "culture", "manager", "سازمانی",
    ],
    weak: [
      "leader", "راتبه", "télé", "بازسازی", "restructuring", "layoff", "اخراج",
      "استعداد", "talent", "reorg", "مدیر", "boss", "c-suite", "chief",
    ],
  },
  {
    slug: "digital-marketing",
    nameFa: "دیجیتال مارکتینگ",
    nameEn: "Digital Mktg",
    titleFa: "دیجیتال مارکتینگ",
    titleEn: "Digital Marketing",
    leadFa:
      "دیجیتال مارکتینگ؛ شبکه‌های اجتماعی، تبلیغات دیجیتال، اینفلوئنسرها و ابزارهای رشد آنلاین که مسیر رسیدن به مشتری را بازتعریف می‌کنند.",
    leadEn:
      "Digital marketing: social platforms, digital advertising, creators and the online-growth tooling that redefines the path to the customer.",
    descFa:
      "اخبار دیجیتال مارکتینگ؛ شبکه‌های اجتماعی، تبلیغات دیجیتال، اینفلوئنسر مارکتینگ و رشد آنلاین.",
    descEn:
      "Digital-marketing news: social media, digital advertising, influencer marketing and online growth.",
    categorySlugs: ["تولید-محتوا", "رسانه-و-سرگرمی"],
    strong: [
      "دیجیتال مارکتینگ", "digital marketing", "social media", "شبکه های اجتماعی",
      "شبکههای اجتماعی", "instagram", "اینستاگرام", "linkedin", "لینکدین",
      "tiktok", "تیک تاک", "youtube", "یوتیوب", "telegram", "تلگرام", "influencer",
      "اینفلوئنسر", "creator", "خالق محتوا", "content marketing", "بازاریابی محتوایی",
      "email marketing", "بازاریابی ایمیلی", "affiliate", "همکاری در فروش", "adtech",
      "funnel", "قیف فروش", "viral", "وایرال", "content creator", "user-generated",
      "محتوای کاربری", "adtech platform", "پیام رسان", "messaging app",
    ],
    weak: [
      "محتوا", "content", "کپسول", "streaming", "پخش", "podcast", "پادکست",
      "creator economy", "اقتصاد خالقان", "دنبال کننده", "follower", "engagement",
      "تعامل", "post", "پست",
    ],
  },
  {
    slug: "seo",
    nameFa: "سئو",
    nameEn: "SEO",
    titleFa: "سئو",
    titleEn: "SEO",
    leadFa:
      "سئو و بهینه‌سازی موتورهای جستجو؛ به‌روزرسانی‌های الگوریتم گوگل، رتبه‌بندی، لینک‌سازی و استراتژی محتوای ارگانیک.",
    leadEn:
      "SEO and search optimization: Google algorithm updates, rankings, link building and organic content strategy.",
    descFa:
      "اخبار و تحلیل سئو؛ به‌روزرسانی‌های الگوریتم گوگل، سرچ کنسول، رتبه‌بندی و استراتژی محتوای ارگانیک.",
    descEn:
      "SEO news and analysis: Google algorithm updates, Search Console, rankings and organic content strategy.",
    categorySlugs: ["seo"],
    strong: [
      "سئو", "seo", "search engine", "موتور جستجو", "موتورهای جستجو", "serp",
      "backlink", "بک لینک", "core update", "search console", "سرچ کنسول",
      "الگوریتم گوگل", "ranking", "رتبه بندی", "رتبه‌بندی", "crawl", "کرال",
      "indexing", "ایندکس", "organic", "ارگانیک", "link building", "لینک سازی",
      "لینکسازی", "on-page", "technical seo", "keyword research", "تحقیق کلیدواژه",
      "کلیدواژه", "دیده شدن", "visibility",
    ],
    weak: [
      "گوگل", "google", "جستجو", "search", "query", "کوئری", "ترافیک", "traffic",
      "کلیک", "click", "rich result", "نتیجه غنی", "schema", "اسکیما",
    ],
  },
  {
    slug: "geo",
    nameFa: "GEO",
    nameEn: "GEO",
    titleFa: "جیئو (GEO)",
    titleEn: "GEO",
    leadFa:
      "جیئو (GEO) یا بهینه‌سازی برای موتورهای مولد؛ استناد در پاسخ‌های هوش مصنوعی، llms.txt، Perplexity و جستجوی ChatGPT — آینده دیده شدن در عصر پاسخ‌های تولیدشده.",
    leadEn:
      "GEO (Generative Engine Optimization): getting cited inside AI answers — llms.txt, Perplexity, ChatGPT Search and the future of visibility in the answer era.",
    descFa:
      "اخبار و راهنمای جیئو (GEO)؛ بهینه‌سازی برای موتورهای مولد، استناد در پاسخ‌های هوش مصنوعی، llms.txt و جستجوی هوشمند.",
    descEn:
      "GEO news and guidance: generative-engine optimization, AI answer citations, llms.txt and AI-powered search.",
    categorySlugs: ["geo"],
    strong: [
      "geo", "جیئو", "جی ئو", "generative engine", "answer engine", "llms.txt",
      "ai search", "جستجوی هوشمند", "جست و جوی هوشمند", "perplexity", "ai overviews",
      "ai-overviews", "chatgpt search", "جستجوی chatgpt", "citation", "استناد",
      "answer engine optimization", "e-e-a-t", "eeat", "llm seo", "بهره گیری از",
      "engine optimization", "aio", "sge",
    ],
    weak: [
      "موتور مولد", "generative", "پاسخ هوشمند", "چت بات جستجو", "rag",
      "دیده شدن در هوش مصنوعی", "بخوانند", "خلاصه هوشمند", "answer",
    ],
  },
];

export function getTopicBySlug(slug: string): NewsTopic | undefined {
  return newsTopics.find((topic) => topic.slug === slug);
}
