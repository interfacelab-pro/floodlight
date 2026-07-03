# Floodlight

> Live scores, fixtures, and group standings for the FIFA World Cup 2026.

## Brand Identity
- **Personality:** Fast, focused, reliable — like a stadium floodlight cutting through the dark
- **Theme:** "Stadium Night" — a dark, broadcast-app look with a warm red floodlight glow radiating from the top of every page and a faint grain texture for warmth
- **Colors:** Dark background (`#0c0a09`), light text (`#f5f5f4`), red accent (`#dc2626`), green for live matches (`#22c55e`), card surfaces one shade lighter than the background (`#1c1917`)
- **Fonts:** Space Grotesk (headlines) + DM Sans (body)

## Pages
- **Fixtures** (`/`) — All World Cup 2026 matches, grouped into Live Now, Today's Matches, Full Time, Upcoming, and Recent Results. Auto-refreshes every 60 seconds. Server-rendered with data (search engines see the matches), then polls for live updates in the browser. Shows date, team crests, group letter, score, and LIVE/HT/FT status.
- **Standings** (`/standings`) — All 12 World Cup group tables (A–L) in a 2-column grid. Top 2 advance automatically, plus 8 best third-placed teams. Each table shows team crests and P/W/D/L/GD/Pts. Includes Round of 32 matchups and Best Third-Placed ranking.
- **Stats** (`/stats`) — Top scorers leaderboard with goals, assists, penalties, and matches played. Shows player name, nationality, and team crest.
- **Teams** (`/teams`) — Browse all 48 World Cup teams. List page shows cards with team crest, name, squad count, founded year, and venue. Each team has a detail page at `/teams/{team-name}` with their full squad roster (sorted by position), list of matches with results, and JSON-LD SportsTeam structured data.
- **Articles** (`/articles`) — Blog posts with a filter bar (All / Daily Recaps / Guides & Analysis). Daily Digests are matchday recaps stored in Supabase with stats (matches played, goals, best player, attendance). Evergreen guides (format explainers, predictions, etc.) are static. Each article has its own page at `/articles/[slug]` with SEO metadata.
- **Match Detail** (`/worldcup/[slug]`) — Individual match view with team crests, full-time and half-time score, referee info, LIVE/HT status badge, kickoff countdown for upcoming matches, local time display, and venue info. URLs include the match ID for unique links (e.g., `/worldcup/123-brazil-vs-argentina-2026`). Each page has dynamic meta tags and JSON-LD SportsEvent structured data for SEO and AEO. Server-rendered with data (no loading state).
- **Stadium Guides** (`/stadiums`) — Fan guide for every World Cup 2026 venue. List page shows all stadiums as cards. Each stadium page (`/stadiums/[slug]`) shows Before the Match, Good Anytime, and After the Match sections with distance, price tier, crowd level, hours, rating, and map links. Data stored in Supabase (`stadiums` and `stadium_spots` tables). Currently seeded with 10 stadiums (MetLife, SoFi, AT&T, BC Place, Mercedes-Benz, Hard Rock, Lumen Field, BMO Field, Estadio Azteca, Estadio BBVA) with 8 curated spots each. Stadium images stored in `/public` as `{slug}-stadium.jpg` or `.webp`.

## API Routes
- `/api/fixtures` — Returns all World Cup fixtures as JSON
- `/api/standings` — Returns all group standings as JSON
- `/api/scorers` — Returns top scorers as JSON
- `/api/match/[id]` — Returns a single match's data
- `/api/daily-digest` — GET (list digests or by slug) and POST (create new digest)
- `/api/stadiums` — GET (list all stadiums, or single stadium with spots via `?slug=`)
- `/api/subscribe` — POST (subscribe email to daily recaps)
- `/api/unsubscribe` — POST (unsubscribe via token)
- `/api/send-digest` — POST (send a digest to all subscribers, protected by admin token)

## Data Sources
- **football-data.org** (v4) — The only data source. Provides fixtures, group standings, top scorers, referees, goal events, half-time scores, and venue info.
- **Caching:** Vercel KV (a shared "whiteboard" all servers read from) replaces the old disappearing in-memory cache. Fixtures: 30-second TTL, standings: 5-minute TTL, scorers: 10-minute TTL. Each value also has a 1-hour stale backup — if the sports API fails, visitors still see the last known data instead of an error. Standings and Stats pages also use Next.js `revalidate` for framework-level caching.
- **API Keys:** Set via `FOOTBALL_DATA_KEY` in `.env.local`

