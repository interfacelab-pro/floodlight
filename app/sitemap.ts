import type { MetadataRoute } from "next";
import { DRILLS } from "@/lib/coaching/drills";
import { GUIDES } from "@/lib/coaching/guides";
import { liveArticles } from "@/lib/articles";

// Articles join the sitemap on their publish day, so it's rebuilt every hour.
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://playfloodlight.com";
  // Bump these when pages change, so search engines know to re-read them.
  const coachingUpdated = new Date("2026-11-13");
  const nov15 = new Date("2026-11-15"); // photos, simpler pages, "Run it at the field", new plan colours
  const nov19 = new Date("2026-11-19"); // a photo on each age guide and its card
  const latestArticle = liveArticles()[0] ? new Date(liveArticles()[0].publishOn) : nov15;

  return [
    { url: baseUrl, lastModified: nov15, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/practice-plan`, lastModified: nov15, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/first-season`, lastModified: nov15, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/playing-time`, lastModified: coachingUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/leagues`, lastModified: new Date("2026-11-14"), changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/soccer-gear-guide`, lastModified: nov15, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/guides`, lastModified: latestArticle > nov19 ? latestArticle : nov19, changeFrequency: "monthly", priority: 0.8 },
    ...GUIDES.map((g) => ({
      url: `${baseUrl}/guides/${g.slug}`,
      lastModified: nov19,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...liveArticles().map((a) => ({
      url: `${baseUrl}/guides/${a.slug}`,
      lastModified: new Date(a.updated ?? a.publishOn),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${baseUrl}/drills`, lastModified: nov15, changeFrequency: "weekly", priority: 0.8 },
    ...DRILLS.map((d) => ({
      url: `${baseUrl}/drills/${d.slug}`,
      lastModified: coachingUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${baseUrl}/policy`, lastModified: nov15, changeFrequency: "yearly", priority: 0.2 },
  ];
}
