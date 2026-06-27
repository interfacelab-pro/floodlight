"use client";

import { useState } from "react";
import StandingsContent from "./StandingsContent";
import KnockoutTable from "./KnockoutTable";
import ThirdPlaceTable from "./ThirdPlaceTable";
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
  const [tab, setTab] = useState<"groups" | "third" | "round32">("groups");

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2 animate-fade-up">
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
          onClick={() => setTab("third")}
          className={`cursor-pointer rounded-lg px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
            tab === "third"
              ? "bg-[var(--accent)] text-white shadow-sm"
              : "bg-[var(--surface)] text-stone-400 hover:text-stone-200 border border-[var(--line)]"
          }`}
        >
          Best Third-Placed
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
      ) : tab === "third" ? (
        <ThirdPlaceTable groups={groups} />
      ) : (
        <KnockoutTable matches={knockoutMatches} stage="LAST_32" />
      )}
    </>
  );
}