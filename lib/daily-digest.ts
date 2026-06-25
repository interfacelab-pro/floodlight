import { supabaseAdmin as supabase } from "./supabase";

export interface DailyDigest {
  id: number;
  matchday: number;
  title: string;
  slug: string;
  date: string;
  content: string;
  excerpt: string;
  matchesPlayed: number;
  goalsScored: number;
  bestPlayer: string | null;
  bestPlayerTeam: string | null;
  attendance: string | null;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

interface DBDigest {
  id: number;
  matchday: number;
  title: string;
  slug: string;
  date: string;
  content: string;
  excerpt: string;
  matches_played: number;
  goals_scored: number;
  best_player: string | null;
  best_player_team: string | null;
  attendance: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

function mapDigest(db: DBDigest): DailyDigest {
  return {
    id: db.id,
    matchday: db.matchday,
    title: db.title,
    slug: db.slug,
    date: db.date,
    content: db.content,
    excerpt: db.excerpt,
    matchesPlayed: db.matches_played,
    goalsScored: db.goals_scored,
    bestPlayer: db.best_player,
    bestPlayerTeam: db.best_player_team,
    attendance: db.attendance,
    published: db.published,
    createdAt: db.created_at,
    updatedAt: db.updated_at,
  };
}

export async function getDailyDigests(): Promise<DailyDigest[]> {
  const { data } = await supabase
    .from("daily_digests")
    .select("*")
    .eq("published", true)
    .order("matchday", { ascending: false });

  return (data ?? []).map(mapDigest);
}

export async function getDailyDigestBySlug(slug: string): Promise<DailyDigest | null> {
  const { data } = await supabase
    .from("daily_digests")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  return data ? mapDigest(data) : null;
}

export async function getAllDailyDigests(): Promise<DailyDigest[]> {
  const { data } = await supabase
    .from("daily_digests")
    .select("*")
    .order("matchday", { ascending: false });

  return (data ?? []).map(mapDigest);
}

export async function createDailyDigest(digest: {
  matchday: number;
  title: string;
  slug: string;
  date: string;
  content: string;
  excerpt?: string;
  matchesPlayed?: number;
  goalsScored?: number;
  bestPlayer?: string | null;
  bestPlayerTeam?: string | null;
  attendance?: string | null;
}): Promise<DailyDigest | { error: string }> {
  const { data, error } = await supabase
    .from("daily_digests")
    .insert({
      matchday: digest.matchday,
      title: digest.title,
      slug: digest.slug,
      date: digest.date,
      content: digest.content,
      excerpt: digest.excerpt ?? "",
      matches_played: digest.matchesPlayed ?? 0,
      goals_scored: digest.goalsScored ?? 0,
      best_player: digest.bestPlayer ?? null,
      best_player_team: digest.bestPlayerTeam ?? null,
      attendance: digest.attendance ?? null,
    })
    .select()
    .single();

  if (error) return { error: error.message };
  return mapDigest(data);
}
