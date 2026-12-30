import { canonicalProductPortfolio } from "@/content/canonical-product-portfolio";
import type { Product } from "@/content/product-portfolio";
import { brandRegistry } from "@/content/brand-registry";

const clone = (product: Product, patch: Partial<Product>): Product => ({ ...product, ...patch } as Product);

const liveSlugs = new Set([
  "restyar",
  "primesys",
  "linkresan",
  "farsio",
  "fahmio",
  "zobdino",
  "idehjo",
  "tasvia",
  "vayran",
  "darmic",
  "filmtrack",
  "hamafza",
  "dbaexam",
  "vazhego",
  "nsr",
]);

function baseProduct(slug: string) {
  return canonicalProductPortfolio.find((product) => product.slug === slug);
}

function syntheticProduct(input: {
  slug: string;
  name: string;
  domain: string;
  industryFa: string;
  industryEn: string;
  category: string;
  positioning: string;
  shortDescriptionFa: string;
  shortDescriptionEn: string;
  titleFa: string;
  titleEn: string;
  problemFa: string[];
  problemEn: string[];
  solutionFa: string;
  solutionEn: string;
  capabilitiesFa: string[];
  capabilitiesEn: string[];
  audienceFa: string;
  audienceEn: string;
  currentProductFa: string;
  currentProductEn: string;
  productPromiseFa: string;
  productPromiseEn: string;
  roadmapFa: string[];
  roadmapEn: string[];
  filterGroup?: Product["filterGroup"];
  related?: string[];
}): Product {
  const template = canonicalProductPortfolio[0];
  if (!template) throw new Error("Canonical product template is unavailable");

  const filterGroup: Product["filterGroup"] =
    input.filterGroup ?? (input.slug === "darmic" ? "AI & Intelligent Products" : "Digital Platforms");

  return clone(template, {
    slug: input.slug,
    name: input.name,
    domain: input.domain,
    status: "live",
    featured: true,
    industry: input.industryEn,
    industryFa: input.industryFa,
    industryEn: input.industryEn,
    category: input.category,
    categoryFa: input.industryFa,
    categoryEn: input.category,
    positioning: input.positioning,
    filterGroup,
    shortDescriptionFa: input.shortDescriptionFa,
    shortDescriptionEn: input.shortDescriptionEn,
    tags: [],
    hero: {
      ...template.hero,
      eyebrow: input.industryEn.toUpperCase(),
      titleFa: input.titleFa,
      titleEn: input.titleEn,
      descriptionFa: input.shortDescriptionFa,
      descriptionEn: input.shortDescriptionEn,
      primaryCtaFa: "ورود به سایت محصول",
      primaryCtaEn: "Visit product",
      secondaryCtaFa: "تماس و همکاری",
      secondaryCtaEn: "Contact",
    },
    problemFa: input.problemFa,
    problemEn: input.problemEn,
    solutionFa: input.solutionFa,
    solutionEn: input.solutionEn,
    capabilities: input.capabilitiesEn,
    capabilitiesFa: input.capabilitiesFa,
    capabilitiesEn: input.capabilitiesEn,
    technology: [],
    visionFa: input.titleFa,
    visionEn: input.titleEn,
    missionFa: input.solutionFa,
    missionEn: input.solutionEn,
    roadmapFa: input.roadmapFa,
    roadmapEn: input.roadmapEn,
    audienceFa: input.audienceFa,
    audienceEn: input.audienceEn,
    currentProductFa: input.currentProductFa,
    currentProductEn: input.currentProductEn,
    productPromiseFa: input.productPromiseFa,
    productPromiseEn: input.productPromiseEn,
    amirRoleFa: "بنیان‌گذار و هدایت‌کننده استراتژی، طراحی محصول و مسیر توسعه.",
    amirRoleEn: "Founder, directing strategy, product design and development roadmap.",
    visualDirectionFa: "طراحی مینیمال، حرفه‌ای و محصول‌محور متناسب با هویت برند.",
    futureDirections: [],
    related: input.related ?? [],
  });
}

const vayran = syntheticProduct({
  slug: "vayran",
  name: "Vairan",
  domain: "vairan.ir",
  industryFa: "گردشگری هوشمند",
  industryEn: "TravelTech",
  category: "AI Tourism Platform",
  positioning: "AI-powered travel companion for Iran",
  shortDescriptionFa: "وایران همراه هوشمند سفر برای کشف مقصد، برنامه‌ریزی سفر و دسترسی بهتر به تجربه‌های واقعی ایران است.",
  shortDescriptionEn: "Vairan is an AI-powered travel companion for destination discovery, trip planning and better access to authentic experiences across Iran.",
  titleFa: "کشف هوشمند ایران، از مقصد تا تجربه.",
  titleEn: "Discover Iran intelligently, from destination to experience.",
  problemFa: ["اطلاعات سفر ایران میان منابع متعدد پراکنده است.", "برنامه‌ریزی یک سفر قابل اعتماد و شخصی‌سازی‌شده زمان‌بر است."],
  problemEn: ["Iran travel information is fragmented across many sources.", "Building a reliable and personalized itinerary takes time."],
  solutionFa: "وایران داده مقصد، پیشنهاد هوشمند و برنامه سفر را در یک تجربه یکپارچه گردشگری کنار هم قرار می‌دهد.",
  solutionEn: "Vairan combines destination intelligence, recommendations and trip planning in one travel experience.",
  capabilitiesFa: ["کشف مقصد", "برنامه‌ریزی سفر", "پیشنهاد هوشمند", "اطلاعات گردشگری ایران", "ساخت تجربه سفر شخصی‌تر"],
  capabilitiesEn: ["Destination discovery", "Trip planning", "AI recommendations", "Iran travel intelligence", "Personalized travel experience"],
  audienceFa: "مسافران ایرانی و گردشگرانی که می‌خواهند ایران را دقیق‌تر و هوشمندتر کشف کنند.",
  audienceEn: "Travelers who want a clearer, smarter way to discover and plan trips across Iran.",
  currentProductFa: "تمرکز فعلی وایران روی ساخت تجربه کشف مقصد و برنامه‌ریزی سفر با داده و پیشنهاد هوشمند است.",
  currentProductEn: "Vairan currently focuses on destination discovery and trip planning powered by structured travel data and intelligent recommendations.",
  productPromiseFa: "از تصمیم برای سفر تا کشف تجربه مناسب، مسیر را کوتاه‌تر و روشن‌تر کند.",
  productPromiseEn: "Make the path from travel intent to the right experience shorter and clearer.",
  roadmapFa: ["گسترش پوشش مقصدهای ایران", "بهبود پیشنهادهای شخصی‌سازی‌شده", "تکمیل تجربه برنامه سفر"],
  roadmapEn: ["Expand destination coverage across Iran", "Improve personalized recommendations", "Complete the trip-planning experience"],
});

