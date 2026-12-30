"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/founder-site";
import styles from "./StatusDashboard.module.css";

/*
 * Real-time status dashboard for amirmotefaker.ir
 *
 * Two independent data sources, no secrets, no backend:
 *
 * 1. LIVE BROWSER CHECKS ، this component probes the site's key URLs from
 *    the visitor's own network (same-origin HEAD fetches + two cross-origin
 *    no-cors probes) and reports up/down + latency. Auto-refreshes every
 *    60 seconds. This answers "is it just me?" instantly.
 *
 * 2. MONITOR HISTORY ، status/history.json + status/incidents.json ship
 *    WITH the site (apps/web/public/status/, same-origin fetch ، no
 *    external dependency) and are refreshed with every deployment by the
 *    ops pipeline. 2026-12-09: the GitHub Actions 15-minute monitor was
 *    retired (GitHub account flag suspended Actions account-wide); data
 *    now updates on each deploy of the site to Cloudflare Pages.
 */

const RAW_BASE = "/status";

type CheckState = "pending" | "ok" | "fail";

interface ProbeResult {
  state: CheckState;
  ms: number | null;
}

interface LiveCheckDef {
  id: string;
  fa: string;
  en: string;
  url: string;
  cross?: boolean;
}

const LIVE_CHECKS: LiveCheckDef[] = [
  { id: "home", fa: "صفحه اصلی", en: "Homepage", url: "/" },
  { id: "fa", fa: "نسخه فارسی", en: "Persian homepage", url: "/fa/" },
  { id: "en", fa: "نسخه انگلیسی", en: "English homepage", url: "/en/" },
  { id: "news", fa: "اخبار فناوری", en: "Technology news", url: "/fa/news/" },
  { id: "notes", fa: "یادداشت‌های تحلیلی", en: "Analytical notes", url: "/fa/notes/" },
  { id: "products", fa: "پرتفوی محصولات", en: "Product portfolio", url: "/fa/products/" },
  { id: "contact", fa: "تماس با ما", en: "Contact", url: "/fa/contact/" },
  { id: "about", fa: "درباره", en: "About", url: "/fa/about/" },
  { id: "sitemap", fa: "نقشه سایت (sitemap.xml)", en: "Sitemap (sitemap.xml)", url: "/sitemap.xml" },
  { id: "robots", fa: "robots.txt", en: "robots.txt", url: "/robots.txt" },
  /* 2026-12-09: per-product checks ، every live product page is probed
     individually (all 11 slugs × fa/en verified 200 in the ops sweep
     before this change). 2026-12-19: four new products (hamafza, dbaexam,
     vazhego, nsr) appended after live verification. */
  { id: "p-restyar", fa: "محصول: رستيار", en: "Product: Restyar", url: "/fa/products/restyar" },
  { id: "p-primesys", fa: "محصول: پرایم‌سیس", en: "Product: PrimeSys", url: "/fa/products/primesys" },
  { id: "p-linkresan", fa: "محصول: لینک‌رسان", en: "Product: LinkResan", url: "/fa/products/linkresan" },
  { id: "p-farsio", fa: "محصول: فارسیو", en: "Product: Farsio", url: "/fa/products/farsio" },
  { id: "p-fahmio", fa: "محصول: فهمیو", en: "Product: Fahmio", url: "/fa/products/fahmio" },
  { id: "p-zobdino", fa: "محصول: زبدینو", en: "Product: Zobdino", url: "/fa/products/zobdino" },
  { id: "p-idehjo", fa: "محصول: ایده‌جو", en: "Product: Idehjo", url: "/fa/products/idehjo" },
  { id: "p-tasvia", fa: "محصول: تصویه", en: "Product: Tasvia", url: "/fa/products/tasvia" },
  { id: "p-vayran", fa: "محصول: وایران", en: "Product: Vayran", url: "/fa/products/vayran" },
  { id: "p-darmic", fa: "محصول: دارمیک", en: "Product: Darmic", url: "/fa/products/darmic" },
  { id: "p-filmtrack", fa: "محصول: فیلم‌ترک", en: "Product: FilmTrack", url: "/fa/products/filmtrack" },
  { id: "p-hamafza", fa: "محصول: هم‌افزا", en: "Product: HamAfza", url: "/fa/products/hamafza" },
  { id: "p-dbaexam", fa: "محصول: بانک سوالات DBA", en: "Product: DBA Exam", url: "/fa/products/dbaexam" },
  { id: "p-vazhego", fa: "محصول: واژه‌گو", en: "Product: Vazhego", url: "/fa/products/vazhego" },
  { id: "p-nsr", fa: "محصول: مشاوران نصر", en: "Product: Iran NSR", url: "/fa/products/nsr" },
  { id: "p-anytool", fa: "محصول: ابزار همه کاره", en: "Product: AnyTool", url: "/fa/products/anytool" },
];

