import { getTopScorers } from "@/lib/api";

export const revalidate = 900;

export default async function StatsPage() {
  const scorers = await getTopScorers();

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
          Top Scorers
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          FIFA World Cup 2026 &mdash; leading goalscorers
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white">
        <table className="w-full text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-stone-100 bg-stone-50 text-[10px] text-stone-500 sm:text-xs">
              <th className="px-2 py-2 text-left font-medium sm:px-4 sm:py-3">#</th>
              <th className="px-2 py-2 text-left font-medium sm:px-4 sm:py-3">Player</th>
              <th className="px-2 py-2 text-left font-medium sm:px-4 sm:py-3">Team</th>
              <th className="px-1.5 py-2 text-center font-medium sm:px-3 sm:py-3">Goals</th>
              <th className="hidden px-1.5 py-2 text-center font-medium sm:table-cell sm:px-3 sm:py-3">Assists</th>
              <th className="hidden px-1.5 py-2 text-center font-medium sm:table-cell sm:px-3 sm:py-3">Pen</th>
              <th className="hidden px-1.5 py-2 text-center font-medium sm:table-cell sm:px-3 sm:py-3">Played</th>
            </tr>
          </thead>
          <tbody>
            {scorers.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-sm text-stone-400">
                  No scorer data available yet.
                </td>
              </tr>
            ) : (
              scorers.map((s) => (
                <tr
                  key={s.position}
                  className="border-b border-stone-50 text-stone-700 last:border-0"
                >
                  <td className="px-2 py-2 font-medium text-stone-400 sm:px-4 sm:py-3">
                    {s.position}
                  </td>
                  <td className="max-w-[100px] truncate px-2 py-2 sm:max-w-none sm:px-4 sm:py-3">
                    <span className="font-medium text-stone-800">{s.playerName}</span>
                  </td>
                  <td className="max-w-[80px] truncate px-2 py-2 sm:max-w-none sm:px-4 sm:py-3">
                    <span className="flex items-center gap-1.5 sm:gap-2">
                      {s.teamCrest && (
                        <img src={s.teamCrest} alt="" className="h-3.5 w-3.5 shrink-0 object-contain sm:h-4 sm:w-4" />
                      )}
                      <span className="truncate text-stone-600">{s.teamName}</span>
                    </span>
                  </td>
                  <td className="px-1.5 py-2 text-center font-bold text-stone-900 sm:px-3 sm:py-3">
                    {s.goals}
                  </td>
                  <td className="hidden px-1.5 py-2 text-center text-stone-500 sm:table-cell sm:px-3 sm:py-3">
                    {s.assists ?? "\u2014"}
                  </td>
                  <td className="hidden px-1.5 py-2 text-center text-stone-500 sm:table-cell sm:px-3 sm:py-3">
                    {s.penalties ?? "\u2014"}
                  </td>
                  <td className="hidden px-1.5 py-2 text-center text-stone-500 sm:table-cell sm:px-3 sm:py-3">
                    {s.played}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
