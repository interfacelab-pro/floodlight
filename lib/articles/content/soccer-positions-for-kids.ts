import type { Article } from "../types";
import cover from "@/public/photos/articles/positions-kids.webp";

export const positionsForKids: Article = {
  slug: "soccer-positions-for-kids",
  title: "Soccer positions for kids: when to teach them (and when not to)",
  seoTitle: "Soccer Positions for Kids Explained: What to Teach at Each Age",
  description:
    "When should kids learn soccer positions? What to teach at U6, U8, U10 and U12, how to explain each position simply, and why rotating positions makes better players.",
  eyebrow: "Positions · All ages",
  publishOn: "2026-12-18",
  ages: ["u6", "u8", "u10", "u12"],
  cover: {
    src: cover,
    share: "/photos/articles/positions-kids-share.jpg",
    alt: "A line of young players holding hands across a soccer field before a game",
    credit: "Leonardo Evereste",
    creditUrl: "https://unsplash.com/photos/ANr8dPT3AdE",
    focus: "50% 55%",
  },
  answer:
    "Don't teach positions before about age 8. In 4v4 at U6 and U8, every child attacks and defends, and that's how they learn the game. Start simple positions at U9 with 7v7 (defenders, midfielders, a forward), add real roles at U11 and U12 with 9v9, and rotate every player through every position, including goalkeeper.",
  body: [
    { type: "h2", text: "Positions at each age" },
    {
      type: "table",
      head: ["Age and format", "Positions?", "What to teach instead"],
      rows: [
        ["U6 (4–5), 4v4", "No", "Dribbling, stopping the ball, scoring. Everyone goes everywhere."],
        ["U8 (6–7), 4v4", "Not really", "Attack when we have the ball, defend when they do. Maybe \"one player stays back\", rotated."],
        ["U10 (8–9), 7v7", "Yes, simple ones", "Defenders, midfielders, forward. Positions are a home base, not a cage."],
        ["U12 (10–11), 9v9", "Yes, with roles", "Center backs, outside backs, wingers, a striker. Team shape and moving together."],
      ],
    },

    { type: "h2", text: "Why not positions for little kids?" },
    {
      type: "p",
      text: "Put a five-year-old \"on defense\" and they'll stand on that spot and wait, sometimes all game. They'll touch the ball twice and go home bored. Young kids can't yet picture where teammates and space are, so a position is just a place to stand.",
    },
    {
      type: "p",
      text: "In 4v4, the game teaches what positions are for. When your team loses the ball, someone has to get back. When you win it, someone has to go forward. Let kids discover that by playing everywhere. Bunching up is part of the process, and it fades as they grow. Our guide to [kids bunching up](/guides/how-to-stop-kids-bunching-up-soccer) explains what's normal at each age.",
    },
    {
      type: "callout",
      tone: "tip",
      text: "If a U8 game keeps ending with lots of goals against you, try one rule: \"When the ball goes past you, run back and help.\" It does more than any position.",
    },

    { type: "h2", text: "Positions in 4v4: if you want one idea" },
    {
      type: "pitch",
      format: "4v4",
      formation: "1-2-1",
      labels: [["B"], ["L", "R"], ["F"]],
      caption: "A diamond: one at the back (B), two on the sides (L and R), one at the front (F). Use it only as a starting spot at kick-off, then let them play.",
    },
    {
      type: "p",
      text: "If you'd like a little structure at U8, a diamond is the easiest shape to explain. Kids start in it at each kick-off, then they're free. Rotate who takes the back spot every few minutes, so no child spends the game hanging back.",
    },

    { type: "h2", text: "How to explain each position in one sentence" },
    {
      type: "p",
      text: "When kids are ready (around U9), keep every explanation to one sentence. Show them on the field, not a whiteboard.",
    },
    {
      type: "table",
      head: ["Position", "What to tell a child"],
      rows: [
        ["Goalkeeper", "\"Stop it going in, then give it to a teammate.\""],
        ["Defender", "\"Stay between the ball and our goal.\""],
        ["Midfielder", "\"Help everywhere: back when they have it, forward when we have it.\""],
        ["Winger", "\"Stay wide near the sideline, and run at defenders.\""],
        ["Forward or striker", "\"Be the one nearest their goal, ready to shoot.\""],
      ],
    },
    {
      type: "callout",
      tone: "say",
      text: "\"Your position is your home base. Go and help when the ball's near you, then come back home.\"",
    },

    { type: "h2", text: "Rotate everyone through every position" },
    {
      type: "p",
      text: "This is the most important part. Players who only play one position at 9 years old miss half the game. A child who always defends never learns to beat a player. A child who always attacks never learns to win the ball back. And the kids you put at the back today are often the ones who'd surprise you up front.",
    },
    {
      type: "list",
      items: [
        "Give each player a different position each half.",
        "Make sure every child plays defense, midfield and forward during the season.",
        "Let everyone try goalkeeper. Some kids find out they love it.",
        "Keep a simple record so nobody gets stuck in one spot.",
      ],
    },
    {
      type: "p",
      text: "When players move up to 11v11 at U13 and teams get more competitive, kids naturally settle into a couple of positions. That's the right time to specialize, not before.",
    },

    { type: "h2", text: "Parents who want their child up front" },
    {
      type: "p",
      text: "You'll hear it: \"Why is my daughter playing defense?\" Explain your rotation at the start of the season, so nobody's surprised. Every child gets a turn everywhere, including up front. Most parents relax once they see it's fair.",
    },
    {
      type: "p",
      text: "Ready for formations? See [7v7 positions and formations](/guides/7v7-soccer-positions-formations) for U9 and U10, or [9v9 positions and formations](/guides/9v9-soccer-positions-formations) for U11 and U12.",
    },
  ],
  faqs: [
    {
      q: "At what age should kids learn soccer positions?",
      a: "Around age 8 or 9, when they move to 7v7 at U9. Before that, in 4v4 games, every child should attack and defend so they learn the whole game.",
    },
    {
      q: "What are the soccer positions, explained simply?",
      a: "Goalkeeper stops shots, defenders stay between the ball and their goal, midfielders help everywhere, wingers stay wide, and forwards stay nearest the other goal ready to shoot.",
    },
    {
      q: "Should U6 soccer players have positions?",
      a: "No. Five- and six-year-olds with fixed positions tend to stand still and miss out on touches. Let them play everywhere in small games.",
    },
    {
      q: "Should kids play the same position every game?",
      a: "No. Rotate them through defense, midfield, forward and goalkeeper over the season. Specializing in a position makes sense from around U13, not before.",
    },
    {
      q: "What is a good 4v4 formation for kids?",
      a: "If you want one, use a diamond: one at the back, two on the sides, one at the front, only as a starting spot at kick-off. Rotate who plays at the back.",
    },
  ],
  cta: {
    title: "Practice the game, not the positions.",
    body: "Pick your team's age and a focus. Floodlight builds a timed practice from games where every child touches the ball, with field pictures and the words to say.",
    href: "/practice-plan",
    label: "Build a practice",
  },
  related: ["7v7-soccer-positions-formations", "9v9-soccer-positions-formations", "how-to-stop-kids-bunching-up-soccer", "how-to-coach-u8-soccer"],
};
