import type { Article } from "../types";
import { SOURCES } from "../sources";
import cover from "@/public/photos/articles/playing-time.webp";

export const fairPlayingTime: Article = {
  slug: "fair-playing-time-youth-soccer",
  title: "How to give every kid fair playing time",
  seoTitle: "Fair Playing Time in Youth Soccer: Rules, Math and a Sub Plan",
  description:
    "How to give equal playing time in youth soccer: the 50% guideline, the simple math for 4v4, 7v7 and 9v9, a sub pattern that works, and how to rotate goalkeepers.",
  eyebrow: "Game day · All ages",
  publishOn: "2026-12-08",
  ages: ["u6", "u8", "u10", "u12"],
  cover: {
    src: cover,
    share: "/photos/articles/playing-time-share.jpg",
    alt: "Young players in team kits waiting together at the side of the field",
    credit: "Leonardo Evereste",
    creditUrl: "https://unsplash.com/photos/ziFkiR3toik",
    focus: "50% 38%",
  },
  answer:
    "U.S. Soccer recommends that every player plays at least half of every game, and in recreational soccer most coaches aim for equal minutes. To do it: multiply the players on the field by the game length, divide by your roster to get each child's minutes, sub at set times (every 5 minutes at 4v4 and 7v7, every 10 at 9v9) and keep track on a sub card.",
  body: [
    { type: "h2", text: "What counts as fair?" },
    {
      type: "p",
      text: "There are two common standards, and it helps to know which one your league expects:",
    },
    {
      type: "list",
      items: [
        "**A minimum:** every child plays at least half of every game. This is U.S. Soccer's recommendation for 7v7 and 9v9, and for 4v4 it says everyone should play at least half the time. Many leagues write it into their rules. AYSO, for example, has played this way for decades under its \"Everyone Plays\" philosophy.",
        "**Equal minutes:** every child plays about the same amount. This is the norm in most recreational leagues, and the fairest thing to aim for even when it isn't required.",
      ],
    },
    {
      type: "p",
      text: "Whichever you use, think in seasons as well as games. If a child gets a bit less on Saturday because they arrived late, give them a bit more next week.",
    },

    { type: "h2", text: "The math in one table" },
    {
      type: "p",
      text: "Each game has a fixed number of \"field minutes\": players on the field multiplied by the game length. Divide that by your roster and you know how long each child can play.",
    },
    {
      type: "table",
      caption: "Minutes each child can play with equal time",
      head: ["Format", "Game length", "Field minutes", "Smaller roster", "Bigger roster"],
      rows: [
        ["4v4 (U6–U8)", "4 × 10 = 40 min", "4 × 40 = 160", "6 kids: about 27 min each", "8 kids: 20 min each (half)"],
        ["7v7 (U9–U10)", "2 × 25 = 50 min", "7 × 50 = 350", "10 kids: 35 min each", "12 kids: about 29 min each"],
        ["9v9 (U11–U12)", "2 × 30 = 60 min", "9 × 60 = 540", "12 kids: 45 min each", "16 kids: about 34 min each"],
      ],
      note: "Game lengths are U.S. Soccer's standards. If your league plays shorter games, use its numbers. The goalkeeper counts as a player on the field.",
    },

    { type: "h2", text: "A sub pattern that works" },
    {
      type: "steps",
      items: [
        { label: "1", title: "Pick your sub times", text: "Every 5 minutes at 4v4 and 7v7, or every 10 at 9v9. Fixed times are easier to keep track of than \"whenever it feels right\"." },
        { label: "2", title: "Work out who sits each time", text: "At each sub, the players who've played the most come off, and the ones who've played the least go on." },
        { label: "3", title: "Rotate who starts", text: "Starting matters to kids. Keep a list and give everyone a turn." },
        { label: "4", title: "Plan the goalkeeper", text: "A goalkeeper usually plays a full half (or quarter). Build that into the plan instead of treating it as extra." },
        { label: "5", title: "Write it down", text: "A sub card on a clipboard or your phone means you're not doing math while a parent asks you a question." },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      text: "Sub players in pairs or threes, not one at a time. Fewer stoppages, fewer chances to lose track, and nobody walks off alone.",
    },

    { type: "h2", text: "Goalkeepers and fair time" },
    {
      type: "p",
      text: "Time in goal counts as playing time. At 7v7 and 9v9, rotate the keeper each half (or each quarter if your league plays quarters) so every child tries it during the season. Some kids will love it. Never use goal as the place to put the child you think is weakest, and never as a punishment. The keeper touches the ball in every key moment of the game.",
    },

    { type: "h2", text: "When things change mid-game" },
    {
      type: "list",
      items: [
        "**Someone arrives late:** slot them into the next sub and let them catch up over the rest of the game.",
        "**Someone gets hurt or needs a break:** sub them off, and give the minutes back next game. A child with a possible head injury doesn't return until a health professional clears them.",
        "**Someone doesn't want to go on:** let them watch for one sub, then try again. Forcing it rarely helps.",
        "**Numbers drop:** at 7v7 you need at least five players to play, at 9v9 at least six. Below that, the game can't start or continue.",
      ],
    },

    { type: "h2", text: "Tell parents your plan" },
    {
      type: "p",
      text: "Most playing-time arguments come from parents not knowing the plan. Tell them at the start of the season, in your welcome email or at the first practice.",
    },
    {
      type: "callout",
      tone: "say",
      text: "\"Everyone plays about the same amount, everyone gets a turn starting, and everyone tries different positions, including goalkeeper. If your child misses time for any reason, I'll make it up the next week.\"",
    },
    {
      type: "p",
      text: "Then keep your sub cards. If a parent asks, you can show them exactly how many minutes their child played.",
    },

    { type: "h2", text: "Make the bench a good place to be" },
    {
      type: "list",
      items: [
        "Have subs sit or stand near you, not with their parents.",
        "Give them one thing to watch: \"Tell me when their goalkeeper rolls it out.\"",
        "Tell them when they're going back on, so they're ready.",
        "Celebrate goals with the bench too. They're part of the team.",
      ],
    },
    {
      type: "callout",
      tone: "league",
      text: "Check your league's playing time rule and whether it limits when you can sub. U.S. Soccer allows unlimited subs at any stoppage in 7v7 and 9v9 and at any time in 4v4, but some leagues only allow subs at certain times, like quarter breaks.",
    },
  ],
  faqs: [
    {
      q: "What is the playing time rule in youth soccer?",
      a: "U.S. Soccer recommends that every player plays at least half of every game, and many leagues make that a rule. Most recreational leagues go further and expect roughly equal minutes for everyone.",
    },
    {
      q: "How often should you sub in youth soccer?",
      a: "Every 5 minutes works well for 4v4 and 7v7, and every 10 minutes for 9v9. Fixed sub times make it easier to keep minutes even.",
    },
    {
      q: "How do I work out equal playing time?",
      a: "Multiply the players on the field by the game length, then divide by your roster. For example, 7v7 with two 25-minute halves is 350 field minutes, so 10 players get 35 minutes each.",
    },
    {
      q: "Does goalkeeper time count as playing time?",
      a: "Yes. Time in goal is time on the field. Rotate the goalkeeper so every child gets a turn during the season.",
    },
    {
      q: "Is there a free substitution planner for youth soccer?",
      a: "Yes. Floodlight's playing time planner is free: enter your players and game format, and it builds a fair rotation with goalkeeper turns and a printable sub card. Names stay on your device.",
    },
  ],
  cta: {
    title: "Let the planner do the math.",
    body: "Enter your players, players on the field and game length. You get a fair rotation with minutes for every child, goalkeeper turns and a sub card to print. Free, and names never leave your phone.",
    href: "/playing-time",
    label: "Open the playing time planner",
  },
  related: ["7v7-soccer-rules", "9v9-soccer-rules", "4v4-soccer-rules", "soccer-coach-welcome-letter-to-parents"],
  sources: [SOURCES.s4v4, SOURCES.s7v7, SOURCES.s9v9],
};
