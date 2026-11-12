import { getDailyDigests } from "@/lib/daily-digest";
import { getStadiums } from "@/lib/stadiums";
import { articles } from "@/lib/articles";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://playfloodlight.com";
  const now = new Date();

  const corePages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/practice-plan`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];

  // Archived World Cup 2026 content
  const archive: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/articles`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/stadiums`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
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
