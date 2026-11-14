import type { MetadataRoute } from "next";
import { DRILLS } from "@/lib/coaching/drills";
import { GUIDES } from "@/lib/coaching/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://playfloodlight.com";
  // Bump this when the coaching pages change, so search engines know to re-read them.
  const coachingUpdated = new Date("2026-11-13");

  return [
    { url: baseUrl, lastModified: coachingUpdated, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/practice-plan`, lastModified: coachingUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/first-season`, lastModified: coachingUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/playing-time`, lastModified: coachingUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/leagues`, lastModified: new Date("2026-11-14"), changeFrequency: "yearly", priority: 0.5 },
    { url: `${baseUrl}/soccer-gear-guide`, lastModified: new Date("2026-11-14"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/guides`, lastModified: coachingUpdated, changeFrequency: "monthly", priority: 0.8 },
    ...GUIDES.map((g) => ({
      url: `${baseUrl}/guides/${g.slug}`,
      lastModified: coachingUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${baseUrl}/drills`, lastModified: coachingUpdated, changeFrequency: "weekly", priority: 0.8 },
    ...DRILLS.map((d) => ({
      url: `${baseUrl}/drills/${d.slug}`,
      lastModified: coachingUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${baseUrl}/policy`, lastModified: coachingUpdated, changeFrequency: "yearly", priority: 0.2 },
  ];
}