const CROSS_CHECKS: LiveCheckDef[] = [
  { id: "www", fa: "www.amirmotefaker.ir (ریدایرکت)", en: "www.amirmotefaker.ir (redirect)", url: "https://www.amirmotefaker.ir/", cross: true },
  /* Independent origin: the Cloudflare Pages host itself ، works even if
     the custom domain or its DNS has a problem. */
  { id: "pagesdev", fa: "amirmotefaker.pages.dev (مسیر مستقل از دامنه)", en: "amirmotefaker.pages.dev (domain-independent origin)", url: "https://amirmotefaker.pages.dev/", cross: true },
];

/* Independent, out-of-band status links (open in a new tab): an external
   probe network with Iranian nodes, and the raw monitoring data hosted
   outside the site. These work even if the site itself is unreachable
   from the visitor's network. */
const EXTERNAL_LINKS: LiveCheckDef[] = [
  {
    id: "checkhost",
    fa: "بررسی مستقل از شهرهای ایران (check-host.net)",
    en: "Independent probe from Iranian cities (check-host.net)",
    url: "https://check-host.net/check-http?host=https%3A%2F%2Famirmotefaker.ir%2F",
  },
  {
    id: "raw-history",
    fa: "دادهٔ خام پایش (مستقل از سایت، روی GitHub)",
    en: "Raw monitoring data (independent of the site, on GitHub)",
    url: "https://raw.githubusercontent.com/AmirMotefaker/amirmotefaker-site/main/status/history.json",
  },
];

interface HistoryEntry {
  t: string;
  ok: boolean;
  ms?: number;
  u?: number;
  failed?: string[];
  https?: boolean;
  dnsRecords?: number;
  ir?: boolean;
}

interface MonitorHistory {
  updatedAt: string;
  intervalMinutes: number;
  lastDeploy?: { ok: boolean; at: string; sha: string } | null;
  entries: HistoryEntry[];
}

interface Incident {
  id: string;
  titleFa: string;
  titleEn: string;
  started: string;
  ended?: string;
  status: "ongoing" | "resolved" | "monitoring";
  detailFa?: string;
  detailEn?: string;
}

