import type { Metadata } from "next";

export const SITE_URL = "https://playfloodlight.com";
/** The branded share card made by app/opengraph-image.tsx (1200 × 630). */
export const SHARE_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Floodlight: free youth soccer practice plans" };

/** Keep descriptions within what Google shows (about 155 characters), cutting at a word. */
export function clampDescription(text: string, max = 155): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

/**
 * Search and share details for one page: title, description, canonical address, and the
 * Open Graph / Twitter tags that WhatsApp, Facebook, X, Slack and AI tools read.
 * Every page should use this, so a shared link always shows that page's own title.
 */
export function pageMeta({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  noindex = false,
  image = SHARE_IMAGE,
  published,
  modified,
}: {
  title: string;
  description: string;
  path: string;
  /** True when `title` already includes "Floodlight" and shouldn't get " | Floodlight" added. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  noindex?: boolean;
  /** A page's own share picture (1200 × 630). Defaults to the branded Floodlight card. */
  image?: { url: string; width: number; height: number; alt: string };
  /** For articles: when it went live and when it last changed (ISO dates) */
  published?: string;
  modified?: string;
}): Metadata {
  const desc = clampDescription(description);
  const fullTitle = absoluteTitle ? title : `${title} | Floodlight`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title: fullTitle,
      description: desc,
      siteName: "Floodlight",
      locale: "en_US",
      images: [image],
      ...(type === "article" && published ? { publishedTime: published, ...(modified ? { modifiedTime: modified } : {}) } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: [image.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
