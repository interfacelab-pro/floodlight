export type Age = "u6" | "u8" | "u10" | "u12";
export type Focus = "dribbling" | "passing" | "shooting" | "defending" | "fun";
export type Phase = "warmup" | "activity" | "game";
export type SessionLength = 45 | 60 | 75;

/** Which picture to draw for a drill. Each kind is a reusable field layout. */
export type DiagramKind =
  | "box"
  | "gates"
  | "halves"
  | "lanes"
  | "channels"
  | "pairs"
  | "circle"
  | "triangle"
  | "one-goal"
  | "two-goals"
  | "endzones"
  | "four-goals"
  | "targets"
  | "castle"
  | "spots"
  | "lines";

export interface Drill {
  slug: string;
  name: string;
  phase: Phase;
  ages: Age[];
  focus: Focus[];
  /** 1 = useful but calm, 3 = kids will beg to play it again */
  fun: 1 | 2 | 3;
  minPlayers: number;
  summary: string;
  space: string;
  equipment: string[];
  setup: string;
  steps: string[];
  coachSays: string[];
  easier: string;
  harder: string;
  diagram: DiagramKind;
}

export interface AgeGroup {
  id: Age;
  label: string;
  years: string;
  gameFormat: string;
  goalkeepers: boolean;
  ballSize: number;
  fieldSize: string;
  attention: string;
  bigIdea: string;
}
