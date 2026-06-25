import { NextResponse } from "next/server";
import { supabaseAdmin as supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const matchId = searchParams.get("matchId");
  const voterId = searchParams.get("voterId");

  if (!matchId) {
    return NextResponse.json({ error: "matchId is required" }, { status: 400 });
  }

  const id = parseInt(matchId, 10);
  if (isNaN(id)) {
    return NextResponse.json({ error: "invalid matchId" }, { status: 400 });
  }

  const { data: poll } = await supabase
    .from("match_polls")
    .select("*")
    .eq("match_id", id)
    .single();

  let userVote: string | null = null;
  if (voterId) {
    const { data: vote } = await supabase
      .from("poll_votes")
      .select("vote")
      .eq("match_id", id)
      .eq("voter_id", voterId)
      .maybeSingle();
    userVote = vote?.vote ?? null;
  }

  return NextResponse.json({
    poll: poll ?? { match_id: id, home_votes: 0, away_votes: 0, draw_votes: 0, total_votes: 0 },
    userVote,
  });
}

export async function POST(request: Request) {
  const { matchId, voterId, vote } = await request.json();

  if (!matchId || !voterId || !vote) {
    return NextResponse.json({ error: "matchId, voterId, and vote are required" }, { status: 400 });
  }

  if (!["home", "away", "draw"].includes(vote)) {
    return NextResponse.json({ error: "vote must be home, away, or draw" }, { status: 400 });
  }

  const id = parseInt(matchId, 10);
  if (isNaN(id)) {
    return NextResponse.json({ error: "invalid matchId" }, { status: 400 });
  }

  // Check if already voted
  const { data: existing } = await supabase
    .from("poll_votes")
    .select("vote")
    .eq("match_id", id)
    .eq("voter_id", voterId)
    .maybeSingle();

  if (existing) {
    return NextResponse.json({ error: "already voted" }, { status: 409 });
  }

  // Upsert match_polls row first (so foreign key exists for poll_votes)
  const { data: existingPoll } = await supabase
    .from("match_polls")
    .select("*")
    .eq("match_id", id)
    .maybeSingle();

  if (existingPoll) {
    const inc =
      vote === "home" ? "home_votes" : vote === "away" ? "away_votes" : "draw_votes";
    await supabase
      .from("match_polls")
      .update({
        [inc]: existingPoll[inc as keyof typeof existingPoll] + 1,
        total_votes: existingPoll.total_votes + 1,
        updated_at: new Date().toISOString(),
      })
      .eq("match_id", id);
  } else {
    await supabase
      .from("match_polls")
      .insert({
        match_id: id,
        home_votes: vote === "home" ? 1 : 0,
        away_votes: vote === "away" ? 1 : 0,
        draw_votes: vote === "draw" ? 1 : 0,
        total_votes: 1,
      });
  }

  // Now insert vote (foreign key exists)
  const { error: voteError } = await supabase
    .from("poll_votes")
    .insert({ match_id: id, voter_id: voterId, vote });

  if (voteError) {
    return NextResponse.json({ error: voteError.message }, { status: 500 });
  }

  // Return updated poll
  const { data: updatedPoll } = await supabase
    .from("match_polls")
    .select("*")
    .eq("match_id", id)
    .single();

  return NextResponse.json({ poll: updatedPoll, userVote: vote });
}
