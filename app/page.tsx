import LiveFixtures from "@/components/LiveFixtures";

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">
          FIFA World Cup 2026
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Fixtures &amp; Live Scores
        </h1>
        <p className="mt-2 text-sm text-stone-400 sm:text-base">
          Every match, every group, every goal — in real time.
        </p>
      </div>
      <LiveFixtures />
    </div>
  );
}
