import type { Article } from "../types";
import { SOURCES } from "../sources";
import cover from "@/public/photos/articles/rules-7v7.webp";

export const rules7v7: Article = {
  slug: "7v7-soccer-rules",
  title: "7v7 soccer rules for U9 and U10: what's different",
  seoTitle: "7v7 Soccer Rules (U9–U10): Build-Out Line, Offside & More",
  description:
    "7v7 soccer rules for U9 and U10, explained for new coaches: field and goal size, game length, the build-out line, offside, heading, punting and subs.",
  eyebrow: "Game rules · U9 and U10",
  publishOn: "2026-11-17",
  ages: ["u10"],
  cover: {
    src: cover,
    share: "/photos/articles/rules-7v7-share.jpg",
    alt: "A U10 soccer game on a sunny field, with a referee in yellow following play",
    credit: "Alliance Football Club",
    creditUrl: "https://unsplash.com/photos/x1OSttM2ajo",
    focus: "50% 55%",
  },
  answer:
    "U9 and U10 teams play 7v7: six field players and a goalkeeper on each side, two 25-minute halves, a size 4 ball, on a field 55 to 65 yards long. Three rules are new: the **build-out line** (opponents back off when your keeper has the ball, and keepers can't punt), **offside** (only past the build-out line) and **no heading**.",
  facts: [
    { label: "Players", value: "7 a side, incl. keeper" },
    { label: "Game", value: "2 × 25 minutes" },
    { label: "Ball", value: "Size 4" },
    { label: "Field", value: "55–65 × 35–45 yards" },
    { label: "Goals", value: "Up to 6.5 × 18.5 ft" },
    { label: "Heading", value: "Not allowed" },
  ],
  body: [
    { type: "h2", text: "7v7 rules at a glance" },
    {
      type: "p",
      text: "If your players are coming up from 4v4, almost everything gets bigger: the field, the goals, the ball and the team. Here's the whole list side by side, so you can see what changes.",
    },
    {
      type: "table",
      caption: "7v7 compared with the 4v4 game they played at U8",
      head: ["Rule", "7v7 (U9 and U10)", "4v4 (U6 to U8)"],
      rows: [
        ["Players on the field", "7: six field players and a goalkeeper", "4, no goalkeeper"],
        ["Game length", "Two 25-minute halves, 10-minute halftime, no added time", "Four 10-minute quarters"],
        ["Ball", "Size 4", "Size 3"],
        ["Field", "55–65 yards long, 35–45 yards wide", "25–35 yards long, 15–25 yards wide"],
        ["Goals", "No bigger than 6.5 × 18.5 feet (6.5 × 12 recommended)", "No bigger than 4 × 6 feet"],
        ["Offside", "Yes, but only between the build-out line and the goal line", "No"],
        ["Build-out line", "Yes", "No"],
        ["Goalkeeper punts", "Not allowed", "No goalkeepers"],
        ["Heading", "Not allowed", "Not allowed"],
        ["Ball over the sideline", "Throw-in", "Throw-in, kick-in or dribble-in"],
        ["Subs", "Unlimited, at any stoppage", "Unlimited, at any time"],
        ["Referee", "Yes, a certified referee", "None. Coaches run the game"],
      ],
      note: "From U.S. Soccer's small-sided standards. A game can't start or continue with fewer than five players on a team.",
    },

    { type: "h2", text: "The build-out line, in plain words" },
    {
      type: "p",
      text: "Halfway between the halfway line and the top of each penalty area, you'll see a dashed line or a few flat discs. That's the build-out line. It's there for one reason: to give young teams a calm chance to pass the ball out from the back instead of kicking it as far as they can.",
    },
    {
      type: "list",
      items: [
        "When your goalkeeper has the ball in their hands, the other team has to go back behind the build-out line.",
        "Once they're behind it, the keeper can pass, throw or roll the ball out. **No punts or drop kicks.** A punt gives the other team an indirect free kick.",
        "As soon as the ball is in play, the other team can cross the line again and try to win it.",
        "On goal kicks, the other team also waits behind the line, and can only cross once the ball has left the penalty area.",
        "The keeper doesn't have to wait. They can restart quickly, but then they accept wherever the opponents happen to be.",
      ],
    },
    {
      type: "pitch",
      format: "7v7",
      buildOut: true,
      opponentsBehindLine: 6,
      caption: "When your keeper (orange) has the ball, the other team (navy) waits behind the build-out line until the ball is played out.",
    },
    {
      type: "callout",
      tone: "tip",
      text: "Practice this before game one. Put two players wide at the corners of the penalty area and have your keeper roll the ball to one of them. Kids who freeze the first time it happens in a game have usually never tried it in practice. Our [build-out line guide](/guides/build-out-line-explained) has a whole practice for it.",
    },

    { type: "h2", text: "Offside in 7v7" },
    {
      type: "p",
      text: "Offside starts at U9, but in a softer form. A player can only be called offside in the area between the build-out line and the goal they're attacking. Between the halfway line and the build-out line, there's no offside at all.",
    },
    {
      type: "p",
      text: "Inside that area, it's the normal rule. When a teammate passes the ball forward, a player is offside if they're nearer the goal than both the ball and the second-to-last defender (the keeper usually counts as the last one). Level is onside. Nobody can be offside straight from a throw-in, goal kick or corner kick, and it's only called when the player gets involved in play.",
    },
    {
      type: "callout",
      tone: "say",
      text: "\"When we pass to you near their goal, at least one of their players who isn't the keeper has to be level with you or closer to the goal.\" That's enough for nine-year-olds. Let the referee handle the rest.",
    },

    { type: "h2", text: "Heading and punting" },
    {
      type: "p",
      text: "Heading isn't allowed in 7v7 games, whether it's on purpose or by accident. If a player heads the ball, the referee stops play and gives the other team an indirect free kick from that spot. If it happens inside the goal area, the kick is taken from the goal area line instead. A goalkeeper who punts or drop-kicks the ball gets the same punishment.",
    },
    {
      type: "p",
      text: "So there are two things to teach before your first game: keepers roll or throw the ball out, and players let a high ball bounce instead of heading it.",
    },

    { type: "h2", text: "Subs and playing time" },
    {
      type: "p",
      text: "Subs are unlimited and can happen at any stoppage: throw-ins, goal kicks, after a goal and at halftime. Most coaches sub every 5 to 10 minutes. U.S. Soccer recommends that every player plays at least half of every game, and many recreational leagues make that a rule.",
    },
    {
      type: "p",
      text: "With 10 to 12 kids and seven on the field, fair minutes take some planning, especially once you rotate the goalkeeper too. The [playing time planner](/playing-time) does the math for you and prints a sub card for the sideline.",
    },

    { type: "h2", text: "What leagues often change" },
    {
      type: "p",
      text: "U.S. Soccer sets these standards for its member organizations, including US Youth Soccer, AYSO and US Club Soccer. Leagues follow them, but some details vary from place to place:",
    },
    {
      type: "list",
      items: [
        "**Game length.** Some recreational leagues play shorter halves, or quarters, to fit more games on a Saturday.",
        "**Goal size.** Many fields have smaller goals. Anything up to 6.5 × 18.5 feet fits the standard.",
        "**Scores and standings.** U.S. Soccer recommends not recording results at this age. Some leagues keep score anyway.",
        "**Minimum playing time.** Often written as a rule, such as every player plays at least half the game.",
      ],
    },
    {
      type: "callout",
      tone: "league",
      text: "Your league's handbook always wins. If anything here doesn't match it, follow your league, and ask your coach coordinator about anything the handbook doesn't cover.",
    },

    { type: "h2", text: "Before your first 7v7 game" },
    {
      type: "list",
      ordered: true,
      items: [
        "Pick a starting goalkeeper and plan to rotate. Every player should try it at least once this season.",
        "Practice a goal kick and a keeper roll-out with the other team behind the build-out line.",
        "Teach \"let it bounce\" instead of heading.",
        "Plan your subs so everyone plays at least half the game.",
        "Bring size 4 balls to practice, so the game ball isn't a surprise.",
      ],
    },
    {
      type: "p",
      text: "Want to know where to put everyone? Read [7v7 positions and formations](/guides/7v7-soccer-positions-formations), or the full [U10 coaching guide](/guides/how-to-coach-u10-soccer).",
    },
  ],
  faqs: [
    {
      q: "Does 7v7 soccer have offside?",
      a: "Yes. Offside starts at U9 with 7v7, but players can only be called offside between the build-out line and the goal line. There's no offside between the halfway line and the build-out line.",
    },
    {
      q: "How long is a 7v7 soccer game?",
      a: "U.S. Soccer's standard is two 25-minute halves with a 10-minute halftime and no added time. Some recreational leagues play shorter games, so check your league's schedule.",
    },
    {
      q: "Can the goalkeeper punt in 7v7?",
      a: "No. In 7v7 the goalkeeper must pass, throw or roll the ball out. A punt or drop kick gives the other team an indirect free kick from the spot.",
    },
    {
      q: "Is heading allowed in U10 soccer?",
      a: "No. Heading isn't allowed in 7v7 games. If a player heads the ball, on purpose or by accident, the other team gets an indirect free kick.",
    },
    {
      q: "How many players are on a 7v7 team?",
      a: "Seven on the field per side: six field players and a goalkeeper. U.S. Soccer recommends rosters of no more than 12, and a game can't start or continue with fewer than five players on a team.",
    },
  ],
  cta: {
    title: "Plan fair 7v7 minutes in two minutes.",
    body: "Type in your players and the playing time planner works out who's on, who's off and who's in goal for every part of the game, then prints a sub card for the sideline. Free, and names stay on your phone.",
    href: "/playing-time",
    label: "Plan playing time",
  },
  related: ["9v9-soccer-rules", "7v7-soccer-positions-formations", "build-out-line-explained", "how-to-coach-u10-soccer"],
  sources: [SOURCES.formats, SOURCES.s7v7, SOURCES.faq, SOURCES.matrix],
};
