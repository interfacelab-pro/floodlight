"use client";

import { useEffect, useState, useCallback } from "react";

interface PollData {
  poll: {
    home_votes: number;
    away_votes: number;
    draw_votes: number;
    total_votes: number;
  };
  userVote: string | null;
}

function voterId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("poll_voter_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("poll_voter_id", id);
  }
  return id;
}

export default function MatchPoll({ matchId, homeTeam, awayTeam }: { matchId: number; homeTeam: string; awayTeam: string }) {
  const [data, setData] = useState<PollData | null>(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [error, setError] = useState("");

  const fetchPoll = useCallback(async () => {
    const vid = voterId();
    try {
      const res = await fetch(`/api/polls?matchId=${matchId}&voterId=${vid}`);
      const json = await res.json();
      setData(json);
    } catch {
      // poll unavailable
    } finally {
      setLoading(false);
    }
  }, [matchId]);

  useEffect(() => {
    fetchPoll();
  }, [fetchPoll]);

  async function vote(choice: "home" | "away" | "draw") {
    setVoting(true);
    setError("");

    // Optimistic update — show result immediately
    const prev = data?.poll ?? { home_votes: 0, away_votes: 0, draw_votes: 0, total_votes: 0 };
    const optimistic = { ...prev, total_votes: prev.total_votes + 1 };
    if (choice === "home") optimistic.home_votes++;
    else if (choice === "away") optimistic.away_votes++;
    else optimistic.draw_votes++;
    setData({ poll: optimistic, userVote: choice });

    try {
      const res = await fetch("/api/polls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ matchId, voterId: voterId(), vote: choice }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error === "already voted" ? "You already voted on this match" : json.error);
        // Revert optimistic update on error
        setData(data);
        return;
      }
      setData(json);
    } catch {
      setError("Vote failed. Try again.");
      setData(data); // revert
    } finally {
      setVoting(false);
    }
  }

  if (loading) {
    return <div className="h-8 animate-pulse rounded-md bg-stone-100" />;
  }

  const p = data?.poll ?? { home_votes: 0, away_votes: 0, draw_votes: 0, total_votes: 0 };
  const total = p.total_votes || 1;
  const userVote = data?.userVote;

  function Bar({ choice, label }: { choice: "home" | "away" | "draw"; label: string }) {
    const votes = choice === "home" ? p.home_votes : choice === "away" ? p.away_votes : p.draw_votes;
    const pct = Math.round((votes / total) * 100);
    const selected = userVote === choice;

    return (
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className={selected ? "font-bold text-[var(--accent)]" : "text-stone-600"}>{label}</span>
          <span className="text-stone-400 tabular-nums">{pct}% ({votes})</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-stone-100">
          <div
            className={`h-full rounded-full transition-all duration-500 ${selected ? "bg-[var(--accent)]" : "bg-stone-300"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  }

  function VoteButton({ choice, label }: { choice: "home" | "away" | "draw"; label: string }) {
    return (
      <button
        onClick={() => vote(choice)}
        disabled={voting}
        className="w-full cursor-pointer rounded-md border border-stone-200 px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-50"
      >
        {label}
      </button>
    );
  }

  return (
    <div className="rounded-lg border border-stone-200 bg-white p-4">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-stone-500">Who will win?</h3>

      {error && <p className="mb-2 text-xs text-red-500">{error}</p>}

      {userVote ? (
        <div className="space-y-2">
          <Bar choice="home" label={homeTeam} />
          <Bar choice="draw" label="Draw" />
          <Bar choice="away" label={awayTeam} />
          <p className="pt-1 text-center text-[10px] text-stone-400">
            {total} vote{total !== 1 ? "s" : ""}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <VoteButton choice="home" label={homeTeam} />
          <VoteButton choice="draw" label="Draw" />
          <VoteButton choice="away" label={awayTeam} />
        </div>
      )}
    </div>
  );
}
