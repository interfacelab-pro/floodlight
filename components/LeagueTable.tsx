import type { GroupStanding } from "@/lib/types";
import { cleanTeamName } from "@/lib/utils";

export default function LeagueTable({
  standings,
  leagueName,
}: {
  standings: GroupStanding[];
  leagueName: string;
}) {
  const sorted = [...standings].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    return b.goalsFor - a.goalsFor;
  });

  const zones = sorted.length >= 20
    ? { ucl: [1, 2, 3, 4], relegation: [sorted.length - 2, sorted.length - 1, sorted.length] }
    : { ucl: [1, 2, 3, 4], relegation: [sorted.length - 2, sorted.length - 1, sorted.length] };

  function rowTint(pos: number): string {
    if (zones.ucl.includes(pos)) return "bg-blue-500/[0.06] border-l-2 border-l-blue-500/50";
    if (zones.relegation.includes(pos)) return "bg-red-500/[0.04] border-l-2 border-l-red-500/30";
    return "border-l-2 border-l-transparent";
  }

  return (
    <div className="card-lift overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--surface)]">
      <div className="border-b border-[var(--line)] bg-white/[0.03] px-3 py-2 sm:px-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-stone-300 sm:text-sm">
          {leagueName}
        </span>
      </div>
      <table className="w-full text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-[var(--line)] text-[10px] text-stone-400 sm:text-xs">
            <th className="px-1.5 py-1.5 text-left font-medium sm:px-3 sm:py-2">#</th>
            <th className="px-1.5 py-1.5 text-left font-medium sm:px-3 sm:py-2">Team</th>
            <th className="px-1 py-1.5 text-center font-medium sm:px-2 sm:py-2">P</th>
            <th className="px-1 py-1.5 text-center font-medium sm:px-2 sm:py-2">W</th>
            <th className="px-1 py-1.5 text-center font-medium sm:px-2 sm:py-2">D</th>
            <th className="px-1 py-1.5 text-center font-medium sm:px-2 sm:py-2">L</th>
            <th className="px-1 py-1.5 text-center font-medium sm:px-2 sm:py-2">GD</th>
            <th className="px-1.5 py-1.5 text-center font-medium sm:px-3 sm:py-2">Pts</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((s) => {
            const gd = s.goalDifference;
            const leader = s.position === 1;
            return (
              <tr
                key={s.team.id}
                className={`border-b border-white/[0.04] text-stone-300 last:border-0 ${rowTint(s.position)}`}
              >
                <td className="px-1.5 py-1.5 text-left font-medium text-stone-400 sm:px-3 sm:py-2">
                  {s.position}
                </td>
                <td className="max-w-[120px] px-1.5 py-1.5 font-medium text-stone-200 sm:max-w-none sm:px-3 sm:py-2">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {s.team.crest && (
                      <img src={s.team.crest} alt="" className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 object-contain" />
                    )}
                    <span className="truncate">{cleanTeamName(s.team.name)}</span>
                  </div>
                </td>
                <td className="px-1 py-1.5 text-center text-stone-400 sm:px-2 sm:py-2">{s.played}</td>
                <td className="px-1 py-1.5 text-center text-stone-400 sm:px-2 sm:py-2">{s.won}</td>
                <td className="px-1 py-1.5 text-center text-stone-400 sm:px-2 sm:py-2">{s.drawn}</td>
                <td className="px-1 py-1.5 text-center text-stone-400 sm:px-2 sm:py-2">{s.lost}</td>
                <td className="px-1 py-1.5 text-center font-medium text-stone-300 sm:px-2 sm:py-2">
                  {gd > 0 ? `+${gd}` : gd}
                </td>
                <td className={`px-1.5 py-1.5 text-center font-bold sm:px-3 sm:py-2 ${leader ? "text-green-400" : "text-stone-100"}`}>
                  {s.points}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
