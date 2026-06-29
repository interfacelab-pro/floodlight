"use client";

import { useState } from "react";
import StandingsContent from "./StandingsContent";
import KnockoutTable from "./KnockoutTable";
import ThirdPlaceTable from "./ThirdPlaceTable";
import KnockoutBracket from "./KnockoutBracket";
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
  const [tab, setTab] = useState<"groups" | "third" | "round32" | "bracket">("groups");

  const tabs = [
    { key: "groups" as const, label: "Group Standings" },
    { key: "third" as const, label: "Best Third-Placed" },
    { key: "round32" as const, label: "Round of 32" },
    { key: "bracket" as const, label: "Full Bracket" },
  ];

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2 animate-fade-up">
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

      {tab === "groups" ? (
        <StandingsContent groups={groups} />
      ) : tab === "third" ? (
        <ThirdPlaceTable groups={groups} />
      ) : tab === "round32" ? (
        <KnockoutTable matches={knockoutMatches} stage="LAST_32" />
      ) : (
        <KnockoutBracket matches={knockoutMatches} />
      )}
    </>
  );
}
