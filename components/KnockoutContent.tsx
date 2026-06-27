"use client";

import { useState } from "react";
import StandingsContent from "./StandingsContent";
import KnockoutTable from "./KnockoutTable";
import type { Match } from "@/lib/types";
import type { GroupStanding } from "@/lib/types";

interface GroupData {
  group: string;
  standings: GroupStanding[];
}

export default function KnockoutContent({
  groups,
  knockoutMatches,
}: {
  groups: GroupData[];
  knockoutMatches: Match[];
}) {
  const [tab, setTab] = useState<"groups" | "round32">("groups");

  return (
    <>
      <div className="mb-6 flex gap-2 animate-fade-up">
        <button
          onClick={() => setTab("groups")}
          className={`cursor-pointer rounded-lg px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
            tab === "groups"
              ? "bg-[var(--accent)] text-white shadow-sm"
              : "bg-[var(--surface)] text-stone-400 hover:text-stone-200 border border-[var(--line)]"
          }`}
        >
          Group Standings
        </button>
        <button
          onClick={() => setTab("round32")}
          className={`cursor-pointer rounded-lg px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
            tab === "round32"
              ? "bg-[var(--accent)] text-white shadow-sm"
              : "bg-[var(--surface)] text-stone-400 hover:text-stone-200 border border-[var(--line)]"
          }`}
        >
          Round of 32
        </button>
      </div>

      {tab === "groups" ? (
        <StandingsContent groups={groups} />
      ) : (
        <KnockoutTable matches={knockoutMatches} stage="LAST_32" />
      )}
    </>
  );
}