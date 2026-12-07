import { NextResponse } from "next/server";

/**
 * Before November 2026 this address ran a World Cup and league live-score site. Google still
 * remembers hundreds of its pages (match pages, team pages, stadium guides, news articles).
 *
 * We answer those old addresses with "410 Gone": the clearest way to tell Google a page was
 * removed on purpose and is not coming back. Google then drops them from its index and stops
 * re-checking them, so it spends its visits on the real coaching pages instead.
 * (Sending them all to the home page, as we did before, looks to Google like a broken page
 * and kept it re-crawling them.)
 *
 * People who arrive from an old link get a short page with a way into the site.
 * The www. → playfloodlight.com redirect in next.config.ts runs first, so www links land here too.
 */
const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>This page has been removed · Floodlight</title>
</head>
<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f6f3ea;color:#16241b;font-family:system-ui,-apple-system,'Segoe UI',sans-serif">
<main style="max-width:34rem;padding:2rem 1.5rem">
<p style="margin:0;font-size:.8rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#56645a">Floodlight</p>
<h1 style="margin:.6rem 0 0;font-size:2rem;line-height:1.1">This page is from an old version of the site.</h1>
<p style="margin:1rem 0 0;font-size:1.1rem;line-height:1.55;color:#56645a">We no longer cover World Cup and league scores. Floodlight is now a free coaching tool for youth soccer volunteers: build a practice in two minutes, plan fair playing time and find drills for your age group.</p>
<p style="margin:1.75rem 0 0;display:flex;flex-wrap:wrap;gap:.75rem">
<a href="/practice-plan" style="background:#f26a21;color:#fff;font-weight:700;text-decoration:none;padding:.8rem 1.3rem;border-radius:999px;box-shadow:0 3px 0 #b9460c">Build a practice plan</a>
<a href="/" style="color:#1d5a34;font-weight:700;padding:.8rem .2rem">Go to the home page →</a>
</p>
</main>
</body>
</html>`;

export function proxy() {
  return new NextResponse(PAGE, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      // Let Vercel's edge keep the answer for a day: these addresses never change.
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

// Only the old site's sections run through this file; every real page is untouched.
// (These have to be written out in full: Next.js reads them before the site is built.)
export const config = {
  matcher: [
    "/worldcup/:path*",
    "/worldcup-2026/:path*",
    "/teams/:path*",
    "/stadiums/:path*",
    "/standings/:path*",
    "/stats/:path*",
    "/articles/:path*",
    "/premier-league/:path*",
    "/la-liga/:path*",
    "/serie-a/:path*",
    "/bundesliga/:path*",
    "/ligue-1/:path*",
    "/eredivisie/:path*",
    "/primeira-liga/:path*",
    "/championship/:path*",
    "/brasileirao/:path*",
  ],
};
