import { getFixtures } from "@/lib/api";
import { matchSlug } from "@/lib/utils";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://playfloodlight.com";

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "always", priority: 1 },
    { url: `${baseUrl}/standings`, lastModified: new Date(), changeFrequency: "hourly", priority: 0.8 },
    { url: `${baseUrl}/stats`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
  ];

  let matchPages: MetadataRoute.Sitemap = [];

  try {
    const fixtures = await getFixtures();
    matchPages = fixtures.map((m) => ({
      url: `${baseUrl}/worldcup/${matchSlug(m)}`,
      lastModified: new Date(),
      changeFrequency: "always" as const,
      priority: 0.9,
    }));
  } catch {}

  return [...staticPages, ...matchPages];
}
