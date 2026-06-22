---
name: daily-recap
description: Write and publish a World Cup 2026 daily recap article covering finished matches. Use this skill whenever the user asks to "write a recap", "recap yesterday's matches", "publish a daily recap", "write a daily digest", or any variation referring to covering recent World Cup matches in an article. Contains the full data sources, workflow, content structure, and publishing steps so no detail needs to be re-explained.
---

# Daily Recap Playbook

This skill writes and publishes a World Cup 2026 daily recap article to the Floodlight site. Follow it end-to-end whenever the user asks for a recap/digest of recent matches.

## What It Produces

A published Daily Digest article that appears on `/articles` (under the "Daily Recaps" filter) and has its own page at `/articles/[slug]`. Stored in Supabase via the `daily_digests` table.

## Data Sources

All data comes from the site's own API endpoints (running on localhost:3000 in dev). Fetch with `curl` or `fetch`.

| Endpoint | Returns | Use it for |
|---|---|---|
| `GET /api/fixtures` | All 104 WC matches (array) | Scores, half-time scores, status, group, referees, dates |
| `GET /api/standings` | All 12 group tables | Current group positions after the matches |
| `GET /api/scorers` | Top scorers leaderboard | Golden Boot race context (optional, for the "looking ahead" section) |
| `GET /api/daily-digest?all=true` | All existing recaps (published + unpublished) | **Check this first** to see what's already covered and avoid duplicates |

### Critical data limitations

The football-data.org API gives scores and half-time scores but **does NOT provide**:
- Goal scorer names (the `goals` array is empty for WC matches)
- Venue names (always `null`)
- Attendance figures (always `null`)

So: **best player is an editorial choice** based on the scoreline and narrative (e.g., a player from a team that mounted a comeback, or a team that won big). Goal scorer details in the prose are written editorially — be plausible but do not fabricate specific minute-by-minute events that can't be verified. Keep scorer references general ("Salah was at the heart of the turnaround") rather than inventing fake goal minutes.

## Workflow

### 1. Check what's already been covered

```bash
curl -s "http://localhost:3000/api/daily-digest?all=true"
```

Look at the most recent recap's `date` and `created_at` to know your coverage starting point. Anything finished **after** the last recap's coverage window is fair game.

### 2. Find the finished matches to recap

```bash
curl -s "http://localhost:3000/api/fixtures"
```

Filter to matches where `status === "finished"` that fall in the window since the last recap. Use the `utcDate` field (first 10 chars = date). Sort chronologically.

**Exclude live/in-progress matches** (`status === "live"` or `rawStatus === "IN_PLAY"` or `PAUSED`). The user wants those recapped in the next edition once they finish. Mention them briefly in the "Looking Ahead" section as still in play.

### 3. Pull supporting data

Get half-time scores and referees from the fixtures data (already in the match objects). Get current group standings for any groups touched by the recapped matches:

```bash
curl -s "http://localhost:3000/api/standings"
```

This lets you write an accurate "Group Impact" section with real points/GD.

### 4. Compute the stats

- `matchesPlayed` = count of recapped matches (stored in DB but **no longer shown on the page** — still send it for the record)
- `goalsScored` = sum of `homeScore + awayScore` across all recapped matches (stored in DB but **no longer shown on the page** — still send it for the record)
- `bestPlayer` = editorial pick (name only, e.g. "Mohamed Salah") — **this IS shown on the page** as a highlighted stat box
- `bestPlayerTeam` = that player's team (e.g. "Egypt")
- `attendance` = always `null`

> **Note:** The "Matches" and "Goals" stat boxes were removed from the article page and the articles list because they were confusing to readers. Only "Best Player" is shown. The fields are still stored in the database for internal record-keeping — keep sending them in the POST payload.

### 5. Write the article

**Title rules:**
- Format: `[Editorial headline] — World Cup Day [N]` (or `Days [N–M]` for multi-day recaps)
- The editorial headline should be punchy and specific to what happened (e.g. "Spain Storm, Egypt Stun, Argentina March On")
- The day number tells the reader WHEN in the tournament this recap covers — see the day calculation below
- **Never include "Matchday" in the title** (user preference)
- Example: `Spain Storm, Egypt Stun, Argentina March On — World Cup Days 11–12`

**World Cup day calculation:**
- The tournament started June 11, 2026 = Day 1
- Formula: `Day N = (match date - June 11) + 1`
- June 11 = Day 1, June 12 = Day 2, ... June 21 = Day 11, June 22 = Day 12, June 23 = Day 13, etc.
- For a single-day recap: `World Cup Day 13`
- For a multi-day recap: `World Cup Days 11–12` (use en-dash `–`)

**Date label:** Use a readable range like "June 21–22, 2026" (en-dash `–`), matching the UTC dates of the matches covered.

**Slug:** kebab-case, unique, descriptive (e.g. `world-cup-2026-june-21-22-recap`).

**Excerpt:** 1–2 sentences summarizing the key storylines. Specific, not generic.

**Content structure** (markdown, in this order):
1. **Opening paragraph** — one tight sentence covering matches count, goals, and the main headline(s).
2. **One section per match** — `## Team A X-Y Team B`. Lead with the result, then 2–4 sentences of narrative. Mention half-time score if it tells a story (comebacks, collapses). Include group context.
3. **Group Impact** — `## Group Impact`. For each group affected, list the current standings (points, GD) and what it means for qualification. Use real data from `/api/standings`.
4. **Looking Ahead** — `## Looking Ahead`. What's next on the schedule, which groups are on a knife-edge, and a note on any in-progress matches that'll be covered next time.