const darmic = syntheticProduct({
  slug: "darmic",
  name: "Darmic",
  domain: "darmic.ir",
  industryFa: "سلامت دیجیتال",
  industryEn: "HealthTech",
  category: "Personal Health Intelligence",
  positioning: "Personal health intelligence with structured medical information",
  shortDescriptionFa: "دارمیک هوش سلامت شخصی برای ارائه اطلاعات سلامت ساختاریافته، پاسخ‌های تحلیلی و کمک به درک بهتر موضوعات پزشکی است.",
  shortDescriptionEn: "Darmic is a personal health intelligence platform for structured health information, analytical answers and clearer understanding of medical topics.",
  titleFa: "اطلاعات سلامت روشن‌تر، ساختاریافته‌تر و قابل فهم‌تر.",
  titleEn: "Clearer, structured and more understandable health information.",
  problemFa: ["اطلاعات سلامت آنلاین اغلب پراکنده و بدون ساختار مناسب است.", "کاربر برای فهم یک موضوع پزشکی مجبور است میان منابع مختلف جابه‌جا شود."],
  problemEn: ["Online health information is often fragmented and poorly structured.", "Users frequently have to move across multiple sources to understand one medical topic."],
  solutionFa: "دارمیک پرسش‌های سلامت را ساختاردهی می‌کند و اطلاعات تحلیلی، محتاطانه و قابل فهم ارائه می‌دهد.",
  solutionEn: "Darmic structures health questions and presents analytical, cautious and understandable health information.",
  capabilitiesFa: ["پرسش و پاسخ سلامت", "اطلاعات سلامت ساختاریافته", "تحلیل هوشمند", "محتوای پزشکی قابل فهم", "هدایت به تصمیم آگاهانه‌تر"],
  capabilitiesEn: ["Health Q&A", "Structured health information", "AI-assisted analysis", "Understandable medical content", "Better-informed decisions"],
  audienceFa: "کاربرانی که به دنبال فهم بهتر و ساختاریافته‌تر اطلاعات سلامت هستند.",
  audienceEn: "People looking for clearer and more structured health information.",
  currentProductFa: "تمرکز فعلی دارمیک روی تجربه پرسش‌وپاسخ سلامت، ساختاردهی اطلاعات و ارائه پاسخ‌های قابل فهم است.",
  currentProductEn: "Darmic currently focuses on health Q&A, structured information and understandable analytical responses.",
  productPromiseFa: "کمک کند کاربر موضوع سلامت را بهتر بفهمد؛ بدون جایگزین‌کردن تشخیص یا مراقبت حرفه‌ای پزشکی.",
  productPromiseEn: "Help users understand health topics more clearly without replacing professional medical diagnosis or care.",
  roadmapFa: ["گسترش صفحات تخصصی سلامت", "بهبود ساختار پاسخ‌ها", "تقویت تجربه دو‌زبانه و دسترسی‌پذیری"],
  roadmapEn: ["Expand specialist health pages", "Improve response structure", "Strengthen bilingual and accessible experiences"],
});

/* 2026-12-19 ، four new founder-confirmed products added to the public portfolio
   (hamafza, dbaexam, vazhego, nsr). Content verified against each product's own
   live site; all four destinations are live and public. */

const hamafza = syntheticProduct({
  slug: "hamafza",
  name: "HamAfza",
  domain: "businesslink.ir",
  industryFa: "شبکه‌سازی کسب‌وکار B2B",
  industryEn: "B2B Networking",
  category: "Professional B2B Networking Organization",
  positioning: "Professional B2B networking organization for Iran",
  shortDescriptionFa: "هم‌افزا بزرگ‌ترین سازمان شبکه‌سازی حرفه‌ای ایران است؛ جامعهٔ B2B اعتبارسنجی‌شده با تطبیق هدفمند انسانی و جلسات هفتگی ارجاع، دوزبانه.",
  shortDescriptionEn: "HamAfza is Iran's largest professional B2B networking organization: a vetted business community with human-matched weekly referral meetings, bilingual.",
  titleFa: "جایی که ارتباط به فرصت تبدیل می‌شود.",
  titleEn: "Where connections become opportunities.",
  problemFa: [
    "بیشتر رویدادهای شبکه‌سازی کسب‌وکار در ایران فرصت‌محور نیستند و بدون اعتبارسنجی و پیگیری، ارجاع واقعی تولید نمی‌کنند.",
    "کسب‌وکارهای B2B برای فروش از طریق اعتماد و ارجاع، به ساختاری منظم با جلسات، آیین و مسئولیت روشن نیاز دارند.",
  ],
  problemEn: [
    "Most business networking events in Iran are not opportunity-driven; without vetting and follow-up they produce no real referrals.",
    "B2B businesses that sell through trust and referrals need an organized structure with meetings, rituals and clear accountability.",
  ],
  solutionFa: "هم‌افزا جامعهٔ B2B اعتبارسنجی‌شده می‌سازد؛ با صندلی انحصاری هر صنعت، تطبیق هدفمند انسانی، آیین هفتگی ارجاع و معرفی گرم با پیگیری تا نتیجهٔ واقعی.",
  solutionEn: "HamAfza builds a vetted B2B community: one exclusive seat per industry, human-targeted matching, a weekly referral ritual and warm introductions followed through to real results.",
  capabilitiesFa: [
    "جامعهٔ B2B اعتبارسنجی‌شده",
    "صندلی انحصاری هر صنعت",
    "تطبیق هدفمند انسانی",
    "جلسات هفتگی ارجاع",
    "معرفی گرم و پیگیری تا نتیجه",
    "محرمانگی کامل",
    "دوزبانه: فارسی + انگلیسی",
    "فصل‌های منطقه‌ای",
  ],
  capabilitiesEn: [
    "Vetted B2B community",
    "One exclusive seat per industry",
    "Human-targeted matching",
    "Weekly referral meetings",
    "Warm introductions with follow-through",
    "Full confidentiality",
    "Bilingual: Persian + English",
    "Regional chapters",
  ],
  audienceFa: "کسب‌وکارهای B2B، مدیران فروش، مؤسسان و متخصصانی که فروش از طریق اعتماد و ارجاع برایشان حیاتی است.",
  audienceEn: "B2B businesses, sales leaders, founders and professionals for whom trust-based referral selling matters.",
  currentProductFa: "هم‌افزا امروز سازمانی زنده با فصل‌ها، جلسات هفتگی، آکادمی، دایرکتوری اعضا و موتور ارجاع برای جامعهٔ B2B ایران است.",
  currentProductEn: "HamAfza today is a live organization with chapters, weekly meetings, an academy, a member directory and a referral engine for Iran's B2B community.",
  productPromiseFa: "ارتباط را به فرصت تبدیل کند؛ با اعتماد، ساختار و پیگیری.",
  productPromiseEn: "Turn connections into opportunities through trust, structure and follow-through.",
  roadmapFa: ["گسترش فصل‌های منطقه‌ای", "تکمیل پلتفرم عضویت و موتور ارجاع", "توسعهٔ آکادمی و برنامه‌های پارتنر"],
  roadmapEn: ["Expand regional chapters", "Complete the membership platform and referral engine", "Grow the academy and partner programs"],
  filterGroup: "Digital Platforms",
  related: ["primesys", "linkresan"],
});