const T = {
  fa: {
    pageTitle: "وضعیت سایت",
    pageSub: "پایش لحظه‌ای دسترسی، صفحات و زیرساخت amirmotefaker.ir",
    allOk: "همه سیستم‌ها عملیاتی هستند",
    someFail: "اختلال در برخی بخش‌ها",
    warnRecent: "هشدار: پایش خودکار اخیراً خطا ثبت کرده است",
    checking: "در حال بررسی…",
    liveTitle: "بررسی زنده از مرورگر شما",
    liveSub: "این بررسی‌ها همین حالا و از شبکه خودتان اجرا می‌شوند و هر ۶۰ ثانیه به‌روزرسانی می‌شوند.",
    recheck: "بررسی مجدد",
    lastRun: "آخرین بررسی",
    secondsAgo: "ثانیه پیش",
    monitorTitle: "پایش عملیاتی",
    monitorSub: "داده‌های پایش همراه هر استقرار سایت به‌روزرسانی می‌شود ، مستقل از لایهٔ میزبانی.",
    lastCheck: "آخرین بررسی خودکار",
    uptime48: "آپتایم ۴۸ ساعت اخیر",
    avgLatency: "میانگین زمان پاسخ",
    lastDeploy: "آخرین استقرار موفق",
    sigHttps: "ریدایرکت HTTPS",
    sigDns: "رکوردهای DNS",
    sigDnsFull: "۲ رکورد CNAME → Cloudflare Pages",
    sigDnsOne: "۱ رکورد ، ناقص",
    sigDnsPartial: (n: number) => `${n} رکورد ، ناقص`,
    sigIran: "دسترسی از ایران",
    irOk: "برقرار (نودهای تهران)",
    irFail: "قطع/مسدود",
    on: "فعال",
    off: "غیرفعال (ارتقای سمت مرورگر فعال است)",
    timelineTitle: "خط زمان ۴۸ ساعته",
    incidentsTitle: "تاریخچه حوادث",
    noIncidents: "هیچ حادثه‌ای ثبت نشده است.",
    ongoing: "در جریان",
    resolved: "برطرف شده",
    duration: "مدت",
    guideTitle: "اگر سایت برای شما باز نمی‌شود",
    guideItems: [
      "این صفحه را کامل باز کنید و وضعیت «بررسی زنده» را ببینید؛ اگر همه سبز هستند، سایت از همه‌جا (از جمله نودهای پایش داخل ایران) در دسترس است و مشکل از کش مرورگر یا DNS دستگاه شماست.",
      "کش DNS دستگاه را پاک کنید ، در ویندوز: اجرای ipconfig /flushdns در CMD؛ در اندروید: خاموش/روشن کردن حالت هواپیما؛ در iOS: ری‌استارت دستگاه.",
      "یک پنجره ناشناس (Incognito) یا مرورگر دیگر امتحان کنید تا کش صفحه قدیمی حذف شود.",
      "با شبکه دیگری (مثلاً اینترنت همراه) تست بگیرید؛ اگر فقط با ISP خاصی باز نمی‌شود، مشکل مسیر آن ISP است.",
      "اگر خودِ این صفحهٔ وضعیت هم باز نمی‌شود، احتمالاً DNS دستگاه شما به رکورد قدیمی اشاره می‌کند؛ تا ۱۰ دقیقه صبر کنید یا DNS دستگاه را روی 1.1.1.1 یا 8.8.8.8 تنظیم کنید.",
    ],
    archTitle: "زیرساخت میزبانی",
    archItems: [
      ["میزبان", "Cloudflare Pages ، رایگان، پهنای باند نامحدود، بدون نیاز به کارت بانکی"],
      ["گواهی HTTPS", "Cloudflare ، صدور و تمدید خودکار"],
      ["DNS", "Cloudflare (رایگان) ، NS در ایرنیک"],
      ["اتوماسیون محتوا", "در حال بازطراحی ، قبلاً GitHub Actions"],
      ["پایش", "بررسی زنده از مرورگر شما در هر بازدید + به‌روزرسانی داده‌ها با هر استقرار"],
      ["نسخه پشتیبان", "سورس کامل در GitHub + استقرار مستقیم روی Cloudflare Pages؛ بدون وابستگی به هیچ حساب پولی"],
    ],
    probeTitle: "بررسی مستقل از خود سایت (حتی اگر سایت برای شما باز نمی‌شود)",
    notAvailable: "در دسترس نیست",
    min: "دقیقه پیش",
    hourAgo: "ساعت پیش",
    noData: "دادهٔ پایش هنوز تولید نشده است؛ با اولین استقرار سایت اینجا ظاهر می‌شود.",
    ms: "میلی‌ثانیه",
    pagesTitle: "بررسی صفحات کلیدی",
    externalTitle: "بررسی‌های جانبی",
    autoNote: "این صفحه بخشی از خود سایت است؛ برای دیدن وضعیت مستقل از سایت، دادهٔ خام پایش را می‌توانید مستقیماً در GitHub ببینید.",
    viewOnGithub: "مشاهده دادهٔ پایش در GitHub",
  },
  en: {
    pageTitle: "Site Status",
    pageSub: "Real-time availability, page and infrastructure monitoring for amirmotefaker.ir",
    allOk: "All systems operational",
    someFail: "Some services are experiencing issues",
    warnRecent: "Warning: automated monitoring recently recorded a failure",
    checking: "Checking…",
    liveTitle: "Live check from your browser",
    liveSub: "These checks run right now from your own network and refresh every 60 seconds.",
    recheck: "Re-check now",
    lastRun: "Last checked",
    secondsAgo: "s ago",
    monitorTitle: "Operational monitoring",
    monitorSub: "Monitoring data is refreshed with every site deployment ، independent of the hosting layer.",
    lastCheck: "Last automated check",
    uptime48: "48-hour uptime",
    avgLatency: "Average response time",
    lastDeploy: "Last successful deploy",
    sigHttps: "HTTPS redirect",
    sigDns: "DNS records",
    sigDnsFull: "2 CNAME records → Cloudflare Pages",
    sigDnsOne: "1 record ، incomplete",
    sigDnsPartial: (n: number) => `${n} records ، incomplete`,
    sigIran: "Reachability from Iran",
    irOk: "OK (Tehran nodes)",
    irFail: "blocked/unreachable",
    on: "on",
    off: "off (client-side upgrade active)",
    timelineTitle: "48-hour timeline",
    incidentsTitle: "Incident history",
    noIncidents: "No incidents recorded.",
    ongoing: "Ongoing",
    resolved: "Resolved",
    duration: "Duration",
    guideTitle: "If the site does not load for you",
    guideItems: [
      "Open this page fully and check the live section; if everything is green, the site is reachable from everywhere (including Iranian monitoring nodes) and the issue is your browser/DNS cache.",
      "Flush your device DNS cache ، Windows: run ipconfig /flushdns in CMD; Android: toggle airplane mode; iOS: restart the device.",
      "Try an incognito window or another browser to bypass a cached stale page.",
      "Test from another network (e.g. mobile data); if only one ISP fails, the problem is that ISP's route.",
      "If even this status page does not open, your DNS still points at the old record; wait 10 minutes or set your device DNS to 1.1.1.1 / 8.8.8.8.",
    ],
    archTitle: "Hosting infrastructure",
    archItems: [
      ["Host", "Cloudflare Pages ، free, unlimited bandwidth, no card required"],
      ["HTTPS certificate", "Cloudflare ، issued and auto-renewed automatically"],
      ["DNS", "Cloudflare (free) ، nameservers at IRNIC"],
      ["Content automation", "Being redesigned ، previously GitHub Actions"],
      ["Monitoring", "Live browser checks on every visit + data refreshed with every deploy"],
      ["Backup", "Full site source on GitHub + direct deploy to Cloudflare Pages; no paid third-party dependency"],
    ],
    probeTitle: "Independent checks (work even if the site does not open for you)",
    notAvailable: "not available",
    min: "min ago",
    hourAgo: "h ago",
    noData: "Monitoring data not generated yet; it appears here with the first site deployment.",
    ms: "ms",
    pagesTitle: "Key page checks",
    externalTitle: "Ancillary checks",
    autoNote: "This page is part of the site itself; to check status independently of the site you can read the monitoring data directly on GitHub.",
    viewOnGithub: "View monitoring data on GitHub",
  },
};

