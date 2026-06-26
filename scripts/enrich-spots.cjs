const KEY = process.env.GOOGLE_MAPS_KEY;
const { createClient } = require("@supabase/supabase-js");
const admin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const PLACES_BASE = "https://maps.googleapis.com/maps/api/place";
const DIST_BASE = "https://maps.googleapis.com/maps/api/distancematrix/json";
const BATCH_SIZE = 10;
const DELAY_MS = 600;

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function findPlace(name, address) {
  const query = `${name} ${address}`.slice(0, 200);
  const url = `${PLACES_BASE}/findplacefromtext/json?input=${encodeURIComponent(query)}&inputtype=textquery&fields=place_id,rating,price_level,business_status&key=${KEY}`;
  const data = await fetchJson(url);
  if (data.status !== "OK" || !data.candidates?.length) return null;
  return data.candidates[0];
}

async function placeDetails(placeId) {
  const url = `${PLACES_BASE}/details/json?place_id=${placeId}&fields=rating,price_level,opening_hours/weekday_text,business_status&key=${KEY}`;
  const data = await fetchJson(url);
  if (data.status !== "OK" || !data.result) return {};
  return data.result;
}

function formatHours(hoursData) {
  if (!hoursData?.weekday_text) return null;
  return hoursData.weekday_text[0];
}

function mapPrice(level) {
  if (level == null) return null;
  const tiers = ["$", "$", "$$", "$$$", "$$$$"];
  return tiers[Math.min(level, 4)] || null;
}

async function getDistance(stadiumLat, stadiumLng, placeId) {
  const url = `${DIST_BASE}?origins=${stadiumLat},${stadiumLng}&destinations=place_id:${placeId}&mode=walking&key=${KEY}`;
  const data = await fetchJson(url);
  if (data.status !== "OK" || !data.rows?.[0]?.elements?.[0]) return null;
  const el = data.rows[0].elements[0];
  if (el.status !== "OK") return null;
  return el.distance?.text || null;
}

async function run() {
  const { data: stadiums } = await admin.from("stadiums").select("id, slug, name, lat, lng, city");
  if (!stadiums) { console.log("No stadiums found"); return; }

  const allSpots = [];
  for (const s of stadiums) {
    const { data: spots } = await admin.from("stadium_spots").select("*").eq("stadium_id", s.id);
    if (spots) spots.forEach((sp) => allSpots.push({ ...sp, stadium: s }));
  }

  console.log(`Total spots to process: ${allSpots.length}`);

  let updated = 0;
  let notFound = [];

  for (let i = 0; i < allSpots.length; i += BATCH_SIZE) {
    const batch = allSpots.slice(i, i + BATCH_SIZE);

    await Promise.all(
      batch.map(async (spot) => {
        const address = spot.address || spot.stadium.city || "";
        const found = await findPlace(spot.name, address);
        if (!found) {
          notFound.push(`${spot.stadium.name} → ${spot.name}`);
          return;
        }

        const details = await placeDetails(found.place_id);
        const distance = await getDistance(spot.stadium.lat, spot.stadium.lng, found.place_id);

        const updates = {};
        if (found.rating != null) updates.rating = found.rating;
        if (found.price_level != null) updates.price_tier = mapPrice(found.price_level);
        if (distance) updates.distance = distance;
        const hours = formatHours(details.opening_hours);
        if (hours) updates.hours = hours;

        if (Object.keys(updates).length > 0) {
          const { error } = await admin.from("stadium_spots").update(updates).eq("id", spot.id);
          if (!error) updated++;
        }
      })
    );

    if (i + BATCH_SIZE < allSpots.length) {
      await new Promise((r) => setTimeout(r, DELAY_MS));
    }
  }

  console.log(`\nUpdated ${updated}/${allSpots.length} spots`);
  if (notFound.length) {
    console.log(`\nNot found (${notFound.length}):`);
    notFound.forEach((n) => console.log(`  ${n}`));
  }
}

run().catch(console.error);
