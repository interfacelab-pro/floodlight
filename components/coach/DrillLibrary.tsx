"use client";

import { useMemo, useState } from "react";
import type { Age, Drill, Focus, Phase } from "@/lib/coaching/types";
import { AGE_GROUPS, FOCUS_OPTIONS } from "@/lib/coaching/ages";
import { PHASES, PHASE_LABEL } from "@/lib/coaching/drill-pages";
import DrillCard from "./DrillCard";

const SKILLS = FOCUS_OPTIONS.filter((f) => f.id !== "fun");

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`rounded-full border px-3.5 py-1.5 text-sm font-bold transition-colors ${
        on ? "border-[var(--pitch)] bg-[var(--pitch)] text-white" : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]"
      }`}
    >
      {children}
    </button>
  );
}

/** Every drill, grouped by type, with age and skill filters. All drills are in the page for search engines. */
export default function DrillLibrary({ drills }: { drills: Drill[] }) {
  const [age, setAge] = useState<Age | null>(null);
  const [skill, setSkill] = useState<Focus | null>(null);

  const shown = useMemo(
    () => drills.filter((d) => (!age || d.ages.includes(age)) && (!skill || d.focus.includes(skill))),
    [drills, age, skill],
  );
  const byPhase = (p: Phase) => shown.filter((d) => d.phase === p);

  return (
    <div>
      <div className="z-20 -mx-4 sm:sticky sm:top-[69px] border-y border-[var(--line)] bg-[var(--background)]/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Age</span>
          <Chip on={!age} onClick={() => setAge(null)}>All</Chip>
          {AGE_GROUPS.map((a) => (
            <Chip key={a.id} on={age === a.id} onClick={() => setAge(age === a.id ? null : a.id)}>{a.label}</Chip>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Skill</span>
          <Chip on={!skill} onClick={() => setSkill(null)}>All</Chip>
          {SKILLS.map((f) => (
            <Chip key={f.id} on={skill === f.id} onClick={() => setSkill(skill === f.id ? null : f.id)}>{f.label}</Chip>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm font-bold text-[var(--muted)]" aria-live="polite">
        Showing {shown.length} of {drills.length} drills
      </p>

      {PHASES.map((p) => {
        const list = byPhase(p);
        if (list.length === 0) return null;
        return (
          <section key={p} className="mt-8">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">{PHASE_LABEL[p].many}</h2>
              <p className="text-[var(--muted)]">{PHASE_LABEL[p].blurb}</p>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((d) => <DrillCard key={d.slug} drill={d} />)}
            </div>
          </section>
        );
      })}

      {shown.length === 0 && (
        <p className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 text-center">
          No drills match both filters. Try a different age or skill.
        </p>
      )}
    </div>
  );
}
