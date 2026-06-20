import LiveFixtures from "@/components/LiveFixtures";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
          FIFA World Cup 2026 Fixtures
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Live scores, standings &amp; match details
        </p>
      </div>
      <LiveFixtures />
    </div>
  );
}
