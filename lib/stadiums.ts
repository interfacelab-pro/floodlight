import { supabaseAdmin as supabase } from "./supabase";

export type SpotType =
  | "bar"
  | "restaurant"
  | "fan_zone"
  | "merch"
  | "transport"
  | "nightlife"
  | "attraction"
  | "tailgate"
  | "meetup";

export type SpotPhase = "pre_match" | "post_match" | "anytime";

export type PriceTier = "$" | "$$" | "$$$" | "$$$$";
export type CrowdLevel = "quiet" | "moderate" | "busy" | "packed";

export interface StadiumSpot {
  id: number;
  stadiumId: number;
  name: string;
  type: SpotType;
  phase: SpotPhase;
  description: string;
  distance: string;
  address: string;
  priceTier: PriceTier | null;
  crowdLevel: CrowdLevel | null;
  hours: string | null;
  rating: number | null;
  mapLink: string | null;
  featured: boolean;
  sortOrder: number;
}

export interface Stadium {
  id: number;
  slug: string;
  name: string;
  city: string;
  country: string;
  address: string;
  lat: number;
  lng: number;
  imageUrl: string | null;
  description: string;
  capacity: number;
  matchesCount: number;
}

export interface StadiumWithSpots extends Stadium {
  spots: StadiumSpot[];
}

interface DBStadium {
  id: number;
  slug: string;
  name: string;
  city: string;
  country: string;
  address: string;
  lat: number;
  lng: number;
  image_url: string | null;
  description: string;
  capacity: number;
  matches_count: number;
}

interface DBStadiumSpot {
  id: number;
  stadium_id: number;
  name: string;
  type: SpotType;
  phase: SpotPhase;
  description: string;
  distance: string;
  address: string;
  price_tier: PriceTier | null;
  crowd_level: CrowdLevel | null;
  hours: string | null;
  rating: number | null;
  map_link: string | null;
  featured: boolean;
  sort_order: number;
}

function mapStadium(db: DBStadium): Stadium {
  return {
    id: db.id,
    slug: db.slug,
    name: db.name,
    city: db.city,
    country: db.country,
    address: db.address,
    lat: db.lat,
    lng: db.lng,
    imageUrl: db.image_url,
    description: db.description,
    capacity: db.capacity,
    matchesCount: db.matches_count,
  };
}

function mapSpot(db: DBStadiumSpot): StadiumSpot {
  return {
    id: db.id,
    stadiumId: db.stadium_id,
    name: db.name,
    type: db.type,
    phase: db.phase,
    description: db.description,
    distance: db.distance,
    address: db.address,
    priceTier: db.price_tier,
    crowdLevel: db.crowd_level,
    hours: db.hours,
    rating: db.rating,
    mapLink: db.map_link,
    featured: db.featured,
    sortOrder: db.sort_order,
  };
}

export async function getStadiums(): Promise<Stadium[]> {
  const { data } = await supabase
    .from("stadiums")
    .select("*")
    .order("name", { ascending: true });
  return (data ?? []).map(mapStadium);
}

export async function getStadiumBySlug(slug: string): Promise<StadiumWithSpots | null> {
  const { data: stadiumData } = await supabase
    .from("stadiums")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (!stadiumData) return null;

  const { data: spotData } = await supabase
    .from("stadium_spots")
    .select("*")
    .eq("stadium_id", stadiumData.id)
    .order("sort_order", { ascending: true });

  return {
    ...mapStadium(stadiumData),
    spots: (spotData ?? []).map(mapSpot),
  };
}

export type { DBStadium, DBStadiumSpot };
