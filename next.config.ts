import type { NextConfig } from "next";

// Old live-score sections, retired in November 2026 when Floodlight became a coaching site.
const OLD_LEAGUES = [
  "premier-league",
  "la-liga",
  "serie-a",
  "bundesliga",
  "ligue-1",
  "eredivisie",
  "primeira-liga",
  "championship",
  "brasileirao",
  "worldcup-2026",
].join("|");

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // One address for the whole site: send www. visitors to playfloodlight.com
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.playfloodlight.com" }],
        destination: "https://playfloodlight.com/:path*",
        permanent: true,
      },
      { source: `/:league(${OLD_LEAGUES})`, destination: "/", permanent: true },
      { source: `/:league(${OLD_LEAGUES})/:path*`, destination: "/", permanent: true },
      { source: "/standings", destination: "/", permanent: true },
      { source: "/stats", destination: "/", permanent: true },
      { source: "/teams", destination: "/", permanent: true },
      { source: "/teams/:slug*", destination: "/", permanent: true },
      { source: "/worldcup/:slug*", destination: "/", permanent: true },
      // World Cup articles, daily recaps and stadium guides were removed in Nov 2026
      { source: "/articles", destination: "/", permanent: true },
      { source: "/articles/:slug*", destination: "/", permanent: true },
      { source: "/stadiums", destination: "/", permanent: true },
      { source: "/stadiums/:slug*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
