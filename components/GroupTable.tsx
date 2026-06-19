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
    <div className="overflow-hidden rounded-lg border border-stone-200 bg-white">
      <div className="border-b border-stone-100 bg-stone-50 px-4 py-2">
        <span className="text-sm font-semibold uppercase text-stone-600">
          Group {group}
        </span>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-stone-100 text-xs text-stone-500">
            <th className="px-3 py-2 text-left font-medium">#</th>
            <th className="px-3 py-2 text-left font-medium">Team</th>
            <th className="px-2 py-2 text-center font-medium">P</th>
            <th className="px-2 py-2 text-center font-medium">W</th>
            <th className="px-2 py-2 text-center font-medium">D</th>
            <th className="px-2 py-2 text-center font-medium">L</th>
            <th className="px-2 py-2 text-center font-medium">GD</th>
            <th className="px-3 py-2 text-center font-medium">Pts</th>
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
                <td className="px-3 py-2 text-left font-medium text-stone-400">
                  {s.position}
                </td>
                <td className="flex items-center gap-2 px-3 py-2 font-medium">
                  {s.team.crest && (
                    <img src={s.team.crest} alt="" className="h-4 w-4 object-contain" />
                  )}
                  {s.team.name}
                </td>
                <td className="px-2 py-2 text-center">{s.played}</td>
                <td className="px-2 py-2 text-center text-stone-500">{s.won}</td>
                <td className="px-2 py-2 text-center text-stone-500">{s.drawn}</td>
                <td className="px-2 py-2 text-center text-stone-500">{s.lost}</td>
                <td className="px-2 py-2 text-center font-medium">
                  {gd > 0 ? `+${gd}` : gd}
                </td>
                <td className="px-3 py-2 text-center font-bold">{s.points}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
