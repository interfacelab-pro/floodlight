import type { Age, AgeGroup, Focus } from "./types";

// Game formats follow US Soccer's small-sided recommendations for each age.
export const AGE_GROUPS: AgeGroup[] = [
  {
    id: "u6",
    label: "U6",
    years: "Ages 4–5",
    gameFormat: "3v3 or 4v4",
    goalkeepers: false,
    ballSize: 3,
    fieldSize: "about 25 × 15 yards",
    attention: "Attention lasts about as long as the activity is a game. Keep explanations under 30 seconds and get every kid touching a ball.",
    bigIdea: "One ball per kid, lots of laughing, zero lines.",
  },
  {
    id: "u8",
    label: "U8",
    years: "Ages 6–7",
    gameFormat: "4v4",
    goalkeepers: false,
    ballSize: 3,
    fieldSize: "about 35 × 25 yards",
    attention: "They can follow one simple rule at a time. Demonstrate instead of explaining, and change the game before they get bored.",
    bigIdea: "Brave dribbling first. Passing comes when they look up.",
  },
  {
    id: "u10",
    label: "U10",
    years: "Ages 8–9",
    gameFormat: "7v7 with goalkeepers",
    goalkeepers: true,
    ballSize: 4,
    fieldSize: "about 55 × 40 yards",
    attention: "Ready for short coaching moments. Freeze the game, ask a question, and let them answer before you do.",
    bigIdea: "Keep the ball as a team. Spread out and help each other.",
  },
  {
    id: "u12",
    label: "U12",
    years: "Ages 10–11",
    gameFormat: "9v9 with goalkeepers",
    goalkeepers: true,
    ballSize: 4,
    fieldSize: "about 70 × 50 yards",
    attention: "They like a challenge and a reason. Tell them why a drill matters in a real game, then keep score.",
    bigIdea: "Think one pass ahead. Win the ball back fast.",
  },
];

export function getAgeGroup(id: Age): AgeGroup {
  return AGE_GROUPS.find((a) => a.id === id) ?? AGE_GROUPS[1];
}

export const FOCUS_OPTIONS: { id: Focus; label: string; hint: string }[] = [
  { id: "dribbling", label: "Dribbling", hint: "Close control, turns, beating a player" },
  { id: "passing", label: "Passing", hint: "Short passes, moving to get open" },
  { id: "shooting", label: "Shooting", hint: "Finishing and getting shots off" },
  { id: "defending", label: "Defending", hint: "Winning the ball back" },
  { id: "fun", label: "Just have fun", hint: "A mix of their favourite games" },
];

export const HUDDLE_QUESTIONS: Record<Focus, string> = {
  dribbling: "Who tried a new move today? Show me!",
  passing: "When was the best time to pass instead of dribble?",
  shooting: "Where in the goal is the hardest place for a keeper to reach?",
  defending: "What did you do when an attacker ran at you?",
  fun: "What was your favourite game today, and why?",
};

export function isAge(v: unknown): v is Age {
  return v === "u6" || v === "u8" || v === "u10" || v === "u12";
}

export function isFocus(v: unknown): v is Focus {
  return v === "dribbling" || v === "passing" || v === "shooting" || v === "defending" || v === "fun";
}
