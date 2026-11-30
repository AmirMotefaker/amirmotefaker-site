#!/usr/bin/env node
/**
 * Daily Note automation — یادداشت روزانه
 * =======================================
 * Every day this script:
 *   1. Collects the latest reports/articles from authoritative business,
 *      marketing and entrepreneurship publishers:
 *        McKinsey, Kantar, Interbrand, Brand Finance, Forbes (+scrape fallbacks)
 *   2. Scores candidates by topical relevance (strategy, marketing, brand,
 *      entrepreneurship, AI in business) and freshness, skips anything
 *      already published (state/published.json).
 *   3. Fetches the winning article's full text (falls back to its RSS summary
 *      when the page is bot-protected).
 *   4. Asks an OpenAI-compatible model (default: GitHub Models, free tier) to
 *      write an ORIGINAL bilingual analytical note — founder perspective,
 *      NOT a translation — following the strict JSON contract below.
 *   5. Writes apps/web/content/notes/daily/<yyyy-MM-dd>.json for the Next.js
 *      build and updates the dedup registry.
 *
 * Env:
 *   OPENAI_API_KEY   — API key (in GitHub Actions: GITHUB_TOKEN works with
 *                      https://models.github.ai/inference)
 *   OPENAI_BASE_URL  — default https://models.github.ai/inference
 *   NOTE_MODEL       — default openai/gpt-4o-mini
 *   FORCE            — "1" re-publishes even if today's file exists
 *
 * Usage: node automation/daily-note/fetch-note.mjs
 */

import fs from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(new URL(".", import.meta.url).pathname, "..", "..");
const outDir = path.join(repoRoot, "apps", "web", "content", "notes", "daily");
const stateFile = path.join(new URL(".", import.meta.url).pathname, "state", "published.json");

const API_KEY = process.env.OPENAI_API_KEY || "";
const BASE_URL = (process.env.OPENAI_BASE_URL || "https://models.github.ai/inference").replace(/\/$/, "");
const MODEL = process.env.NOTE_MODEL || "openai/gpt-4o-mini";
const FORCE = process.env.FORCE === "1";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

/* ---------------------------------------------------------------- state */

function loadState() {
  try {
    return JSON.parse(fs.readFileSync(stateFile, "utf8"));
  } catch {
    return { urls: [] };
  }
}

function saveState(state) {
  fs.mkdirSync(path.dirname(stateFile), { recursive: true });
  // keep registry bounded
  state.urls = state.urls.slice(-2000);
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2));
}

/* ------------------------------------------------------------- fetching */