## Components
- **Nav** — Sticky dark top bar with the red Floodlight logo (glows red on hover), Matches / Standings / Stats / Teams / Stadiums / Articles links, and a green "● N Live" badge that appears whenever matches are in progress. Active page shown as a glowing red pill.
- **LiveFixtures** — Client component that fetches `/api/fixtures` on load, then polls every 60 seconds only when live matches exist. Uses localStorage to cache fixtures for instant repeat loads. Groups matches into Live Now, Today's Matches, Full Time, Upcoming, and All Recent Results. Cards fade up in a staggered cascade on load; a shimmer skeleton shows while loading.
- **MatchCard** — Single match row on a dark surface. Live matches get a green glow and a pulsing live dot; the score sits in a glowing chip and flashes green briefly whenever a goal goes in. Hover lifts the card. Links to match detail pages with unique URLs like `/worldcup/123-brazil-vs-argentina-2026`. All times shown in user's local time.
- **LiveBadge** — Status badge for the match detail page: a glowing green "Live" pill with a radar-ping dot, or an amber "Half Time" pill during the break.
- **GroupTable** — Full standings table for one group on a dark surface. Top 2 (qualification) highlighted with a green left border; 4th place (elimination) tinted red. The group leader's points glow green. Teams are sorted by points, then goal difference, then goals scored — no duplicate ranks for tied teams.
- **Countdown** — Live countdown timer for upcoming matches, shown in the red accent color.
- **LocalTimeDisplay** — Converts UTC match times to the user's local timezone. Uses suppressHydrationWarning to avoid server/client timezone mismatch.
- **MatchPoll** — Match prediction poll on a dark card. Vote buttons glow red on hover; after voting, results show as bars with the chosen option glowing red.
- **BackLink** — Small client back-link used on the match detail page (forces full page navigation so it works inside the Ship Studio preview).
- **ClientLink** — Client-side Link wrapper that forces full page navigation via `window.location.href`. Used in article pages and detail pages to work around Ship Studio's preview intercepting Next.js navigation.
- **NewsletterSignup** — Email signup form card shown on homepage, articles list, and article detail pages. Submits to `/api/subscribe`, sends welcome email via Resend.
- **Email system** — Subscribers stored in Supabase (`subscribers` table). Welcome email sent on signup via Resend (`news@playfloodlight.com`, display name "Floodlight"). Daily recaps sent via `scripts/send-digest.mjs`. Unsubscribe via `/unsubscribe?token={token}`. Resend contacts sync'd to "General" audience.

## Mobile Responsiveness
The site is fully responsive and works great on phones:
- **Navigation bar** — Compact on mobile with smaller logo and tighter link spacing
- **Match cards** — Team names truncate on narrow screens, "vs" label hides on small phones, smaller padding and text
- **Group tables** — Table cells use smaller padding on mobile, team names truncate, horizontal scroll if needed
- **Stats table** — "Pen" and "Played" columns hide on mobile (shown on wider screens), player and team names truncate
- **Match detail** — Team crests size down on mobile, team names truncate, tighter spacing throughout
- **Touch targets** — Links and buttons have a minimum 44px tap area on touch devices

