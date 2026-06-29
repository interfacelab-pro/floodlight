"use client";

import type { Match } from "@/lib/types";

interface Props {
  matches: Match[];
}

const ROUNDS = [
  { key: "LAST_32", label: "Round of 32" },
  { key: "LAST_16", label: "Round of 16" },
  { key: "QUARTER_FINALS", label: "Quarter-finals" },
  { key: "SEMI_FINALS", label: "Semi-finals" },
  { key: "THIRD_PLACE", label: "3rd Place" },
  { key: "FINAL", label: "Final" },
];

const EXPECTED_COUNTS: Record<string, number> = {
  LAST_32: 16,
  LAST_16: 8,
  QUARTER_FINALS: 4,
  SEMI_FINALS: 2,
  THIRD_PLACE: 1,
  FINAL: 1,
};

function TeamLine({
  name,
  crest,
  score,
  isWinner,
  tbd,
}: {
  name: string;
  crest?: string;
  score?: number | null;
  isWinner: boolean;
  tbd: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-1.5 rounded px-2 py-0.5 ${
        isWinner ? "bg-white/[0.04]" : ""
      }`}
    >
      {crest ? (
        <img src={crest} alt="" className="h-3.5 w-3.5 shrink-0 object-contain" />
      ) : (
        <div
          className={`h-3.5 w-3.5 shrink-0 rounded-full ${
            tbd ? "border border-dashed border-stone-600/40" : "border border-[var(--line)]"
          }`}
        />
      )}
      <span
        className={`truncate text-[11px] ${
          tbd
            ? "text-stone-600"
            : isWinner
              ? "font-medium text-stone-100"
              : "text-stone-400"
        }`}
      >
        {name}
      </span>
      {score !== null && score !== undefined && (
        <span
          className={`ml-auto shrink-0 text-[11px] font-bold tabular-nums ${
            isWinner ? "text-[var(--accent)]" : "text-stone-500"
          }`}
        >
          {score}
        </span>
      )}
    </div>
  );
}

function MatchCard({ match }: { match: Match }) {
  const tbd = match.homeTeam.name === "TBD" || match.awayTeam.name === "TBD";
  const hasScore = match.homeScore !== null && match.awayScore !== null;
  const homeWon = hasScore && match.homeScore !== null && match.awayScore !== null && match.homeScore > match.awayScore;
  const awayWon = hasScore && match.homeScore !== null && match.awayScore !== null && match.awayScore > match.homeScore;

  if (tbd) {
    return (
      <div className="w-full rounded opacity-40">
        <div className="flex flex-col gap-0.5 px-2 py-1.5">
          <div className="flex items-center gap-1.5">
            <div className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-dashed border-stone-600" />
            <span className="truncate text-[11px] font-medium text-stone-600">TBD</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-dashed border-stone-600" />
            <span className="truncate text-[11px] font-medium text-stone-600">TBD</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded bg-white/[0.04]">
      <TeamLine name={match.homeTeam.name} crest={match.homeTeam.crest} score={match.homeScore} isWinner={homeWon} tbd={false} />
      <div className="border-t border-stone-700/20" />
      <TeamLine name={match.awayTeam.name} crest={match.awayTeam.crest} score={match.awayScore} isWinner={awayWon} tbd={false} />
    </div>
  );
}

function PlaceholderMatch() {
  return (
    <div className="w-full rounded opacity-40">
      <div className="flex flex-col gap-0.5 px-2 py-1.5">
        <div className="flex items-center gap-1.5">
          <div className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-dashed border-stone-600" />
          <span className="truncate text-[11px] font-medium text-stone-600">TBD</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-dashed border-stone-600" />
          <span className="truncate text-[11px] font-medium text-stone-600">TBD</span>
        </div>
      </div>
    </div>
  );
}

export default function KnockoutBracket({ matches }: Props) {
  const hasData = ROUNDS.some((r) => matches.filter((m) => m.stage === r.key).length > 0);

  if (!hasData) {
    return (
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center">
        <p className="text-sm text-stone-400">No knockout matches scheduled yet.</p>
      </div>
    );
  }

  const TOTAL_UNITS = 16;

  return (
    <div className="overflow-x-auto pb-6">
      <div className="inline-flex gap-1" style={{ minWidth: 720 }}>
        {ROUNDS.map((round) => {
          const roundMatches = matches
            .filter((m) => m.stage === round.key)
            .sort((a, b) => a.utcDate.localeCompare(b.utcDate));
          const expected = EXPECTED_COUNTS[round.key] ?? 0;
          const slots = Math.max(roundMatches.length, expected);
          const flexPerSlot = TOTAL_UNITS / slots;

          return (
            <div key={round.key} className="flex w-[108px] shrink-0 flex-col">
              {/* Round header */}
              <div className="mb-2 px-1">
                <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                  {round.key === "FINAL" && (
                    <svg className="h-3 w-3 text-yellow-500" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  )}
                  {round.key === "FINAL" ? (
                    <span className="text-yellow-500">Final</span>
                  ) : (
                    round.label
                  )}
                </div>
              </div>

              {/* Match slots - each spans the correct flex units */}
              <div className="flex flex-col" style={{ flex: TOTAL_UNITS }}>
                {Array.from({ length: slots }).map((_, idx) => {
                  const match = roundMatches[idx] ?? null;
                  return (
                    <div
                      key={idx}
                      className="flex items-center px-0.5 py-0.5"
                      style={{ flex: flexPerSlot, minHeight: 0 }}
                    >
                      {match ? <MatchCard match={match} /> : <PlaceholderMatch />}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}