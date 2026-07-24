# Floodlight

> Live scores, fixtures, and standings for top football leagues.

## Brand Identity
- **Personality:** Fast, focused, reliable — like a stadium floodlight cutting through the dark
- **Theme:** "Stadium Night" — a dark, broadcast-app look with a warm red floodlight glow radiating from the top of every page and a faint grain texture for warmth
- **Colors:** Dark background (`#0c0a09`), light text (`#f5f5f4`), red accent (`#dc2626`), green for live matches (`#22c55e`), card surfaces one shade lighter than the background (`#1c1917`)
- **Fonts:** Space Grotesk (headlines) + DM Sans (body)

## Pages

### League Pages (dynamic `/{league}`)
The site now supports multiple leagues via dynamic routing. The primary league is Premier League, accessible at `/premier-league`.

- **Fixtures** (`/{league}`) — All matches for the selected league, grouped into Live Now, Today's Matches, Full Time, Upcoming. Auto-refreshes every 60 seconds. Shows date, team crests, score, and status.
- **Standings** (`/{league}/standings`) — Single league table with points, goal difference, and qualification/relegation zones.
- **Stats** (`/{league}/stats`) — Top scorers leaderboard with goals, assists, penalties, and matches played.
- **Teams** (`/{league}/teams`) — Browse all teams in the league. Each team has a detail page at `/{league}/teams/{team-name}` with full squad roster, match results, and JSON-LD structured data.
- **Match Detail** (`/{league}/match/[slug]`) — Individual match view with team crests, score, time, venue, referee info, and LIVE/Full Time/Upcoming status.

### Archived World Cup (`/worldcup/[slug]`)
World Cup match detail pages are preserved at their original URLs (accessible directly but not featured in the main navigation or league switchers).

### Global Pages (in the top navigation)
- **Matches** (`/`) — All club league matches, grouped by Live Now, Upcoming, and Recent Results with league filter.
- **Standings** (`/standings`) — League standings with switcher for all club leagues.
- **Stats** (`/stats`) — Top scorers with switcher for all club leagues.
- **Teams** (`/teams`) — Team rosters with switcher for all club leagues.
- **Stadiums** (`/stadiums`) — Fan guide for iconic stadiums across the Americas. Updated with historical context, past-tense World Cup references, and FIFA Fan Festival spots removed.
- **Articles** (`/articles`) — Blog posts with filter bar (All / Daily Recaps / Guides & Analysis).
- **Privacy Policy** (`/policy`) — Site policy (in the footer).

### Available Leagues
| League | Slug | Status |
|--------|------|--------|
| Premier League | `premier-league` | Active (season starts Aug 21) |
| La Liga | `la-liga` | Configured (season starts Aug 16) |
| Serie A | `serie-a` | Configured |
| Bundesliga | `bundesliga` | Configured |
| Ligue 1 | `ligue-1` | Configured |
| Eredivisie | `eredivisie` | Configured |
| Primeira Liga | `primeira-liga` | Configured |
| Championship | `championship` | Configured |
| Campeonato Brasileiro Série A | `brasileirao` | Configured (in progress, matchday 19) |
| FIFA World Cup 2026 | `worldcup-2026` | Archived (ended July 19) |

## API Routes
- `/api/fixtures?league={slug}` — Returns fixtures for a league (defaults to World Cup)
- `/api/standings` — Returns World Cup standings
- `/api/scorers` — Returns World Cup top scorers
- `/api/match/[id]` — Returns a single match's data
- `/api/daily-digest` — Daily recap management
- `/api/stadiums` — Stadium data
- `/api/subscribe` — Newsletter subscription
- `/api/unsubscribe` — Unsubscribe
- `/api/send-digest` — Send digest email

## Data Sources
- **football-data.org** (v4) — Single data source for all leagues and competitions
- **Caching:** Vercel KV with TTL per data type (30s fixtures, 5min standings, 10min scorers). Keys are namespaced per league (`fixtures:2021`, `standings:2021`, etc.)
- **API Keys:** Set via `FOOTBALL_DATA_KEY` in `.env.local`

## Components
- **Nav** — Sticky dark top bar with Floodlight logo (links to homepage) and six nav links: Matches, Standings, Stats, Teams, Stadiums, Articles
- **LiveFixtures** — Client component that fetches fixtures and polls for live updates. Accepts `leagueSlug` and `competitionId` for league-specific data
- **MatchCard** — Single match row on a dark surface. Links to match detail with league-aware URLs
- **LeagueTable** — Single-table standings view for league competitions (with UCL/relegation zone highlighting)
- **GroupTable** — Multi-group standings view for World Cup-style competitions
- **LiveBadge** — Status badge for match detail pages
- **Countdown** — Live countdown timer for upcoming matches
- **LocalTimeDisplay** — UTC to local timezone conversion
- **MatchPoll** — Match prediction polls
- **BackLink** — Client back-link component
- **ClientLink** — Client-side navigation wrapper
- **NewsletterSignup** — Email signup form

## Recent Changes
- July 20, 2026: **Multi-league architecture implemented** — added dynamic `/{league}` routing for Premier League (and 9 other leagues configurable in `lib/constants.ts`). API layer generalized with `competitionId` parameter and namespaced KV cache keys. Nav now has a league selector dropdown. Homepage (`/`) redirects to `/premier-league`. World Cup content preserved at original URLs. New `LeagueTable` component for single-table standings. Newsletter and layout metadata made league-agnostic.
- July 24, 2026: **World Cup removed from main pages** — Matches, Standings, Stats, and Teams now all show club league content only. League switchers exclude World Cup. World Cup match detail URLs (`/worldcup/[slug]`) still work if visited directly.
- July 24, 2026: **API rate limit audit & hardening** — Removed all `force=true` from API routes (fixtures, teams) so KV cache protects football-data.org. Added `revalidate` to all 8 league-specific dynamic pages. Changed `Promise.all` to sequential in team detail pages. LiveFixtures polling capped at 4 hours max. Created `.claude/rules/api-rate-limits.md` as the permanent reference for all future development.
- July 24, 2026: **Smart default league** — Standings, Stats, and Teams pages now default to the first active league (currently Brasileirão) instead of Premier League, so users see data immediately when the page loads. When Premier League's season starts (Aug 22), it will automatically become the default.
- July 24, 2026: **"Load more" for upcoming matches** — The Upcoming section now shows 5 matches initially with a "Load more" text link (matching the original World Cup style). Increases by 10 per click. Resets when switching leagues. Same treatment added to Recent Results.

## How to Customize
- **To change colors:** Edit `app/globals.css` — the `:root` variables control the whole theme.
- **To add a new league:** Add an entry to the `LEAGUES` array in `lib/constants.ts` — the dynamic routes handle it automatically.
- **To change the default league:** Update `DEFAULT_LEAGUE` in `lib/constants.ts`.
- **To swap API key:** Update `FOOTBALL_DATA_KEY` in `.env.local`
- **To add a new page:** Create a folder in `app/` with a `page.tsx` file.

## Deployment
- **Domain:** playfloodlight.com
- **Hosting:** Vercel
- **Analytics:** Vercel Analytics
