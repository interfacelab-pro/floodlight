"use client";

import { useEffect, useMemo, useState } from "react";
import type { Age } from "@/lib/coaching/types";
import { track } from "@/lib/track";
import { loadTeam, useTeam } from "@/lib/team";
import { FORMAT_PRESETS, buildRotation, periodName, subChanges, type RotationSettings } from "@/lib/coaching/rotation";

const STORE_KEY = "floodlight-rotation-v1";
const SAMPLE = "Ava\nBen\nChloe\nDiego\nEmma\nFinn\nGrace\nHugo";
const AGES: Age[] = ["u6", "u8", "u10", "u12"];

interface Saved {
  names: string;
  absent: string[];
  age: Age | null;
  settings: RotationSettings;
}

function clock(min: number) {
  return `${min}:00`;
}

function NumberField({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <span className="font-bold">{label}</span>
      <div className="flex items-center gap-1.5">
        <button type="button" aria-label={`Fewer: ${label}`} onClick={() => onChange(Math.max(min, value - 1))} className="h-9 w-9 rounded-full border border-[var(--line)] bg-[var(--surface)] text-lg font-bold">−</button>
        <span className="w-8 text-center text-lg font-extrabold tabular-nums" aria-live="polite">{value}</span>
        <button type="button" aria-label={`More: ${label}`} onClick={() => onChange(Math.min(max, value + 1))} className="h-9 w-9 rounded-full border border-[var(--line)] bg-[var(--surface)] text-lg font-bold">+</button>
      </div>
    </div>
  );
}

/** Offers to fill the roster from "My team" when it differs from what's typed. */
function TeamNamesButton({ current, onUse }: { current: string; onUse: (names: string, age: Age | null) => void }) {
  const { team } = useTeam();
  if (!team || team.names.length === 0) return null;
  const teamNames = team.names.join("\n");
  if (teamNames === current.trim()) return null;
  return (
    <button type="button" onClick={() => onUse(teamNames, team.age)} className="mt-2 text-sm font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-2">
      Use my team ({team.names.length} players)
    </button>
  );
}