async function fetchText(url, { timeoutMs = 25000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { "user-agent": UA, accept: "*/*" },
      signal: controller.signal,
      redirect: "follow",
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function decodeEntities(text) {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&#8217;/g, "’")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ");
}

function stripCdata(text) {
  return decodeEntities(String(text ?? "").replace(/<!\[CDATA\[|\]\]>/g, "").trim());
}

/** Parse RSS 2.0 / Atom into a uniform candidate list. */
function parseFeed(xml, publisher) {
  const items = [];
  const blocks =
    xml.match(/<item>([\s\S]*?)<\/item>/g) || xml.match(/<entry>([\s\S]*?)<\/entry>/g) || [];
  for (const block of blocks) {
    const title = stripCdata((block.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1]);
    let link = stripCdata((block.match(/<link[^>]*href=["']([^"']+)["']/) || [])[1]);
    if (!link) link = stripCdata((block.match(/<link[^>]*>([\s\S]*?)<\/link>/) || [])[1]);
    const description = stripCdata((block.match(/<description[^>]*>([\s\S]*?)<\/description>/) || [])[1]);
    const summary = stripCdata((block.match(/<summary[^>]*>([\s\S]*?)<\/summary>/) || [])[1]);
    const pub = stripCdata(
      (block.match(/<(pubDate|published|updated)[^>]*>([\s\S]*?)<\/\1>/) || [])[2]
    );
    if (title && link) {
      items.push({
        title: decodeEntities(title).replace(/\s+/g, " ").trim(),
        url: link.trim(),
        summary: decodeEntities((description || summary).replace(/<[^>]+>/g, " "))
          .replace(/\s+/g, " ")
          .trim(),
        published: pub ? new Date(pub) : null,
        publisher,
      });
    }
  }
  return items;
}

/** Extract readable paragraph text from an article HTML page. */
function extractArticleText(html) {
  if (!html) return "";
  // drop scripts/styles/nav noise
  let body = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ");
  const paragraphs = [...body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) =>
      decodeEntities(m[1].replace(/<[^>]+>/g, " "))
        .replace(/\s+/g, " ")
        .trim()
    )
    .filter((p) => p.length > 60 && p.length < 2000);
  const text = paragraphs.join("\n\n");
  return text.slice(0, 12000);
}

/* ---------------------------------------------------------- publishers */

const STRONG = [
  "strategy", "brand", "marketing", "entrepreneur", "startup", "growth",
  "business model", "leadership", "artificial intelligence", " ai ", "consumer",
  "pricing", "market", "customer", "innovation", "competitive", "revenue",
  "margin", "monetization", "b2b", "digital transformation", "product",
];
const WEAK = ["podcast", "webinar", "event", "award", "quiz", "newsletter"];

const PUBLISHERS = [
  {
    name: "McKinsey & Company",
    weight: 3.0,
    feeds: ["https://www.mckinsey.com/rss"],
    scrape: null, // article pages are bot-protected; feed summaries are rich
  },
  {
    name: "Kantar",
    weight: 2.8,
    feeds: ["https://www.kantar.com/news/rss"], // often HTML; scrape fallback below
    scrape: {
      page: "https://www.kantar.com/news",
      linkPattern: /href="(\/[^"]*(?:opinion|insight|news|press)[^"]*)"/g,
      base: "https://www.kantar.com",
    },
  },
  {
    name: "Interbrand",
    weight: 2.8,
    feeds: [],
    scrape: {
      page: "https://interbrand.com/insights/",
      linkPattern: /href="(\/insights\/[^"]+)"/g,
      base: "https://interbrand.com",
    },
  },
  {
    name: "Brand Finance",
    weight: 2.9,
    feeds: ["https://brandfinance.com/rss"],
    scrape: {
      page: "https://brandfinance.com/insights",
      linkPattern: /href="(\/insights\/[^"]+)"/g,
      base: "https://brandfinance.com",
    },
  },
  {
    name: "Forbes",
    weight: 2.6,
    feeds: ["https://www.forbes.com/business/feed/"],
    scrape: null,
  },
];

async function collectCandidates(state) {
  const seen = new Set(state.urls);
  const candidates = [];

  for (const publisher of PUBLISHERS) {
    // 1) feeds
    for (const feedUrl of publisher.feeds) {
      const xml = await fetchText(feedUrl);
      if (!xml) continue;
      const items = parseFeed(xml, publisher.name);
      for (const item of items) {
        if (!seen.has(item.url)) candidates.push({ ...item, weight: publisher.weight, publisherName: publisher.name, articleText: "" });
      }
    }

    // 2) scrape fallback (landing page link extraction + article fetch)
    if (publisher.scrape) {
      const { page, linkPattern, base } = publisher.scrape;
      const html = await fetchText(page);
      if (html) {
        const links = new Set();
        for (const m of html.matchAll(linkPattern)) links.add(base + m[1]);
        for (const url of [...links].slice(0, 15)) {
          if (seen.has(url)) continue;
          candidates.push({
            title: url.split("/").filter(Boolean).pop().replace(/-/g, " "),
            url,
            summary: "",
            published: null,
            publisher: publisher.name,
            weight: publisher.weight - 0.3, // slight penalty: unverified title
            publisherName: publisher.name,
            articleText: "",
          });
        }
      }
    }
  }

  return candidates;
}

/* ------------------------------------------------------------- scoring */

