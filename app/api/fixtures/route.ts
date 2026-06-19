import { getFixtures } from "@/lib/api";
import { NextResponse } from "next/server";

export async function GET() {
  const data = await getFixtures();
  return NextResponse.json(data);
}
