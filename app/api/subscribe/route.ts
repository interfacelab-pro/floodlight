import { NextResponse } from "next/server";
import { addSubscriber, EMAIL_RE } from "@/lib/subscribers";

export async function POST(request: Request) {
  let body: { email?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const result = await addSubscriber(email);
  if (result.status === "error") {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
  if (result.status === "existing") {
    return NextResponse.json({ ok: true, message: "You're already on the list!" });
  }
  return NextResponse.json({ ok: true, message: "You're in! Check your inbox for a welcome email." });
}
