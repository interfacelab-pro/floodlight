"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function UnsubscribeContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [status, setStatus] = useState<"loading" | "success" | "error" | "invalid">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token || token.length < 16) {
      setStatus("invalid");
      return;
    }

    fetch("/api/unsubscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(async (res) => {
        const data = await res.json();
        if (res.ok) {
          setStatus("success");
          setMessage(data.message || "You've been unsubscribed.");
        } else {
          setStatus("error");
          setMessage(data.error || "Something went wrong.");
        }
      })
      .catch(() => {
        setStatus("error");
        setMessage("Network error. Please try again.");
      });
  }, [token]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md items-center justify-center px-4">
      <div className="w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center animate-fade-up">
        {status === "loading" && (
          <>
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[var(--line)] border-t-[var(--line-strong)]" />
            <p className="text-sm text-stone-400">Unsubscribing...</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10">
              <svg className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-lg font-semibold text-stone-100">Unsubscribed</h1>
            <p className="mt-2 text-sm text-stone-400">{message}</p>
            <a
              href="/"
              className="mt-6 inline-block rounded-lg border border-[var(--line)] px-4 py-2 text-sm text-stone-300 transition-colors hover:border-[var(--line-strong)] hover:text-stone-100"
            >
              Back to Floodlight
            </a>
          </>
        )}

        {status === "error" && (
          <>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10">
              <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="text-lg font-semibold text-stone-100">Something went wrong</h1>
            <p className="mt-2 text-sm text-stone-400">{message}</p>
            <a
              href="/"
              className="mt-6 inline-block rounded-lg border border-[var(--line)] px-4 py-2 text-sm text-stone-300 transition-colors hover:border-[var(--line-strong)] hover:text-stone-100"
            >
              Back to Floodlight
            </a>
          </>
        )}

        {status === "invalid" && (
          <>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10">
              <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M5 19h14a2 2 0 001.7-3l-7-12a2 2 0 00-3.4 0l-7 12a2 2 0 001.7 3z" />
              </svg>
            </div>
            <h1 className="text-lg font-semibold text-stone-100">Invalid link</h1>
            <p className="mt-2 text-sm text-stone-400">This unsubscribe link is missing or invalid.</p>
            <a
              href="/"
              className="mt-6 inline-block rounded-lg border border-[var(--line)] px-4 py-2 text-sm text-stone-300 transition-colors hover:border-[var(--line-strong)] hover:text-stone-100"
            >
              Back to Floodlight
            </a>
          </>
        )}
      </div>
    </div>
  );
}

export default function UnsubscribePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-md px-4 py-20 text-center text-stone-400">Loading...</div>}>
      <UnsubscribeContent />
    </Suspense>
  );
}