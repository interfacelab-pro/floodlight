import { getStandings } from "@/lib/api";
import GroupTable from "@/components/GroupTable";

export const revalidate = 600;

export default async function StandingsPage() {
  const groups = await getStandings();

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
          Group Standings
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          All 12 groups &mdash; top 2 advance automatically, plus 8 best third-placed teams
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {groups.map((g) => (
          <GroupTable key={g.group} group={g.group} standings={g.standings} />
        ))}
      </div>
    </div>
  );
}
