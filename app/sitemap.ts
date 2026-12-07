import type { MetadataRoute } from "next";
import { DRILLS } from "@/lib/coaching/drills";
import { GUIDES } from "@/lib/coaching/guides";
import { liveArticles } from "@/lib/articles";

// Articles join the sitemap on their publish day, so it's rebuilt every hour.
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://playfloodlight.com";
  // Bump these when pages change, so search engines know to re-read them.
  const nov15 = new Date("2026-11-15"); // photos, simpler pages, "Run it at the field", new plan colours
  const dec7 = new Date("2026-12-07"); // breadcrumbs and the small tags above titles removed on every page
  const latestArticle = liveArticles()[0] ? new Date(liveArticles()[0].publishOn) : dec7;

  return [
    { url: baseUrl, lastModified: dec7, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/practice-plan`, lastModified: dec7, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/first-season`, lastModified: dec7, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/playing-time`, lastModified: dec7, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/leagues`, lastModified: dec7, changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/soccer-gear-guide`, lastModified: dec7, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/guides`, lastModified: latestArticle > dec7 ? latestArticle : dec7, changeFrequency: "monthly", priority: 0.8 },
    ...GUIDES.map((g) => ({
      url: `${baseUrl}/guides/${g.slug}`,
      lastModified: dec7,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...liveArticles().map((a) => ({
      url: `${baseUrl}/guides/${a.slug}`,
      // The article page layout changed on 7 Dec, so older articles show that date.
      lastModified: new Date(Math.max(new Date(a.updated ?? a.publishOn).getTime(), dec7.getTime())),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${baseUrl}/drills`, lastModified: dec7, changeFrequency: "weekly", priority: 0.8 },
    ...DRILLS.map((d) => ({
      url: `${baseUrl}/drills/${d.slug}`,
      lastModified: dec7,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${baseUrl}/policy`, lastModified: nov15, changeFrequency: "yearly", priority: 0.2 },
  ];
}
