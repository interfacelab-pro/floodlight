"use client";

import Link from "next/link";

export default function MatchError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-4xl px-3 py-16 sm:px-4">
      <div className="mx-auto max-w-md text-center animate-fade-up">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-white/5">
          <svg className="h-6 w-6 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
        </div>
        <h2 className="text-lg font-semibold text-stone-100">Couldn&apos;t load match details</h2>
        <p className="mt-2 text-sm text-stone-400">
          The match data service is temporarily unavailable. Please try again.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={reset}
            className="rounded-lg bg-white/10 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-lg border border-[var(--line-strong)] px-6 py-2.5 text-sm font-medium text-stone-300 transition-colors hover:bg-white/5"
          >
            Back to matches
          </Link>
        </div>
      </div>
    </div>
  );
}
