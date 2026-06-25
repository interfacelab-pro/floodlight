import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const all = searchParams.get("all");

  if (slug) {
    const { data } = await supabase
      .from("daily_digests")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    return NextResponse.json(data ?? null);
  }

  const query = supabase
    .from("daily_digests")
    .select("*")
    .order("id", { ascending: false });

  if (all !== "true") {
    query.eq("published", true);
  }

  const { data } = await query;
  return NextResponse.json(data ?? []);
}

export async function POST(request: Request) {
  const body = await request.json();

  const { matchday, title, slug, date, content, excerpt, matchesPlayed, goalsScored, bestPlayer, bestPlayerTeam, attendance } = body;

  if (matchday === undefined || matchday === null || !title || !slug || !date || !content) {
    return NextResponse.json(
      { error: "matchday, title, slug, date, and content are required" },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("daily_digests")
    .insert({
      matchday,
      title,
      slug,
      date,
      content,
      excerpt: excerpt ?? "",
      matches_played: matchesPlayed ?? 0,
      goals_scored: goalsScored ?? 0,
      best_player: bestPlayer ?? null,
      best_player_team: bestPlayerTeam ?? null,
      attendance: attendance ?? null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const { slug, title, date, content, excerpt, matchesPlayed, goalsScored, bestPlayer, bestPlayerTeam, attendance } = body;

  if (!slug) {
    return NextResponse.json({ error: "slug is required" }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (title !== undefined) updates.title = title;
  if (date !== undefined) updates.date = date;
  if (content !== undefined) updates.content = content;
  if (excerpt !== undefined) updates.excerpt = excerpt;
  if (matchesPlayed !== undefined) updates.matches_played = matchesPlayed;
  if (goalsScored !== undefined) updates.goals_scored = goalsScored;
  if (bestPlayer !== undefined) updates.best_player = bestPlayer;
  if (bestPlayerTeam !== undefined) updates.best_player_team = bestPlayerTeam;
  if (attendance !== undefined) updates.attendance = attendance;
  updates.updated_at = new Date().toISOString();

  const { data, error } = await supabase
    .from("daily_digests")
    .update(updates)
    .eq("slug", slug)
    .select();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data?.[0] ?? null);
}
