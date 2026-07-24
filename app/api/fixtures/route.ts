import { getFixtures } from "@/lib/api";
import { getLeagueBySlug, WORLD_CUP_COMPETITION_ID } from "@/lib/constants";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const leagueSlug = searchParams.get("league");
  const competitionId = leagueSlug
    ? (getLeagueBySlug(leagueSlug)?.id ?? WORLD_CUP_COMPETITION_ID)
    : WORLD_CUP_COMPETITION_ID;
  const data = await getFixtures(false, competitionId);
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-cache, no-store, must-revalidate, max-age=0",
    },
  });
}