const dbaexam = syntheticProduct({
  slug: "dbaexam",
  name: "DBA Exam",
  domain: "dbaexam.github.io",
  industryFa: "آموزش و آمادگی آزمون",
  industryEn: "EdTech / Exam Preparation",
  category: "DBA Question Bank & Online Exam Platform",
  positioning: "Doctorate of Business Administration question bank and free online exam",
  shortDescriptionFa: "بانک سوالات آزمون DBA (دکتری مدیریت کسب‌وکار): ۵۰۰۰ سوال چهارگزینه‌ای و تشریحی در ۲۱ دسته با پاسخ صحیح و توضیح + آزمون آنلاین تعاملی رایگان.",
  shortDescriptionEn: "A DBA (Doctor of Business Administration) question bank: 5,000 multiple-choice and essay questions across 21 categories with answers and explanations, plus a free interactive online exam.",
  titleFa: "آزمون DBA، با تمرین هدفمند آماده شو.",
  titleEn: "Prepare for the DBA exam with focused practice.",
  problemFa: [
    "داوطلب‌های آزمون DBA به بانک سوال ساختاریافته، دسته‌بندی‌شده و با پاسخ تشریحی دسترسی منظمی ندارند.",
    "منابع پراکنده و کتاب‌های حجیم، تمرین هدفمند و سنجش پیشرفت را دشوار می‌کنند.",
  ],
  problemEn: [
    "DBA candidates lack structured, categorized question banks with worked answers for systematic preparation.",
    "Scattered resources and bulky books make focused practice and progress tracking difficult.",
  ],
  solutionFa: "بانک سوالات DBA پنج هزار سوال را در ۲۱ دستهٔ تخصصی ، از رهبری سازمانی، مذاکره و PMBOK7 تا PRINCE2، حقوق کسب‌وکار و تحول دیجیتال ، با پاسخ صحیح، توضیح و آزمون آنلاین تعاملی رایگان در یک جا جمع می‌کند.",
  solutionEn: "The DBA question bank brings 5,000 questions into 21 specialist categories ، from organizational leadership, negotiation and PMBOK7 to PRINCE2, business law and digital transformation ، with correct answers, explanations and a free interactive online exam in one place.",
  capabilitiesFa: [
    "۵۰۰۰ سوال چهارگزینه‌ای و تشریحی",
    "۲۱ دستهٔ تخصصی",
    "پاسخ صحیح + توضیح هر سوال",
    "آزمون آنلاین تعاملی رایگان",
    "رهبری، مذاکره، PMBOK7، PRINCE2، OKR",
    "صفحات اختصاصی مرور هر دسته",
    "دوزبانه: فارسی و انگلیسی",
  ],
  capabilitiesEn: [
    "5,000 multiple-choice and essay questions",
    "21 specialist categories",
    "Correct answer + explanation for each question",
    "Free interactive online exam",
    "Leadership, negotiation, PMBOK7, PRINCE2, OKR",
    "Dedicated review pages per category",
    "Bilingual: Persian and English",
  ],
  audienceFa: "داوطلب‌های آزمون دکتری مدیریت کسب‌وکار (DBA) و مدیرانی که می‌خواهند دانش مدیریتی خود را بسنجند.",
  audienceEn: "DBA candidates and managers who want to test and deepen their management knowledge.",
  currentProductFa: "محصول فعلی، بانک کامل ۵۰۰۰ سوالی در ۲۱ دسته با آزمون آنلاین رایگان و صفحات مرور اختصاصی هر دسته است.",
  currentProductEn: "The current product is the full 5,000-question bank across 21 categories with a free online exam and dedicated category review pages.",
  productPromiseFa: "تمرین هدفمند با سوال واقعی؛ راه کوتاه‌تر تا آمادگی آزمون DBA.",
  productPromiseEn: "Focused practice with real questions; a shorter path to DBA exam readiness.",
  roadmapFa: ["گسترش بانک سوال و دسته‌های جدید", "تقویت آزمون شبیه‌ساز با زمان‌بندی", "تحلیل پیشرفت داوطلب"],
  roadmapEn: ["Grow the question bank and add categories", "Strengthen the timed mock exam", "Add candidate progress analytics"],
  filterGroup: "Digital Platforms",
  related: ["fahmio", "idehjo"],
});

const vazhego = syntheticProduct({
  slug: "vazhego",
  name: "Vazhego",
  domain: "vazhego.github.io",
  industryFa: "ابزار سازندگان محتوا",
  industryEn: "Creator Tools / MediaTech",
  category: "Persian Teleprompter App",
  positioning: "First free offline Persian teleprompter",
  shortDescriptionFa: "اولین واژه‌گوی فارسیِ رایگان و آفلاین: متن را جلوی دوربین اجرا کنید؛ اسکرول روان، نیم‌فاصله و اعداد فارسیِ درست؛ بدون نصب، حساب و ارسال متن به هیچ سروری.",
  shortDescriptionEn: "The first free offline Persian teleprompter: run your script in front of the camera with smooth scrolling, correct half-spaces and Persian digits; no install, no account, no server upload.",
  titleFa: "از متن تا اجرا، بدون نصب و بدون حساب.",
  titleEn: "From script to delivery, no install, no account.",
  problemFa: [
    "واژه‌گوهای (تله‌پرامپتر) موجود فارسی را درست پشتیبانی نمی‌کنند؛ نیم‌فاصله، اعداد فارسی و متن ترکیبی به‌هم می‌ریزد.",
    "ابزارهای آنلاین بدون اینترنت کار نمی‌کنند و متن کاربر را به سرور می‌فرستند.",
  ],
  problemEn: [
    "Existing teleprompters do not handle Persian correctly; half-spaces, Persian digits and mixed text break apart.",
    "Online tools fail offline and upload the user's script to a server.",
  ],
  solutionFa: "واژه‌گو متن را جلوی دوربین اجرا می‌کند: اسکرول روان با سرعت هماهنگ با مکث شما، نیم‌فاصله و اعداد فارسیِ درست، ۱۰ سطح سرعت، کارکرد کامل بدون اینترنت و ارسال هیچ متنی به هیچ سروری.",
  solutionEn: "Vazhego runs your script in front of the camera: smooth speed-aware scrolling, correct half-spaces and Persian digits, 10 speed levels, fully functional offline with zero server uploads.",
  capabilitiesFa: [
    "اجرای متن جلوی دوربین",
    "۱۰۰٪ آفلاین بعد از اولین اجرا",
    "بدون نصب و بدون حساب",
    "۰ دادهٔ جمع‌آوری‌شده",
    "اسکرول با ۱۰ سطح سرعت",
    "نیم‌فاصله و اعداد فارسیِ درست",
    "RTL فارسی صحیح",
    "دوزبانه: فارسی و انگلیسی",
  ],
  capabilitiesEn: [
    "Script delivery in front of the camera",
    "100% offline after first load",
    "No install, no account",
    "Zero collected data",
    "10-level speed scrolling",
    "Correct half-spaces and Persian digits",
    "Proper RTL Persian",
    "Bilingual: Persian and English",
  ],
  audienceFa: "سازندگان محتوا، سخنرانان، مدرسان و هر کسی که جلوی دوربین متن اجرا می‌کند.",
  audienceEn: "Content creators, speakers, educators and anyone who delivers a script on camera.",
  currentProductFa: "محصول فعلی، واژه‌گوی تحت وب رایگان با اجرای زندهٔ متن، کارکرد کامل آفلاین و حریم خصوصی کامل است.",
  currentProductEn: "The current product is a free web teleprompter with live script playback, full offline operation and complete privacy.",
  productPromiseFa: "متن شما، دوربین شما؛ اجرای روان بدون نگرانی فنی.",
  productPromiseEn: "Your script, your camera; a fluent delivery with no technical friction.",
  roadmapFa: ["تقویت کنترل‌های اجرا و ضبط", "افزودن تنظیمات تایپوگرافی", "بهبود تجربهٔ دوزبانه"],
  roadmapEn: ["Strengthen playback and recording controls", "Add typography settings", "Improve the bilingual experience"],
  filterGroup: "Digital Platforms",
  related: ["farsio", "filmtrack"],
});

