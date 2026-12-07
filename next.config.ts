import type { NextConfig } from "next";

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
      // The old live-score site's pages (World Cup, teams, stadiums, league tables, news) are
      // answered with "410 Gone" in proxy.ts, not redirected to the home page. See that file.
    ];
  },
};

export default nextConfig;
