import { getStadiums, getStadiumBySlug } from "@/lib/stadiums";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  if (slug) {
    const stadium = await getStadiumBySlug(slug);
    if (!stadium) {
      return NextResponse.json({ error: "Stadium not found" }, { status: 404 });
    }
    return NextResponse.json(stadium, {
      headers: { "Cache-Control": "no-cache, no-store, must-revalidate, max-age=0" },
    });
  }

  const stadiums = await getStadiums();
  return NextResponse.json(stadiums, {
    headers: { "Cache-Control": "no-cache, no-store, must-revalidate, max-age=0" },
  });
}