const nsr = syntheticProduct({
  slug: "nsr",
  name: "Iran NSR",
  domain: "amirmotefaker.github.io/iranNSR",
  industryFa: "دایرکتوری و مشاوره فناوری اطلاعات",
  industryEn: "IT Consulting / Directory",
  category: "Official Nasr IT Consultants Directory Platform",
  positioning: "Official directory of Iran's Nasr-licensed IT consultants",
  shortDescriptionFa: "دایرکتوری رسمی مشاوران فناوری اطلاعات ایران: جست‌وجوی مشاوران دارای پروانهٔ سازمان نصر بر پایهٔ رشته، رتبه و استان + اخبار صنفی و استعلام پروانه.",
  shortDescriptionEn: "The official directory of Iran's IT consultants: search Nasr-licensed professionals by field, rank and province, with industry news and license verification.",
  titleFa: "دایرکتوری رسمی مشاوران فناوری اطلاعات ایران.",
  titleEn: "The official directory of Iran's IT consultants.",
  problemFa: [
    "یافتن مشاور دارای پروانهٔ رسمی سازمان نظام صنفی رایانه‌ای (نصر) بر پایهٔ رشته، رتبه و استان دشوار و پراکنده است.",
    "کسب‌وکارها برای انتخاب مشاور معتبر به مرجعی شفاف با استعلام پروانه و اخبار صنفی نیاز دارند.",
  ],
  problemEn: [
    "Finding officially licensed IT consultants of Iran's computer guild organization (Nasr) by field, rank and province is fragmented and hard.",
    "Businesses need a transparent reference with license verification and industry news to choose a credible consultant.",
  ],
  solutionFa: "پلتفرم جامع مشاوران نصر دایرکتوری رسمی مشاوران فناوری اطلاعات را با پروفایل حرفه‌ای، جست‌وجوی رشته/رتبه/استان، استعلام پروانه، تعرفه خدمات، پایگاه دانش و اخبار نصر در یک تجربهٔ منسجم جمع می‌کند.",
  solutionEn: "The Iran NSR platform brings the official IT consultant directory together with professional profiles, field/rank/province search, license verification, service tariffs, a knowledge base and Nasr industry news in one coherent experience.",
  capabilitiesFa: [
    "دایرکتوری ۷۴ مشاور دارای پروانه",
    "جست‌وجو بر پایهٔ رشته، رتبه و استان",
    "۷ رشتهٔ تخصصی",
    "استعلام پروانه",
    "پروفایل حرفه‌ای مشاور",
    "تعرفه خدمات",
    "پایگاه دانش",
    "اخبار نصر",
    "ثبت‌نام مشاوران",
  ],
  capabilitiesEn: [
    "Directory of 74 licensed consultants",
    "Search by field, rank and province",
    "7 specialist fields",
    "License verification",
    "Professional consultant profiles",
    "Service tariffs",
    "Knowledge base",
    "Nasr industry news",
    "Consultant registration",
  ],
  audienceFa: "کسب‌وکارها و سازمان‌هایی که به دنبال مشاور رسمی فناوری اطلاعات هستند و مشاوران دارای پروانهٔ نصر.",
  audienceEn: "Businesses and organizations looking for officially licensed IT consultants, and the Nasr-licensed consultants themselves.",
  currentProductFa: "پلتفرم در نسخهٔ ۱٫۲ با دایرکتوری زندهٔ مشاوران، اخبار نصر و ثبت‌نام مشاوران فعال است و در حال تبدیل‌شدن به بازار ملی ارجاع کار مشاوران.",
  currentProductEn: "The platform is at v1.2 with a live consultant directory, Nasr news and consultant registration, evolving into a national referral marketplace for consultant work.",
  productPromiseFa: "مسیر شفاف و قابل اعتماد از نیاز مشاوره تا مشاور رسمی دارای پروانه.",
  productPromiseEn: "A transparent, trustworthy path from a consulting need to a officially licensed consultant.",
  roadmapFa: ["تبدیل به بازار ملی ارجاع کار مشاوران", "تکمیل پروفایل و ماژول‌های تخصصی", "گسترش دادهٔ مشاوران و اخبار صنفی"],
  roadmapEn: ["Evolve into a national consultant-referral marketplace", "Complete profiles and specialist modules", "Grow consultant data and guild news"],
  filterGroup: "Enterprise Technology",
  related: ["primesys", "hamafza"],
});

