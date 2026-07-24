# Multi-League Architecture Plan

> **Status:** Phase 1 complete — Premier League live. More leagues configurable in `lib/constants.ts`.
>
> **Goal:** Turn Floodlight from a World Cup–only site into a multi-league football hub

---

## 1. Current State

Everything is hardcoded to a single competition:

| Component | Current |
|-----------|---------|
| **Data source** | `football-data.org` v4, competition ID `2000` (FIFA World Cup) |
| **API layer** | `lib/api.ts` — every function passes `WORLD_CUP_COMPETITION_ID` |
| **URLs** | `/` (matches), `/standings`, `/stats`, `/teams`, `/teams/[slug]` |
| **Nav** | Static links: Matches, Standings, Stats, Teams, Stadiums, Articles |
| **Caching** | Vercel KV keys are flat (`fixtures`, `standings`, etc.) |

## 2. Target Architecture — League-First Routing

```
playfloodlight.com/
├── premier-league/          ← League pages under dynamic route
│   ├── (matches/fixtures)
│   ├── standings
│   ├── stats
│   └── teams
│       └── [slug]
├── la-liga/
│   ├── ...
├── serie-a/
│   ├── ...
├── bundesliga/
│   ├── ...
├── ligue-1/
├── worldcup-2026/
│   ├── (world cup specific content)
│   └── ...
├── stadiums/                ← Keep global (not league-specific)
├── articles/                ← Keep global
└── (stays as-is)
```

### URL Map

| Route | Content | Notes |
|-------|---------|-------|
| `/{league}` | League fixtures/matches | Like current `/` but scoped to league |
| `/{league}/standings` | League table | Single table (no groups) |
| `/{league}/stats` | Top scorers | Currently `/stats` |
| `/{league}/teams` | All teams in league | Like current `/teams` |
| `/{league}/teams/[slug]` | Team detail | Like current `/teams/[slug]` |
| `/{league}/match/[id]` | Match detail | Like current `/worldcup/[slug]` |
| `/worldcup-2026/...` | Archived World Cup | Preserve current pages under this route |
| `/stadiums/...` | Stays as-is | Keep global (remove "World Cup" branding) |
| `/articles/...` | Stays as-is | Keep global |

### League slugs table

| League | football-data.org ID | Suggested slug |
|--------|---------------------|----------------|
| FIFA World Cup 2026 | `2000` | `worldcup-2026` |
| Premier League | `2021` | `premier-league` |
| La Liga | `2014` | `la-liga` |
| Serie A | `2019` | `serie-a` |
| Bundesliga | `2002` | `bundesliga` |
| Ligue 1 | `2015` | `ligue-1` |
| UEFA Champions League | `2001` | `champions-league` |
| Eredivisie | `2003` | `eredivisie` |
| Primeira Liga | `2017` | `primeira-liga` |
| EFL Championship | `2016` | `championship` |
| Campeonato Brasileiro Série A | `2013` | `brasileirao` |

> Note: Verify competition IDs in football-data.org docs before implementing. Some IDs may differ.

## 3. Implementation Steps

### Step 1: Add competition configuration

**File: `lib/constants.ts`**
```typescript
export interface LeagueConfig {
  id: number;       // football-data.org competition ID
  slug: string;     // URL path segment
  name: string;     // Display name ("Premier League")
  shortName: string; // "Premier League"
  emblem: string;   // URL to league logo/crest
  region: string;   // "Europe", "South America", etc.
}

export const LEAGUES: LeagueConfig[] = [
  { id: 2000, slug: "worldcup-2026", name: "FIFA World Cup 2026", shortName: "World Cup", emblem: "", region: "World" },
  { id: 2021, slug: "premier-league", name: "Premier League", shortName: "Premier League", emblem: "", region: "Europe" },
  // ... more leagues
];

export const DEFAULT_LEAGUE = "premier-league";
```

### Step 2: Generalize API layer

**File: `lib/api.ts`**
- All functions (`getFixtures`, `getStandings`, `getTopScorers`, `getTeams`) accept an optional `competitionId` parameter
- Default to World Cup for backward compatibility
- KV cache keys become namespaced per league: `fixtures:2021`, `standings:2021`

### Step 3: Create dynamic route structure

New folder structure under `app/`:

```
app/
├── [league]/                  ← NEW: dynamic route segment
│   ├── page.tsx               ← matches/fixtures (like current app/page.tsx)
│   ├── standings/page.tsx     ← league table
│   ├── stats/page.tsx         ← top scorers
│   ├── teams/
│   │   ├── page.tsx           ← all teams in league
│   │   └── [slug]/page.tsx    ← team detail
│   └── match/[slug]/page.tsx  ← match detail (was worldcup/[slug])
├── worldcup-2026/             ← NEW: archived WC route (redirect or mirror)
├── (keep existing pages for backward compat)
│   ├── page.tsx               ← becomes redirect or dual-view
│   ├── standings/
│   ├── stats/
│   └── teams/
```

Each page reads `params.league`, looks up the `LeagueConfig`, and passes the competition ID to the API.

### Step 4: Add league selector to Nav

