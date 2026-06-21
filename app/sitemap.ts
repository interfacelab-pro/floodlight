import { getFixtures } from "@/lib/api";
import { matchSlug } from "@/lib/utils";
import { getDailyDigests } from "@/lib/daily-digest";
import { articles } from "@/lib/articles";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://playfloodlight.com";

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "always", priority: 1 },
    { url: `${baseUrl}/standings`, lastModified: new Date(), changeFrequency: "hourly", priority: 0.8 },
    { url: `${baseUrl}/stats`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/articles`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
  ];

  const guidePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${baseUrl}/articles/${a.slug}`,
    lastModified: new Date(a.publishedAt || Date.now()),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  let matchPages: MetadataRoute.Sitemap = [];
  let digestPages: MetadataRoute.Sitemap = [];

  try {
    const fixtures = await getFixtures();
    matchPages = fixtures
      .filter((m) => m.homeTeam.name !== "TBD" && m.awayTeam.name !== "TBD")
      .map((m) => ({
        url: `${baseUrl}/worldcup/${matchSlug(m)}`,
        lastModified: new Date(),
        changeFrequency: "always" as const,
        priority: 0.9,
      }));
  } catch {}

  try {
    const digests = await getDailyDigests();
    digestPages = digests.map((d) => ({
      url: `${baseUrl}/articles/${d.slug}`,
      lastModified: new Date(d.date || Date.now()),
      changeFrequency: "never" as const,
      priority: 0.6,
    }));
  } catch {}

  return [...staticPages, ...guidePages, ...matchPages, ...digestPages];
}
