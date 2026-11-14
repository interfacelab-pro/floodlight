"use client";

import { FOCUS_OPTIONS } from "@/lib/coaching/ages";
import { SEASON } from "@/lib/coaching/season";
import type { Focus } from "@/lib/coaching/types";
import { useTeam } from "@/lib/team";
import { track } from "@/lib/track";

function focusLabel(f: Focus) {
  return FOCUS_OPTIONS.find((o) => o.id === f)?.label ?? f;
}

/** The 8-week plan cards. With a saved team, links use the team's settings and weeks can be ticked off. */
export default function SeasonPlan() {
  const { team, setTeam } = useTeam();
  const done = team?.weeksDone ?? [];

  const link = (focus: Focus) =>
    team ? `/practice-plan?age=${team.age}&players=${team.players}&length=${team.length}&focus=${focus}` : `/practice-plan?focus=${focus}`;

  const toggle = (week: number) => {
    if (!team) return;
    const on = done.includes(week);
    if (!on) track("season_week_done", { week });
    setTeam({ ...team, weeksDone: on ? done.filter((w) => w !== week) : [...done, week] });
  };

  return (
    <>
      {team ? (
        <p className="mt-4 text-white/80">
          {done.length} of {SEASON.length} weeks done for {team.name || "your team"}.{" "}
          <a href="/my-team" className="font-bold text-white underline decoration-[var(--cone)] decoration-2 underline-offset-4">Edit team</a>
        </p>
      ) : (
        <p className="mt-4 text-white/80">
          <a href="/my-team" className="font-bold text-white underline decoration-[var(--cone)] decoration-2 underline-offset-4">Save your team</a>{" "}
          to build each week for your age group and tick weeks off as you go.
        </p>
      )}
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SEASON.map((w) => {
          const isDone = done.includes(w.week);
          return (
            <li key={w.week} className={`flex h-full flex-col rounded-2xl bg-[var(--surface)] p-5 text-[var(--foreground)] shadow-[0_4px_0_rgba(0,0,0,0.25)] ${isDone ? "opacity-80" : ""}`}>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--cone-deep)]">
                  Week {w.week} {isDone && <span className="text-[var(--pitch)]">· Done ✓</span>}
                </span>
                <span className="rounded-full bg-[var(--pitch-tint)] px-2.5 py-0.5 text-xs font-bold text-[var(--pitch-deep)]">{focusLabel(w.focus)}</span>
              </div>
              <span className="mt-4 font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight">{w.theme}</span>
              <span className="mt-1 flex-1 text-[15px] leading-snug text-[var(--muted)]">{w.idea}</span>
              <a
                href={link(w.focus)}
                data-track="season_week_clicked"
                data-track-label={`week ${w.week}`}
                className="mt-5 flex items-center justify-between rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold text-[var(--pitch)] transition-colors hover:border-[var(--pitch)] hover:bg-[var(--pitch)] hover:text-white"
              >
                Build week {w.week}
                <span aria-hidden>→</span>
              </a>
              {team && (
                <button type="button" onClick={() => toggle(w.week)} className="mt-2 text-sm font-bold text-[var(--muted)] hover:text-[var(--foreground)]">
                  {isDone ? "Mark as not done" : "Mark as done"}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}
