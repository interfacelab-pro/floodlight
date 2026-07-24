# API Rate Limit Rules — football-data.org

## The Limit

- **Free tier**: 10 requests per minute
- One API key: `FOOTBALL_DATA_KEY` in `.env.local`
- Account disabled once → permanent ban risk on second offense

## The Law

Every call to football-data.org goes through `lib/api.ts`. There are exactly 5 endpoints we can hit:

| Endpoint | KV TTL |
|----------|--------|
| `/competitions/{id}/matches` | 30s |
| `/competitions/{id}/standings` | 5min |
| `/competitions/{id}/scorers` | 10min |
| `/competitions/{id}/teams` | 24hr |
| `/matches/{id}` | 30s |

**The KV cache in Vercel KV is our only defense.** Every request that hits football-data.org counts against the limit, regardless of which visitor triggered it.

---

## Hard Rules — Never Break These

### 1. NEVER use `force=true` in API routes

`force=true` completely skips the KV cache and hits football-data.org on every call. This is the fastest way to get banned.

```
// BANNED — will get account suspended
getFixtures(true, id)
getTeams(true, id)
getMatchById(id, true)
```

API routes (`/api/fixtures`, `/api/teams`, `/api/match/[id]`) are called by client-side code. If they bypass KV, every visitor generates uncached API calls.

**Always use `force=false` in API routes** and let KV cache handle freshness.

### 2. NEVER fire >2 concurrent API calls

Even different competition IDs count against the same 10 req/min limit. Do not use `Promise.all` to fetch multiple leagues simultaneously.

```
// BANNED
Promise.all([
  getFixtures(false, 2021),
  getFixtures(false, 2013),
  getFixtures(false, 2014),
])

// ALLOWED — sequential with delay
for (const id of ids) {
  if (i > 0) await sleep(200);
  await getFixtures(false, id);
}
```

### 3. NEVER fire API calls in a `setInterval` without a kill switch

Client-side polling burns through the limit for every visitor. If 10 visitors watch a live match page, 10 requests fire every 60 seconds = rate limit exceeded in 1 minute.

**Polling must:**
- Respect KV cache (don't call `force=true` routes)
- Clean up on unmount (clear the interval)
- Have a maximum duration (e.g., stop after 2 hours)
- Use the server-side cache TTL as the minimum interval

### 4. ALWAYS set `revalidate` on every page that hits the API

Pages without `export const revalidate` render dynamically on every request. If KV cache expires, every request hits football-data.org.

```
// Required on every page that calls lib/api
export const revalidate = 60; // at minimum
```

Use these minimums:
- Fixtures pages: `revalidate = 60`
- Standings pages: `revalidate = 300`
- Stats pages: `revalidate = 600`
- Teams pages: `revalidate = 86400`

### 5. NEVER fire API calls in `generateMetadata`

Metadata generation runs on every request and often runs in parallel with the page render. Use `*Cached` variants that only check KV:

```
// BANNED in generateMetadata
const match = await getMatchBySlug(slug);

// ALLOWED — cache-only, never hits football-data.org
const match = await getMatchBySlugCached(slug);
```

### 6. When adding a new data source, answer these questions first

Before writing any code that calls football-data.org:
1. What is the KV cache TTL? Is it appropriate for this data?
2. Does this fire on the server, the client, or both?
3. How many visitors could trigger this simultaneously?
4. Is there a `revalidate` on this page?
5. Is this sequential or concurrent with other API calls?
6. Could a bot/crawler trigger this repeatedly?

---

## Architecture Rules

### Server-side is safer than client-side

Server-side calls share the KV cache across all visitors. If 100 people visit `/standings`, only 1 API call is made (KV cache hit for the other 99).

Client-side calls (polling, league switchers) hit the API route, which should use KV cache. But if the API route uses `force=true`, every client generates a fresh API call.

**Prefetching leagues on the server is BANNED.** It burns through the rate limit to pre-warm caches. Let KV cache populate naturally from actual user requests.

### The homepage is the most dangerous page

It's the most trafficked and (currently) fetches 2 leagues. If you need more leagues on the homepage:
1. Upgrade to a paid football-data.org tier first
2. Or add leagues one at a time, monitoring the rate limit

### Before deploying, audit

Run this checklist:
- [ ] No `force=true` in API routes
- [ ] No `Promise.all` for API calls
- [ ] No `setInterval` polling without cleanup + max duration
- [ ] Every API-calling page has `revalidate`
- [ ] `generateMetadata` uses cache-only functions
- [ ] Homepage fetches 2 leagues max

---

## If We Get Rate Limited Again

1. Stop the dev server immediately
2. Wait at least 60 seconds for the window to reset
3. Check `curl -I https://api.football-data.org/v4/competitions/2021/standings -H "X-Auth-Token: $KEY"` for 200
4. If 403/429 persists, the account may be suspended again — contact daniel@football-data.org
