import type { GroupStanding } from "@/lib/types";
import { cleanTeamName } from "@/lib/utils";

interface GroupData {
  group: string;
  standings: GroupStanding[];
}

export default function ThirdPlaceTable({
  groups,
}: {
  groups: GroupData[];
}) {
  const thirds = groups
    .flatMap((g) =>
      g.standings
        .filter((s) => s.position === 3)
        .map((s) => ({ ...s, group: g.group }))
    )
    .sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
      return b.goalsFor - a.goalsFor;
    });

  if (thirds.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center">
        <p className="text-sm text-stone-400">No third-placed teams yet.</p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-4 text-xs text-stone-400">
        The 8 best third-placed teams across all 12 groups qualify for the Round of 32. Ranked by points, then goal difference, then goals scored.
      </p>
      <div className="card-lift overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--surface)]">
        <table className="w-full text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[var(--line)] text-[10px] text-stone-400 sm:text-xs">
              <th className="px-2 py-2 text-left font-medium sm:px-4">#</th>
              <th className="px-2 py-2 text-left font-medium sm:px-4">Team</th>
              <th className="px-1.5 py-2 text-center font-medium sm:px-3">Grp</th>
              <th className="px-1.5 py-2 text-center font-medium sm:px-3">P</th>
              <th className="px-1.5 py-2 text-center font-medium sm:px-3">W</th>
              <th className="px-1.5 py-2 text-center font-medium sm:px-3">D</th>
              <th className="px-1.5 py-2 text-center font-medium sm:px-3">L</th>
              <th className="px-1.5 py-2 text-center font-medium sm:px-3">GD</th>
              <th className="px-2 py-2 text-center font-medium sm:px-4">Pts</th>
            </tr>
          </thead>
          <tbody>
            {thirds.map((s, i) => {
              const qualifies = i < 8;
              const gd = s.goalDifference;
              return (
                <tr
                  key={s.team.id}
                  className={`border-b border-white/[0.04] text-stone-300 last:border-0 ${
                    qualifies ? "bg-green-500/[0.06] border-l-2 border-l-green-500/50" : "border-l-2 border-l-red-500/30 bg-red-500/[0.04]"
                  }`}
                >
                  <td className="px-2 py-2 text-left font-medium text-stone-400 sm:px-4">
                    {i + 1}
                  </td>
                  <td className="px-2 py-2 sm:px-4">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      {s.team.crest && (
                        <img src={s.team.crest} alt="" className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 object-contain" />
                      )}
                      <span className="truncate font-medium text-stone-200">{cleanTeamName(s.team.name)}</span>
                    </div>
                  </td>
                  <td className="px-1.5 py-2 text-center text-stone-400 sm:px-3">{s.group}</td>
                  <td className="px-1.5 py-2 text-center text-stone-400 sm:px-3">{s.played}</td>
                  <td className="px-1.5 py-2 text-center text-stone-400 sm:px-3">{s.won}</td>
                  <td className="px-1.5 py-2 text-center text-stone-400 sm:px-3">{s.drawn}</td>
                  <td className="px-1.5 py-2 text-center text-stone-400 sm:px-3">{s.lost}</td>
                  <td className="px-1.5 py-2 text-center font-medium text-stone-300 sm:px-3">
                    {gd > 0 ? `+${gd}` : gd}
                  </td>
                  <td className={`px-2 py-2 text-center font-bold sm:px-4 ${qualifies ? "text-green-400" : "text-stone-100"}`}>
                    {s.points}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-stone-400">
        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-3 rounded-sm bg-green-500/60" />Qualifies (top 8)</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-3 rounded-sm bg-red-500/40" />Eliminated</span>
      </div>
    </div>
  );
}