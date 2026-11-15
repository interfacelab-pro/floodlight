"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AGE_GROUPS, FOCUS_OPTIONS, getAgeGroup } from "@/lib/coaching/ages";
import {
  buildPlan,
  MAX_PLAYERS,
  MIN_PLAYERS,
  pickDrills,
  planToSearch,
  swapDrill,
  type PlanInput,
} from "@/lib/coaching/plan";
import type { SessionLength } from "@/lib/coaching/types";
import DrillBlock from "./DrillBlock";
import PlanTimeline, { blockColor } from "./PlanTimeline";
import { DiagramLegend } from "./DrillDiagram";
import EmailPlanForm from "./EmailPlanForm";
import FieldMode from "./FieldMode";
import { track } from "@/lib/track";
import { useTeam, teamLabel } from "@/lib/team";
import AffiliateNote from "@/components/AffiliateNote";
import { AFFILIATE_REL, GEAR, gearForPackingList, gearLink } from "@/lib/affiliate";

interface Props {
  initialInput: PlanInput;
  initialDrills: string[] | null;
  /** True when the link already set age, players or length, so the saved team shouldn't override it. */
  fromUrl?: boolean;
}

const LENGTHS: SessionLength[] = [45, 60, 75];

function Chip({ active, onClick, children, sub }: { active: boolean; onClick: () => void; children: React.ReactNode; sub?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-xl border-2 px-3 py-2.5 text-left transition-all ${
        active
          ? "border-[var(--pitch)] bg-[var(--pitch)] text-white shadow-[0_3px_0_var(--pitch-deep)]"
          : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--line-strong)]"
      }`}
    >
      <span className="block font-bold leading-tight">{children}</span>
      {sub && <span className={`mt-0.5 block text-xs ${active ? "text-white/80" : "text-[var(--muted)]"}`}>{sub}</span>}
    </button>
  );
}

const SITE = "https://playfloodlight.com";

export default function PlanBuilder({ initialInput, initialDrills, fromUrl = false }: Props) {
  const [input, setInput] = useState<PlanInput>(initialInput);
  const { team, loaded: teamLoaded, setTeam } = useTeam();
  const [teamSaved, setTeamSaved] = useState(false);

  // Start from the coach's saved team, unless the link already chose the settings.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!teamLoaded || !team || fromUrl || initialDrills) return;
    setInput((i) => ({ ...i, age: team.age, players: team.players, length: team.length }));
  }, [teamLoaded]); // eslint-disable-line react-hooks/exhaustive-deps
  /* eslint-enable react-hooks/set-state-in-effect */

  const saveAsTeam = () => {
    setTeam({ name: team?.name ?? "", names: team?.names ?? [], weeksDone: team?.weeksDone ?? [], age: input.age, players: input.players, length: input.length });
    track("team_saved", { age: input.age, players: input.players, length: input.length, has_names: Boolean(team?.names.length), source: "builder" });
    setTeamSaved(true);
    setTimeout(() => setTeamSaved(false), 2500);
  };
  const [drills, setDrills] = useState<string[] | null>(initialDrills);
  const [editing, setEditing] = useState(!initialDrills);
  const [copied, setCopied] = useState(false);
  const [atField, setAtField] = useState(false);
  const planRef = useRef<HTMLDivElement>(null);

  const plan = useMemo(() => (drills ? buildPlan(input, drills) : null), [input, drills]);
  const age = getAgeGroup(input.age);

  const syncUrl = (i: PlanInput, d: string[]) => {
    window.history.replaceState(null, "", `/practice-plan?${planToSearch(i, d)}`);
  };

  const build = () => {
    track("plan_built", { source: editing ? "form" : "new_mix", age: input.age, players: input.players, length: input.length, focus: input.focus });
    const d = pickDrills(input, Math.floor(Math.random() * 1e9));
    setDrills(d);
    setEditing(false);
    syncUrl(input, d);
    requestAnimationFrame(() => planRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const swap = (slot: number) => {
    if (!drills) return;
    const d = swapDrill(input, drills, slot);
    track("drill_swapped", { slot, age: input.age });
    setDrills(d);
    syncUrl(input, d);
  };

  const share = async () => {
    track("plan_shared", { age: input.age });
    const url = window.location.href;
    const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
    if (nav.share && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await nav.share({ title: `${age.label} soccer practice plan`, url });
        return;
      } catch {
        /* fall back to copying */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  const focusLabel = FOCUS_OPTIONS.find((f) => f.id === input.focus)?.label ?? "";

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      {/* ── The form ── */}
      {editing ? (
        <section aria-labelledby="builder-title" className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_2px_0_var(--line)] sm:p-8 print:hidden">
          <h2 id="builder-title" className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight sm:text-3xl">
            Tell us about your team
          </h2>
          {team && (
            <p className="mt-3 inline-flex flex-wrap items-center gap-x-2 rounded-xl bg-[var(--pitch-tint)] px-3 py-2 text-sm text-[var(--pitch-deep)]">
              <span className="font-bold">Your team: {teamLabel(team)}</span>
              <a href="/my-team" className="font-bold underline">Edit</a>
            </p>
          )}

          <div className="mt-6 space-y-7">
            <fieldset>
              <legend className="mb-2 text-sm font-bold uppercase tracking-[0.12em]">1. Age group</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {AGE_GROUPS.map((a) => (
                  <Chip key={a.id} active={input.age === a.id} onClick={() => setInput({ ...input, age: a.id })} sub={a.years}>
                    {a.label}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-sm font-bold uppercase tracking-[0.12em]">2. How many kids usually show up?</legend>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Fewer players"
                  onClick={() => setInput({ ...input, players: Math.max(MIN_PLAYERS, input.players - 1) })}
                  className="h-12 w-12 rounded-xl border-2 border-[var(--line)] text-2xl font-bold hover:border-[var(--line-strong)]"
                >
                  −
                </button>
                <output className="w-16 text-center font-[family-name:var(--font-display)] text-4xl font-extrabold tabular-nums" aria-live="polite">
                  {input.players}
                </output>
                <button
                  type="button"
                  aria-label="More players"
                  onClick={() => setInput({ ...input, players: Math.min(MAX_PLAYERS, input.players + 1) })}
                  className="h-12 w-12 rounded-xl border-2 border-[var(--line)] text-2xl font-bold hover:border-[var(--line-strong)]"
                >
                  +
                </button>
                <span className="text-sm text-[var(--muted)]">players</span>
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-sm font-bold uppercase tracking-[0.12em]">3. How long is practice?</legend>
              <div className="grid grid-cols-3 gap-2 sm:max-w-md">
                {LENGTHS.map((l) => (
                  <Chip key={l} active={input.length === l} onClick={() => setInput({ ...input, length: l })}>
                    {l} min
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-sm font-bold uppercase tracking-[0.12em]">4. What should they work on?</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1">
                {FOCUS_OPTIONS.map((f) => (
                  <Chip key={f.id} active={input.focus === f.id} onClick={() => setInput({ ...input, focus: f.id })} sub={f.hint}>
                    {f.label}
                  </Chip>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-[var(--muted)]">
              <p>
                <span className="font-bold text-[var(--foreground)]">{age.label} tip:</span> {age.bigIdea}
              </p>
              {teamLoaded && (!team || team.age !== input.age || team.players !== input.players || team.length !== input.length) && (
                <button type="button" onClick={saveAsTeam} className="mt-1 font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-2">
                  {teamSaved ? "Saved as your team ✓" : team ? "Update my team with these settings" : "Save these as my team"}
                </button>
              )}
              {teamSaved && team && team.age === input.age && team.players === input.players && team.length === input.length && (
                <p className="mt-1 font-bold text-[var(--pitch)]">Saved as your team ✓</p>
              )}
            </div>
            <button
              type="button"
              onClick={build}
              className="rounded-full bg-[var(--cone)] px-7 py-4 text-lg font-extrabold text-[var(--foreground)] shadow-[0_4px_0_var(--cone-deep)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_var(--cone-deep)]"
            >
              Build my practice →
            </button>
          </div>
        </section>
      ) : (
        <div className="sticky top-[69px] z-40 -mx-4 border-b border-[var(--line)] bg-[var(--background)]/95 px-4 py-2.5 sm:py-3 backdrop-blur sm:static sm:mx-0 sm:rounded-2xl sm:border sm:bg-[var(--surface)] print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <p className="text-sm font-bold">
              {age.label} · {input.players} players · {input.length} min · {focusLabel}
            </p>
            <div className="grid w-full grid-cols-4 gap-1.5 sm:flex sm:w-auto sm:gap-2 [&>button]:whitespace-nowrap [&>button]:px-1 [&>button]:text-[13px] sm:[&>button]:px-4 sm:[&>button]:text-sm">
              <button type="button" onClick={() => setEditing(true)} className="rounded-full border-2 border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-bold hover:border-[var(--line-strong)]">
                Change<span className="hidden sm:inline"> team</span>
              </button>
              <button type="button" onClick={build} className="rounded-full border-2 border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-bold hover:border-[var(--line-strong)]">
                <span className="hidden sm:inline">↻ </span>New mix
              </button>
              <button type="button" onClick={() => { track("plan_printed", { age: input.age }); window.print(); }} className="rounded-full bg-[var(--foreground)] px-4 py-2 text-sm font-bold text-white">
                Print
              </button>
              <button type="button" onClick={share} className="rounded-full bg-[var(--pitch)] px-4 py-2 text-sm font-bold text-white">
                {copied ? "Copied!" : "Share"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── The plan ── */}
      {plan && (
        <div ref={planRef} className="scroll-mt-24 pt-8">
          <section className="rounded-3xl bg-[var(--pitch-deep)] p-6 text-white sm:p-8 print:bg-white print:p-0 print:text-black">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--grass)] print:text-black">Floodlight practice plan</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl">
              {age.label} · {focusLabel} · {input.length} minutes
            </h2>
            <p className="mt-2 max-w-2xl text-white/80 print:text-black">{age.attention}</p>
            <button
              type="button"
              onClick={() => setAtField(true)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--cone)] px-6 py-3.5 text-lg font-extrabold text-[var(--foreground)] shadow-[0_4px_0_var(--cone-deep)] sm:w-auto print:hidden"
            >
              ▶ Run it at the field
            </button>
            <p className="mt-2 text-sm text-white/60 print:hidden">One drill per screen, big text, a timer, and your screen stays on.</p>

            <div className="mt-6 rounded-2xl bg-white/10 p-4 print:bg-white print:p-0">
              <PlanTimeline blocks={plan.blocks} total={input.length} onDark />
              <ol className="mt-4 gap-x-6 space-y-1.5 text-sm sm:columns-2 [&>li]:break-inside-avoid">
                {plan.blocks.map((b, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className={`print-exact h-2.5 w-2.5 shrink-0 rounded-full ${blockColor(b.label)}`} />
                    <span className="w-16 shrink-0 tabular-nums text-white/70 print:text-black">{b.start}–{b.start + b.minutes}</span>
                    <span className="font-bold">{b.type === "drill" ? b.drill.name : b.label}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-bold">Pack this in your bag</p>
                <ul className="mt-1 text-sm text-white/80 print:text-black">
                  {plan.equipment.map((e) => <li key={e}>☐ {e}</li>)}
                  <li>☐ Water bottles (remind parents!)</li>
                  <li>☐ A whistle, if you like one</li>
                </ul>
                <div className="mt-3 print:hidden">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/60">Missing something?</p>
                  <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                    {gearForPackingList(plan.equipment, age.ballSize).map((k) => (
                      <a key={k} href={gearLink(k)} target="_blank" rel={AFFILIATE_REL} className="font-bold text-white underline decoration-[var(--cone)] decoration-2 underline-offset-2">
                        {GEAR[k].label}
                      </a>
                    ))}
                  </p>
                  <AffiliateNote onDark className="mt-1.5" />
                </div>
              </div>
              <div className="text-sm">
                <p className="font-bold">Before kids arrive</p>
                <p className="mt-1 text-white/80 print:text-black">
                  Set up the warm-up and Activity 1 now. Use water breaks to set up the next one. Field size for {age.label}: {age.fieldSize}. Ball size {age.ballSize}.
                </p>
              </div>
            </div>
          </section>

          <div className="mt-6 print:hidden"><DiagramLegend /></div>

          <div className="mt-4 space-y-5">
            {plan.blocks.map((b, i) =>
              b.type === "drill" ? (
                <DrillBlock
                  key={`${b.drill.slug}-${i}`}
                  drill={b.drill}
                  label={b.label}
                  start={b.start}
                  minutes={b.minutes}
                  note={b.slot === 3 ? plan.gameNote : undefined}
                  action={
                    <button
                      type="button"
                      onClick={() => swap(b.slot)}
                      className="rounded-full border-2 border-[var(--line)] px-3 py-1.5 text-sm font-bold hover:border-[var(--pitch)] hover:text-[var(--pitch)] print:hidden"
                    >
                      ↻ Swap drill
                    </button>
                  }
                />
              ) : (
                <div key={i} className="print-break-avoid rounded-2xl border border-dashed border-[var(--line-strong)] px-5 py-4 print:rounded-none print:border-0 print:border-t print:border-solid print:border-[var(--line)] print:px-0 print:py-3">
                  <div>
                    <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
                      <span className={`print-exact h-3 w-3 shrink-0 rounded-full ${blockColor(b.label)}`} aria-hidden="true" />
                      {b.label} · {b.start}–{b.start + b.minutes} min
                    </p>
                    <p className="mt-1 text-[15px]">{b.note}</p>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="mt-10 print:hidden">
            <EmailPlanForm input={input} drills={plan.drillSlugs} />
            <p className="mt-3 text-sm text-[var(--muted)]">
              Got an assistant coach?{" "}
              <a
                href={`mailto:?subject=${encodeURIComponent(`${age.label} practice plan`)}&body=${encodeURIComponent(
                  `Here's the plan for our next practice (${input.length} minutes, ${focusLabel.toLowerCase()}):\n\n${SITE}/practice-plan?${planToSearch(input, plan.drillSlugs)}\n\nMade with Floodlight, free practice plans for volunteer coaches.`,
                )}`}
                data-track="plan_sent_to_assistant"
                className="font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-2"
              >
                Send them this plan
              </a>
            </p>
          </div>

          <p className="mt-8 hidden text-center text-xs text-black print:block">Made free at playfloodlight.com</p>
          {atField && (
            <FieldMode
              blocks={plan.blocks}
              title={`${age.label} · ${focusLabel} · ${input.length} min`}
              age={input.age}
              onClose={() => setAtField(false)}
            />
          )}
        </div>
      )}
    </div>
  );
}
