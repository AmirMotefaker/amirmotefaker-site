import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const readFile = (file) => fs.readFileSync(path.join(root, ...file.split("/")), "utf8");

const newsLib = readFile("lib/news.ts");
const archive = readFile("app/[locale]/news/page.tsx");
const archivePage = readFile("app/[locale]/news/page/[page]/page.tsx");
const detail = readFile("app/[locale]/news/[slug]/page.tsx");
const searchIndex = readFile("app/[locale]/news/search-index.json/route.ts");
const feed = readFile("app/feed.xml/route.ts");
const sitemap = readFile("app/sitemap.ts");
const proxy = readFile("proxy.ts");

const failures = [];

// lib/news must not read the filesystem for index data (Workers-safe).
// (getNewsBySlug may use fs — it only runs at build time for prerendered routes.)
if (!newsLib.includes('import rawIndex from "@/content/news/generated/index.json"')) {
  failures.push("lib/news.ts does not import the generated index as a static ES module");
}
{
  const section = newsLib.slice(0, newsLib.indexOf("export function getNewsBySlug"));
  if (section.includes("readFileSync")) {
    failures.push("lib/news.ts reads the filesystem for index data (not Workers-safe)");
  }
}

// Detail route must be fully pre-rendered with no runtime fallback.
if (!detail.includes("export const dynamicParams = false")) {
  failures.push("detail route is not locked to pre-rendered articles");
}
if (!detail.includes("generateStaticParams")) {
  failures.push("detail route does not pre-render indexed articles");
}
if (!detail.includes("getNewsBySlug")) {
  failures.push("detail route is not wired to the canonical news lib");
}

// Archive must be static (no searchParams-driven dynamic rendering).
if (/searchParams/.test(archive)) {
  failures.push("archive page still renders dynamically from searchParams");
}
if (!/generateMetadata/.test(archive)) {
  failures.push("archive page lost its metadata export");
}
if (!fs.existsSync(path.join(root, "app", "[locale]", "news", "page", "[page]", "page.tsx"))) {
  failures.push("static archive pagination route is missing");
}
if (!archivePage.includes("export const dynamicParams = false")) {
  failures.push("static archive pagination is not fully pre-rendered");
}

// Search index route must be static.
if (!searchIndex.includes('export const dynamic = "force-static"')) {
  failures.push("search-index route is not static");
}

// Feeds and sitemap must run on the canonical lib (no runtime fs).
if (!feed.includes('from "@/lib/news"')) {
  failures.push("RSS feed does not use the canonical news lib");
}
if (!sitemap.includes('from "@/lib/news"')) {
  failures.push("sitemap does not use the canonical news lib");
}

// Legacy ?page=N links must keep resolving through the proxy.
if (!proxy.includes("/news/page/")) {
  failures.push("proxy does not redirect legacy ?page=N pagination URLs");
}

// Generated bundle must exist and be fresh enough to build.
try {
  const index = JSON.parse(fs.readFileSync(path.join(root, "content", "news", "generated", "index.json"), "utf8"));
  if (!Array.isArray(index) || index.length === 0) {
    failures.push("generated news index is empty — run scripts/build-news.mjs");
  }
} catch {
  failures.push("generated news index is missing — run scripts/build-news.mjs");
}

if (failures.length) {
  console.error("Technology News route verification FAILED");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("Technology News route verification PASS (v2 static architecture)");