- League switcher dropdown between the logo and the nav links
- Shows current league name + emblem
- Dropdown lists all configured leagues grouped by region
- Active league highlighted
- Mobile: same dropdown in hamburger menu

### Step 5: Move World Cup pages into archive

- `app/worldcup-2026/` mirrors current WC pages
- Keep `app/page.tsx` as redirect to default league (or keep as WC until WC ends, then flip)

### Step 6: Update metadata and SEO

- Each league page uses league name in title ("Standings — Premier League — Floodlight")
- Add per-league JSON-LD
- Update sitemap to include all league pages

### Step 7: Handle match URLs

- Current: `/worldcup/{id}-{teamA}-vs-{teamB}`
- Future: `/{league}/{id}-{teamA}-vs-{teamB}`
- Keep backward-compatible redirects from old URLs

## 4. Nav Design (post-WC)

```
[Floodlight logo]  [▼ Premier League]  |  Matches  Standings  Stats  Teams  Stadiums  Articles
                     ├── Premier League
                     ├── La Liga
                     ├── Serie A
                     ├── Bundesliga
                     ├── Ligue 1
                     ├── Champions League
                     └── World Cup (archive)
```

The league dropdown on the left switches the context. Nav links stay the same but their URLs change based on selected league.

## 5. Data & Caching

| Aspect | Current | Future |
|--------|---------|--------|
| **Cache key** | `fixtures` | `fixtures:2021` |
| **KV namespacing** | flat | `{prefix}:{compId}:{type}` |
| **Revalidate** | same for all | per-league (`revalidate` in page) |
| **API calls** | 1 competition | N competitions (per-league requests) |
| **Rate limiting** | Not an issue (1 comp) | football-data.org rate limits with N leagues |

**Rate limit note:** football-data.org free tier allows 10 requests/minute. With caching (30s TTL for fixtures, 5min for standings), this should be fine for 5-6 leagues. If needed, upgrade to paid tier.

## 6. Stadiums & Articles

- **Stadiums:** Currently World Cup–focused. Can expand to show league stadiums per team. Data stored in Supabase, so just add new entries with a `league` column.
- **Articles:** Already generic (not WC-specific). Can keep as-is and add league-related articles.

## 7. What to Keep vs Change

### Keep as-is (no changes needed)
- `lib/kv.ts` — generic, works for any key
- `lib/utils.ts` — utility functions
- `components/Nav.tsx` — will be updated but pattern stays
- `app/articles/` — already content-agnostic
- `app/stadiums/` — data-driven from Supabase
- `app/api/` — already has league support via competition parameter

### Needs refactoring
- `lib/api.ts` — all functions need a competitionId parameter
- `lib/constants.ts` — add league definitions
- `lib/types.ts` — add league to relevant types
- `app/page.tsx` — redirect or dual-context
- `app/standings/` — move to dynamic route
- `app/stats/` — move to dynamic route
- `app/teams/` — move to dynamic route
- `app/worldcup/` — move to `worldcup-2026/`
- `components/GroupTable.tsx` — needs "league table" mode (single table, no groups)
- `components/Nav.tsx` — add league selector

## 8. File-by-File Migration Checklist — Phase 1 Complete

- [x] `lib/constants.ts` — add `LEAGUES` config and types
- [x] `lib/api.ts` — add `competitionId` param to all functions
- [x] `lib/api.ts` — namespace KV keys per league
- [x] `lib/types.ts` — add `League` type (done in constants)
- [x] `app/[league]/page.tsx` — create (matches)
- [x] `app/[league]/standings/page.tsx` — create
- [x] `app/[league]/stats/page.tsx` — create
- [x] `app/[league]/teams/page.tsx` — create
- [x] `app/[league]/teams/[slug]/page.tsx` — create
- [x] `app/[league]/match/[slug]/page.tsx` — create
- [ ] `app/worldcup-2026/page.tsx` — move current WC main page (future)
- [ ] `app/worldcup-2026/standings/` — move WC standings (future)
- [ ] `app/worldcup-2026/stats/` — move WC stats (future)
- [ ] `app/worldcup-2026/teams/` — move WC teams (future)
- [ ] `app/worldcup-2026/teams/[slug]/` — move WC team detail (future)
- [x] `app/page.tsx` — redirect to `/{default-league}`
- [x] `components/Nav.tsx` — add league switcher
- [x] `components/LeagueTable.tsx` — add league table component
- [ ] Update sitemap for all league pages
- [ ] Add 301 redirects for old WC URLs

### Future Phases
- Activate more leagues (update `lib/constants.ts` — leagues are already configured)
- Move World Cup to `/worldcup-2026/` archive with redirects
- Update sitemap for all league pages
- Add 301 redirects from old `/standings`, `/stats`, `/teams` to `/worldcup-2026/...`

---

## 9. first leage (TBD when ready)

When you're ready to begin implementation:
1. Open this file
2. Pick the first league(s) to add
3. I'll start with Step 1 (config) and Step 2 (API generalization) before touching any pages
4. Each league is additive — we can add one at a time

---

*Last updated: June 29, 2026*
