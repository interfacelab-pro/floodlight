import type { Metadata } from "next";
import { getStadiums } from "@/lib/stadiums";
import { Building2, Users, Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "Stadium Guides — Floodlight",
  description:
    "Your complete guide to iconic football stadiums across the Americas. Find the best bars, restaurants, and transport tips for match day.",
  alternates: { canonical: "https://playfloodlight.com/stadiums" },
};

export const revalidate = 3600;

export default async function StadiumsPage() {
  const stadiums = await getStadiums();

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
          Iconic Venues
        </span>
        <h1 className="mt-0.5 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Stadium Guides
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-400">
          Explore the stadiums that hosted the world's biggest moments — from
          World Cup finals to legendary club nights. Find bars, restaurants, and
          transport tips for match day.
        </p>
      </div>

      {stadiums.length === 0 ? (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center">
          <p className="text-sm text-stone-400">
            Stadium guides are being assembled. Check back soon.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {stadiums.map((stadium, i) => (
            <a
              key={stadium.id}
              href={`/stadiums/${stadium.slug}`}
              className="group flex h-full animate-fade-up flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition-all duration-300 hover:border-[var(--line-strong)] hover:bg-[var(--surface-2)]"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {stadium.imageUrl ? (
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={stadium.imageUrl}
                    alt={stadium.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-[var(--surface)]/30 to-transparent" />
                </div>
              ) : (
                <div className="relative h-40 overflow-hidden bg-gradient-to-br from-[var(--surface-2)] to-[var(--surface)]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Building2 className="h-16 w-16 text-[var(--line-strong)]" strokeWidth={1.2} />
                  </div>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--foreground)]">
                      {stadium.name}
                    </h2>
                    <span className="shrink-0 rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-stone-400">
                      {stadium.country}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-400">{stadium.city}</p>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-400">
                    {stadium.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-3 text-[11px] text-stone-400">
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {stadium.capacity.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Trophy className="h-3.5 w-3.5" />
                    {stadium.matchesCount} matches
                  </span>
                </div>
              </div>
              </a>
          ))}
        </div>
      )}
    </div>
  );
}
