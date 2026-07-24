"use client";

import { useState } from "react";
import KnockoutTable from "./KnockoutTable";
import ThirdPlaceTable from "./ThirdPlaceTable";
import GroupTable from "./GroupTable";
import type { Match } from "@/lib/types";
import type { GroupStanding } from "@/lib/types";

interface GroupData {
  group: string;
  standings: GroupStanding[];
}

const tabs = [
  { key: "groups" as const, label: "Group Standings" },
  { key: "third" as const, label: "Best Third-Placed" },
  { key: "round32" as const, label: "Round of 32" },
  { key: "round16" as const, label: "Round of 16" },
];

export default function KnockoutContent({
  groups,
  knockoutMatches,
}: {
  groups: GroupData[];
  knockoutMatches: Match[];
}) {
  const [tab, setTab] = useState<"groups" | "third" | "round32" | "round16">("round16");

  return (
    <>
      {/* Desktop tabs */}
      <div className="mb-6 hidden flex-wrap gap-2 animate-fade-up sm:flex">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`cursor-pointer rounded-lg px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
              tab === t.key
                ? "bg-[var(--accent)] text-white shadow-sm"
                : "bg-[var(--surface)] text-stone-400 hover:text-stone-200 border border-[var(--line)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Mobile dropdown */}
      <div className="mb-6 sm:hidden animate-fade-up">
        <select
          value={tab}
          onChange={(e) => setTab(e.target.value as typeof tab)}
          className="w-full cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-stone-200 outline-none appearance-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999999' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 12px center",
          }}
        >
          {tabs.map((t) => (
            <option key={t.key} value={t.key} className="bg-[var(--surface)] text-stone-200">
              {t.label}
            </option>
          ))}
        </select>
      </div>

      {tab === "groups" ? (
        <div className="grid gap-4 sm:grid-cols-2 animate-fade-up">
          {groups.map((g, i) => (
            <div key={g.group} style={{ animationDelay: `${i * 40}ms` }}>
              <GroupTable group={g.group} standings={g.standings} />
            </div>
          ))}
        </div>
      ) : tab === "third" ? (
        <ThirdPlaceTable groups={groups} />
      ) : tab === "round32" ? (
        <KnockoutTable matches={knockoutMatches} stage="LAST_32" />
      ) : (
        <KnockoutTable matches={knockoutMatches} stage="LAST_16" />
      )}
    </>
  );
}