function scoreCandidate(c) {
  let score = c.weight;
  const hay = `${c.title} ${c.summary}`.toLowerCase();
  for (const kw of STRONG) if (hay.includes(kw)) score += 0.8;
  for (const kw of WEAK) if (hay.includes(kw)) score -= 1.2;
  if (c.published) {
    const ageDays = (Date.now() - c.published.getTime()) / 86400000;
    if (ageDays <= 2) score += 2.0;
    else if (ageDays <= 7) score += 1.2;
    else if (ageDays <= 30) score += 0.4;
    else if (ageDays > 180) score -= 1.5;
  }
  if (c.title.length < 20) score -= 0.8;
  if (c.summary.length > 120) score += 0.5;
  return score;
}

/* ----------------------------------------------------------------- AI */

const SYSTEM_PROMPT = `You are the bilingual (Persian/English) senior business editor of amirmotefaker.ir — an experienced entrepreneur writing analytical, founder-perspective pieces about strategy, marketing, brands and entrepreneurship.

You are given ONE source report/article from an authoritative publisher (McKinsey, Kantar, Interbrand, Brand Finance, Forbes or similar). Write an ORIGINAL daily analytical note based on it.

Return STRICT JSON only (no markdown fences) with:
{
  "titleFa": "<Persian headline, <= 90 chars, precise, no clickbait>",
  "titleEn": "<English headline, <= 90 chars>",
  "excerptFa": "<Persian analytical summary, 2 sentences, says why it matters>",
  "excerptEn": "<English analytical summary, 2 sentences>",
  "bodyHtmlFa": "<Persian FULL ANALYTICAL note (500-800 words): open with the source hook in one <p>, then 2-4 <h2> section headings each followed by 1-2 <p> of original analysis (what it means, who wins/loses, context, numbers when present), end with a section جمع‌بندی تحریریه giving practical advice for entrepreneurs and product builders. Allowed tags: <p>, <h2>, <strong>, <em>, <a href>. This is ANALYSIS in your own voice — never translate the source sentence-by-sentence>",
  "bodyHtmlEn": "<English FULL ANALYTICAL note (450-700 words), same structure, closing section: Editorial takeaway>",
  "categoryFa": "<one of: استراتژی و برند / بازاریابی و رفتار مشتری / کارآفرینی و رشد / هوش مصنوعی در کسب‌وکار>",
  "categoryEn": "<English equivalent>",
  "ratingNoteFa": "<Persian, one sentence: why this matters to technology entrepreneurs>",
  "rating": <1-5 number, one decimal>,
  "tags": ["3-6 short topical tags in English"]
}

Rules:
- Analysis may interpret but NEVER invent facts, numbers, quotes or company names beyond the provided source.
- Keep company/product/person names in Latin script inside Persian text.
- Voice: an experienced founder analyzing a reference report — not a newsreader, not a translator.
- If the source material is too thin to analyze honestly, still write the note around what IS present, marking interpretation as interpretation.`;

