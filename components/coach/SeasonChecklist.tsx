"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/track";

export interface ChecklistGroup {
  title: string;
  items: { id: string; text: string; href?: string; linkText?: string }[];
}

const STORE_KEY = "floodlight-first-season-v1";

/** A tick-off list for the coach's first season. Ticks are saved on this device only. */
export default function SeasonChecklist({ groups }: { groups: ChecklistGroup[] }) {
  const [done, setDone] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(done));
    } catch {}
  }, [done, loaded]);

  const total = groups.reduce((t, g) => t + g.items.length, 0);
  const toggle = (id: string) => {
    if (!done.includes(id)) track("checklist_ticked", { item: id });
    setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  };

  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-[var(--surface-2)]">
          <div className="h-full rounded-full bg-[var(--pitch)] transition-all" style={{ width: `${(done.length / total) * 100}%` }} />
        </div>
        <span className="text-sm font-bold tabular-nums text-[var(--muted)]">
          {done.length} of {total} done
        </span>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {groups.map((g) => (
          <div key={g.title} className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold">{g.title}</h3>
            <ul className="mt-3 space-y-2">
              {g.items.map((it) => {
                const checked = done.includes(it.id);
                return (
                  <li key={it.id}>
                    <label className="flex cursor-pointer gap-3 rounded-xl px-2 py-1.5 hover:bg-[var(--surface-2)]">
                      <input type="checkbox" checked={checked} onChange={() => toggle(it.id)} className="mt-1 h-5 w-5 shrink-0 accent-[var(--pitch)]" />
                      <span className={checked ? "text-[var(--muted)] line-through" : ""}>
                        {it.text}
                        {it.href && (
                          <>
                            {" "}
                            <a href={it.href} className="font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-2">
                              {it.linkText ?? "Open"}
                            </a>
                          </>
                        )}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-[var(--muted)]">Your ticks are saved on this device.</p>
    </div>
  );
}