/** Fair playing-time planner. Names are saved only in this browser, never sent anywhere. */
export default function RotationTool() {
  const [names, setNames] = useState(SAMPLE);
  const [absent, setAbsent] = useState<string[]>([]);
  const [age, setAge] = useState<Age | null>("u8");
  const [settings, setSettings] = useState<RotationSettings>(FORMAT_PRESETS.u8);
  const [editing, setEditing] = useState(false);
  const [keepers, setKeepers] = useState<(string | null)[]>([]);
  const [shuffle, setShuffle] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  // Load what this coach typed last time (kept on this device only). Runs once after the
  // first render so the server-rendered page and the browser agree.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Saved;
        setNames(saved.names);
        setAbsent(saved.absent ?? []);
        setAge(saved.age ?? null);
        setSettings(saved.settings);
      } else {
        // First visit: start from the coach's saved team, if they have one.
        const team = loadTeam();
        if (team) {
          if (team.names.length) setNames(team.names.join("\n"));
          setAge(team.age);
          setSettings(FORMAT_PRESETS[team.age]);
        }
      }
    } catch {}
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ names, absent, age, settings } satisfies Saved));
    } catch {}
  }, [names, absent, age, settings, loaded]);

  const roster = useMemo(
    () => [...new Set(names.split("\n").map((n) => n.trim()).filter(Boolean))].slice(0, 24),
    [names],
  );
  const present = roster.filter((n) => !absent.includes(n));
  // "Shuffle" rotates who starts, so the same kids don't always begin on the bench.
  const order = useMemo(() => {
    if (present.length === 0) return present;
    const k = shuffle % present.length;
    return [...present.slice(k), ...present.slice(0, k)];
  }, [present, shuffle]);

  const keeperIdx = keepers.map((k) => (k ? order.indexOf(k) : -1)).map((i) => (i >= 0 ? i : null));
  // Cheap to compute (a few dozen players and windows at most), so no memo needed.
  const rotation = buildRotation(order.length, settings, keeperIdx);
  const changes = subChanges(rotation);
  const name = (i: number) => order[i];

  const setPreset = (a: Age) => {
    setAge(a);
    setSettings(FORMAT_PRESETS[a]);
    setKeepers([]);
  };
  // Changing a number keeps the age selected (the league just plays it a bit differently).
  const update = (patch: Partial<RotationSettings>) => {
    setSettings((s) => {
      const next = { ...s, ...patch };
      next.subEvery = Math.min(next.subEvery, next.periodMinutes);
      return next;
    });
  };
  const toggleAbsent = (n: string) => setAbsent((a) => (a.includes(n) ? a.filter((x) => x !== n) : [...a, n]));

  const asText = () => {
    const lines = [`Playing time (${order.length} players, ${settings.onField} on the field)`, ""];
    for (const c of changes) {
      const when = `${periodName(settings.periods, c.seg.period)} ${clock(c.seg.start)}`;
      if (c.startOfPeriod) {
        lines.push(`${when} START: ${c.seg.on.map(name).join(", ")}${c.seg.keeper != null ? ` (GK: ${name(c.seg.keeper)})` : ""}`);
      } else if (c.inPlayers.length) {
        lines.push(`${when} ON: ${c.inPlayers.map(name).join(", ")} | OFF: ${c.outPlayers.map(name).join(", ")}`);
      }
    }
    lines.push("", "Minutes: " + rotation.players.map((p) => `${name(p.index)} ${p.minutes}`).join(", "));
    return lines.join("\n");
  };
  const copy = async () => {
    track("rotation_copied", { players: order.length, on_field: settings.onField });
    try {
      await navigator.clipboard.writeText(asText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const avg = rotation.players.length ? Math.round(rotation.players.reduce((t, p) => t + p.minutes, 0) / rotation.players.length) : 0;
  const preset = age ? FORMAT_PRESETS[age] : null;
  const adjusted =
    !!preset && (Object.keys(preset) as (keyof RotationSettings)[]).some((k) => preset[k] !== settings[k]);
  const subOptions = [3, 4, 5, 6, 8, 10, 12, 15].filter((n) => n < settings.periodMinutes);

  return (
    // data-clarity-mask: tells Microsoft Clarity (site analytics) to hide everything in here,
    // so children's names never appear in session recordings.
    <div data-clarity-mask="true" className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      {/* ── Settings ── */}
      <div className="space-y-5 print:hidden">
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold">1. Your game</h2>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {AGES.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setPreset(a)}
                aria-pressed={age === a}
                className={`rounded-xl border px-2 py-2 text-sm font-bold ${age === a ? "border-[var(--pitch)] bg-[var(--pitch)] text-white" : "border-[var(--line)] bg-[var(--background)]"}`}
              >
                {a.toUpperCase()}
              </button>
            ))}
          </div>
          {/* The age sets everything below, so the detailed controls stay folded away unless the league differs. */}
          <div className="mt-3 flex items-start justify-between gap-3">
            <p className="text-sm text-[var(--muted)]">
              <span className="font-bold text-[var(--foreground)]">{settings.onField}v{settings.onField}</span>
              {" · "}
              {settings.periods} {settings.periods === 4 ? "quarters" : settings.periods === 2 ? "halves" : settings.periods === 1 ? "period" : "periods"} of {settings.periodMinutes} min
              {" · "}
              {settings.subEvery >= settings.periodMinutes ? "subs at each break" : `subs every ${settings.subEvery} min`}
              {" · "}
              {settings.goalkeeper ? "with keeper" : "no keeper"}
            </p>
            <button
              type="button"
              onClick={() => setEditing((e) => !e)}
              aria-expanded={editing}
              aria-controls="game-settings"
              className="shrink-0 text-sm font-bold text-[var(--pitch)] underline decoration-2 underline-offset-4"
            >
              {editing ? "Done" : "Change"}
            </button>
          </div>

          {adjusted && age && (
            <p className="mt-2 text-xs text-[var(--muted)]">
              Adjusted for your league.{" "}
              <button type="button" onClick={() => setPreset(age)} className="font-bold text-[var(--pitch)] underline underline-offset-2">
                Reset to {age.toUpperCase()} defaults
              </button>
            </p>
          )}

          <div id="game-settings" hidden={!editing}>
          <div className="mt-3 divide-y divide-[var(--line)] border-t border-[var(--line)]">
            <NumberField label="Players on the field" value={settings.onField} min={2} max={11} onChange={(n) => update({ onField: n })} />
            <NumberField label="Halves or quarters" value={settings.periods} min={1} max={4} onChange={(n) => update({ periods: n })} />
            <NumberField label="Minutes each" value={settings.periodMinutes} min={4} max={45} onChange={(n) => update({ periodMinutes: n })} />
            <label className="flex items-center justify-between gap-3 py-2.5">
              <span className="font-bold">Subs every</span>
              <select
                value={settings.subEvery}
                onChange={(e) => update({ subEvery: Number(e.target.value) })}
                className="h-9 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 font-bold"
              >
                {subOptions.map((n) => <option key={n} value={n}>{n} minutes</option>)}
                <option value={settings.periodMinutes}>{settings.periods === 4 ? "Quarter" : "Period"} only</option>
              </select>
            </label>
            <label className="flex items-center justify-between gap-3 py-2.5">
              <span className="font-bold">Play with a goalkeeper</span>
              <input type="checkbox" checked={settings.goalkeeper} onChange={(e) => update({ goalkeeper: e.target.checked })} className="mr-2 h-5 w-5 accent-[var(--pitch)]" />
            </label>
          </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold">2. Your players</h2>
          <label className="mt-1 block text-sm text-[var(--muted)]" htmlFor="roster">One name per line. First names or shirt numbers are fine.</label>
          <TeamNamesButton current={names} onUse={(n, a) => { setNames(n); setAbsent([]); if (a) { setAge(a); setSettings(FORMAT_PRESETS[a]); } }} />
          <textarea
            id="roster"
            value={names}
            onChange={(e) => setNames(e.target.value)}
            rows={8}
            className="mt-2 w-full rounded-xl border border-[var(--line)] bg-[var(--background)] p-3 font-bold leading-relaxed"
          />
          {roster.length > 0 && (
            <>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">Here today? Tap anyone who&apos;s missing</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {roster.map((n) => {
                  const out = absent.includes(n);
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => toggleAbsent(n)}
                      aria-pressed={!out}
                      className={`rounded-full border px-3 py-1 text-sm font-bold ${out ? "border-[var(--line)] text-[var(--muted)] line-through" : "border-[var(--pitch)] bg-[var(--pitch-tint)] text-[var(--pitch-deep)]"}`}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </>
          )}
          <p className="mt-4 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-xs text-[var(--muted)]">
            🔒 Names stay on this device. They&apos;re never sent to Floodlight or anyone else.
          </p>
        </div>

        {settings.goalkeeper && order.length > 0 && (
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold">3. Goalkeepers</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">We rotate keepers automatically. Pick someone if you prefer.</p>
            <div className="mt-3 space-y-2">
              {Array.from({ length: settings.periods }, (_, p) => (
                <label key={p} className="flex items-center justify-between gap-3">
                  <span className="font-bold">{periodName(settings.periods, p)}</span>
                  <select
                    value={keepers[p] ?? ""}
                    onChange={(e) => setKeepers((k) => { const c = [...k]; c[p] = e.target.value || null; return c; })}
                    className="h-10 w-40 rounded-xl border border-[var(--line)] bg-[var(--background)] px-3 font-bold"
                  >
                    <option value="">Auto</option>
                    {order.map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Result ── */}
      <div className="min-w-0">
        {order.length < 2 ? (
          <div className="rounded-3xl border border-dashed border-[var(--line-strong)] p-10 text-center text-[var(--muted)]">Add at least two players to see the rotation.</div>
        ) : (
          <>
            <div className="rounded-3xl bg-[var(--pitch-deep)] p-6 text-white print:bg-white print:p-0 print:text-black">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60 print:text-black">Game-day rotation</p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight">
                    {rotation.everyonePlaysAll ? "Everyone plays the whole game." : `Everyone plays about ${avg} of ${rotation.totalMinutes} minutes.`}
                  </p>
                  <p className="mt-1 text-white/75 print:text-black">
                    {order.length} players, {settings.onField} on the field{settings.goalkeeper ? " including a keeper" : ""}.
                    {!rotation.everyonePlaysAll && ` Nobody plays more than ${rotation.spread} minutes more than anyone else.`}
                  </p>
                </div>
                <div className="flex gap-2 print:hidden">
                  <button type="button" onClick={() => setShuffle((s) => s + 1)} className="rounded-full border border-white/40 px-4 py-2 text-sm font-bold hover:bg-white/10">↻ Shuffle</button>
                  <button type="button" onClick={copy} className="rounded-full border border-white/40 px-4 py-2 text-sm font-bold hover:bg-white/10">{copied ? "Copied!" : "Copy"}</button>
                  <button type="button" onClick={() => { track("rotation_printed", { players: order.length, on_field: settings.onField }); window.print(); }} className="rounded-full bg-[var(--cone)] px-4 py-2 text-sm font-bold text-white">Print</button>
                </div>
              </div>
            </div>

            {/* Sub card: what to do at each whistle */}
            <h2 className="mt-8 font-[family-name:var(--font-display)] text-2xl font-extrabold">Sub card</h2>
            {/* One card per half/quarter, with every whistle in it as a row */}
            <ol className="mt-3 space-y-3">
              {Array.from({ length: settings.periods }, (_, p) => {
                const rows = changes.filter((c) => c.seg.period === p && (c.startOfPeriod || c.inPlayers.length > 0));
                if (rows.length === 0) return null;
                return (
                  <li key={p} className="print-break-avoid rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
                    <p className="font-[family-name:var(--font-display)] text-lg font-extrabold">{periodName(settings.periods, p)}</p>
                    <ul className="mt-2 divide-y divide-[var(--line)]">
                      {rows.map((c) => (
                        <li key={c.seg.index} className="grid grid-cols-[4.25rem_1fr] gap-3 py-2.5">
                          <p className="text-sm font-bold tabular-nums text-[var(--muted)]">{c.startOfPeriod ? "Kick-off" : clock(c.seg.start)}</p>
                          {c.startOfPeriod ? (
                            <div>
                              <p className="font-bold">
                                {c.seg.on.map((i) => (i === c.seg.keeper ? `${name(i)} (GK)` : name(i))).join(", ")}
                              </p>
                              {c.seg.off.length > 0 && <p className="mt-0.5 text-sm text-[var(--muted)]">Resting: {c.seg.off.map(name).join(", ")}</p>}
                            </div>
                          ) : (
                            <p className="flex flex-wrap gap-x-4 gap-y-0.5">
                              <span><span className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--pitch)]">On</span> <span className="font-bold">{c.inPlayers.map(name).join(", ")}</span></span>
                              <span><span className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--cone-deep)]">Off</span> <span className="font-bold">{c.outPlayers.map(name).join(", ")}</span></span>
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>

            {/* Grid: who plays when */}
            <h2 className="mt-8 font-[family-name:var(--font-display)] text-2xl font-extrabold">Who plays when</h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[var(--line)] text-left">
                    <th className="sticky left-0 bg-[var(--surface)] px-3 py-2">Player</th>
                    {rotation.segments.map((s) => (
                      <th key={s.index} className={`px-1 py-2 text-center text-xs font-bold text-[var(--muted)] ${s.start === 0 && s.period > 0 ? "border-l-2 border-[var(--line-strong)]" : ""}`}>
                        {s.start === 0 ? periodName(settings.periods, s.period) : clock(s.start)}
                      </th>
                    ))}
                    <th className="px-3 py-2 text-right">Min</th>
                  </tr>
                </thead>
                <tbody>
                  {rotation.players.map((p) => (
                    <tr key={p.index} className="border-b border-[var(--line)] last:border-0">
                      <td className="sticky left-0 bg-[var(--surface)] px-3 py-2 font-bold">{name(p.index)}</td>
                      {rotation.segments.map((s) => {
                        const gk = s.keeper === p.index;
                        const on = s.on.includes(p.index);
                        return (
                          <td key={s.index} className={`px-1 py-1.5 text-center ${s.start === 0 && s.period > 0 ? "border-l-2 border-[var(--line-strong)]" : ""}`}>
                            <span
                              className={`inline-flex h-7 w-full min-w-7 items-center justify-center rounded-md text-[11px] font-extrabold ${
                                gk ? "bg-[var(--cone)] text-white" : on ? "bg-[var(--pitch)] text-white" : "bg-[var(--surface-2)] text-[var(--muted)]"
                              } print:border print:border-black`}
                            >
                              {gk ? "GK" : on ? "●" : "–"}
                            </span>
                          </td>
                        );
                      })}
                      <td className="px-3 py-2 text-right font-extrabold tabular-nums">{p.minutes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-[var(--muted)]">
              <span className="font-bold text-[var(--pitch)]">●</span> playing ·{" "}
              {settings.goalkeeper && <><span className="font-bold text-[var(--cone-deep)]">GK</span> in goal · </>}– resting.
              {settings.goalkeeper && " Keepers may rest longer in the half they're not in goal, so their total stays fair."}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
