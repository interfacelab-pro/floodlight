# Floodlight

> Live scores, fixtures, and group standings for the FIFA World Cup 2026.

## Brand Identity
- **Personality:** Fast, focused, reliable — like a stadium floodlight cutting through the dark
- **Colors:** Off-white background (`#fafaf9`), off-black text (`#1c1917`), red accent (`#dc2626`)
- **Fonts:** Space Grotesk (headlines) + DM Sans (body)

## Pages
- **Articles** (`/articles`) — 10 in-depth World Cup 2026 articles covering results, standings, schedule, Golden Boot race, bracket predictions, USMNT, host cities, tournament format, players to watch, and upset stories. Each article has its own page at `/articles/[slug]` with SEO metadata.
- **Fixtures** (`/`) — All World Cup 2026 matches, grouped into Live Now, Today's Matches, Full Time, Upcoming, and Recent Results. Auto-refreshes every 60 seconds. Shows date, team crests, group letter, score, and LIVE/HT/FT status.
- **Standings** (`/standings`) — All 12 World Cup group tables (A–L) in a 2-column grid. Top 2 advance automatically, plus 8 best third-placed teams. Each table shows team crests and P/W/D/L/GD/Pts.
- **Stats** (`/stats`) — Top scorers leaderboard with goals, assists, penalties, and matches played. Shows player name, nationality, and team crest.
- **Articles** (`/articles`) — Blog posts about World Cup 2026 results, standings, schedule, Golden Boot race, bracket predictions, and more. Each article has its own page with markdown-rendered content.
- **Match Detail** (`/worldcup/[slug]`) — Individual match view with team crests, full-time and half-time score, referee info, LIVE/HT status badge, kickoff countdown for upcoming matches, local time display, xG (expected goals) bar chart, and betting odds when available. URLs include the match ID for unique links (e.g., `/worldcup/123-brazil-vs-argentina-2026`). Each page has dynamic meta tags and JSON-LD SportsEvent structured data for SEO and AEO. Shows a loading skeleton while data is being fetched, and has an error screen if something goes wrong.

## API Routes
- `/api/fixtures` — Returns all World Cup fixtures as JSON
- `/api/standings` — Returns all group standings as JSON
- `/api/match/[id]` — Returns a single match's data

## Data Sources
- **football-data.org** (v4) — Main data source for fixtures, group standings, top scorers, referees, goal events, half-time scores, and venue info.
- **footballdata.io** (v1) — Secondary data source for xG (expected goals), betting odds, win probabilities, and team logo URLs. Merged into match detail pages when available.
- **Caching:** In-memory cache with 30-second TTL for football-data.org, 120-second TTL for footballdata.io (to stay within rate limits).
- **API Keys:** Set via `FOOTBALL_DATA_KEY` and `FOOTBALL_DATA_IO_KEY` in `.env.local`

## Components
- **MatchDetail Skeleton** — A loading skeleton shown on the match detail page while data is being fetched. Displays placeholder boxes for the header, scoreboard, and info section so the page doesn't appear blank.
- **MatchDetail Error** — An error screen that appears if the match data can't be loaded. Shows a friendly message and a "Try again" button.
- **Nav** — Sticky top bar with "Floodlight" logo, Matches / Standings / Stats links. Active page highlighted in red.
- **LiveFixtures** — Client component that fetches `/api/fixtures` every 60 seconds. Groups matches into Live Now, Today's Matches, Full Time, Upcoming, and All Recent Results.
- **MatchCard** — Single match row showing group letter, team crests, team names, date, score, and status (elapsed minute like "34'" for live, "HT" for halftime, "FT" for finished, or kickoff time in local timezone). Links to match detail pages with unique URLs like `/worldcup/123-brazil-vs-argentina-2026`. All times shown in user's local time.
- **LiveBadge** — Status badge for the match detail page showing "Live" with a pulsing dot, or "Half Time" during the break.
- **GroupTable** — Full standings table for one group with team crest, position, P/W/D/L/GD/Pts columns. Top 2 highlighted with green background.
- **Countdown** — Live countdown timer for upcoming matches, showing time remaining until kickoff.
- **LocalTimeDisplay** — Converts UTC match times to the user's local timezone.

## Mobile Responsiveness
The site is fully responsive and works great on phones:
- **Navigation bar** — Compact on mobile with smaller logo and tighter link spacing
- **Match cards** — Team names truncate on narrow screens, "vs" label hides on small phones, smaller padding and text
- **Group tables** — Table cells use smaller padding on mobile, team names truncate, horizontal scroll if needed
- **Stats table** — "Pen" and "Played" columns hide on mobile (shown on wider screens), player and team names truncate
- **Match detail** — Team crests size down on mobile, team names truncate, tighter spacing throughout
- **Touch targets** — Links and buttons have a minimum 44px tap area on touch devices

