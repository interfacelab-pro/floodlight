# Floodlight

**Floodlight** is a Next.js web app that provides live scores, fixtures, standings, stats, team rosters, stadium guides, and daily-recap articles for the **FIFA World Cup 2026**. It is deployed at [playfloodlight.com](https://playfloodlight.com).

---

## Architecture Overview

```
Next.js 16 (App Router)
├── Server Components   → most pages (standings, stats, teams, match detail, articles)
├── Client Components   → LiveFixtures (auto-refreshes), Nav, BackLink, MatchPoll, Countdown
├── API Routes (/api/*) → JSON endpoints for fixtures, standings, scorers, match detail, stadiums, polls, newsletter, daily digests
└── Data Layer
    ├── football-data.org (v4)  → the only external sports data source (competition ID 2000)
    ├── Supabase                → stores stadium guides, daily digests, subscribers, polls
    ├── Vercel KV               → shared cache (30s–10min TTL) with stale backup
    ├── localStorage            → client-side fixture cache for repeat page loads
    └── Resend                  → transactional emails (welcome, daily recap newsletter)
```

### Data Flow

1. Server renders the page, fetches data from `lib/api.ts` (football-data.org via Vercel KV cache)
2. KV cache has a **fresh TTL** + **stale backup** — if the sports API fails, visitors see the last known data
3. The homepage (`LiveFixtures` client component) preloads server-fetched fixtures, then polls `/api/fixtures` every 60 seconds while live matches exist
4. API routes (`/api/standings`, `/api/scorers`, etc.) use Next.js `revalidate` for framework-level caching on top of KV

---

## Pages

| Route | Content | Rendering |
|---|---|---|
| `/` | All tournament fixtures grouped into Live Now, Today's Matches, Full Time, Upcoming, Recent Results | Server + Client (live polling) |
| `/standings` | 12 group tables (A–L), top-2 qualification, best third-placed rank, Round of 32 bracket | Server (ISR, revalidate 60) |
| `/stats` | Top scorers leaderboard (goals, assists, penalties, matches played) | Server (ISR, revalidate 120) |
| `/teams` | Grid of all 48 team cards | Server |
| `/teams/[slug]` | Individual team page with squad roster + match list + JSON-LD | Server |
| `/stadiums` | All 10 stadium guide cards (of 16 total) | Server (Supabase) |
| `/stadiums/[slug]` | Venue fan guide (Before/During/After sections) | Server (Supabase) |
| `/articles` | Filterable list of daily recaps + guide articles | Server |
| `/articles/[slug]` | Full article content (DigestHeader for recaps) | Server |
| `/worldcup/[slug]` | Match detail (team crests, score, referee, venue, JSON-LD) | Server |
| `/policy` | Privacy policy | Static |
| `/unsubscribe` | One-click newsletter unsubscribe | Static |

---

## Theme & Design

- **"Stadium Night"** — dark broadcast-app look (`#09090b` background, `#f5f5f4` text)
- **Red accent** (`#9b1c1c`) — floodlight glow radiating from the top of every page
- **Green** (`#22c55e`) — live match indicators (pulsing dot, glowing score)
- **Fonts** — Space Grotesk (headlines) + DM Sans (body)
- **Card surfaces** — `#18181b` (one shade lighter than background)
- **Responsive** — full mobile support, 44px touch targets, adaptive layouts
- **Animations** — fade-up entrances, card hover lift, score flashes, shimmer skeleton loaders; all respect `prefers-reduced-motion`

---

## Components

| Component | Role |
|---|---|
| `Nav` | Sticky dark top bar with logo, page links, active-page highlight; hamburger on mobile |
| `LiveFixtures` | Client component — fetches fixtures, groups them, auto-polls every 60s, caches in localStorage |
| `MatchCard` | Single match row — green glow for live, pulsing dot, score chip, score-flash on goal, hover lift |
| `GroupTable` | Single group standings — green left border for top 2, red tint for elimination, leader's points glow |
| `StandingsContent` | All 12 groups in 2-column grid + knockout bracket with "Full Bracket" tab |
| `KnockoutTable` / `ThirdPlaceTable` | Bracket layout for knockout rounds and third-place ranking |
| `LiveBadge` | Match status pill — green "LIVE" with radar ping, amber "Half Time" |
| `Countdown` | Live countdown timer for scheduled matches (red accent) |
| `LocalTimeDisplay` | Converts UTC → user's local timezone (suppressHydrationWarning) |
| `MatchPoll` | Prediction poll on match pages — vote, see results as bars |
| `NewsletterSignup` | Email signup card — submits to `/api/subscribe`, sends welcome via Resend |
| `BackLink` / `ClientLink` | Navigation helpers that force full page reloads (workaround for Ship Studio preview) |

---

## API Routes

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/fixtures` | GET | All fixtures (JSON) |
| `/api/standings` | GET | All group standings (JSON) |
| `/api/scorers` | GET | Top scorers (JSON) |
| `/api/match/[id]` | GET | Single match detail (JSON) |
| `/api/stadiums` | GET | List (or single with `?slug=`) |
| `/api/daily-digest` | GET/POST | List or create daily recaps |
| `/api/subscribe` | POST | Newsletter signup |
| `/api/unsubscribe` | POST | Unsubscribe with token |
| `/api/send-digest` | POST | Send digest email to all subscribers (admin-protected) |
| `/api/og` | GET | Open Graph image generation |

---

## Key Libraries

- **next** (16.2.9) — framework
- **tailwindcss** (v4) — styling
- **@tailwindcss/typography** — article prose styling
- **@supabase/supabase-js** — stadiums, digests, polls, subscribers
- **@vercel/kv** — shared cache (Vercel KV store)
- **@vercel/analytics** — page views and visitor tracking
- **@vercel/og** — dynamic OG images
- **resend** — transactional email (welcome + daily recaps)
- **lucide-react** — icons (hamburger menu, close)
- **react-markdown + remark-gfm** — render markdown articles
- **agentation** — AI integration

---

## Newsletter & Email

- Subscribers stored in Supabase (`subscribers` table) with unique unsubscribe tokens
- Welcome email sent on signup from `news@playfloodlight.com` (Resend)
- Daily recaps emailed to all active subscribers via `/api/send-digest`
- Unsubscribe flow: token-based, marks as `unsubscribed: true`, removes from Resend contacts

---

## Caching Strategy

| Data | KV TTL | Stale Backup | Revalidate |
|---|---|---|---|
| Fixtures | 30s | 1 hour | 30s (ISR) |
| Standings | 5 min | 1 hour | 60s (ISR) |
| Scorers | 10 min | 1 hour | 120s (ISR) |
| Teams | 24 hours | 1 hour | — |
| Match detail | 30s | 1 hour | — |

---

## Future: Multi-League

After the World Cup ends (July 19, 2026), Floodlight will pivot to a **multi-league hub** following the plan in `MULTI-LEAGUE-PLAN.md`. URLs will become league-first (e.g., `/premier-league/standings`), the nav will get a league dropdown, and World Cup content will be archived under `/worldcup-2026/`. All leagues will use the same football-data.org API with different competition IDs.

---

## Deployment

- **Domain:** playfloodlight.com
- **Hosting:** Vercel (with Cloudflare OpenNext for potential edge deployment)
- **Environment variables:** `FOOTBALL_DATA_KEY`, `KV_URL`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `ADMIN_TOKEN` (for send-digest)
