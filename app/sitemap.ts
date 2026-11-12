import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://playfloodlight.com";
  // Bump this when the coaching pages change, so search engines know to re-read them.
  const coachingUpdated = new Date("2026-11-13");

  return [
    { url: baseUrl, lastModified: coachingUpdated, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/practice-plan`, lastModified: coachingUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/policy`, lastModified: coachingUpdated, changeFrequency: "yearly", priority: 0.2 },
  ];
}
