import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;

// In production (deploy), OpenNext Cloudflare adapter handles the server.
// For local dev, run: npx opennextjs-cloudflare dev
