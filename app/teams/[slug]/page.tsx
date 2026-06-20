import { getTeamByName, getTeamMatches, teamSlug } from "@/lib/api";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { matchSlug } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const team = await getTeamByName(slug.replace(/-/g, " "));
  if (!team) return { title: "Team Not Found" };
  return {
    title: `${team.name} — World Cup 2026 — Floodlight`,
    description: `${team.name} at the FIFA World Cup 2026. Squad, fixtures, results, and standings.`,
  };
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const team = await getTeamByName(slug.replace(/-/g, " "));
  if (!team) notFound();

  const matches = await getTeamMatches(team.id);

  const groupedByPos = (pos: string) =>
    team.squad.filter((p) => p.position === pos);

  const goalkeepers = groupedByPos("Goalkeeper");
  const defenders = groupedByPos("Defence");
  const midfielders = groupedByPos("Midfield");
  const forwards = groupedByPos("Offence");

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        {team.crest && (
          <img src={team.crest} alt={`${team.name} crest`} className="h-12 w-12 object-contain sm:h-16 sm:w-16" />
        )}
        <div>
          <h1 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
            {team.name}
          </h1>
          <p className="text-sm text-stone-500">
            {team.venue && `${team.venue}`}
            {team.venue && team.founded ? " · " : ""}
            {team.founded > 0 && `Founded ${team.founded}`}
          </p>
        </div>
      </div>

      {/* Info grid */}
      <div className="mt-6 grid grid-cols-2 gap-3 text-xs sm:grid-cols-3 sm:gap-4 sm:text-sm">
        {team.coach && (
          <div className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 sm:px-4 sm:py-3">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">Coach</span>
            <p className="mt-0.5 font-medium text-stone-700">{team.coach.name}</p>
          </div>
        )}
        {team.clubColors && (
          <div className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 sm:px-4 sm:py-3">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">Colors</span>
            <p className="mt-0.5 font-medium text-stone-700">{team.clubColors}</p>
          </div>
        )}
        {team.website && (
          <div className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 sm:px-4 sm:py-3">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">Website</span>
            <p className="mt-0.5 truncate">
              <a href={team.website} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">
                {team.website.replace(/^https?:\/\//, "")}
              </a>
            </p>
          </div>
        )}
        <div className="rounded-lg border border-stone-200 bg-white px-3 py-2.5 sm:px-4 sm:py-3">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400">Squad Size</span>
          <p className="mt-0.5 font-medium text-stone-700">{team.squad.length} players</p>
        </div>
      </div>

      {/* Squad */}
      {team.squad.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500">Squad</h2>
          <div className="mt-3 space-y-4">
            {goalkeepers.length > 0 && (
              <div>
                <h3 className="text-xs font-medium text-stone-400">Goalkeepers</h3>
                <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {goalkeepers.map((p) => (
                    <div key={p.id} className="rounded-md border border-stone-100 bg-white px-3 py-2 text-xs sm:text-sm">
                      <span className="font-medium text-stone-800">{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {defenders.length > 0 && (
              <div>
                <h3 className="text-xs font-medium text-stone-400">Defenders</h3>
                <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {defenders.map((p) => (
                    <div key={p.id} className="rounded-md border border-stone-100 bg-white px-3 py-2 text-xs sm:text-sm">
                      <span className="font-medium text-stone-800">{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {midfielders.length > 0 && (
              <div>
                <h3 className="text-xs font-medium text-stone-400">Midfielders</h3>
                <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {midfielders.map((p) => (
                    <div key={p.id} className="rounded-md border border-stone-100 bg-white px-3 py-2 text-xs sm:text-sm">
                      <span className="font-medium text-stone-800">{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {forwards.length > 0 && (
              <div>
                <h3 className="text-xs font-medium text-stone-400">Forwards</h3>
                <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {forwards.map((p) => (
                    <div key={p.id} className="rounded-md border border-stone-100 bg-white px-3 py-2 text-xs sm:text-sm">
                      <span className="font-medium text-stone-800">{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Recent matches */}
      {matches.length > 0 && (
        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500">Matches</h2>
          <div className="mt-3 space-y-1.5">
            {matches.slice(0, 10).map((m) => {
              const isHome = m.homeTeam.id === team.id;
              const opponent = isHome ? m.awayTeam : m.homeTeam;
              const hasScore = m.homeScore != null && m.awayScore != null;
              const h = m.homeScore ?? 0;
              const a = m.awayScore ?? 0;
              const score = hasScore ? `${h}–${a}` : "vs";
              const result = hasScore
                ? isHome
                  ? h > a ? "W" : h < a ? "L" : "D"
                  : a > h ? "W" : a < h ? "L" : "D"
                : "";
              return (
                <Link
                  key={m.id}
                  href={`/worldcup/${matchSlug(m)}`}
                  className="flex items-center gap-3 rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs transition-shadow hover:shadow-sm sm:px-4 sm:py-2.5 sm:text-sm"
                >
                  <span className={`w-6 shrink-0 text-center text-xs font-bold ${result === "W" ? "text-green-600" : result === "L" ? "text-red-500" : "text-stone-400"}`}>
                    {result}
                  </span>
                  <span className="flex-1 truncate text-stone-700">
                    {isHome ? "" : "@ "}{opponent.name}
                  </span>
                  <span className="shrink-0 font-medium tabular-nums text-stone-800">
                    {score}
                  </span>
                  <span className="shrink-0 text-stone-400">{m.date}</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
