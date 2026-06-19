import { getTopScorers } from "@/lib/api";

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

      <div className="overflow-hidden rounded-lg border border-stone-200 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stone-100 bg-stone-50 text-xs text-stone-500">
              <th className="px-4 py-3 text-left font-medium">#</th>
              <th className="px-4 py-3 text-left font-medium">Player</th>
              <th className="px-4 py-3 text-left font-medium">Team</th>
              <th className="px-3 py-3 text-center font-medium">Goals</th>
              <th className="px-3 py-3 text-center font-medium">Assists</th>
              <th className="px-3 py-3 text-center font-medium">Pen</th>
              <th className="px-3 py-3 text-center font-medium">Played</th>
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
                  <td className="px-4 py-3 font-medium text-stone-400">
                    {s.position}
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-medium text-stone-800">{s.playerName}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2">
                      {s.teamCrest && (
                        <img src={s.teamCrest} alt="" className="h-4 w-4 object-contain" />
                      )}
                      <span className="text-stone-600">{s.teamName}</span>
                    </span>
                  </td>
                  <td className="px-3 py-3 text-center font-bold text-stone-900">
                    {s.goals}
                  </td>
                  <td className="px-3 py-3 text-center text-stone-500">
                    {s.assists ?? "—"}
                  </td>
                  <td className="px-3 py-3 text-center text-stone-500">
                    {s.penalties ?? "—"}
                  </td>
                  <td className="px-3 py-3 text-center text-stone-500">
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
