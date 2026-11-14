import type { Focus } from "./types";

/** The 8-week season plan. Used on the First Season kit page and by the weekly email. */
export const SEASON: { week: number; focus: Focus; theme: string; idea: string }[] = [
  { week: 1, focus: "fun", theme: "Lots of touches", idea: "Short, busy games where everyone touches the ball a lot." },
  { week: 2, focus: "dribbling", theme: "Keep it close", idea: "Small touches with both feet, and eyes up between touches." },
  { week: 3, focus: "dribbling", theme: "Turn and go", idea: "Learn two simple turns, then play games where they need them." },
  { week: 4, focus: "shooting", theme: "Look, then shoot", idea: "Lots of shots. Pick a corner of the goal before striking." },
  { week: 5, focus: "passing", theme: "First passes", idea: "Short passes along the ground, and moving into space to get the ball." },
  { week: 6, focus: "defending", theme: "Win it back", idea: "One player pressures the ball, the nearest teammate helps." },
  { week: 7, focus: "passing", theme: "Pass or dribble?", idea: "Space ahead? Dribble. Teammate free? Pass. Let them choose." },
  { week: 8, focus: "fun", theme: "Favourite games week", idea: "Their favourite games, then a big match to finish." },
];

/** One short, practical tip per week. Rotates with the weekly email. */
export const COACH_TIPS: string[] = [
  "Explain in under 30 seconds, then say \"Go!\" Kids learn by playing, not listening.",
  "Arrive 15 minutes early and set out every cone before the first kid shows up. Transitions are where you lose them.",
  "Catch three kids doing something right in the first five minutes, and say their names out loud.",
  "If a game isn't working after two minutes, change one rule. Don't stop to lecture.",
  "Use a \"freeze\" to coach: stop the game, ask one question, let them answer, play on.",
  "Give every child a job in the huddle, even if it's leading the team cheer.",
  "Praise effort and brave choices, not just goals. \"Great try to beat her!\" lands better than \"Nice goal.\"",
  "Keep water breaks short and use them to set up the next activity.",
  "Kids waiting in line aren't learning. If more than two are waiting, split into two groups.",
  "End every practice with a real game. It's the part they'll remember and want to come back for.",
  "Talk to the quiet kid before practice starts. A two-minute chat can change their whole season.",
  "Ask parents to cheer, not coach. Two sets of instructions confuse young players.",
];
