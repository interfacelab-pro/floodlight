export interface TeamInfo {
  id: number;
  name: string;
  shortName: string;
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

export interface Match {
  id: number;
  date: string;
  time: string;
  utcDate: string;
  status: "scheduled" | "live" | "finished";
  rawStatus: string;
  minute: number | null;
  matchday: number;
  duration: string;
  homeTeam: TeamInfo;
  awayTeam: TeamInfo;
  homeScore: number | null;
  awayScore: number | null;
  halfTimeScore: ScoreDetail | null;
  extraTimeScore: ScoreDetail | null;
  penaltyScore: ScoreDetail | null;
  group: string;
  stage: string;
  venue: string | null;
  referees: Referee[];
  goals: Goal[];
}

export interface Player {
  id: number;
  name: string;
  position: string;
  dateOfBirth: string;
  nationality: string;
}

export interface TeamDetail {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
  address: string;
  website: string;
  founded: number;
  clubColors: string;
  venue: string;
  coach: { name: string } | null;
  squad: Player[];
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
