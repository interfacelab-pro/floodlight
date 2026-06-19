import type { GroupStanding } from "@/lib/types";

function bgClass(pos: number): string {
  if (pos <= 2) return "bg-green-50";
  return "";
}

export default function GroupTable({
  group,
  standings,
}: {
  group: string;
  standings: GroupStanding[];
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white">
      <div className="border-b border-stone-100 bg-stone-50 px-3 py-2 sm:px-4">
        <span className="text-xs font-semibold uppercase text-stone-600 sm:text-sm">
          Group {group}
        </span>
      </div>
      <table className="w-full text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-stone-100 text-[10px] text-stone-500 sm:text-xs">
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
          {standings.map((s) => {
            const gd = s.goalDifference;
            return (
              <tr
                key={s.team.id}
                className={`border-b border-stone-50 text-stone-700 last:border-0 ${bgClass(s.position)}`}
              >
                <td className="px-1.5 py-1.5 text-left font-medium text-stone-400 sm:px-3 sm:py-2">
                  {s.position}
                </td>
                <td className="max-w-[120px] px-1.5 py-1.5 font-medium sm:max-w-none sm:px-3 sm:py-2">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {s.team.crest && (
                      <img src={s.team.crest} alt="" className="h-3.5 w-3.5 shrink-0 object-contain sm:h-4 sm:w-4" />
                    )}
                    <span className="truncate">{s.team.name}</span>
                  </div>
                </td>
                <td className="px-1 py-1.5 text-center sm:px-2 sm:py-2">{s.played}</td>
                <td className="px-1 py-1.5 text-center text-stone-500 sm:px-2 sm:py-2">{s.won}</td>
                <td className="px-1 py-1.5 text-center text-stone-500 sm:px-2 sm:py-2">{s.drawn}</td>
                <td className="px-1 py-1.5 text-center text-stone-500 sm:px-2 sm:py-2">{s.lost}</td>
                <td className="px-1 py-1.5 text-center font-medium sm:px-2 sm:py-2">
                  {gd > 0 ? `+${gd}` : gd}
                </td>
                <td className="px-1.5 py-1.5 text-center font-bold sm:px-3 sm:py-2">{s.points}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