const anytool = syntheticProduct({
  slug: "anytool",
  name: "AnyTool",
  domain: "anytoolir.github.io",
  industryFa: "جعبه‌ابزار آنلاین فارسی",
  industryEn: "Persian Online Toolbox / Utility Platform",
  category: "All-in-One Persian Online Toolbox",
  positioning: "All-in-one Persian-first online toolbox, fully offline",
  shortDescriptionFa: "ابزار همه کاره (AnyTool) جعبه‌ابزار آنلاین فارسی است: تقویم شمسی/میلادی/قمری با مناسبت‌ها، اوقات شرعی و قبله‌نما، تبدیل تاریخ/ساعت/واحد، ماشین‌حساب مهندسی، کارمزد خدمات بانکی (تعرفهٔ ۱۴۰۵)، آب‌وهوا، یادداشت، ادبیات بزرگان شعر و بازی‌ها؛ همه در یک صفحه و کاملاً آفلاین.",
  shortDescriptionEn: "AnyTool (ابزار همه کاره) is the Persian online toolbox: solar, Gregorian and lunar calendars with occasions, prayer times and Qibla, date, time and unit converters, an engineering calculator, banking fees with 1405 tariffs, weather, notes, classical Persian poetry and games — all on one page and fully offline.",
  titleFa: "هر ابزارِ روزمرهٔ فارسی؛ یک‌جا و کاملاً آفلاین.",
  titleEn: "Every everyday Persian tool, one place, fully offline.",
  problemFa: [
    "ابزارهای روزمرهٔ فارسی — تقویم و مناسبت‌ها، اوقات شرعی، تبدیل تاریخ و واحد، کارمزد بانکی — میان سایت‌ها و سرویس‌های جدا پراکنده‌اند.",
    "بخشی از ابزارهای آنلاین بدون اینترنت کار نمی‌کنند و جزئیات فارسی مانند شمسی/قمری، مناسبت‌ها و اعداد فارسی را درست پوشش نمی‌دهند.",
  ],
  problemEn: [
    "Everyday Persian tools — calendar and occasions, prayer times, date and unit conversion, banking fees — are scattered across separate sites and services.",
    "Some online tools fail without internet and do not handle Persian details such as the solar and lunar calendars, occasions and Persian digits properly.",
  ],
  solutionFa: "ابزار همه کاره همهٔ این ابزارها را در یک صفحهٔ فارسی‌محور جمع می‌کند؛ کاملاً آفلاین کار می‌کند، داده‌ها روی همان دستگاه می‌ماند و هر ابزار حول جزئیات فارسی — شمسی/قمری، مناسبت‌ها، نیم‌فاصله و اعداد فارسی — طراحی شده است.",
  solutionEn: "AnyTool brings all of these tools into one Persian-first page; it works completely offline, keeps data on the device, and every tool is designed around Persian details — solar and lunar calendars, occasions, half-spaces and Persian digits.",
  capabilitiesFa: [
    "تقویم سه‌گانهٔ شمسی، میلادی و قمری با مناسبت‌ها",
    "اوقات شرعی و قبله‌نما",
    "تبدیل تاریخ و فاصلهٔ دو تاریخ",
    "تبدیل ساعت میان ۳۸ شهر جهان",
    "ماشین‌حساب ساده و مهندسی",
    "کارمزد بانکی؛ تعرفهٔ ۱۴۰۵ و مرجع ۷۶ خدمت بانک مرکزی",
    "تبدیل واحد در بیش از ۲۰ دسته",
    "آب‌وهوا، یادداشت، ادبیات بزرگان شعر و بازی‌ها",
    "کارکرد کامل کاملاً آفلاین و رایگان",
  ],
  capabilitiesEn: [
    "Triple solar, Gregorian and lunar calendar with occasions",
    "Prayer times and Qibla finder",
    "Date conversion and date-to-date distance",
    "Time-zone conversion across 38 world cities",
    "Simple and engineering calculator",
    "Banking fees: 1405 tariffs and a 76-service Central Bank reference",
    "Unit conversion across 20+ categories",
    "Weather, notes, classical Persian poetry and games",
    "Fully offline operation, free",
  ],
  audienceFa: "کاربران فارسی‌زبان که ابزارهای روزمرهٔ تقویم، اوقات شرعی، تبدیل‌ها و محاسبه را یک‌جا و بدون وابستگی به اینترنت می‌خواهند.",
  audienceEn: "Persian-speaking users who want their everyday calendar, prayer-time, conversion and calculation tools in one place, without depending on internet access.",
  currentProductFa: "محصول فعلی، یک صفحهٔ واحد است که همهٔ ابزارها را کاملاً آفلاین و رایگان در اختیار کاربر فارسی می‌گذارد.",
  currentProductEn: "The current product is a single page that delivers every tool completely offline and free to Persian users.",
  productPromiseFa: "هر ابزار روزمرهٔ فارسی، یک‌جا، سریع و همیشه در دسترس — حتی بدون اینترنت.",
  productPromiseEn: "Every everyday Persian tool in one place, fast and always available — even without internet.",
  roadmapFa: ["افزودن ابزارهای روزمرهٔ بیشتر", "تقویت تجربهٔ موبایل و اجرای شبیه اپ", "گسترش بخش ادبیات و بازی‌ها"],
  roadmapEn: ["Add more everyday tools", "Strengthen the mobile, app-like experience", "Expand the literature and games sections"],
  filterGroup: "Digital Platforms",
  related: ["vazhego", "farsio"],
});

// anytool: distinct Persian category label so the detail-page stats row shows
// a real industry/category pair instead of two identical values.
const anytoolProduct = clone(anytool, { categoryFa: "جعبه‌ابزار همه‌کاره آنلاین" });

const canonicalBySlug = new Map(canonicalProductPortfolio.map((product) => [product.slug, product]));

