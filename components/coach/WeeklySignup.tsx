"use client";

import { track } from "@/lib/track";

import { useState } from "react";

export default function WeeklySignup() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setState("done");
      track("weekly_signup", { page: window.location.pathname });
      setMessage(data.message);
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (state === "done") {
    return <p className="rounded-xl bg-white/15 px-4 py-3 font-bold" role="status">✓ {message}</p>;
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
      <label htmlFor="weekly-email" className="sr-only">Email address</label>
      <input
        id="weekly-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        className="min-h-12 flex-1 rounded-xl border-2 border-white/30 bg-white px-4 text-base text-[var(--foreground)] outline-none focus:ring-4 focus:ring-[var(--cone)]/50"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className="min-h-12 rounded-xl bg-[var(--cone)] px-6 font-extrabold text-[var(--foreground)] shadow-[0_3px_0_var(--cone-deep)] disabled:opacity-60"
      >
        {state === "sending" ? "Adding…" : "Send me weekly plans"}
      </button>
      {state === "error" && <p className="text-sm font-bold text-[#ffd0b5] sm:basis-full" role="alert">{message}</p>}
    </form>
  );
}
