"use client";

import { track } from "@/lib/track";

import { useState } from "react";
import type { PlanInput } from "@/lib/coaching/plan";

export default function EmailPlanForm({ input, drills }: { input: PlanInput; drills: string[] }) {
  const [email, setEmail] = useState("");
  const [weekly, setWeekly] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot: real people never fill this in
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/email-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, weekly, website, ...input, drills }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setState("sent");
      track("plan_emailed", { weekly_opt_in: weekly });
      setMessage(data.message || "Sent! Check your inbox.");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section className="relative overflow-hidden rounded-3xl border-2 border-[var(--foreground)] bg-[var(--cone-tint)] p-6 sm:p-8">
      <div className="max-w-xl">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight sm:text-3xl">
          Email this plan to yourself
        </h2>
        <p className="mt-1 text-[var(--muted)]">Open it on your phone at the field, no signal needed once it&apos;s in your inbox.</p>

        {state === "sent" ? (
          <p className="mt-5 rounded-xl bg-[var(--pitch)] px-4 py-3 font-bold text-white" role="status">✓ {message}</p>
        ) : (
          <form onSubmit={submit} className="mt-5 space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row">
              <label htmlFor="plan-email" className="sr-only">Email address</label>
              <input
                id="plan-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-h-12 flex-1 rounded-xl border-2 border-[var(--foreground)] bg-white px-4 text-base outline-none focus:ring-4 focus:ring-[var(--cone)]/40"
              />
              <button
                type="submit"
                disabled={state === "sending"}
                className="min-h-12 rounded-xl bg-[var(--foreground)] px-6 font-bold text-white disabled:opacity-60"
              >
                {state === "sending" ? "Sending…" : "Send it"}
              </button>
            </div>
            <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
              <label>
                Website
                <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </label>
            </div>
            <label className="flex cursor-pointer items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={weekly}
                onChange={(e) => setWeekly(e.target.checked)}
                className="mt-0.5 h-5 w-5 accent-[var(--pitch)]"
              />
              <span>Also send me a fresh practice plan each week of the season. Unsubscribe any time.</span>
            </label>
            {state === "error" && <p className="text-sm font-bold text-[var(--cone-deep)]" role="alert">{message}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
