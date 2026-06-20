export interface TeamInfo {
  id: number;
  name: string;
  crest: string;
}

export interface ScoreDetail {
  home: number | null;
  away: number | null;
}

export interface Referee {
  id: number;
  name: string;
  type: string;
  nationality: string;
}

export interface Goal {
  minute: number;
  extraTime: boolean;
  type: "GOAL" | "PENALTY" | "OWN_GOAL";
  team: "home" | "away";
  scorer: string;
  assist: string | null;
}

export interface IoExtra {
  xg: { home: number; away: number; total: number } | null;
  odds: { homeWin: number; draw: number; awayWin: number } | null;
  probabilities: { homeWin: number; draw: number; awayWin: number } | null;
}

export interface Match {
  id: number;
  date: string;
  time: string;
  utcDate: string;
  status: "scheduled" | "live" | "finished";
  rawStatus: string;
  minute: number | null;
  homeTeam: TeamInfo;
  awayTeam: TeamInfo;
  homeScore: number | null;
  awayScore: number | null;
  halfTimeScore: ScoreDetail | null;
  group: string;
  stage: string;
  venue: string | null;
  referees: Referee[];
  goals: Goal[];
  ioExtra?: IoExtra | null;
}

export interface GroupStanding {
  position: number;
  team: TeamInfo;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export interface GroupData {
  group: string;
  standings: GroupStanding[];
}

export interface ScorerEntry {
  position: number;
  playerName: string;
  nationality: string;
  teamName: string;
  teamCrest: string;
  goals: number;
  assists: number | null;
  penalties: number | null;
  played: number;
}
