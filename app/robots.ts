import type { MetadataRoute } from "next";

// Everyone (Google, Bing and AI assistants like ChatGPT, Claude and Perplexity) may read the
// site. Only the behind-the-scenes /api/ addresses are off limits, except the share images.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/", "/api/og"], disallow: ["/api/"] },
    sitemap: "https://playfloodlight.com/sitemap.xml",
    host: "https://playfloodlight.com",
  };
}
