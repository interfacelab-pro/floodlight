"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

type Status = "loading" | "success" | "error" | "invalid";

const COPY: Record<Exclude<Status, "loading">, { icon: string; title: string; tone: string }> = {
  success: { icon: "✓", title: "You're unsubscribed", tone: "bg-[var(--pitch-tint)] text-[var(--pitch)]" },
  error: { icon: "!", title: "Something went wrong", tone: "bg-[var(--cone-tint)] text-[var(--cone-deep)]" },
  invalid: { icon: "?", title: "This link doesn't work", tone: "bg-[var(--cone-tint)] text-[var(--cone-deep)]" },
};

function UnsubscribeContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const validToken = token.length >= 16;
  const [status, setStatus] = useState<Status>(validToken ? "loading" : "invalid");
  const [message, setMessage] = useState(validToken ? "" : "The unsubscribe link is missing or incomplete. Try the link in your email again.");

  useEffect(() => {
    if (!validToken) return;
    fetch("/api/unsubscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (res.ok) {
          setStatus("success");
          setMessage("You won't get any more emails from Floodlight. Your practice plans still work, any time.");
        } else {
          setStatus("error");
          setMessage(data.error || "We couldn't unsubscribe you. Please try again.");
        }
      })
      .catch(() => {
        setStatus("error");
        setMessage("We couldn't reach the server. Check your connection and try again.");
      });
  }, [token, validToken]);

  return (
    <div className="paper-grain flex min-h-[60vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center">
        {status === "loading" ? (
          <>
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[var(--line)] border-t-[var(--pitch)]" />
            <p className="text-[var(--muted)]">Unsubscribing…</p>
          </>
        ) : (
          <>
            <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full text-xl font-extrabold ${COPY[status].tone}`}>
              {COPY[status].icon}
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight">{COPY[status].title}</h1>
            <p className="mt-2 text-[var(--muted)]">{message}</p>
            <a
              href="/practice-plan"
              className="mt-6 inline-block rounded-full bg-[var(--pitch)] px-5 py-3 font-bold text-white hover:bg-[var(--pitch-deep)]"
            >
              Build a practice
            </a>
          </>
        )}
      </div>
    </div>
  );
}

export default function UnsubscribePage() {
  return (
    <Suspense fallback={<div className="px-4 py-20 text-center text-[var(--muted)]">Loading…</div>}>
      <UnsubscribeContent />
    </Suspense>
  );
}
