import fs from "fs";
import path from "path";

/**
 * Daily automated notes (یادداشت‌های روزانه).
 *
 * Every day the pipeline in `automation/daily-note/fetch-note.mjs` reviews
 * the day's output of authoritative business/strategy publishers
 * (McKinsey, Kantar, Interbrand, Brand Finance, Forbes, ...) and writes
 * one original analytical note in Persian + English to
 * `content/notes/daily/<yyyy-MM-dd>.json`.
 *
 * This module is the build-time reader for that data: the notes index page
 * and the dedicated note article layout both consume it.
 */

const webRoot = path.join(process.cwd());
const dailyDir = path.join(webRoot, "content", "notes", "daily");

export type DailyNote = {
  id: string;
  slug: string;
  titleFa: string;
  titleEn: string;
  excerptFa: string;
  excerptEn: string;
  bodyHtmlFa: string;
  bodyHtmlEn: string;
  categoryFa: string;
  categoryEn: string;
  tags: string[];
  readingMinutesFa: number;
  readingMinutesEn: number;
  rating: number;
  ratingNoteFa: string;
  sourcePublisher: string;
  sourceTitle: string;
  sourceUrl: string;
  publishedAt: string;
  model?: string;
  date: string;
};

function readingMinutes(html: string): number {
  const text = html.replace(/<[^>]+>/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

function normalize(raw: Record<string, unknown>, fileDate: string): DailyNote | null {
  const note = (raw.note ?? raw) as Record<string, unknown>;
  const slug = String(note.slug ?? `note-${fileDate}`);
  if (!note.titleFa && !note.titleEn) return null;
  const bodyHtmlFa = String(note.bodyHtmlFa ?? "");
  const bodyHtmlEn = String(note.bodyHtmlEn ?? "");
  return {
    id: String(note.id ?? `note-${fileDate.replace(/-/g, "")}-01`),
    slug,
    titleFa: String(note.titleFa ?? note.titleEn ?? ""),
    titleEn: String(note.titleEn ?? note.titleFa ?? ""),
    excerptFa: String(note.excerptFa ?? ""),
    excerptEn: String(note.excerptEn ?? ""),
    bodyHtmlFa,
    bodyHtmlEn,
    categoryFa: String(note.categoryFa ?? "استراتژی و کسب‌وکار"),
    categoryEn: String(note.categoryEn ?? "Strategy & Business"),
    tags: Array.isArray(note.tags) ? note.tags.map(String).slice(0, 8) : [],
    readingMinutesFa: Number(note.readingMinutesFa || readingMinutes(bodyHtmlFa)),
    readingMinutesEn: Number(note.readingMinutesEn || readingMinutes(bodyHtmlEn)),
    rating: Number(note.rating ?? 0),
    ratingNoteFa: String(note.ratingNoteFa ?? ""),
    sourcePublisher: String(note.sourcePublisher ?? ""),
    sourceTitle: String(note.sourceTitle ?? ""),
    sourceUrl: String(note.sourceUrl ?? ""),
    publishedAt: String(note.publishedAt ?? `${fileDate}T00:00:00Z`),
    model: typeof note.model === "string" ? note.model : undefined,
    date: String(raw.date ?? fileDate),
  };
}

/** All daily notes, newest first. */
export function getDailyNotes(): DailyNote[] {
  if (!fs.existsSync(dailyDir)) return [];
  const files = fs.readdirSync(dailyDir).filter((f) => f.endsWith(".json")).sort().reverse();
  const notes: DailyNote[] = [];
  for (const file of files) {
    const fileDate = file.replace(/\.json$/, "");
    try {
      const raw = JSON.parse(fs.readFileSync(path.join(dailyDir, file), "utf8"));
      const note = normalize(raw, fileDate);
      if (note) notes.push(note);
    } catch (error) {
      console.warn(`[notes] skip unreadable daily file ${file}:`, (error as Error).message);
    }
  }
  return notes;
}

export function getDailyNoteBySlug(slug: string): DailyNote | null {
  return getDailyNotes().find((n) => n.slug === slug) ?? null;
}

export function getRelatedDailyNotes(slug: string, limit = 3): DailyNote[] {
  const current = getDailyNoteBySlug(slug);
  const candidates = getDailyNotes().filter((n) => n.slug !== slug);
  if (!current) return candidates.slice(0, limit);
  // v26: rank related notes by shared tags + category/topic words instead of
  // plain recency, so the sidebar links are topically relevant backlinks.
  const currentWords = new Set(
    `${current.titleFa} ${current.titleEn} ${current.categoryFa} ${current.categoryEn} ${current.tags.join(" ")}`
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter((w) => w.length >= 3),
  );
  const scored = candidates
    .map((note) => {
      const words = `${note.titleFa} ${note.titleEn} ${note.categoryFa} ${note.categoryEn} ${note.tags.join(" ")}`
        .toLowerCase()
        .split(/[^\p{L}\p{N}]+/u)
        .filter((w) => w.length >= 3);
      const score = words.reduce((sum, w) => sum + (currentWords.has(w) ? 1 : 0), 0);
      return { note, score };
    })
    .sort((a, b) => b.score - a.score || b.note.publishedAt.localeCompare(a.note.publishedAt));
  const top = scored.filter((entry) => entry.score >= 2).slice(0, limit);
  if (top.length) return top.map((entry) => entry.note);
  return candidates.slice(0, limit);
}