## Recent Changes
- July 3, 2026: **Published "Ronaldo vs Modrić: Two Legends, One Last Dance"** — feature article covering Portugal's 2-1 Round of 32 win over Croatia, Ronaldo's first World Cup knockout goal, Modrić's international farewell, and the emotional embrace between two legends. Written using Clustova. Live at `/articles/ronaldo-vs-modric-one-last-dance`.
- July 3, 2026: **Fixed Search Console canonical issues** — added `rel="canonical"` tags to every page on the site (homepage, standings, stats, teams, teams detail, stadiums, stadiums detail, match detail, articles, articles detail, policy). The articles filter page (`/articles?filter=digests`, `/articles?filter=guides`) now points its canonical to `/articles` so Google consolidates all filter variants under the main URL. The unsubscribe page now has `noindex` since it's a utility page. This fixes the "Alternate page with proper canonical tag", "Duplicate without user-selected canonical", and "Page with redirect" Search Console issues.
- June 30, 2026: **Published Morocco campaign article** — "Morocco at the World Cup 2026: Unbeaten, Fearless, and Building on History" covers their group stage (draw vs Brazil, wins vs Scotland & Haiti), Round of 32 victory over Netherlands 4-3, 2022 semi-final legacy, key players, and road ahead. Live at `/articles/morocco-world-cup-2026-campaign-and-history`.
- June 29, 2026: **Published a new Daily Recap** — "Paraguay Beat Germany on Penalties in Epic Shootout, Brazil Come Back to Beat Japan — World Cup Day 19" covers 2 Round of 32 matches from June 29 (Germany 1-1 Paraguay, 5-6 pens; Brazil 2-1 Japan). 2 matches, best player Miguel Almirón (Paraguay). Paraguay's penalty shootout win is the biggest upset of the tournament. Live at `/articles/world-cup-2026-june-29-recap`. Score corrected from initial version (API encoded penalty score as match score).
- June 29, 2026: **Published a new Daily Recap** — "Argentina Finish Perfect, Canada Win First Knockout Match — World Cup Day 18" covers 3 finished matches from June 28 (Jordan 1-3 Argentina, Algeria 3-3 Austria, South Africa 0-1 Canada). 3 matches, 11 goals, best player Lionel Messi (Argentina). First knockout match of the tournament covered. Live at `/articles/world-cup-2026-june-28-recap`.
- June 29, 2026: **Published "Ronaldo's 975 Career Goals" article** — comprehensive breakdown of every goal Cristiano Ronaldo has scored in his career, organized by club, competition, season, milestone, body part, and records held. Live at `/articles/ronaldo-900-career-goals-complete-breakdown`. 12 min read.
- June 29, 2026: **Multi-league architecture planned** — created `MULTI-LEAGUE-PLAN.md` with complete plan to pivot from World Cup–only to a multi-league site (Premier League, La Liga, etc.) after the tournament ends. League-first routing structure decided. Nav will get a league selector. See the plan file for the full checklist.
- June 27, 2026: **Added Teams pages and Full Bracket visual** — new `/teams` page shows all 48 World Cup teams as a grid of cards with crest, squad count, and venue. Each team has its own page at `/teams/{team-name}` with full squad roster (sorted by position: GK, DF, MF, FW), match results, and JSON-LD structured data. "Teams" link added to navbar between Stats and Stadiums. Knockout bracket on the standings page now has a "Full Bracket" tab showing all 6 knockout rounds (Round of 32 through Final) with a flex-based bracket layout. Team data is cached for 24 hours. Sitemap includes all team pages.
- June 26, 2026: **Published a new Daily Recap** — "Mexico Go Perfect, Netherlands Top Group F — World Cup Day 15" covers 6 finished matches from June 25 (Czechia 0-3 Mexico, South Africa 1-0 South Korea, Ecuador 2-1 Germany, Curaçao 0-2 Ivory Coast, Tunisia 1-3 Netherlands, Japan 1-1 Sweden). 6 matches, 15 goals, best player Raúl Jiménez (Mexico). Live at `/articles/world-cup-2026-june-25-recap`. Emailed to subscribers.
- June 26, 2026: **Added 4 more Stadium Guides** — Hard Rock Stadium (Miami, 64,767), Lumen Field (Seattle, 69,000), BMO Field (Toronto, 40,000), and Estadio BBVA (Monterrey, 53,500). Each with 8 curated fan spots. Seeded via `scripts/seed-stadiums-batch3.js`. Total stadiums on the site: 10 of 16. Updated llms.txt to list all 10.
- June 26, 2026: **Fixed article navigation in Ship Studio** — replaced all `<Link>` with `ClientLink` (forces full page navigation) in article pages to prevent the "Rendering" hang in the preview.
- June 25, 2026: **Added unsubscribe flow** — every email (welcome + daily digest) now includes a unique unsubscribe link with a per-subscriber token. New `/unsubscribe` page auto-confirms on click. `POST /api/unsubscribe` validates the token, marks the subscriber as `unsubscribed: true` in Supabase (keeps the row for records), and removes the contact from Resend. The send-digest endpoint now skips anyone with `unsubscribed: true`. Two new columns added to the `subscribers` table: `unsubscribe_token` (unique, 32-byte hex) and `unsubscribed` (boolean).
- June 25, 2026: **Add subscribers as Resend contacts** — every new signup is now added to the "General" audience in the Resend contacts dashboard (in addition to being stored in Supabase). Uses the `resend.contacts.create` API with the legacy `audienceId` option. Audience ID stored as `RESEND_AUDIENCE_ID` in `.env.local`.
- June 25, 2026: **Added "send digest to subscribers" automation** — new `POST /api/send-digest` endpoint (protected with admin token) that fetches a daily recap by slug, fetches all subscribers from Supabase, and sends the recap as a styled HTML email via Resend's batch API (100 emails per batch). Includes a helper script `scripts/send-digest.mjs <slug>`. Resend from-address switched from sandbox `onboarding@resend.dev` to `news@playfloodlight.com` (domain verified). Rotated the exposed Resend API key.
- June 25, 2026: **Added email newsletter signup** — visitors can subscribe on the homepage and articles page via a `/api/subscribe` endpoint. Emails are stored in a new `subscribers` Supabase table (with RLS allowing public insert, denying public reads). A welcome email is sent via Resend on signup. Added `supabaseAdmin` (service-role) client in `lib/supabase.ts` for server-side admin operations. `.env.local` now has `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`. Note: Resend is using the sandbox sender `onboarding@resend.dev` — verify `playfloodlight.com` in the Resend dashboard to send from `news@playfloodlight.com`. Important: rotate the Resend API key in the dashboard (shared in chat) once you're ready to go live.
- June 25, 2026: **Added 3 more Stadium Guides** — AT&T Stadium (Arlington, TX, 80,000, hosts a semifinal), BC Place (Vancouver, 54,500, the lone Pacific venue), and Mercedes-Benz Stadium (Atlanta, 71,000, first US venue to host a WC 2026 match). Each has 8 curated fan spots covering pre-match bars/restaurants, fan zones, transport tips, attractions, and post-match nightlife. Seeded via `scripts/seed-stadiums-batch2.js`. Total stadiums on the site: 6 of 16.
- June 25, 2026: **Published a new Daily Recap** — "Brazil Sweep Scotland, Morocco Win Six-Goal Thriller — World Cup Days 13-14" covers 6 finished matches from June 23-24 (Scotland 0-3 Brazil, Morocco 4-2 Haiti, Switzerland 2-1 Canada, Bosnia-Herzegovina 3-1 Qatar, Colombia 1-0 Congo DR, Panama 0-1 Croatia). 6 matches, 18 goals, best player Vinicius Junior (Brazil). Also picked up the Panama-Croatia match from June 23 that the previous recap missed. Live at `/articles/world-cup-2026-june-23-24-recap`.
- June 24, 2026: **Added Stadium Guide pages** — new `/stadiums` section with fan guides for World Cup 2026 venues. Each stadium page shows Before the Match (bars, fan zones, restaurants), Good Anytime (attractions), and After the Match (nightlife, transport) sections with distance, price, crowd level, hours, and map links. Data stored in Supabase (`stadiums` + `stadium_spots` tables). Seeded with 3 stadiums (MetLife, SoFi, Estadio Azteca) with 8 curated spots each. Stadium images can be added via the `image_url` column in Supabase. "Stadiums" link added to navbar.
- June 23, 2026: **Fixed match cards flashing on page load (root cause — timezone hydration mismatch)** — the production server runs in UTC, the user's browser runs in local timezone. Three things used the local timezone during render: (1) LiveFixtures match groupings via `toDateString()`, (2) MatchCard date labels ("Today"/"Tomorrow") via `new Date()`, (3) MatchCard kickoff times via `toLocaleTimeString()`. The server and client produced different HTML, so React discarded the server HTML and re-rendered everything — replaying all `animate-fade-up` animations. Fix: LiveFixtures now uses UTC for all date comparisons before mount (identical on server and client = no hydration mismatch), switches to local timezone after mount. The `animate-fade-up` class is only applied before mount (plays once, then removed so it can't replay when cards re-group). MatchCard uses `suppressHydrationWarning` on timezone-dependent text so React silently updates instead of re-rendering.
- June 23, 2026: **Spread guide article dates** — all 10 static guide articles previously had the same published date (June 20). Spread them out with 3-day gaps going backwards from June 20 (the latest): May 24, 27, 30, June 2, 5, 8, 11, 14, 17, 20. No future dates used.
- June 23, 2026: **Added SEO schema & meta for article pages** — all article pages now have JSON-LD structured data (NewsArticle schema for daily digests, Article schema for guides) with headline, datePublished, author, publisher logo, canonical URL, and best-player mention. Enhanced meta tags with canonical URLs, OpenGraph article type + published time, and Twitter summary cards. The sitemap already auto-included digests (no change needed there). The daily-recap skill was updated to note that sitemap, meta, and schema are all automatic when publishing — no manual SEO steps needed. Also added `updatedAt` field to the DailyDigest interface.
- June 23, 2026: **Daily Recap display & title format updated** — removed the "Matches" and "Goals" stat boxes from the recap article page and the articles list (they were confusing to readers). Only "Best Player" is shown now. Title format changed to `[Editorial headline] — World Cup Day [N]` (e.g. "Spain Storm, Egypt Stun, Argentina March On — World Cup Days 11–12"), where the day number counts from the tournament start (June 11 = Day 1). Found and documented a Supabase RLS bug: the UPDATE policy on `daily_digests` is missing `WITH CHECK (true)`, so PATCHing existing recaps silently fails. Fixed the schema file; the live DB still needs the policy fix (SQL command documented in the daily-recap skill).
- June 23, 2026: **Published a new Daily Recap** — "Portugal Put Five Past Uzbekistan, France and Norway Advance — World Cup Days 12–13" covers 5 finished matches from June 22–23 (France 3-0 Iraq, Norway 3-2 Senegal, Jordan 1-2 Algeria, Portugal 5-0 Uzbekistan, England 0-0 Ghana). 5 matches, 16 goals, best player Bruno Fernandes (Portugal). Live at `/articles/world-cup-2026-june-22-23-recap`.
- June 23, 2026: **Published a new Daily Recap** — "World Cup 2026: Spain Storm, Egypt Stun, Argentina March On" covers the 5 finished matches from June 21–22 that the First Week Recap missed (Spain 4-0 Saudi Arabia, Belgium 0-0 Iran, Uruguay 2-2 Cape Verde, New Zealand 1-3 Egypt, Argentina 2-0 Austria). 5 matches, 14 goals, best player Mohamed Salah (Egypt). Live at `/articles/world-cup-2026-june-21-22-recap`. The in-progress France-Iraq match was excluded and will be recapped tomorrow. Published via `/api/daily-digest` (Supabase, published=true). Matchday kept out of the title per request.
- June 22, 2026: **Fixed Daily Recaps not showing in production** — switched from self-fetching the API endpoint to direct Supabase queries, which was causing the fetch to silently fail on Vercel. Also removed Matchday tag badges from recap articles.