async function writeNote(candidate, articleText) {
  const user = [
    `PUBLISHER: ${candidate.publisherName}`,
    `URL: ${candidate.url}`,
    `PUBLISHED: ${candidate.published ? candidate.published.toISOString().slice(0, 10) : "unknown"}`,
    `TITLE: ${candidate.title}`,
    `SUMMARY: ${candidate.summary || "(none)"}`,
    `ARTICLE TEXT (may be partial):\n${articleText || candidate.summary || "(unavailable — rely on the summary)"}`,
  ].join("\n");

  const payload = {
    model: MODEL,
    temperature: 0.3,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: user },
    ],
    response_format: { type: "json_object" },
  };

  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${API_KEY}`,
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`AI request failed (${res.status}): ${detail.slice(0, 300)}`);
  }

  const data = await res.json();
  let raw = data.choices?.[0]?.message?.content || "";
  if (raw.includes("```")) raw = raw.split("```")[1]?.replace(/^json\s*/, "") ?? raw;
  return JSON.parse(raw);
}

/* ---------------------------------------------------------------- main */

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/['’‘"“”«»]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

function todayStamp() {
  return new Date().toISOString().slice(0, 10);
}

function readingMinutes(html) {
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

async function main() {
  const today = todayStamp();
  const outFile = path.join(outDir, `${today}.json`);

  // DRY_RUN=1 — only collect and rank candidates, no AI call, no writes.
  if (process.env.DRY_RUN === "1") {
    const state = loadState();
    const candidates = await collectCandidates(state);
    candidates.sort((a, b) => scoreCandidate(b) - scoreCandidate(a));
    for (const c of candidates.slice(0, 8)) {
      console.log(`  ${scoreCandidate(c).toFixed(2)}  [${c.publisherName}] ${c.title.slice(0, 60)}  ${c.url}`);
    }
    return;
  }

  if (fs.existsSync(outFile) && !FORCE) {
    console.log(`[daily-note] ${today}.json already exists — skipping (FORCE=1 to re-publish).`);
    return;
  }

  if (!API_KEY) {
    throw new Error("OPENAI_API_KEY is not set — refusing to publish an unanalyzed note.");
  }

  fs.mkdirSync(outDir, { recursive: true });
  const state = loadState();
  console.log("[daily-note] collecting candidates…");
  const candidates = await collectCandidates(state);
  if (candidates.length === 0) throw new Error("No candidates collected from any publisher.");
  console.log(`[daily-note] ${candidates.length} candidates`);

  candidates.sort((a, b) => scoreCandidate(b) - scoreCandidate(a));

  let published = null;
  for (const candidate of candidates.slice(0, 5)) {
    try {
      console.log(`[daily-note] trying: ${candidate.title.slice(0, 70)} (${candidate.publisherName})`);
      const html = await fetchText(candidate.url);
      candidate.articleText = extractArticleText(html);
      if (!candidate.articleText && !candidate.summary) continue;

      const note = await writeNote(candidate, candidate.articleText);
      const dateStamp = today;
      published = {
        id: `note-${dateStamp.replace(/-/g, "")}-01`,
        slug: `note-${dateStamp}-${slugify(note.titleEn || note.titleFa)}`,
        titleFa: String(note.titleFa || ""),
        titleEn: String(note.titleEn || ""),
        excerptFa: String(note.excerptFa || ""),
        excerptEn: String(note.excerptEn || ""),
        bodyHtmlFa: String(note.bodyHtmlFa || ""),
        bodyHtmlEn: String(note.bodyHtmlEn || ""),
        categoryFa: String(note.categoryFa || "استراتژی و برند"),
        categoryEn: String(note.categoryEn || "Strategy & Brand"),
        tags: Array.isArray(note.tags) ? note.tags.map(String).slice(0, 6) : [],
        rating: Number(note.rating) > 0 ? Number(note.rating) : 4,
        ratingNoteFa: String(note.ratingNoteFa || ""),
        sourcePublisher: candidate.publisherName,
        sourceTitle: candidate.title,
        sourceUrl: candidate.url,
        publishedAt: new Date().toISOString(),
        model: MODEL,
        readingMinutesFa: readingMinutes(String(note.bodyHtmlFa || "")),
        readingMinutesEn: readingMinutes(String(note.bodyHtmlEn || "")),
      };
      if (!published.titleFa || !published.bodyHtmlFa) throw new Error("AI returned incomplete note");
      break;
    } catch (error) {
      console.warn(`[daily-note] candidate failed: ${error.message}`);
    }
  }

  if (!published) throw new Error("All top candidates failed — no note published today.");

  const payload = {
    date: today,
    generatedAt: new Date().toISOString(),
    source: "automation/daily-note/fetch-note.mjs",
    note: published,
  };
  fs.writeFileSync(outFile, JSON.stringify(payload, null, 2) + "\n");

  state.urls.push(published.sourceUrl);
  saveState(state);
  console.log(`[daily-note] published → ${path.relative(repoRoot, outFile)} (${published.slug})`);
}

main().catch((error) => {
  console.error(`[daily-note] FATAL: ${error.message}`);
  process.exit(1);
});
