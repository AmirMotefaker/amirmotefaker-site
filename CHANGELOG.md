# CHANGELOG — AmirMotefaker.ir (November 27–28, 2026)

Full log of the v14 redesign completion, news pipeline recovery and the
v15 experience upgrade, executed end-to-end by the site's AI agent.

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
