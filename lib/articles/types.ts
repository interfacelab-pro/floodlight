import type { StaticImageData } from "next/image";
import type { Age } from "@/lib/coaching/types";
import type { Faq } from "@/lib/coaching/faq";

/**
 * One article in /guides/{slug}. Articles answer one question a coach has typed into Google.
 *
 * Text fields can use two bits of markup:
 *   **bold words**        → bold
 *   [link text](/path)    → a link (internal links open in the same tab, others in a new one)
 */
export interface Article {
  slug: string;
  /** The headline on the page (and the browser tab title, followed by "| Floodlight") */
  title: string;
  /** Optional shorter or different title for Google and link previews (about 60 characters) */
  seoTitle?: string;
  /** What Google shows under the title (about 155 characters) */
  description: string;
  /** Small label above the headline, e.g. "Game rules · U9 and U10" */
  eyebrow: string;
  /** The day it goes live (YYYY-MM-DD). It appears at 8:00 am US Eastern that day. */
  publishOn: string;
  /** The day it was last checked or changed (YYYY-MM-DD). Leave out until it's updated after going live. */
  updated?: string;
  /** Age groups it's most useful for. Used to show it on the matching age guides. */
  ages: Age[];
  cover: {
    src: StaticImageData;
    /** The 1200 × 630 crop made by scripts/grade-photos.mjs, used when the link is shared */
    share: string;
    alt: string;
    credit: string;
    creditUrl: string;
    /** Focus point so the subject stays in frame, e.g. "50% 40%" (x y). Keep in step with scripts/grade-photos.mjs. */
    focus: string;
  };
  /** The direct answer, shown first. Two or three sentences that Google and AI tools can quote. */
  answer: string;
  /** Optional quick-facts grid under the answer */
  facts?: { label: string; value: string }[];
  body: Block[];
  faqs: Faq[];
  /** The tool this article leads to */
  cta: { title: string; body: string; href: string; label: string };
  /** Slugs of related articles or age guides */
  related: string[];
  sources?: { label: string; href: string }[];
}

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; caption?: string; head: string[]; rows: string[][]; note?: string }
  | { type: "callout"; tone: "tip" | "league" | "say"; title?: string; text: string }
  /** Numbered steps with a title each, e.g. a minute-by-minute plan */
  | { type: "steps"; items: { label?: string; title: string; text: string }[] }
  /** A top-down field picture: field shape, optional build-out lines, optional formation */
  | {
      type: "pitch";
      format: "4v4" | "7v7" | "9v9";
      /** Lines of players from the back, e.g. "2-3-1" (the goalkeeper is added for 7v7 and 9v9) */
      formation?: string;
      /** Names for each line, back to front, e.g. [["LB", "RB"], ["LM", "CM", "RM"], ["ST"]] */
      labels?: string[][];
      buildOut?: boolean;
      /** Shows this many opponents waiting behind the build-out line while your keeper has the ball */
      opponentsBehindLine?: number;
      /** Shades the attacking half to show where offside can and can't be called (7v7) */
      offsideZones?: boolean;
      caption: string;
    }
  /** A copy-and-paste text box (for letters and emails) */
  | { type: "copy"; title: string; text: string };