## Recent Changes
- June 20, 2026: Fixed match detail page navigation — when clicking a match card, the match detail page now opens immediately instead of showing "Rendering" indefinitely. Added a loading skeleton that appears right away during navigation, and the match content streams in when ready. Also added an error screen if the match data can't be loaded. Added timeouts to API calls so they fail fast instead of hanging forever.
- June 21, 2026: Fixed broken navigation from match detail page — the back button, navbar links, and logo were not working after opening a match. Three root causes fixed: (1) MatchCard used a plain `<a>` tag instead of Next.js `<Link>`, causing a full page reload that bypassed client-side navigation and the loading skeleton; (2) the footballdata.io fetch had no timeout, so the server could hang indefinitely and trap the user on a loading page; (3) LocalTimeDisplay had a hydration mismatch (server timezone vs client timezone) that could break the Next.js router.
- June 21, 2026: Smart caching architecture — (1) Standings & Stats: server-side rendering with framework-level `revalidate` caching (10-15 min) + in-memory cache (5-10 min TTL) = minimal API calls, instant page loads. (2) Homepage: client component with localStorage caching for past matches + API polling for live matches only. (3) Match detail: client component that checks localStorage first (instant load if you've visited the matches page), falls back to API for live matches or uncached matches. API is NOT rate-limited (confirmed by direct testing: 104 matches, 12 groups, 10 scorers all return 200).
- June 21, 2026: Diagnosed and fixed "Rendering..." issue on Standings and Stats pages. Root cause: Ship Studio shows "Rendering..." when a page's initial HTML contains a loading state (like "Loading standings...") instead of actual content. Client components that fetch data on mount show a loading state in the initial HTML. Standings and Stats pages reverted to server components that render fully with data on the server. Added `revalidate = 600` (10 min) for standings and `revalidate = 900` (15 min) for stats. Also added smart in-memory cache TTLs: 30s for fixtures, 5 min for standings, 10 min for scorers.
- June 21, 2026: Fixed match detail page freezing ("Rendering..." infinite hang) — the useSyncExternalStore hook was creating new object references on every call, causing an infinite render loop in React 19. Replaced with a Promise.resolve().then() pattern.
- June 20, 2026: Added Articles section with 10 full-length blog posts — World Cup 2026 Results Today, Group Standings, Schedule, Golden Boot Race, Bracket Predictions, USMNT Guide, Host Cities, Format Explained, Players to Watch, and Upset Stories. Each article has its own page at `/articles/[slug]` with SEO metadata. Articles link added to nav.
- June 20, 2026: Removed elapsed match minute display (e.g., "34'") — live matches now simply show "LIVE" since the minute calculation was unreliable due to kickoff time differences
- June 20, 2026: Site is now fully mobile responsive — all pages adapt to phone screens with tighter spacing, truncated text, hidden secondary columns, and better touch targets
- June 20, 2026: Match detail page URLs are now SEO-friendly (e.g., `/match/germany-vs-brazil-123` instead of `/match/123`)
- June 20, 2026: Added dynamic meta titles and descriptions for every match page, plus JSON-LD SportsEvent structured data for Google/AEO
- June 20, 2026: Live matches now show elapsed minute (e.g., "34'") instead of just "LIVE". Halftime shows "HT". Works on both match list and match detail page, updating every 10 seconds.
- June 2026: Replaced text "Floodlight" logo in navbar with SVG logo
- June 2026: Removed "Data refreshes every 60s" from homepage footer
- June 2026: Removed country name from top scorers table
- June 19, 2026: Switched API key to football-data.org
- June 19, 2026: Added match detail page with stage, group, team crests, half-time scores, referee info, and kickoff countdown
- June 19, 2026: Added Stats page with top scorers leaderboard
- June 19, 2026: Added team crests to MatchCard, GroupTable, and match detail page
- June 19, 2026: All times now display in user's local timezone
- June 19, 2026: Improved match detail layout with card-style design and consistent border radius
- June 20, 2026: Removed team detail pages, extra time/penalty scores, and matchday display to simplify the site

## How to Customize
- **To change colors:** Edit `app/globals.css` — the `--accent` variable controls the red theme
- **To add a new page:** Create a folder in `app/` with a `page.tsx` file (e.g., `app/about/page.tsx`)
- **To swap API key:** Update `FOOTBALL_DATA_KEY` in `.env.local`
- **To add new leagues:** Update `lib/constants.ts` with new competition IDs and seasons

## Deployment
- **Domain:** playfloodlight.com
- **Hosting:** Cloudflare Pages (via OpenNext)
- **Analytics:** Not yet wired up (planned)
- **AdSense:** Application not yet submitted

### Deploy to Cloudflare

1. Run `npm run deploy` to build and deploy to Cloudflare Workers
2. Or connect your GitHub repo to Cloudflare Pages dashboard:
   - Framework preset: **None** (use custom build)
   - Build command: `npm run deploy`
   - Build output: `.open-next`
   - Set environment variable `FOOTBALL_DATA_KEY` in Cloudflare dashboard

### Environment Variables
Set these in Cloudflare dashboard → your project → Settings → Environment Variables:
- `FOOTBALL_DATA_KEY` — Your football-data.org API key

