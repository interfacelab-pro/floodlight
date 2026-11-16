import type { Article, Block } from "./types";
import { rules7v7 } from "./content/7v7-soccer-rules";
import { rules9v9 } from "./content/9v9-soccer-rules";
import { rules4v4 } from "./content/4v4-soccer-rules";
import { positions7v7 } from "./content/7v7-soccer-positions";
import { positions9v9 } from "./content/9v9-soccer-positions";
import { bunchingUp } from "./content/stop-kids-bunching-up";
import { fairPlayingTime } from "./content/fair-playing-time";
import { firstPractice } from "./content/first-soccer-practice";
import { buildOutLine } from "./content/build-out-line";
import { positionsForKids } from "./content/soccer-positions-for-kids";
import { braveOnTheBall } from "./content/help-shy-kids-soccer";
import { welcomeLetter } from "./content/coach-welcome-letter";

/**
 * Every article, in publishing order. Two a week (Tuesdays and Fridays), so the first
 * twelve are live before spring coach sign-ups. To add one: write a file in ./content,
 * add it here with its publishOn date, and it appears on its own on that day.
 */
export const ARTICLES: Article[] = [
  rules7v7, // Tue Nov 17
  rules9v9, // Fri Nov 20
  rules4v4, // Tue Nov 24
  positions7v7, // Fri Nov 27
  positions9v9, // Tue Dec 1
  bunchingUp, // Fri Dec 4
  fairPlayingTime, // Tue Dec 8
  firstPractice, // Fri Dec 11
  buildOutLine, // Tue Dec 15
  positionsForKids, // Fri Dec 18
  braveOnTheBall, // Tue Dec 22
  welcomeLetter, // Tue Dec 29
];

/** When an article goes live: 8:00 am US Eastern (13:00 UTC between November and March) on its publish day. */
export function liveAt(a: Article): Date {
  return new Date(`${a.publishOn}T13:00:00Z`);
}

export function isLive(a: Article, now = new Date()): boolean {
  return liveAt(a).getTime() <= now.getTime();
}

/**
 * Scheduled articles show early in the Ship Studio preview and on Vercel preview links,
 * marked "Scheduled", so they can be read before they go live. Never on playfloodlight.com.
 */
export const SHOW_SCHEDULED = process.env.NODE_ENV !== "production" || process.env.VERCEL_ENV === "preview";

/** Articles a visitor can open right now (newest first). */
export function visibleArticles(now = new Date()): Article[] {
  return ARTICLES.filter((a) => SHOW_SCHEDULED || isLive(a, now)).sort((a, b) => b.publishOn.localeCompare(a.publishOn));
}

/** Articles that are really live (for the sitemap and llms.txt), newest first. */
export function liveArticles(now = new Date()): Article[] {
  return ARTICLES.filter((a) => isLive(a, now)).sort((a, b) => b.publishOn.localeCompare(a.publishOn));
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function canShow(a: Article, now = new Date()): boolean {
  return SHOW_SCHEDULED || isLive(a, now);
}

/** "November 17, 2026" */
export function formatDate(day: string): string {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

const plain = (t: string) => t.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

function blockText(b: Block): string {
  switch (b.type) {
    case "list":
      return b.items.join(" ");
    case "table":
      return [...b.head, ...b.rows.flat(), b.note ?? ""].join(" ");
    case "steps":
      return b.items.map((s) => `${s.title} ${s.text}`).join(" ");
    case "pitch":
      return b.caption;
    case "copy":
      return b.text;
    default:
      return b.text;
  }
}

/** Rough reading time at 220 words a minute. */
export function readMinutes(a: Article): number {
  const text = [a.answer, ...a.body.map(blockText), ...a.faqs.map((f) => `${f.q} ${f.a}`)].map(plain).join(" ");
  return Math.max(3, Math.round(text.split(/\s+/).length / 220));
}

/** URL-safe id for a heading, so the "On this page" links can jump to it. */
export function headingId(text: string): string {
  return plain(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
