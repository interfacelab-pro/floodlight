import type { Article } from "../types";
import { SOURCES } from "../sources";
import cover from "@/public/photos/articles/build-out-line.webp";

export const buildOutLine: Article = {
  slug: "build-out-line-explained",
  title: "The build-out line, explained in one picture",
  seoTitle: "Build-Out Line in Youth Soccer: Rules Explained (U9–U10)",
  description:
    "What the build-out line is in 7v7 youth soccer, when the other team must retreat, why keepers can't punt, how it changes offside, and a practice to teach it.",
  eyebrow: "Game rules · U9 and U10",
  publishOn: "2026-12-15",
  ages: ["u10"],
  cover: {
    src: cover,
    share: "/photos/articles/build-out-line-share.jpg",
    alt: "A youth goalkeeper in front of the goal reaching for the ball as an opponent watches",
    credit: "Felipe Oliveira",
    creditUrl: "https://unsplash.com/photos/a9cAOWV3Uyw",
    focus: "38% 55%",
  },
  answer:
    "The build-out line is a line across a 7v7 field, halfway between the halfway line and each penalty area. When the goalkeeper has the ball, or there's a goal kick, the other team has to go back behind it, and the keeper must pass, throw or roll the ball out instead of punting. It also marks where offside can be called. It's used at U9 and U10 and isn't required at 9v9.",
  facts: [
    { label: "Used at", value: "U9 and U10 (7v7)" },
    { label: "Where", value: "Halfway between box and halfway line" },
    { label: "Keeper punts", value: "Not allowed" },
    { label: "Punt penalty", value: "Indirect free kick" },
    { label: "Offside", value: "Only past the line" },
    { label: "At 9v9", value: "Not required" },
  ],
  body: [
    { type: "h2", text: "The picture" },
    {
      type: "pitch",
      format: "7v7",
      buildOut: true,
      opponentsBehindLine: 6,
      caption: "Your keeper (orange) has the ball. The other team (navy) must wait behind the build-out line until the keeper passes, throws or rolls it out.",
    },
    {
      type: "p",
      text: "That's really all it is. The line gives your team a few seconds and some space to start an attack with a pass, instead of panicking and kicking the ball anywhere. U.S. Soccer has required it at U9 and U10 since 2017, so kids learn to play out from the back while the game is small and the stakes are low.",
    },

    { type: "h2", text: "Step by step" },
    {
      type: "steps",
      items: [
        { label: "1", title: "Your keeper gets the ball", text: "They catch it or pick it up during play, or the ball goes over your end line for a goal kick." },
        { label: "2", title: "The other team retreats", text: "Every opponent goes back behind the build-out line. On a goal kick, they wait there until the ball has left the penalty area." },
        { label: "3", title: "Your team spreads out", text: "Defenders go wide to the edges of the penalty area. A midfielder drops in to give a middle option." },
        { label: "4", title: "The keeper plays it out", text: "A pass, a throw or a roll. **No punts or drop kicks.** If they punt, the other team gets an indirect free kick from that spot (or on the goal area line, if it happened inside the goal area)." },
        { label: "5", title: "Play is live", text: "As soon as the ball is played, the other team can cross the line and try to win it back." },
      ],
    },
    {
      type: "p",
      text: "The keeper doesn't have to wait for everyone to retreat. They can restart quickly if they spot an open teammate, but then they accept wherever the opponents are standing. Referees start counting the keeper's six seconds only once all opponents are behind the line.",
    },

    { type: "h2", text: "How it changes offside" },
    {
      type: "pitch",
      format: "7v7",
      buildOut: true,
      offsideZones: true,
      caption: "When your team attacks up the page, offside can only be called past the build-out line in the other team's half.",
    },
    {
      type: "p",
      text: "In 7v7, the build-out line doubles as the offside line. A player can't be called offside between the halfway line and the build-out line. Past the build-out line, the normal offside rule applies. This gives forwards a safe area to wait in, which is one reason they need to relearn things at 9v9, where offside starts at the halfway line.",
    },

    { type: "h2", text: "Mistakes teams make" },
    {
      type: "list",
      items: [
        "**Defenders stand right next to the keeper.** They're too close to be any use. Send them wide, to the corners of the penalty area.",
        "**Everyone runs forward.** If nobody is near the keeper, there's no one to pass to. One midfielder should drop in.",
        "**The other team walks back slowly.** That wastes everyone's time, and U.S. Soccer reminds coaches it's their job to fix it. Teach your players to sprint behind the line, then press as soon as the ball is played.",
        "**The first pass goes across the goal.** Passing along your own goal line is risky. Teach kids to pass towards the sideline.",
        "**The coach panics after one mistake.** The other team will win the ball sometimes and score. That's part of learning. Keep at it.",
      ],
    },

    { type: "h2", text: "A practice to teach it" },
    {
      type: "p",
      text: "Run this in half of your field for 10 to 15 minutes. You need a goalkeeper, three or four players on the team building out, and two or three opponents.",
    },
    {
      type: "steps",
      items: [
        { label: "1", title: "Set up", text: "A goal with a keeper at one end. Mark the build-out line with three flat discs and the halfway line with two cones." },
        { label: "2", title: "Start", text: "The keeper has the ball. Opponents wait behind the build-out line. The building team spreads out." },
        { label: "3", title: "Score", text: "The building team scores by dribbling the ball over the halfway line under control. The opponents score by winning the ball and shooting at the goal." },
        { label: "4", title: "Rotate", text: "After every few goes, swap the teams and the keeper. Every player should try both sides." },
        { label: "5", title: "Make it harder", text: "Add a third opponent, or let one opponent stand on the build-out line instead of behind it." },
      ],
    },
    {
      type: "callout",
      tone: "say",
      text: "\"Defenders, go wide! Keeper, look for the open player, then roll it to their front foot.\"",
    },
    {
      type: "callout",
      tone: "league",
      text: "Some leagues keep the build-out line at U11, drop it for spring, or mark it with cones instead of paint. A few use it differently at tournaments. Check your league's rules before your first game.",
    },
    {
      type: "p",
      text: "For every other 7v7 rule, see [7v7 soccer rules for U9 and U10](/guides/7v7-soccer-rules). To set your team up for it, a 3-2-1 formation gives your keeper three passing options. More in [7v7 positions and formations](/guides/7v7-soccer-positions-formations).",
    },
  ],
  faqs: [
    {
      q: "What is the build-out line in soccer?",
      a: "A line across a 7v7 field, halfway between the halfway line and each penalty area. When the goalkeeper has the ball or there's a goal kick, the other team must retreat behind it so the keeper can pass the ball out.",
    },
    {
      q: "What age uses the build-out line?",
      a: "U9 and U10, who play 7v7. U.S. Soccer doesn't require it at 9v9 (U11 and U12), though some leagues still use it at U11.",
    },
    {
      q: "Can the goalkeeper punt with a build-out line?",
      a: "No. With the build-out line, the keeper must pass, throw or roll the ball. A punt or drop kick gives the other team an indirect free kick.",
    },
    {
      q: "When can the other team cross the build-out line?",
      a: "Once the goalkeeper has put the ball into play. On a goal kick, they can cross once the ball has left the penalty area.",
    },
    {
      q: "Does the build-out line affect offside?",
      a: "Yes. In 7v7, players can't be called offside between the halfway line and the build-out line. Offside only applies between the build-out line and the goal line.",
    },
  ],
  cta: {
    title: "Build a practice around playing out from the back.",
    body: "Pick U10 and \"Passing\". The builder gives you a timed practice with passing games, field pictures and the words to say. Add the build-out game above as one of the activities.",
    href: "/practice-plan?age=u10&length=75&focus=passing",
    label: "Build a U10 practice",
  },
  related: ["7v7-soccer-rules", "7v7-soccer-positions-formations", "9v9-soccer-rules", "how-to-coach-u10-soccer"],
  sources: [SOURCES.s7v7, SOURCES.faq, SOURCES.matrix],
};
