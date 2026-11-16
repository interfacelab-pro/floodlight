import type { Article } from "../types";
import { SOURCES } from "../sources";
import cover from "@/public/photos/articles/positions-9v9.webp";

export const positions9v9: Article = {
  slug: "9v9-soccer-positions-formations",
  title: "9v9 soccer positions and formations (with a lineup plan)",
  seoTitle: "9v9 Soccer Positions & Formations: 3-2-3 vs 3-3-2",
  description:
    "9v9 soccer positions and roles for U11 and U12 coaches: the 3-2-3 and 3-3-2 formations U.S. Soccer recommends, what each player does, and a simple lineup plan.",
  eyebrow: "Positions · U11 and U12",
  publishOn: "2026-12-01",
  ages: ["u12"],
  cover: {
    src: cover,
    share: "/photos/articles/positions-9v9-share.jpg",
    alt: "U12 players in blue and white competing for the ball on an artificial turf field",
    credit: "Felipe Oliveira",
    creditUrl: "https://unsplash.com/photos/q0eK9nT0GTo",
    focus: "55% 55%",
  },
  answer:
    "A 9v9 team has a goalkeeper and eight field players. U.S. Soccer recommends two shapes for U11 and U12: a **3-2-3** (three defenders, two central midfielders, two wingers and a striker) or a **3-3-2** (three defenders, three midfielders, two forwards). Both keep three at the back. Pick one, give every player a clear job, and rotate positions across the season.",
  body: [
    { type: "h2", text: "The positions in 9v9" },
    {
      type: "p",
      text: "At 9v9 the field is wide enough (45 to 55 yards) that positions start to mean something. Kids can hold their spot, see the game, and play real roles. Formations are written from the back, not counting the goalkeeper.",
    },
    {
      type: "table",
      caption: "9v9 positions and what they do",
      head: ["Position", "Where they play", "Their job"],
      rows: [
        ["Goalkeeper (GK)", "In and around the goal", "Stop shots and start attacks with short passes. Can punt in 9v9, but passing usually works better."],
        ["Center back (CB)", "Middle of the back three", "Organize the defense, win the ball, play it forward simply."],
        ["Outside backs (LB, RB)", "Wide in defense", "Stop wingers, then push up the side when your team has the ball."],
        ["Central midfielders (CM)", "The middle", "Get on the ball, keep it moving, help defend. The engine of the team."],
        ["Wingers (LW, RW)", "Wide, high up", "Keep the field wide, beat defenders 1v1, cross or cut inside."],
        ["Striker (ST)", "Nearest the other goal", "Stay level with the last defender, hold the ball up, score."],
      ],
    },

    { type: "h2", text: "3-2-3: wide and attacking" },
    {
      type: "pitch",
      format: "9v9",
      formation: "3-2-3",
      labels: [["LB", "CB", "RB"], ["CM", "CM"], ["LW", "ST", "RW"]],
      caption: "3-2-3: three defenders, two central midfielders, and three forwards (two wingers and a striker).",
    },
    {
      type: "p",
      text: "The 3-2-3 puts three players up front, so your team stays wide and has lots of players near the other goal. It teaches wingers to take players on and defenders to start attacks. It's the closest shape to the 4-3-3 many teams use at 11v11.",
    },
    {
      type: "p",
      text: "The risk is the middle. Two central midfielders cover a lot of ground, and if your wingers don't help defend, the other team can run through. Pick two midfielders who like to run, and teach your wingers to sprint back to the halfway line when you lose the ball.",
    },

    { type: "h2", text: "3-3-2: solid through the middle" },
    {
      type: "pitch",
      format: "9v9",
      formation: "3-3-2",
      labels: [["LB", "CB", "RB"], ["LM", "CM", "RM"], ["ST", "ST"]],
      caption: "3-3-2: three defenders, three midfielders and two strikers.",
    },
    {
      type: "p",
      text: "The 3-3-2 adds a midfielder, which makes your team harder to play through and gives the player on the ball more passing options. Two strikers can work together: one checks short for the ball while the other runs behind.",
    },
    {
      type: "p",
      text: "The cost is width. With no wingers, your wide midfielders have to run up and down the whole side. If your team keeps getting stuck in the middle, ask them to stay wider when you have the ball.",
    },

    { type: "h2", text: "3-2-3 or 3-3-2?" },
    {
      type: "table",
      head: ["", "3-2-3", "3-3-2"],
      rows: [
        ["Best for", "Teams with quick wide players", "Teams that like to keep the ball"],
        ["Strength", "Width, lots of players attacking", "Control of the middle, passing options"],
        ["Watch out for", "Space between midfield and defense", "Getting narrow, tired wide midfielders"],
        ["Coaching cue", "\"Wingers, back to halfway when we lose it!\"", "\"Wide players, stay wide when we have it!\""],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      text: "Both shapes keep three defenders, which is no accident: with no build-out line in 9v9, the other team can press your goal kicks, so you want three players spread across the back for the keeper to pass to.",
    },

    { type: "h2", text: "Where should you put your strong players?" },
    {
      type: "p",
      text: "If you have one player who can do a bit of everything, the center back or central midfield spot is where they'll touch the ball most and learn the most. Avoid always putting your fastest player up front: speed wins games at U11, but skill and decisions win them at U14.",
    },
    {
      type: "p",
      text: "In any single game, spread your strongest players through the team so every line has someone to lean on. Over a season, rotate everyone through defense, midfield and attack. U.S. Soccer recommends every player plays at least half of every game, and nobody should spend the whole season on the bench end of the lineup.",
    },

    { type: "h2", text: "A simple 9v9 lineup plan" },
    {
      type: "steps",
      items: [
        { label: "1", title: "Pick your shape", text: "3-2-3 or 3-3-2. Stick with it for three or four games before you judge it." },
        { label: "2", title: "Fill the spine first", text: "Goalkeeper, center back, a central midfielder and the striker. That line through the middle of the field holds the team together." },
        { label: "3", title: "Fill the wide spots", text: "Outside backs and wingers (or wide midfielders). Players who like to run go here." },
        { label: "4", title: "Plan the second half", text: "Move several players to a new line and give a different player the goalkeeper gloves." },
        { label: "5", title: "Plan the subs", text: "With up to 16 players, subbing every 10 minutes keeps it fair and lines up with throw-ins and goal kicks." },
      ],
    },
    {
      type: "p",
      text: "For step 5, the [playing time planner](/playing-time) has a 9v9 setting that rotates field players and goalkeepers fairly and prints a sub card. If you're new to this age, start with [9v9 soccer rules](/guides/9v9-soccer-rules).",
    },
  ],
  faqs: [
    {
      q: "What is the best formation for 9v9 soccer?",
      a: "U.S. Soccer recommends a 3-2-3 or a 3-3-2 for U11 and U12 (written 1-3-2-3 and 1-3-3-2 with the goalkeeper). The 3-2-3 is wider and more attacking; the 3-3-2 is stronger in midfield.",
    },
    {
      q: "What are the positions in 9v9 soccer?",
      a: "A goalkeeper, three defenders (a center back and two outside backs), two or three midfielders, and two or three forwards, depending on the formation.",
    },
    {
      q: "How many defenders should a 9v9 team have?",
      a: "Three is standard. Both recommended formations use three defenders, which gives the goalkeeper passing options when the other team presses goal kicks.",
    },
    {
      q: "Where should I put my best player in 9v9?",
      a: "Center back or central midfield, where they touch the ball most. Spread strong players across the team, and rotate everyone through different positions over the season.",
    },
    {
      q: "Should U12 players play the same position every game?",
      a: "Not every game. Giving players a main position helps them learn it, but they should also play other lines during the season so they develop every part of their game.",
    },
  ],
  cta: {
    title: "Rotate your 9v9 lineup fairly.",
    body: "Type in your roster and choose 9v9. The playing time planner splits two 30-minute halves so every player gets fair minutes, rotates the goalkeeper and prints a sub card.",
    href: "/playing-time",
    label: "Plan your lineup",
  },
  related: ["9v9-soccer-rules", "7v7-soccer-positions-formations", "fair-playing-time-youth-soccer", "how-to-coach-u12-soccer"],
  sources: [SOURCES.faq, SOURCES.s9v9],
};