const contentPatches: Record<string, Partial<Product>> = {
  primesys: {
    shortDescriptionFa: "پرایم‌سیستم مجموعه‌ای از راهکارهای فناوری برای نرم‌افزار، هوش مصنوعی و بینایی ماشین، سخت‌افزار و زیرساخت‌های شناسایی و عملیات کسب‌وکار است.",
    shortDescriptionEn: "PrimeSYS delivers technology solutions across software, AI and computer vision, hardware and business identification infrastructure.",
    audienceFa: "کسب‌وکارها و سازمان‌هایی که به راهکارهای نرم‌افزاری، هوشمندسازی و زیرساخت فناوری نیاز دارند.",
    audienceEn: "Businesses and organizations that need software, intelligent automation and technology infrastructure.",
    problemFa: ["نیازهای فناوری سازمان‌ها معمولاً میان نرم‌افزار، سخت‌افزار و راهکارهای هوشمند پراکنده‌اند.", "یکپارچه‌سازی چند تامین‌کننده هزینه و پیچیدگی عملیات را بالا می‌برد."],
    problemEn: ["Enterprise technology needs are often fragmented across software, hardware and intelligent systems.", "Coordinating multiple technology vendors increases operational complexity."],
    solutionFa: "پرایم‌سیستم چند لایه فناوری را در قالب راهکارهای یکپارچه و کاربردی برای مسائل واقعی کسب‌وکار کنار هم قرار می‌دهد.",
    solutionEn: "PrimeSYS combines multiple technology layers into practical solutions for real business operations.",
    capabilitiesFa: ["نرم‌افزارهای کسب‌وکار", "هوش مصنوعی و بینایی ماشین", "تشخیص چهره و پلاک", "سخت‌افزار و پردازش", "بارکد، RFID و شناسایی خودکار", "راهکارهای عملیاتی سازمانی"],
    capabilitiesEn: ["Business software", "AI and computer vision", "Face and license-plate recognition", "Hardware and computing", "Barcode, RFID and AIDC", "Enterprise operational solutions"],
    currentProductFa: "پرایم‌سیستم به‌عنوان یک مجموعه فناوری چندمحصولی، راهکارهای نرم‌افزاری و سخت‌افزاری را در کنار فناوری‌های هوشمند ارائه می‌کند.",
    currentProductEn: "PrimeSYS operates as a multi-solution technology business spanning software, hardware and intelligent systems.",
    productPromiseFa: "فناوری مناسب را به یک راهکار قابل استفاده برای عملیات واقعی کسب‌وکار تبدیل کند.",
    productPromiseEn: "Turn the right technology into usable solutions for real business operations.",
    roadmapFa: ["تکمیل یکپارچگی پرتفوی راهکارها", "گسترش راهکارهای هوشمند", "تقویت تجربه دیجیتال مشتریان سازمانی"],
    roadmapEn: ["Unify the solution portfolio", "Expand intelligent solutions", "Improve the digital experience for enterprise customers"],
  },
  restyar: {
    shortDescriptionFa: "رستیار نرم‌افزار هوشمند مدیریت کافه و رستوران است که فروش، موجودی، مشتری، شعب و عملیات روزانه را در یک تجربه یکپارچه مدیریت می‌کند.",
    shortDescriptionEn: "RestYar is an intelligent cafe and restaurant management platform that brings sales, inventory, customers, branches and daily operations together.",
    audienceFa: "کافه‌ها، رستوران‌ها، فست‌فودها و مجموعه‌های غذایی تک‌شعبه و چندشعبه.",
    audienceEn: "Cafes, restaurants, fast-food businesses and single- or multi-branch food operators.",
    problemFa: ["فروش، موجودی، مشتری و مدیریت شعب معمولاً در ابزارهای جداگانه انجام می‌شوند.", "نبود دید یکپارچه تصمیم‌گیری عملیاتی را سخت می‌کند."],
    problemEn: ["Sales, inventory, customer management and branches are often handled in separate tools.", "Without a unified view, operational decisions become harder."],
    solutionFa: "رستیار عملیات اصلی کسب‌وکار غذایی را در یک پلتفرم ابری و داده‌محور یکپارچه می‌کند.",
    solutionEn: "RestYar unifies the core operations of food businesses in one cloud and data-driven platform.",
    capabilitiesFa: ["فروش", "مدیریت موجودی", "باشگاه مشتریان و وفاداری", "مدیریت شعب", "رزرو", "گزارش و تحلیل", "عملیات هوشمند"],
    capabilitiesEn: ["Sales", "Inventory management", "Customer loyalty", "Branch management", "Reservations", "Analytics", "Intelligent operations"],
    currentProductFa: "رستیار روی مدیریت یکپارچه عملیات رستوران و کافه با تمرکز بر داده، مشتری و بهره‌وری روزانه متمرکز است.",
    currentProductEn: "RestYar focuses on unified restaurant and cafe operations with an emphasis on data, customers and daily efficiency.",
    productPromiseFa: "از فروش تا وفاداری مشتری، عملیات اصلی مجموعه غذایی در یک سیستم دیده شود.",
    productPromiseEn: "Bring the journey from sales to customer loyalty into one operating system.",
    roadmapFa: ["تعمیق تحلیل عملیات", "گسترش قابلیت‌های هوشمند", "بهبود تجربه مجموعه‌های چندشعبه"],
    roadmapEn: ["Deepen operational analytics", "Expand intelligent capabilities", "Improve the multi-branch experience"],
  },
  linkresan: {
    shortDescriptionFa: "لینک‌رسان پلتفرم مدیریت لینک است؛ از کوتاه‌سازی و تحلیل کلیک تا لینک‌در‌بیو، QR، دامنه اختصاصی، تیم و API.",
    shortDescriptionEn: "LinkResan is a link-management platform spanning smart shortening, click analytics, link-in-bio, QR, custom domains, teams and API workflows.",
    audienceFa: "سازندگان محتوا، بازاریاب‌ها، تیم‌ها و کسب‌وکارهایی که لینک بخشی از مسیر جذب و اندازه‌گیری آنهاست.",
    audienceEn: "Creators, marketers, teams and businesses that use links as part of acquisition and measurement workflows.",
    problemFa: ["لینک‌های بازاریابی بدون تحلیل و مدیریت متمرکز ارزش داده‌ای خود را از دست می‌دهند.", "تیم‌ها برای QR، دامنه اختصاصی، لینک‌در‌بیو و API معمولاً چند ابزار جدا استفاده می‌کنند."],
    problemEn: ["Marketing links lose much of their value without centralized analytics and management.", "Teams often use separate tools for QR, custom domains, link-in-bio and API workflows."],
    solutionFa: "لینک‌رسان ابزارهای اصلی مدیریت، انتشار و تحلیل لینک را در یک پلتفرم فارسی‌محور و یکپارچه جمع می‌کند.",
    solutionEn: "LinkResan brings link publishing, management and analytics into one integrated platform.",
    capabilitiesFa: ["کوتاه‌کننده لینک", "آنالیز کلیک", "لینک‌در‌بیو", "QR کد", "دامنه اختصاصی", "مدیریت تیم", "API و Webhook"],
    capabilitiesEn: ["Smart link shortening", "Click analytics", "Link-in-bio", "QR codes", "Custom domains", "Team management", "API and webhooks"],
    currentProductFa: "لینک‌رسان یک محصول عملیاتی و آنلاین برای مدیریت چرخه کامل لینک و اندازه‌گیری تعامل کاربران است.",
    currentProductEn: "LinkResan is a live product for managing the full link lifecycle and measuring user engagement.",
    productPromiseFa: "هر لینک را از یک آدرس ساده به یک دارایی قابل مدیریت و قابل اندازه‌گیری تبدیل کند.",
    productPromiseEn: "Turn every link from a simple URL into a manageable, measurable asset.",
    roadmapFa: ["گسترش تحلیل پیشرفته", "تقویت همکاری تیمی", "گسترش API و اتوماسیون"],
    roadmapEn: ["Expand advanced analytics", "Strengthen team collaboration", "Grow API and automation capabilities"],
  },
  farsio: {
    shortDescriptionFa: "فارسیو مجموعه ابزارهای هوش مصنوعی فارسی‌محور برای نوشتن، فهم، اصلاح، ترجمه، خلاصه‌سازی و مصرف محتوای فارسی است.",
    shortDescriptionEn: "Farsio is a Persian-first AI toolkit for writing, understanding, correcting, translating, summarizing and consuming Persian content.",
    audienceFa: "کاربران فارسی‌زبان، نویسندگان، دانشجویان و افرادی که هر روز با محتوای فارسی در وب کار می‌کنند.",
    audienceEn: "Persian-speaking users, writers, students and people who work with Persian content on the web every day.",
    problemFa: ["بسیاری از ابزارهای هوش مصنوعی تجربه زبان فارسی را در اولویت طراحی قرار نمی‌دهند.", "نوشتن، فهم و مصرف محتوای فارسی میان ابزارهای پراکنده انجام می‌شود."],
    problemEn: ["Many AI products do not design around Persian as a first-class language experience.", "Writing, understanding and consuming Persian content is fragmented across tools."],
    solutionFa: "فارسیو قابلیت‌های نوشتاری و زبانی را در خانواده‌ای از ابزارهای فارسی‌محور کنار هم قرار می‌دهد.",
    solutionEn: "Farsio brings language and writing capabilities together in a Persian-first family of AI tools.",
    capabilitiesFa: ["اصلاح نوشتار فارسی", "دستیار نوشتن", "دستیار دانش", "استخراج محتوای وب", "ترجمه", "خلاصه‌سازی", "خروجی صوتی فارسی"],
    capabilitiesEn: ["Persian writing correction", "Writing assistance", "Knowledge assistance", "Web content extraction", "Translation", "Summarization", "Persian audio output"],
    currentProductFa: "فارسیو روی تجربه افزونه مرورگر و ابزارهای زبانی از جمله نویشت‌یار و آوایار متمرکز است.",
    currentProductEn: "Farsio currently focuses on browser-based Persian language tools including writing and voice-oriented experiences.",
    productPromiseFa: "کار با زبان فارسی در وب را طبیعی‌تر، سریع‌تر و هوشمندتر کند.",
    productPromiseEn: "Make working with Persian on the web more natural, faster and smarter.",
    roadmapFa: ["تکمیل تجربه افزونه‌ها", "گسترش کیفیت صوت فارسی", "یکپارچه‌سازی بیشتر ابزارهای فارسیو"],
    roadmapEn: ["Complete the extension experiences", "Improve Persian voice quality", "Unify more of the Farsio toolset"],
  },
  fahmio: {
    shortDescriptionFa: "فهمیو پلتفرم یادگیری تطبیقی با معلم هوشمند است که آموزش، تمرین و مسیر یادگیری را با نیاز هر دانش‌آموز هماهنگ می‌کند.",
    shortDescriptionEn: "Fahmio is an adaptive-learning platform with an intelligent tutor that aligns lessons, practice and learning paths with each learner.",
    audienceFa: "دانش‌آموزان، خانواده‌ها و معلمانی که به مسیر یادگیری شخصی‌تر و قابل پیگیری نیاز دارند.",
    audienceEn: "Students, families and teachers looking for a more personalized and trackable learning experience.",
    problemFa: ["یک مسیر آموزشی ثابت برای همه دانش‌آموزان مناسب نیست.", "فاصله میان آموزش، تمرین و بازخورد باعث افت پیوستگی یادگیری می‌شود."],
    problemEn: ["A single fixed learning path does not fit every student.", "Gaps between instruction, practice and feedback reduce learning continuity."],
    solutionFa: "فهمیو آموزش، تمرین، برنامه درسی و معلم هوشمند را در یک مسیر تطبیقی کنار هم قرار می‌دهد.",
    solutionEn: "Fahmio connects learning, practice, curriculum and an intelligent tutor in an adaptive path.",
    capabilitiesFa: ["یادگیری تطبیقی", "معلم هوشمند", "تمرین هدفمند", "برنامه درسی", "مسیر دانش‌آموز", "ابزارهای معلم", "بازخورد یادگیری"],
    capabilitiesEn: ["Adaptive learning", "Intelligent tutor", "Targeted practice", "Curriculum", "Student learning path", "Teacher tools", "Learning feedback"],
    currentProductFa: "فهمیو روی تجربه دانش‌آموز، یادگیری، تمرین، معلم هوشمند و پوشش برنامه درسی متمرکز است.",
    currentProductEn: "Fahmio currently focuses on the student experience, learning, practice, intelligent tutoring and curriculum coverage.",
    productPromiseFa: "هر دانش‌آموز مسیر روشن‌تر و متناسب‌تری برای یادگیری داشته باشد.",
    productPromiseEn: "Give every learner a clearer path that adapts to their learning needs.",
    roadmapFa: ["گسترش پوشش محتوای درسی", "تعمیق یادگیری تطبیقی", "بهبود ابزارهای دانش‌آموز و معلم"],
    roadmapEn: ["Expand curriculum coverage", "Deepen adaptive learning", "Improve student and teacher tools"],
  },
  zobdino: {
    shortDescriptionFa: "زبدینو پلتفرم هوش کتاب برای تبدیل کتاب و فایل‌های خواندنی به خلاصه فارسی، تجربه شنیداری و مسیر سریع‌تر فهم محتواست.",
    shortDescriptionEn: "Zobdino is a book-intelligence platform that turns reading files into Persian summaries, audio experiences and faster paths to understanding.",
    audienceFa: "خوانندگان، دانشجویان و کاربران پرمشغله‌ای که می‌خواهند کتاب را سریع‌تر بفهمند یا بشنوند.",
    audienceEn: "Readers, students and busy users who want to understand or listen to books more efficiently.",
    problemFa: ["خواندن کامل هر کتاب همیشه با زمان کاربر سازگار نیست.", "تبدیل کتاب به خلاصه قابل اعتماد و تجربه صوتی معمولاً نیازمند چند ابزار جداست."],
    problemEn: ["Reading every book in full does not always fit the user's available time.", "Turning a book into a useful summary and audio experience often requires multiple tools."],
    solutionFa: "زبدینو فایل کتاب را دریافت می‌کند و تجربه‌ای برای خلاصه‌سازی فارسی، فهم محتوا و مصرف صوتی فراهم می‌کند.",
    solutionEn: "Zobdino ingests book files and creates an experience for Persian summarization, content understanding and audio consumption.",
    capabilitiesFa: ["ورود فایل کتاب", "خلاصه‌سازی فارسی", "تجربه صوتی", "پردازش محتوای طولانی", "مدیریت امن فایل کاربر", "تجربه مطالعه سریع‌تر"],
    capabilitiesEn: ["Book-file ingestion", "Persian summarization", "Audio experience", "Long-form content processing", "Secure user-file handling", "Faster reading workflow"],
    currentProductFa: "زبدینو در حال تکمیل زنجیره امن ورود فایل، پردازش کتاب، تولید خلاصه و تجربه صوتی کاربر است.",
    currentProductEn: "Zobdino is completing the secure ingestion, book-processing, summarization and audio-user experience pipeline.",
    productPromiseFa: "کمک کند کاربر در زمان کمتر، بخش بیشتری از ارزش یک کتاب را دریافت کند.",
    productPromiseEn: "Help users capture more of a book's value in less time.",
    roadmapFa: ["تکمیل پشتیبانی فرمت‌های کتاب", "ارتقای کیفیت تجربه صوتی", "تکمیل Runtime امن فایل کاربر"],
    roadmapEn: ["Complete book-format coverage", "Improve the audio experience", "Complete the secure user-file runtime"],
  },
  idehjo: {
    shortDescriptionFa: "ایده‌جو پلتفرم کشف ایده‌های به‌روز استارتاپی دنیاست؛ برای پیدا کردن الگوهای محصول، بازار و فرصت‌های قابل بررسی.",
    shortDescriptionEn: "IdehJo is a startup-idea discovery platform for finding current product patterns, markets and opportunities worth exploring.",
    audienceFa: "کارآفرینان، سازندگان محصول و افرادی که به دنبال کشف و ارزیابی فرصت‌های استارتاپی هستند.",
    audienceEn: "Entrepreneurs, product builders and people exploring startup opportunities.",
    problemFa: ["ایده‌های استارتاپی باکیفیت میان منابع متعدد و سیگنال‌های ضعیف پراکنده‌اند.", "جمع‌آوری و مقایسه فرصت‌ها زمان زیادی می‌گیرد."],
    problemEn: ["High-quality startup ideas are scattered across many sources and noisy signals.", "Collecting and comparing opportunities takes significant time."],
    solutionFa: "ایده‌جو ایده‌ها و سیگنال‌های محصول را در یک تجربه کشف، ذخیره و بررسی متمرکز می‌کند.",
    solutionEn: "IdehJo centralizes startup ideas and product signals into a discovery, saving and evaluation experience.",
    capabilitiesFa: ["کشف ایده", "داده به‌روز", "دسته‌بندی فرصت‌ها", "ذخیره ایده‌ها", "مرور و مقایسه", "کشف بازار و محصول"],
    capabilitiesEn: ["Idea discovery", "Fresh data", "Opportunity categorization", "Saved ideas", "Review and comparison", "Market and product discovery"],
    currentProductFa: "ایده‌جو روی تازه‌بودن داده، کشف سریع‌تر و تجربه ذخیره و بازگشت به فرصت‌های منتخب متمرکز است.",
    currentProductEn: "IdehJo focuses on data freshness, faster discovery and saving selected opportunities for later review.",
    productPromiseFa: "فاصله میان «دنبال ایده بودن» و «دیدن فرصت قابل بررسی» را کوتاه‌تر کند.",
    productPromiseEn: "Shorten the distance between looking for an idea and finding an opportunity worth evaluating.",
    roadmapFa: ["بهبود کیفیت و تازگی داده", "تعمیق فیلتر و کشف", "تقویت تجربه ذخیره و ارزیابی"],
    roadmapEn: ["Improve data quality and freshness", "Deepen filtering and discovery", "Strengthen saving and evaluation workflows"],
  },
  filmtrack: {
    shortDescriptionFa: "فیلم‌ترک دستیار هوشمند فیلم و سریال برای کشف، دنبال‌کردن و ساخت تجربه شخصی‌تر از تماشای محتواست.",
    shortDescriptionEn: "FilmTrack is an intelligent movie and series assistant for discovery, tracking and a more personalized viewing experience.",
    audienceFa: "علاقه‌مندان فیلم و سریال که می‌خواهند کشف محتوا و پیگیری تجربه تماشا را در یک جا داشته باشند.",
    audienceEn: "Movie and series fans who want discovery and viewing progress in one experience.",
    problemFa: ["کشف فیلم مناسب میان حجم بالای محتوا دشوار شده است.", "اطلاعات، فهرست تماشا و تعامل اجتماعی معمولاً در سرویس‌های جدا هستند."],
    problemEn: ["Finding the right title is harder in an increasingly crowded content landscape.", "Information, watch tracking and social interaction are often split across services."],
    solutionFa: "فیلم‌ترک کشف محتوا، پیگیری فیلم و سریال و لایه‌های اجتماعی را در یک تجربه متمرکز می‌کند.",
    solutionEn: "FilmTrack combines content discovery, movie and series tracking and social layers in one experience.",
    capabilitiesFa: ["کشف فیلم و سریال", "پیگیری تماشا", "پروفایل کاربر", "فهرست‌های شخصی", "لایه اجتماعی", "پیشنهاد هوشمند"],
    capabilitiesEn: ["Movie and series discovery", "Watch tracking", "User profiles", "Personal lists", "Social layer", "Intelligent recommendations"],
    currentProductFa: "فیلم‌ترک در حال توسعه تجربه اجتماعی، پروفایل عمومی و قابلیت‌های دنبال‌کردن در کنار هسته کشف و پیگیری محتواست.",
    currentProductEn: "FilmTrack is developing public profiles, follow relationships and social features alongside its core discovery and tracking experience.",
    productPromiseFa: "انتخاب، دنبال‌کردن و گفت‌وگو درباره فیلم و سریال را در یک تجربه شخصی‌تر جمع کند.",
    productPromiseEn: "Bring choosing, tracking and discussing movies and series into a more personal experience.",
    roadmapFa: ["تکمیل پروفایل و Community", "بهبود پیشنهادهای شخصی", "تکمیل مدل اشتراک و قابلیت‌های پریمیوم"],
    roadmapEn: ["Complete profiles and community", "Improve personalized recommendations", "Complete subscription and premium capabilities"],
  },
  tasvia: {
    shortDescriptionFa: "تسوین پلتفرم دستیار مالی برای شفاف‌ترکردن جریان‌های مالی، تسویه و عملیات مالی کسب‌وکارهاست.",
    shortDescriptionEn: "Tasvin is a financial-assistant platform for clearer business money flows, settlement and financial operations.",
    audienceFa: "کسب‌وکارهای کوچک و متوسطی که به جریان مالی شفاف‌تر و ابزارهای عملیاتی مالی یکپارچه نیاز دارند.",
    audienceEn: "Small and medium businesses that need clearer money flows and integrated financial operations.",
    problemFa: ["تسویه و جریان پول میان فروش، شرکا و عملیات مالی می‌تواند پیچیده و کم‌شفاف باشد.", "فرآیندهای دستی ریسک خطا و دشواری پیگیری را افزایش می‌دهند."],
    problemEn: ["Settlement and money flows across sales, partners and operations can become complex and opaque.", "Manual processes increase error risk and make tracking harder."],
    solutionFa: "تسوین جریان‌های مالی و تسویه را در یک تجربه ساختاریافته، قابل پیگیری و مناسب عملیات کسب‌وکار سامان می‌دهد.",
    solutionEn: "Tasvin structures business financial flows and settlement into a clearer, trackable operating experience.",
    capabilitiesFa: ["تسویه", "جریان‌های مالی کسب‌وکار", "ثبت و پیگیری عملیات", "مدیریت طرف حساب", "ساختار حسابداری", "گزارش مالی"],
    capabilitiesEn: ["Settlement", "Business money flows", "Operational tracking", "Counterparty management", "Accounting structure", "Financial reporting"],
    currentProductFa: "تسوین در حال تکمیل هسته مالی، مدل حسابداری، گردش تسویه و زیرساخت احراز هویت محصول است.",
    currentProductEn: "Tasvin is completing its financial core, accounting model, settlement workflow and product authentication foundation.",
    productPromiseFa: "جریان پول کسب‌وکار را شفاف‌تر، قابل پیگیری‌تر و کم‌اصطکاک‌تر کند.",
    productPromiseEn: "Make business money movement clearer, more trackable and less operationally fragmented.",
    roadmapFa: ["تکمیل هسته مالی و تسویه", "تعمیق گزارش و هوش مالی", "آماده‌سازی عرضه کنترل‌شده"],
    roadmapEn: ["Complete the financial and settlement core", "Deepen reporting and financial intelligence", "Prepare for controlled launch"],
  },
};

export const finalPublicProductPortfolio: Product[] = brandRegistry.map((brand) => {
  if (brand.slug === "vayran") return vayran;
  if (brand.slug === "darmic") return darmic;
  if (brand.slug === "hamafza") return hamafza;
  if (brand.slug === "dbaexam") return dbaexam;
  if (brand.slug === "vazhego") return vazhego;
  if (brand.slug === "nsr") return nsr;
  if (brand.slug === "anytool") return anytoolProduct;

  const product = canonicalBySlug.get(brand.slug) || baseProduct(brand.slug);
  if (!product) throw new Error(`Missing canonical product data for ${brand.slug}`);

  const patch: Partial<Product> = {
    name: brand.name,
    domain: brand.domain,
    status: liveSlugs.has(brand.slug) ? "live" : product.status,
    ...(contentPatches[brand.slug] ?? {}),
  };

  return clone(product, patch);
});

export function getFinalPublicProduct(slug: string) {
  return finalPublicProductPortfolio.find((product) => product.slug === slug);
}
