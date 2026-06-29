import { getFixtures, getTeams } from "@/lib/api";
import { matchSlug, teamNameToSlug } from "@/lib/utils";
import { getDailyDigests } from "@/lib/daily-digest";
import { getStadiums } from "@/lib/stadiums";
import { articles } from "@/lib/articles";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://playfloodlight.com";

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "always", priority: 1 },
    { url: `${baseUrl}/standings`, lastModified: new Date(), changeFrequency: "hourly", priority: 0.8 },
    { url: `${baseUrl}/stats`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/articles`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/teams`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/stadiums`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
  ];

  const now = new Date();

  const guidePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${baseUrl}/articles/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  let matchPages: MetadataRoute.Sitemap = [];
  let digestPages: MetadataRoute.Sitemap = [];
  let stadiumPages: MetadataRoute.Sitemap = [];
  let teamPages: MetadataRoute.Sitemap = [];

  try {
    const fixtures = await getFixtures();
    matchPages = fixtures
      .filter((m) => m.homeTeam.name !== "TBD" && m.awayTeam.name !== "TBD")
      .map((m) => ({
        url: `${baseUrl}/worldcup/${matchSlug(m)}`,
        lastModified: now,
        changeFrequency: "always" as const,
        priority: 0.9,
      }));
  } catch {}

  try {
    const digests = await getDailyDigests();
    digestPages = digests.map((d) => ({
      url: `${baseUrl}/articles/${d.slug}`,
      lastModified: now,
      changeFrequency: "never" as const,
      priority: 0.6,
    }));
  } catch {}

  try {
    const stadiums = await getStadiums();
    stadiumPages = stadiums.map((s) => ({
      url: `${baseUrl}/stadiums/${s.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));
  } catch {}

  try {
    const teams = await getTeams();
    teamPages = teams.map((t) => ({
      url: `${baseUrl}/teams/${teamNameToSlug(t.name)}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  } catch {}

  return [...staticPages, ...guidePages, ...matchPages, ...digestPages, ...stadiumPages, ...teamPages];
}
