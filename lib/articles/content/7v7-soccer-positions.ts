import type { Article } from "../types";
import { SOURCES } from "../sources";
import cover from "@/public/photos/articles/positions-7v7.webp";

export const positions7v7: Article = {
  slug: "7v7-soccer-positions-formations",
  title: "7v7 soccer positions and formations, explained for new coaches",
  seoTitle: "7v7 Soccer Positions & Formations: 2-3-1 vs 3-2-1",
  description:
    "7v7 soccer positions explained for U9 and U10 coaches: what each position does, the 2-3-1 and 3-2-1 formations U.S. Soccer recommends, and how to rotate players.",
  eyebrow: "Positions · U9 and U10",
  publishOn: "2026-11-27",
  ages: ["u10"],
  cover: {
    src: cover,
    share: "/photos/articles/positions-7v7-share.jpg",
    alt: "Two U10 players, one in red and one in white, chasing the ball in a 7v7 game",
    credit: "Debra Brewster",
    creditUrl: "https://unsplash.com/photos/xDXdZ9wsU3s",
    focus: "50% 55%",
  },
  answer:
    "A 7v7 team has a goalkeeper and six field players, usually set up as a **2-3-1** (two defenders, three midfielders, one forward) or a **3-2-1**. Those are the two shapes U.S. Soccer recommends for U9 and U10. Pick one, explain each job in one sentence, and rotate kids through every position over the season.",
  body: [
    { type: "h2", text: "The positions in 7v7" },
    {
      type: "p",
      text: "Formations are written from the back to the front, not counting the goalkeeper. So a 2-3-1 is two defenders, three midfielders and one forward. (U.S. Soccer writes it as 1-2-3-1, with the keeper as the first 1.) Here's what each player does.",
    },
    {
      type: "table",
      caption: "7v7 positions and their jobs",
      head: ["Position", "Where they play", "Their job in one sentence"],
      rows: [
        ["Goalkeeper (GK)", "In and around the goal", "Stop shots, then start the attack with a roll, throw or pass."],
        ["Defenders (LB, CB, RB)", "Between the ball and your goal", "Stop the other team getting a shot, then pass to a midfielder."],
        ["Midfielders (LM, CM, RM)", "The middle of the field", "Help defend, then get forward and help attack."],
        ["Forward (ST)", "Nearest the other team's goal", "Stay high, get open for passes and shoot."],
      ],
    },

    { type: "h2", text: "2-3-1: the most common 7v7 formation" },
    {
      type: "pitch",
      format: "7v7",
      formation: "2-3-1",
      labels: [["LB", "RB"], ["LM", "CM", "RM"], ["ST"]],
      caption: "2-3-1: two defenders, three midfielders and a forward, with the goalkeeper in orange. Your team attacks up the page.",
    },
    {
      type: "p",
      text: "The 2-3-1 is balanced. Three midfielders across the field give the player on the ball someone to pass to on both sides, and the triangles between defenders, midfielders and the forward are what passing at this age is built on. The left and right midfielders also act as wingers, so the team stays wide.",
    },
    {
      type: "p",
      text: "The weak spot: with two defenders, the back can get stretched if the midfielders forget to help. Teach your midfielders one habit: when we lose the ball, the nearest midfielder runs back towards our goal.",
    },

    { type: "h2", text: "3-2-1: safer at the back" },
    {
      type: "pitch",
      format: "7v7",
      formation: "3-2-1",
      labels: [["LB", "CB", "RB"], ["LM", "RM"], ["ST"]],
      caption: "3-2-1: three defenders, two midfielders and a forward.",
    },
    {
      type: "p",
      text: "A third defender makes it harder for the other team to score, which helps a newer team or one playing against fast forwards. It also suits the build-out line: three defenders spread across the top of the penalty area give your keeper three short passing options.",
    },
    {
      type: "p",
      text: "The cost is fewer players going forward. Your two midfielders have a lot of running to do, and the forward can end up alone. Ask one defender (usually the center back) to step into midfield when your team has the ball.",
    },

    { type: "h2", text: "Which one should you pick?" },
    {
      type: "table",
      head: ["", "2-3-1", "3-2-1"],
      rows: [
        ["Best for", "Teams that like to pass and attack", "Newer teams, or when you're conceding a lot"],
        ["Strength", "Width and passing options", "Hard to score against, easy build-out"],
        ["Watch out for", "Only two defenders when you lose the ball", "Forward left alone, tired midfielders"],
        ["Coaching cue", "\"Midfielders, help both ways!\"", "\"Center back, step up when we have it!\""],
      ],
    },
    {
      type: "p",
      text: "Honestly, the formation matters far less than the habits. Pick one, stick with it for a few games so the kids learn it, and change it only if something keeps going wrong.",
    },

    { type: "h2", text: "How to explain positions to 9-year-olds" },
    {
      type: "p",
      text: "Keep it to one sentence per position and show them on the field with cones, not on a whiteboard. Walk each player to their spot at the start of practice and play a few minutes with you calling \"Home!\" so everyone runs back to their place.",
    },
    {
      type: "callout",
      tone: "say",
      text: "\"Your position is your home base. When the ball comes near you, go and help. When it goes away, come back home.\"",
    },
    {
      type: "p",
      text: "Expect some bunching for the first few games. Positions at U9 and U10 are a home base, not a cage. A defender who dribbles up the field when there's space should get a high five, not a telling-off.",
    },

    { type: "h2", text: "Rotate positions over the season" },
    {
      type: "p",
      text: "At this age, every player should try every position, including goalkeeper. Kids who only defend never learn to attack, and kids who only attack never learn to defend. It also keeps things fair: forwards get the goals and the praise, and every child deserves a turn at that.",
    },
    {
      type: "list",
      items: [
        "Give each player a position for a half, then switch at halftime.",
        "Keep track over the season so nobody spends every game at left back.",
        "Rotate the goalkeeper each half. Some kids will love it, and you'll find out who.",
      ],
    },

    { type: "h2", text: "Where should you put your strongest players?" },
    {
      type: "p",
      text: "It's tempting to put your fastest player up front and hide the least confident ones in defense. Try not to. Strong players learn the most in the middle of the field, where they have to pass, defend and decide. Less confident players need touches on the ball to get better, and defenders in a team that's winning hardly touch it.",
    },
    {
      type: "p",
      text: "A good rule: over a season, every player should have a turn in each line. In any single game, spread your strongest players out (one in defense, one in midfield, one up front) so every part of the team has someone to lean on.",
    },

    { type: "h2", text: "A simple lineup plan" },
    {
      type: "steps",
      items: [
        { label: "1", title: "Pick your shape", text: "2-3-1 or 3-2-1. Write the positions in that shape on a piece of paper or your phone." },
        { label: "2", title: "Fill in the first half", text: "Spread your strongest players across the three lines and pick a goalkeeper." },
        { label: "3", title: "Plan the second half", text: "Move every player to a different line, and give a different child the gloves." },
        { label: "4", title: "Plan the subs", text: "With 10 to 12 players, two to five sit at a time. Sub every 5 to 10 minutes so everyone plays at least half." },
      ],
    },
    {
      type: "p",
      text: "Step 4 is where most coaches lose track. The [playing time planner](/playing-time) does it for you and prints a sub card for the sideline. For the rules your team plays under, read [7v7 soccer rules for U9 and U10](/guides/7v7-soccer-rules).",
    },
  ],
  faqs: [
    {
      q: "What is the best formation for 7v7 soccer?",
      a: "U.S. Soccer recommends a 2-3-1 or a 3-2-1 (written 1-2-3-1 and 1-3-2-1 when you count the goalkeeper). The 2-3-1 is the most common because it gives width and passing options. The 3-2-1 is safer at the back.",
    },
    {
      q: "What are the positions in 7v7 soccer?",
      a: "A goalkeeper plus six field players: two or three defenders, two or three midfielders and one forward, depending on the formation.",
    },
    {
      q: "Should U10 players have fixed positions?",
      a: "No. Give each player a position for a half as a home base, then rotate them across defense, midfield, forward and goalkeeper over the season.",
    },
    {
      q: "How many defenders are in a 7v7 formation?",
      a: "Two in a 2-3-1 and three in a 3-2-1. With two defenders, teach the nearest midfielder to run back and help when your team loses the ball.",
    },
    {
      q: "What does 2-3-1 mean in soccer?",
      a: "It counts the field players from back to front: two defenders, three midfielders and one forward. The goalkeeper isn't included in the numbers.",
    },
  ],
  cta: {
    title: "Turn your lineup into a sub card.",
    body: "Enter your players and pick 7v7. The playing time planner rotates field players and goalkeepers fairly, then prints who comes on and off at every sub. Names stay on your phone.",
    href: "/playing-time",
    label: "Make a sub card",
  },
  related: ["7v7-soccer-rules", "9v9-soccer-positions-formations", "soccer-positions-for-kids", "how-to-coach-u10-soccer"],
  sources: [SOURCES.faq, SOURCES.s7v7],
};
