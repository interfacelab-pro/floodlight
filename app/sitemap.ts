import { getDailyDigests } from "@/lib/daily-digest";
import { getStadiums } from "@/lib/stadiums";
import { articles } from "@/lib/articles";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://playfloodlight.com";
  // Bump this when the coaching pages change, so search engines know to re-read them.
  const coachingUpdated = new Date("2026-11-13");

  const corePages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: coachingUpdated, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/practice-plan`, lastModified: coachingUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/policy`, lastModified: coachingUpdated, changeFrequency: "yearly", priority: 0.2 },
  ];

  // Archived World Cup 2026 content
  const archive: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/articles`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/stadiums`, changeFrequency: "yearly", priority: 0.3 },
    ...articles.map((a) => ({
      url: `${baseUrl}/articles/${a.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];

  try {
    const digests = await getDailyDigests();
    archive.push(...digests.map((d) => ({ url: `${baseUrl}/articles/${d.slug}`, changeFrequency: "never" as const, priority: 0.2 })));
  } catch {}

  try {
    const stadiums = await getStadiums();
    archive.push(...stadiums.map((s) => ({ url: `${baseUrl}/stadiums/${s.slug}`, changeFrequency: "yearly" as const, priority: 0.3 })));
  } catch {}

  return [...corePages, ...archive];
}
