"use client";

import { useEffect, useState } from "react";
import { AGE_GROUPS } from "@/lib/coaching/ages";
import type { Age, SessionLength } from "@/lib/coaching/types";
import { MAX_PLAYERS, MIN_PLAYERS } from "@/lib/coaching/plan";
import { useTeam, type Team } from "@/lib/team";
import { track } from "@/lib/track";

const LENGTHS: SessionLength[] = [45, 60, 75];

/** Set up "My team" once; the builder, playing-time planner and season plan then use it. */
export default function TeamForm() {
  const { team, loaded, setTeam } = useTeam();
  const [name, setName] = useState("");
  const [age, setAge] = useState<Age>("u8");
  const [players, setPlayers] = useState(10);
  const [length, setLength] = useState<SessionLength>(60);
  const [names, setNames] = useState("");
  const [saved, setSaved] = useState(false);

  // Fill the form with the saved team once it has loaded from this device.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!loaded || !team) return;
    setName(team.name);
    setAge(team.age);
    setPlayers(team.players);
    setLength(team.length);
    setNames(team.names.join("\n"));
  }, [loaded]); // eslint-disable-line react-hooks/exhaustive-deps
  /* eslint-enable react-hooks/set-state-in-effect */

  const nameList = [...new Set(names.split("\n").map((n) => n.trim()).filter(Boolean))].slice(0, 24);

  const save = () => {
    const t: Team = { name: name.trim().slice(0, 40), age, players, length, names: nameList, weeksDone: team?.weeksDone ?? [] };
    setTeam(t);
    track("team_saved", { age, players, length, has_names: nameList.length > 0 });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const chip = (on: boolean) =>
    `rounded-xl border-2 px-3 py-2 font-bold ${on ? "border-[var(--pitch)] bg-[var(--pitch)] text-white" : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]"}`;

  return (
    <div data-clarity-mask="true" className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-6 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Team name (optional)</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Green Rockets"
            className="mt-1 h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] px-3 font-bold"
          />
        </label>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Age group</p>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {AGE_GROUPS.map((a) => (
              <button key={a.id} type="button" aria-pressed={age === a.id} onClick={() => setAge(a.id)} className={chip(age === a.id)}>
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Kids who usually come</p>
            <div className="mt-2 flex items-center gap-2">
              <button type="button" aria-label="Fewer players" onClick={() => setPlayers((p) => Math.max(MIN_PLAYERS, p - 1))} className="h-10 w-10 rounded-full border border-[var(--line)] bg-[var(--background)] text-lg font-bold">−</button>
              <span className="w-8 text-center text-xl font-extrabold tabular-nums">{players}</span>
              <button type="button" aria-label="More players" onClick={() => setPlayers((p) => Math.min(MAX_PLAYERS, p + 1))} className="h-10 w-10 rounded-full border border-[var(--line)] bg-[var(--background)] text-lg font-bold">+</button>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Practice length</p>
            <div className="mt-2 flex gap-2">
              {LENGTHS.map((l) => (
                <button key={l} type="button" aria-pressed={length === l} onClick={() => setLength(l)} className={chip(length === l)}>
                  {l} min
                </button>
              ))}
            </div>
          </div>
        </div>

        <label className="block">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Player names (optional, one per line)</span>
          <textarea
            value={names}
            onChange={(e) => setNames(e.target.value)}
            rows={6}
            placeholder={"First names or shirt numbers\nfor the playing time planner"}
            className="mt-1 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] p-3 font-bold leading-relaxed"
          />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={save} className="inline-flex items-center rounded-full bg-[var(--cone)] px-6 py-3 font-bold text-white shadow-[0_3px_0_var(--cone-deep)]">
            {team ? "Save changes" : "Save my team"}
          </button>
          {saved && <span className="font-bold text-[var(--pitch)]">Saved ✓</span>}
          {team && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Remove your saved team from this device?")) {
                  setTeam(null);
                  setName("");
                  setNames("");
                }
              }}
              className="text-sm font-bold text-[var(--muted)] underline"
            >
              Remove team
            </button>
          )}
        </div>
        <p className="rounded-xl bg-[var(--surface-2)] px-3 py-2 text-xs text-[var(--muted)]">
          🔒 Saved on this device only. Names are never sent to Floodlight or anyone else.
        </p>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Once saved, these open ready to go</p>
        {[
          ["/practice-plan", "Build a practice", "Opens with your team's age, size and practice length."],
          ["/playing-time", "Plan game-day minutes", "Opens with your players' names and your age group's game format."],
          ["/first-season#season-plan", "Follow the 8-week plan", "Tick off each week as you go."],
        ].map(([href, t, b]) => (
          <a key={href} href={href} className="block rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 hover:border-[var(--line-strong)]">
            <p className="font-[family-name:var(--font-display)] text-xl font-extrabold">{t} →</p>
            <p className="mt-1 text-[var(--muted)]">{b}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
