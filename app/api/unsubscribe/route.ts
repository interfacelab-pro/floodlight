import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { resend, AUDIENCE_ID } from "@/lib/resend";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: { token?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const token = typeof body.token === "string" ? body.token.trim() : "";
  if (!token || token.length < 16) {
    return NextResponse.json({ error: "Invalid unsubscribe link." }, { status: 400 });
  }

  // Find the subscriber by token
  const { data: sub, error } = await supabaseAdmin
    .from("subscribers")
    .select("id, email, unsubscribed")
    .eq("unsubscribe_token", token)
    .maybeSingle();

  if (error || !sub) {
    return NextResponse.json({ error: "This unsubscribe link is invalid or has expired." }, { status: 404 });
  }

  if (sub.unsubscribed) {
    return NextResponse.json({ ok: true, message: "You're already unsubscribed." });
  }

  // Mark as unsubscribed (keep the row for record-keeping, don't delete)
  const { error: updateError } = await supabaseAdmin
    .from("subscribers")
    .update({ unsubscribed: true })
    .eq("id", sub.id);

  if (updateError) {
    console.error("[unsubscribe] supabase update error:", updateError.message);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  // Also mark the contact as unsubscribed in Resend (keeps the contact, just flips the flag)
  if (AUDIENCE_ID && sub.email) {
    try {
      await resend.contacts.update({
        email: sub.email,
        audienceId: AUDIENCE_ID,
        unsubscribed: true,
      } as { email: string; audienceId: string; unsubscribed: boolean });
    } catch (e) {
      console.error("[unsubscribe] resend contact update failed:", e);
      // non-blocking — subscriber is marked unsubscribed in Supabase either way
    }
  }

  return NextResponse.json({ ok: true, message: "You've been unsubscribed. You won't receive any more emails." });
}