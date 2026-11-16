import type { Article } from "../types";
import { SOURCES } from "../sources";
import cover from "@/public/photos/articles/rules-9v9.webp";

export const rules9v9: Article = {
  slug: "9v9-soccer-rules",
  title: "9v9 soccer rules for U11 and U12",
  seoTitle: "9v9 Soccer Rules for U11 and U12: Offside, Heading, Punts",
  description:
    "9v9 soccer rules for U11 and U12 in plain English: field and goal size, 30-minute halves, full offside, heading at U11 vs U12, goalkeeper punts and subs.",
  eyebrow: "Game rules · U11 and U12",
  publishOn: "2026-11-20",
  ages: ["u12"],
  cover: {
    src: cover,
    share: "/photos/articles/rules-9v9-share.jpg",
    alt: "Two U12 girls' teams chasing the ball during a 9v9 game",
    credit: "Lars Bo Nielsen",
    creditUrl: "https://unsplash.com/photos/zXn5qinCDKg",
    focus: "50% 50%",
  },
  answer:
    "U11 and U12 teams play 9v9: eight field players and a goalkeeper on each side, two 30-minute halves, a size 4 ball, on a field 70 to 80 yards long. Compared with 7v7, the build-out line goes away, offside is called from the halfway line, keepers can punt, and heading is allowed in U12 games (but still not at U11).",
  facts: [
    { label: "Players", value: "9 a side, incl. keeper" },
    { label: "Game", value: "2 × 30 minutes" },
    { label: "Ball", value: "Size 4" },
    { label: "Field", value: "70–80 × 45–55 yards" },
    { label: "Goals", value: "Up to 7 × 21 ft" },
    { label: "Heading", value: "U11 no, U12 yes" },
  ],
  body: [
    { type: "h2", text: "9v9 rules at a glance" },
    {
      type: "p",
      text: "9v9 is the last step before the full 11v11 game at U13. Most of the Laws of the Game now apply as written. Here's what's different from the 7v7 game your players knew at U9 and U10.",
    },
    {
      type: "table",
      caption: "9v9 compared with 7v7",
      head: ["Rule", "9v9 (U11 and U12)", "7v7 (U9 and U10)"],
      rows: [
        ["Players on the field", "9: eight field players and a goalkeeper", "7: six field players and a goalkeeper"],
        ["Game length", "Two 30-minute halves, 10-minute halftime, no added time", "Two 25-minute halves"],
        ["Ball", "Size 4", "Size 4"],
        ["Field", "70–80 yards long, 45–55 yards wide", "55–65 yards long, 35–45 yards wide"],
        ["Goals", "No bigger than 7 × 21 feet (6.5 × 18.5 recommended)", "No bigger than 6.5 × 18.5 feet"],
        ["Build-out line", "Not required", "Required"],
        ["Offside", "Yes, anywhere in the other team's half", "Only past the build-out line"],
        ["Goalkeeper punts", "Allowed", "Not allowed"],
        ["Heading", "Not allowed at U11. Allowed at U12", "Not allowed"],
        ["Subs", "Unlimited, at any stoppage", "Unlimited, at any stoppage"],
        ["Fewest players to play", "6", "5"],
        ["Roster size", "No more than 16 recommended", "No more than 12 recommended"],
      ],
      note: "From U.S. Soccer's small-sided standards, which its member leagues (US Youth Soccer, AYSO, US Club Soccer and others) follow.",
    },

    { type: "h2", text: "Is U11 9v9?" },
    {
      type: "p",
      text: "Yes. U.S. Soccer's standard is 9v9 for both U11 and U12, and leagues can use smaller games but not bigger ones. Some clubs mix U11 and U12 players on one team, which U.S. Soccer suggests as an option. At U13, players move up to 11v11 on a full-size field.",
    },
    {
      type: "p",
      text: "Age groups go by birth year. A U11 player is 10 or turning 11 in the year the season ends. So a U11/U12 team is usually a mix of 10- and 11-year-olds, which matters for one rule in particular: heading.",
    },

    { type: "h2", text: "Heading: the U11 and U12 difference" },
    {
      type: "list",
      items: [
        "**U11 games:** no heading. If a player heads the ball, on purpose or by accident, the referee gives the other team an indirect free kick from that spot.",
        "**U12 games:** heading is allowed.",
        "**U12 practice:** U.S. Soccer limits heading practice with a real ball to 30 minutes a week and 15 to 20 headers per player per week. Foam or balloon balls are recommended for learning the technique.",
        "**An 11-year-old playing up in U12:** coaches and parents should teach them not to head the ball, but if they do, play goes on.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      text: "You don't need to teach heading to win at 9v9. Most U12 coaches spend their time on passing, receiving and defending together, and keep heading to a few minutes of technique with a soft ball.",
    },

    { type: "h2", text: "Offside in 9v9" },
    {
      type: "p",
      text: "In 9v9 the full offside rule applies, just like the adult game. A player can be offside anywhere in the other team's half, not just near the goal. They can't be offside in their own half, from a throw-in, goal kick or corner kick, or when they're level with the second-to-last defender.",
    },
    {
      type: "p",
      text: "This is the biggest change for forwards. In 7v7 they could wait between the build-out line and halfway without any risk. Now they need to stay level with the last defender and time their run for when the pass is played.",
    },
    {
      type: "callout",
      tone: "say",
      text: "\"Stay level with their last defender until the ball's coming, then go.\" Practice it with a two-player passing pattern: one passes, the other runs. That beats any lecture.",
    },

    { type: "h2", text: "Goalkeepers, goal kicks and punts" },
    {
      type: "p",
      text: "U.S. Soccer doesn't require a build-out line in 9v9. That means the other team doesn't have to back off when your keeper has the ball, and they can press your goal kicks (they still have to stay outside the penalty area until the kick is taken).",
    },
    {
      type: "p",
      text: "Goalkeepers can punt and drop-kick the ball again. U.S. Soccer still encourages keepers to pass or roll the ball out whenever they can, and so should you. A keeper who booms every ball up the field gives it straight back to the other team most of the time.",
    },
    {
      type: "callout",
      tone: "league",
      text: "Some leagues keep a build-out line at U11 or use it for both 9v9 ages, and a few keep the no-punting rule with it. Check your league's rules before your first game, because it changes how you set up for goal kicks.",
    },

    { type: "h2", text: "Subs and playing time" },
    {
      type: "p",
      text: "Subs are unlimited and can happen at any stoppage. With nine on the field and rosters of up to 16, sitting out happens more than it did at 7v7, so plan it. U.S. Soccer recommends every player plays at least half of every game. Many coaches sub every 10 minutes, which lines up with throw-ins and goal kicks.",
    },
    {
      type: "p",
      text: "The [playing time planner](/playing-time) has a 9v9 setting that splits two 30-minute halves fairly and rotates your goalkeeper too.",
    },

    { type: "h2", text: "What 9v9 changes about your coaching" },
    {
      type: "list",
      items: [
        "**Width matters.** A 50-yard-wide field rewards teams that spread out and switch the ball from one side to the other.",
        "**Forwards learn to time runs** because of the full offside rule.",
        "**Defenders learn to step up together.** A back line that moves as one catches forwards offside.",
        "**Keepers become the first attacker.** Teach them to look for a short pass before they think about kicking it long.",
      ],
    },
    {
      type: "p",
      text: "For where to put everyone, read [9v9 positions and formations](/guides/9v9-soccer-positions-formations). For practices that fit this age, see the [U12 coaching guide](/guides/how-to-coach-u12-soccer).",
    },
  ],
  faqs: [
    {
      q: "Is U11 soccer 9v9?",
      a: "Yes. U.S. Soccer's standard is 9v9 for U11 and U12: eight field players and a goalkeeper on each side. Players move up to 11v11 at U13.",
    },
    {
      q: "Does 9v9 soccer have offside?",
      a: "Yes. The full offside rule applies in 9v9, from the halfway line, just like the adult game. There's no build-out line limiting where it can be called.",
    },
    {
      q: "How long is a 9v9 soccer game?",
      a: "U.S. Soccer's standard is two 30-minute halves with a 10-minute halftime and no added time. Some leagues shorten this, so check your schedule.",
    },
    {
      q: "Can goalkeepers punt in 9v9?",
      a: "Yes. Punts and drop kicks are allowed in 9v9, although U.S. Soccer encourages keepers to pass or roll the ball out when they can. A few leagues keep the 7v7 no-punting rule, so check yours.",
    },
    {
      q: "Can U11 and U12 players head the ball?",
      a: "Not at U11: a header gives the other team an indirect free kick. At U12, heading is allowed in games, and heading practice is limited to 30 minutes and 15 to 20 headers per player per week.",
    },
  ],
  cta: {
    title: "Build a practice for your 9v9 team.",
    body: "Pick U12, how many kids you have and one thing to work on, like passing. You get a timed 75-minute practice with field diagrams and the words to say. Free, no account.",
    href: "/practice-plan?age=u12&length=75&focus=passing",
    label: "Build a U12 practice",
  },
  related: ["7v7-soccer-rules", "9v9-soccer-positions-formations", "fair-playing-time-youth-soccer", "how-to-coach-u12-soccer"],
  sources: [SOURCES.formats, SOURCES.s9v9, SOURCES.faq, SOURCES.matrix],
};