## Recent Changes
- June 21, 2026: **Daily Digest system** — added a matchday recap system with a new `daily_digests` table in Supabase. Articles page now has a filter bar (All / Daily Recaps / Guides & Analysis) that merges static evergreen guides with dynamic daily digests from the database. Each Daily Digest shows matchday number, match count, goals, best player, and attendance in a visually distinct card with a warm red glow. Detail page has a stats header with these highlights before the full markdown content. New API endpoint at `/api/daily-digest` for creating and listing digests.
- June 21, 2026: **SEO fixes** — homepage now sends match data to search engines (ISR with 30s revalidate + client polling for live updates). Standings page has its own title/description ("Group Standings — Floodlight"). Stats page has its own ("Top Scorers — Floodlight"). No more generic titles everywhere.
- June 21, 2026: **Group K tie-breaking fix** — when teams are tied on points, they're now sorted by goal difference, then goals scored. No more duplicate "#2" ranks.
- June 21, 2026: **Shared cache (Vercel KV)** — replaced the old in-memory cache with Vercel KV, a shared "whiteboard" that survives across server restarts. All sports data (fixtures, standings, scorers) is now cached here so different visitors never cause duplicate API calls. Added a safety net: if the sports API fails, the site shows the last known data instead of breaking.
- June 21, 2026: **Vercel Analytics** — installed Vercel Analytics to track page views and visitors.
- June 21, 2026: **Stadium Night revamp** — redesigned the entire site with a dark, broadcast-app theme. Warm red floodlight glow at the top of every page, faint grain texture, dark elevated cards. Live match cards now glow green with a pulsing dot; scores sit in glowing chips and flash green when a goal goes in. Big glowing scoreboard on match detail pages (green for live). Standings show green qualification zones and red elimination tints with the leader's points glowing. Stats page highlights the Golden Boot leader in red. Nav shows a "● N Live" badge on every page. Added staggered card entrances, hover lifts, and a shimmer loading skeleton. All motion respects `prefers-reduced-motion`. Removed leftover navigation debug logging; added a `BackLink` component for the match detail back button.
- June 21, 2026: Updated Privacy Policy to reflect new features — added poll data collection (Supabase), InterfaceLab OÜ as developer, and updated contact to contact@interfacelab.pro
- June 21, 2026: Added match prediction polls for upcoming matches — users can vote on who will win. Uses Supabase for storage with anonymous voter IDs (localStorage). Optimistic UI shows results instantly. Poll appears on scheduled match pages only.
- June 21, 2026: Fixed match card click navigation — Ship Studio preview intercepts client-side Next.js navigation, so all links now force full page navigation via window.location.href
- June 21, 2026: Fixed internal server error — corrupted Turbopack cache was causing the dev server to fail. Cleared `.next/cache` and `.next/dev`. Also cleaned up `next.config.ts` (removed unnecessary `turbopack` config, which is the default in Next.js 16).
- June 21, 2026: Redesigned MatchCard layout for mobile — group name and team names now stack vertically on the left, date sits above score + status on the right. Score no longer wraps because it's not squeezed into a fixed-width column. Team names are separated by a compact "v" instead of "vs" on mobile.
- June 20, 2026: Fixed match detail page navigation — when clicking a match card, the match detail page now opens immediately instead of showing "Rendering" indefinitely. Added a loading skeleton that appears right away during navigation, and the match content streams in when ready. Also added an error screen if the match data can't be loaded. Added timeouts to API calls so they fail fast instead of hanging forever.
- June 21, 2026: Removed footballdata.io integration entirely (xG, odds, probabilities). This was the root cause of the long-standing "Rendering..." issue on the match detail page — the second API call added latency and loading states that Ship Studio's preview couldn't handle. Match detail is now a pure server component that renders with data from football-data.org only. The site now uses a single data source, no loading states on any page, and smart caching (in-memory + Next.js revalidate).
- June 21, 2026: Fixed broken navigation from match detail page — the back button, navbar links, and logo were not working after opening a match. Three root causes fixed: (1) MatchCard used a plain `<a>` tag instead of Next.js `<Link>`, causing a full page reload that bypassed client-side navigation; (2) the footballdata.io fetch had no timeout, so the server could hang indefinitely; (3) LocalTimeDisplay had a hydration mismatch (server timezone vs client timezone) that could break the Next.js router.
- June 21, 2026: Smart caching architecture — (1) Standings & Stats: server-side rendering with framework-level `revalidate` caching (10-15 min) + in-memory cache (5-10 min TTL) = minimal API calls, instant page loads. (2) Homepage: client component with localStorage caching for fixtures + API polling for live matches only. API is NOT rate-limited (confirmed by direct testing).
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