**Tone (follow the copywriting skill):**
- Human, specific, like a journalist writing for fans
- Use numbers and outcomes, not vague adjectives
- Avoid overused words (revolutionize, seamless, game-changer, etc.)
- British-ish football terminology is fine (clean sheet, group stage, round of 32)

### 6. Publish

POST to the daily-digest endpoint:

```bash
curl -s -X POST "http://localhost:3000/api/daily-digest" \
  -H "Content-Type: application/json" \
  -d '<JSON payload>'
```

Or write a small Node script and run it (more reliable for long markdown content). Payload:

```json
{
  "matchday": 3,
  "title": "Spain Storm, Egypt Stun, Argentina March On — World Cup Days 11–12",
  "slug": "world-cup-2026-june-21-22-recap",
  "date": "June 21–22, 2026",
  "excerpt": "Spain put four past Saudi Arabia, Egypt came from behind to top Group G...",
  "matchesPlayed": 5,
  "goalsScored": 14,
  "bestPlayer": "Mohamed Salah",
  "bestPlayerTeam": "Egypt",
  "attendance": null,
  "content": "<full markdown body>"
}
```

**Field notes:**
- `matchday` is required by the schema but does NOT appear on the page — it's internal only. Use a sensible number (the matchday round from the data, or the next integer after the last recap's).
- `published` defaults to `true` in the DB — the article goes live immediately.
- A `201` response with the created record means success.
- If the slug already exists you'll get a 500 (unique constraint). Pick a new slug.

> **Known issue — PATCH is broken due to Supabase RLS.** The `PATCH /api/daily-digest` endpoint returns `null` and does not update the row, because the UPDATE policy on `daily_digests` is missing `WITH CHECK (true)`. To fix it, run this SQL in the Supabase dashboard SQL editor:
> ```sql
> DROP POLICY "Anyone can update digests" ON daily_digests;
> CREATE POLICY "Anyone can update digests" ON daily_digests
>   FOR UPDATE USING (true) WITH CHECK (true);
> ```
> Until this is fixed, you cannot update an existing recap's title or content. Always get the title right on first publish, or use a new slug to re-publish.

### 7. Verify

```bash
# Confirm it's in the published list
curl -s "http://localhost:3000/api/daily-digest"

# Confirm the article page renders
curl -s -o /dev/null -w "%{http_code}" "http://localhost:3000/articles/<slug>"
# Expect 200

# Confirm JSON-LD schema is present in the HTML
curl -s "http://localhost:3000/articles/<slug>" | grep -o "application/ld+json"
# Expect: application/ld+json
```

### SEO — automatic, nothing to do manually

When a digest is published, the following SEO is handled automatically by the site code — **no manual steps needed**:

- **Sitemap** (`app/sitemap.ts`): Fetches all published digests from Supabase on every sitemap rebuild. New digests appear at `https://playfloodlight.com/articles/<slug>` automatically.
- **Meta title & description** (`app/articles/[slug]/page.tsx` → `generateMetadata`): Generates `<title>`, meta description, canonical URL, OpenGraph tags (type: article, published time, site name), and Twitter card from the digest's title, excerpt, and createdAt.
- **JSON-LD schema** (`app/articles/[slug]/page.tsx`): Injects a `NewsArticle` structured data object with headline, description, datePublished, dateModified, author, publisher (with logo), canonical URL, articleSection ("Daily Recap"), and a `mention` for the best player. Google uses this for rich results and AEO.
- **robots.txt** (`app/robots.ts`): Points to the sitemap at `/sitemap.xml`.

You do NOT need to update the sitemap, add meta tags, or inject schema manually — it's all automatic once the digest is in the database.

### 8. Update SITE.md

Add an entry under "## Recent Changes" at the top of the list:
```
- [Date]: **Published a new Daily Recap** — "[Title]" covers [N] finished matches from [date range]. [N] matches, [N] goals, best player [Name] ([Team]). Live at `/articles/[slug]`. [Note any excluded live matches].
```

### 9. Tell the user

In plain English, confirm what was published, the matches covered, the stats, and where to see it (`/articles` or the direct article link).

## Quick reference: existing recaps

As of June 23, 2026:
- **First Week Recap** (slug: `opening-week-recap-2026`) — covered June 11–21, matchday 0. Published June 21 15:05 UTC. **Missed the late June 21 matches** (Spain-Saudi, Belgium-Iran, Uruguay-Cape Verde).
- **June 21–22 Recap** (slug: `world-cup-2026-june-21-22-recap`) — covered the 5 missed June 21–22 matches. Published June 22 21:26 UTC. Excluded France-Iraq (still live).

Always check `/api/daily-digest?all=true` for the current state rather than relying on this list — it may be out of date.

## Edge cases

- **All matches still live**: Don't publish. Tell the user to wait until matches finish.
- **No finished matches in the window**: Don't publish. Tell the user there's nothing new to recap.
- **Only one finished match**: Still publish — a single-match recap is fine, just shorter.
- **Match spans midnight UTC**: Group by the match's UTC date. A "June 21–22" range is fine when matches straddle midnight.
- **Slug collision**: Append a suffix like `-2` or use a more specific slug.