async function probe(url: string, cross: boolean): Promise<ProbeResult> {
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  try {
    await fetch(url, {
      method: "HEAD",
      cache: "no-store",
      mode: cross ? "no-cors" : "same-origin",
    });
    return {
      state: "ok",
      ms: Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - t0),
    };
  } catch {
    return { state: "fail", ms: null };
  }
}

function fmtAgo(iso: string | undefined, t: (typeof T)["fa"]): string {
  if (!iso) return t.notAvailable;
  const diff = Date.now() - new Date(iso).getTime();
  if (Number.isNaN(diff)) return t.notAvailable;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return `<1 ${t.min}`;
  if (mins < 60) return `${mins} ${t.min}`;
  const hours = Math.floor(mins / 60);
  return `${hours} ${t.hourAgo}`;
}

export default function StatusDashboard({ locale }: { locale: Locale }) {
  const t = T[locale];
  const fa = locale === "fa";

  const [live, setLive] = useState<Record<string, ProbeResult>>({});
  const [lastRun, setLastRun] = useState<string | null>(null);
  const [history, setHistory] = useState<MonitorHistory | null>(null);
  const [incidents, setIncidents] = useState<Incident[] | null>(null);
  const liveTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const monitorTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const runLiveChecks = useCallback(async () => {
    const all = [...LIVE_CHECKS, ...CROSS_CHECKS];
    setLive(
      Object.fromEntries(all.map((c) => [c.id, { state: "pending" as CheckState, ms: null }]))
    );
    const results = await Promise.all(
      all.map(async (c) => [c.id, await probe(c.url, Boolean(c.cross))] as const)
    );
    setLive(Object.fromEntries(results));
    setLastRun(new Date().toISOString());
  }, []);

  const loadMonitor = useCallback(async () => {
    const [h, i] = await Promise.all([
      fetch(`${RAW_BASE}/history.json`, { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<MonitorHistory>) : null))
        .catch(() => null),
      fetch(`${RAW_BASE}/incidents.json`, { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<{ incidents: Incident[] }>) : null))
        .catch(() => null),
    ]);
    if (h) setHistory(h);
    if (i) setIncidents(i.incidents ?? []);
  }, []);

  useEffect(() => {
    runLiveChecks();
    loadMonitor();
    liveTimer.current = setInterval(runLiveChecks, 60_000);
    monitorTimer.current = setInterval(loadMonitor, 300_000);
    return () => {
      if (liveTimer.current) clearInterval(liveTimer.current);
      if (monitorTimer.current) clearInterval(monitorTimer.current);
    };
  }, [runLiveChecks, loadMonitor]);

  const liveDone =
    Object.keys(live).length > 0 && Object.values(live).every((r) => r.state !== "pending");
  const coreOk = LIVE_CHECKS.every((c) => live[c.id]?.state === "ok");
  const monitorLastOk = history?.entries?.[history.entries.length - 1]?.ok;

  let banner: "ok" | "fail" | "warn" | "checking" = "checking";
  if (liveDone) {
    if (coreOk && monitorLastOk !== false) banner = "ok";
    else if (!coreOk) banner = "fail";
    else banner = "warn";
  }

  const entries = history?.entries ?? [];
  const timeline = entries.slice(-96);
  const okCount = entries.filter((e) => e.ok).length;
  const uptime = entries.length ? Math.round((okCount / entries.length) * 1000) / 10 : null;
  const msEntries = entries.filter((e) => typeof e.ms === "number");
  const avgMs = msEntries.length
    ? Math.round(msEntries.reduce((s, e) => s + (e.ms ?? 0), 0) / msEntries.length)
    : null;

  const sortedIncidents = [...(incidents ?? [])].sort(
    (a, b) => new Date(b.started).getTime() - new Date(a.started).getTime()
  );

  const lastEntry = entries.length ? entries[entries.length - 1] : null;
  const dnsRec = lastEntry?.dnsRecords;
  const irState = lastEntry && "ir" in lastEntry ? (lastEntry as { ir?: boolean }).ir : undefined;

  const fmtDate = (iso: string) =>
    new Date(iso).toLocaleString(fa ? "fa-IR" : "en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <h1>{t.pageTitle}</h1>
        <p>{t.pageSub}</p>
      </header>

      <div className={`${styles.banner} ${styles[banner]}`} role="status" aria-live="polite">
        <span className={styles.dot} aria-hidden="true" />
        <strong>
          {banner === "ok" && t.allOk}
          {banner === "fail" && t.someFail}
          {banner === "warn" && t.warnRecent}
          {banner === "checking" && t.checking}
        </strong>
        {lastRun && (
          <small>
            {t.lastRun}: {fmtAgo(lastRun, t)}
          </small>
        )}
      </div>

      <section className={styles.card}>
        <div className={styles.cardHead}>
          <div>
            <h2>{t.liveTitle}</h2>
            <p>{t.liveSub}</p>
          </div>
          <button type="button" className={styles.btn} onClick={runLiveChecks}>
            {t.recheck}
          </button>
        </div>

        <h3 className={styles.subhead}>{t.pagesTitle}</h3>
        <ul className={styles.checkList}>
          {LIVE_CHECKS.map((c) => (
            <li key={c.id} className={styles.checkRow}>
              <span className={`${styles.pill} ${styles[live[c.id]?.state ?? "pending"]}`} aria-hidden="true" />
              <span className={styles.checkLabel}>{fa ? c.fa : c.en}</span>
              <span className={styles.checkUrl} dir="ltr">{c.url}</span>
              <span className={styles.checkMeta} dir="ltr">
                {live[c.id]?.state === "pending" && "…"}
                {live[c.id]?.state === "ok" && `${live[c.id]?.ms} ${t.ms}`}
                {live[c.id]?.state === "fail" && "✕"}
              </span>
            </li>
          ))}
        </ul>

        <h3 className={styles.subhead}>{t.externalTitle}</h3>
        <ul className={styles.checkList}>
          {CROSS_CHECKS.map((c) => (
            <li key={c.id} className={styles.checkRow}>
              <span className={`${styles.pill} ${styles[live[c.id]?.state ?? "pending"]}`} aria-hidden="true" />
              <span className={styles.checkLabel}>{fa ? c.fa : c.en}</span>
              <span className={styles.checkUrl} dir="ltr">{c.url}</span>
              <span className={styles.checkMeta} dir="ltr">
                {live[c.id]?.state === "pending" && "…"}
                {live[c.id]?.state === "ok" && `${live[c.id]?.ms} ${t.ms}`}
                {live[c.id]?.state === "fail" && "✕"}
              </span>
            </li>
          ))}
        </ul>

        <h3 className={styles.subhead}>{t.probeTitle}</h3>
        <ul className={styles.checkList}>
          {EXTERNAL_LINKS.map((l) => (
            <li key={l.id} className={styles.checkRow}>
              <a href={l.url} target="_blank" rel="noreferrer" className={styles.checkLabel} style={{ color: "var(--accent, #49c6ff)" }}>
                {fa ? l.fa : l.en} ↗
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHead}>
          <div>
            <h2>{t.monitorTitle}</h2>
            <p>{t.monitorSub}</p>
          </div>
        </div>

        {entries.length === 0 ? (
          <p className={styles.noData}>{t.noData}</p>
        ) : (
          <>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statValue} dir="ltr">{uptime ?? "،"}%</span>
                <span className={styles.statLabel}>{t.uptime48}</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue} dir="ltr">{avgMs ?? "،"} {t.ms}</span>
                <span className={styles.statLabel}>{t.avgLatency}</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>{fmtAgo(history?.updatedAt, t)}</span>
                <span className={styles.statLabel}>{t.lastCheck}</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>
                  {history?.lastDeploy ? fmtAgo(history.lastDeploy.at, t) : "،"}
                </span>
                <span className={styles.statLabel}>{t.lastDeploy}</span>
              </div>
            </div>

            <h3 className={styles.subhead}>{t.timelineTitle}</h3>
            {lastEntry && (
              <ul className={styles.checkList} style={{ marginBottom: "1rem" }}>
                <li className={styles.checkRow}>
                  <span className={`${styles.pill} ${lastEntry.https ? styles.ok : styles.fail}`} aria-hidden="true" />
                  <span className={styles.checkLabel}>{t.sigHttps}</span>
                  <span className={styles.checkMeta} dir="ltr">
                    {lastEntry.https ? t.on : t.off}
                  </span>
                </li>
                <li className={styles.checkRow}>
                  <span
                    className={`${styles.pill} ${(dnsRec ?? 0) >= 2 ? styles.ok : dnsRec === 1 ? styles.fail : styles.pending}`}
                    aria-hidden="true"
                  />
                  <span className={styles.checkLabel}>{t.sigDns}</span>
                  <span className={styles.checkMeta} dir="ltr">
                    {dnsRec === undefined ? "،" : dnsRec >= 2 ? t.sigDnsFull : dnsRec === 1 ? t.sigDnsOne : t.sigDnsPartial(dnsRec)}
                  </span>
                </li>
                {irState !== undefined && (
                  <li className={styles.checkRow}>
                    <span className={`${styles.pill} ${irState ? styles.ok : styles.fail}`} aria-hidden="true" />
                    <span className={styles.checkLabel}>{t.sigIran}</span>
                    <span className={styles.checkMeta} dir="ltr">
                      {irState ? t.irOk : t.irFail}
                    </span>
                  </li>
                )}
              </ul>
            )}
            <div className={styles.timeline} dir="ltr">
              {timeline.map((e) => (
                <span
                  key={e.t}
                  className={`${styles.tick} ${e.ok ? styles.tickOk : styles.tickFail}`}
                  title={`${new Date(e.t).toISOString()} ، ${e.ok ? "OK" : `FAILED: ${e.failed?.join(", ") ?? "?"}`}`}
                />
              ))}
            </div>
          </>
        )}
      </section>

      <section className={styles.card}>
        <h2>{t.incidentsTitle}</h2>
        {sortedIncidents.length === 0 ? (
          <p className={styles.noData}>{t.noIncidents}</p>
        ) : (
          <ul className={styles.incidents}>
            {sortedIncidents.map((inc) => {
              const started = new Date(inc.started);
              const ended = inc.ended ? new Date(inc.ended) : null;
              const durMs = ended ? ended.getTime() - started.getTime() : null;
              const durH = durMs !== null ? Math.max(0.1, Math.round((durMs / 3600000) * 10) / 10) : null;
              return (
                <li key={inc.id} className={styles.incident}>
                  <div className={styles.incidentTop}>
                    <strong>{fa ? inc.titleFa : inc.titleEn}</strong>
                    <span
                      className={`${styles.badge} ${
                        inc.status === "resolved" ? styles.badgeOk : styles.badgeWarn
                      }`}
                    >
                      {inc.status === "resolved" ? t.resolved : t.ongoing}
                    </span>
                  </div>
                  <small>
                    {fmtDate(inc.started)}
                    {inc.ended ? ` → ${fmtDate(inc.ended)}` : ""}
                    {durH !== null ? ` · ${t.duration}: ${durH}h` : ""}
                  </small>
                  {(fa ? inc.detailFa : inc.detailEn) && <p>{fa ? inc.detailFa : inc.detailEn}</p>}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className={styles.card}>
        <h2>{t.guideTitle}</h2>
        <ol className={styles.guide}>
          {t.guideItems.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ol>
      </section>

      <section className={styles.card}>
        <h2>{t.archTitle}</h2>
        <dl className={styles.arch}>
          {t.archItems.map(([k, v]) => (
            <div key={k} className={styles.archRow}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.note}>
          {t.autoNote}{" "}
          <a
            href="https://raw.githubusercontent.com/AmirMotefaker/amirmotefaker-site/main/status/history.json"
            target="_blank"
            rel="noreferrer"
            dir="ltr"
          >
            {t.viewOnGithub}
          </a>
        </p>
      </section>
    </div>
  );
}