## Multi-League Future

The site is currently World Cup–only. After the tournament ends, Floodlight will become a multi-league hub following the plan in `MULTI-LEAGUE-PLAN.md`:

- **League-first routing:** URLs like `/{league}/standings`, `/{league}/teams`
- **Nav league picker:** Dropdown to switch between Premier League, La Liga, etc.
- **WC archive:** World Cup content preserved under `/worldcup-2026/`
- **Built on football-data.org** — same API, just different competition IDs

## How to Customize
- **To change colors:** Edit `app/globals.css` — the `:root` variables control the whole theme. `--background` (page), `--surface` (cards), `--foreground` (text), `--accent` (red), `--live` (green), and the red glow is a `radial-gradient` on `body`.
- **To add a new page:** Create a folder in `app/` with a `page.tsx` file (e.g., `app/about/page.tsx`) — use the same dark classes (`bg-[var(--surface)]`, `text-stone-300`, etc.) and the `animate-fade-up` class for a smooth entrance.
- **To swap API key:** Update `FOOTBALL_DATA_KEY` in `.env.local`
- **To add new leagues:** Follow the plan in `MULTI-LEAGUE-PLAN.md`

## Deployment
- **Domain:** playfloodlight.com
- **Hosting:** Vercel
- **Analytics:** Vercel Analytics
- **AdSense:** Application not yet submitted

### Environment Variables
Set these in Vercel dashboard → your project → Settings → Environment Variables:
- `FOOTBALL_DATA_KEY` — Your football-data.org API key

