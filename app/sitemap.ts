import { LEAGUES, getDefaultActiveLeague } from "@/lib/constants";
import { getDailyDigests } from "@/lib/daily-digest";
import { getStadiums } from "@/lib/stadiums";
import { articles } from "@/lib/articles";
import type { MetadataRoute } from "next";

const CLUB_LEAGUES = LEAGUES.filter((l) => l.type === "LEAGUE");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://playfloodlight.com";
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "always", priority: 1 },
    { url: `${baseUrl}/standings`, lastModified: now, changeFrequency: "hourly", priority: 0.8 },
    { url: `${baseUrl}/stats`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/teams`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/articles`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/stadiums`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
  ];

  const leaguePages: MetadataRoute.Sitemap = [];
  for (const league of CLUB_LEAGUES) {
    leaguePages.push(
      { url: `${baseUrl}/${league.slug}`, lastModified: now, changeFrequency: "always", priority: 0.9 },
      { url: `${baseUrl}/${league.slug}/standings`, lastModified: now, changeFrequency: "hourly", priority: 0.8 },
      { url: `${baseUrl}/${league.slug}/stats`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
      { url: `${baseUrl}/${league.slug}/teams`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    );
  }

  const guidePages: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${baseUrl}/articles/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  let digestPages: MetadataRoute.Sitemap = [];
  let stadiumPages: MetadataRoute.Sitemap = [];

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

  return [...staticPages, ...leaguePages, ...guidePages, ...digestPages, ...stadiumPages];
}
