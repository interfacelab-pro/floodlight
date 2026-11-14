"use client";

import { useEffect, useState } from "react";
import type { Age, SessionLength } from "./coaching/types";
import { isAge } from "./coaching/ages";

/**
 * "My team": the coach's team, saved only in their own browser (localStorage).
 * Never sent to Floodlight or anyone else, never put in a link.
 */
export interface Team {
  name: string;
  age: Age;
  players: number;
  length: SessionLength;
  /** Player names, one per entry. Optional. */
  names: string[];
  /** Season-plan weeks the coach has marked as done (1–8). */
  weeksDone: number[];
}

const KEY = "floodlight-team-v1";
const EVENT = "floodlight-team-change";

export function loadTeam(): Team | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const t = JSON.parse(raw) as Partial<Team>;
    if (!t || !isAge(t.age)) return null;
    return {
      name: typeof t.name === "string" ? t.name : "",
      age: t.age,
      players: Math.min(24, Math.max(2, Number(t.players) || 10)),
      length: t.length === 45 || t.length === 75 ? t.length : 60,
      names: Array.isArray(t.names) ? t.names.filter((n) => typeof n === "string").slice(0, 24) : [],
      weeksDone: Array.isArray(t.weeksDone) ? t.weeksDone.filter((w) => typeof w === "number") : [],
    };
  } catch {
    return null;
  }
}

export function saveTeam(team: Team | null): void {
  try {
    if (team) localStorage.setItem(KEY, JSON.stringify(team));
    else localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(EVENT));
  } catch {}
}

/** The saved team (null until loaded or if none), kept in sync across components on the page. */
export function useTeam(): { team: Team | null; loaded: boolean; setTeam: (t: Team | null) => void } {
  const [team, setState] = useState<Team | null>(null);
  const [loaded, setLoaded] = useState(false);
  // Reads this device's saved team after the first render, and follows changes made elsewhere on the page.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const read = () => setState(loadTeam());
    read();
    setLoaded(true);
    window.addEventListener(EVENT, read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener(EVENT, read);
      window.removeEventListener("storage", read);
    };
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */
  return { team, loaded, setTeam: saveTeam };
}

export function teamLabel(t: Team): string {
  return `${t.name || "My team"} · ${t.age.toUpperCase()} · ${t.players} players · ${t.length} min`;
}
