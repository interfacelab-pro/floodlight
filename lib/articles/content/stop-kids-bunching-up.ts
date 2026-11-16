import type { Article } from "../types";
import cover from "@/public/photos/articles/bunching-up.webp";

export const bunchingUp: Article = {
  slug: "how-to-stop-kids-bunching-up-soccer",
  title: "How to stop kids bunching up around the ball",
  seoTitle: "How to Stop Kids Bunching Up in Soccer (and When Not To)",
  description:
    "Why young soccer players swarm the ball, what's normal at U6, U8, U10 and U12, and five games that teach kids to spread out without shouting from the sideline.",
  eyebrow: "Common problems · All ages",
  publishOn: "2026-12-04",
  ages: ["u6", "u8", "u10", "u12"],
  cover: {
    src: cover,
    share: "/photos/articles/bunching-up-share.jpg",
    alt: "A group of young players in orange crowded around the ball on a dry field",
    credit: "Matthew Osborn",
    creditUrl: "https://unsplash.com/photos/_3wmeEfRdgE",
    focus: "50% 60%",
  },
  answer:
    "At U6 and U8, bunching up is normal: young kids see the ball, not the space around it. Let them swarm, and keep games small so everyone touches the ball. From about age 8, teach spacing with games that reward it, like goals that only count after a pass from wide, instead of shouting \"spread out\" from the sideline.",
  body: [
    { type: "h2", text: "Why kids bunch up" },
    {
      type: "p",
      text: "Coaches call it beehive soccer, swarm ball or magnet ball. Every child on the field, from both teams, in one moving clump around the ball. It drives parents mad, but it makes perfect sense to a six-year-old.",
    },
    {
      type: "list",
      items: [
        "**The ball is the fun.** Kids signed up to kick it, so they go where it is.",
        "**They can't picture space yet.** Seeing an empty part of the field and knowing a teammate could pass there takes a kind of thinking most kids don't have until about 8.",
        "**They think \"my ball\", not \"our ball\".** Passing only makes sense once a child sees teammates as part of the plan.",
        "**They see the game at knee height.** Adults on the sideline see the field from above, like a map. Kids in the middle see legs.",
      ],
    },

    { type: "h2", text: "What's normal at each age" },
    {
      type: "table",
      head: ["Age", "What you'll see", "What to do"],
      rows: [
        ["U6 (ages 4–5)", "Everyone in one swarm, all game", "Nothing. Keep teams tiny (3v3 or 4v4) and cheer when a child dribbles out of the crowd."],
        ["U8 (ages 6–7)", "A swarm, with one or two kids starting to hang off it", "Praise the child who finds space: \"You were open, great spot!\" Play games with wide goals or end zones."],
        ["U10 (ages 8–9)", "Bunching when kids get excited or tired", "Teach \"make the field big\" with width games and short freeze moments."],
        ["U12 (ages 10–11)", "Everyone drifting towards the ball side", "Teach team shape: stay in your line, keep the right distance, switch the play."],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      text: "At U6 and U8, the swarm is where kids learn to dribble in traffic, protect the ball and win it back. Those are great skills. Don't try to fix it by giving five-year-olds positions. They'll just stand still and wait.",
    },

    { type: "h2", text: "Stop shouting \"spread out\"" },
    {
      type: "p",
      text: "\"Spread out!\" is the most-shouted phrase in youth soccer, and it almost never works. It's abstract: kids don't know where to go, how far, or why. And the ones who listen often drift so far away they never touch the ball again.",
    },
    {
      type: "p",
      text: "Give one child one specific job instead, in practice rather than in the middle of a game.",
    },
    {
      type: "callout",
      tone: "say",
      text: "\"If you can see the face of the player with the ball, they can pass to you. If you can only see their back, move.\"",
    },
    {
      type: "p",
      text: "Other cues that work: \"Can you stand by that cone so Sam has someone to pass to?\" and, for older kids, \"Make the field big when we have it, small when they have it.\"",
    },

    { type: "h2", text: "Five games that teach spacing" },
    {
      type: "p",
      text: "Kids learn spacing from games that reward it, not from explanations. Each of these makes spreading out the easiest way to score.",
    },
    {
      type: "steps",
      items: [
        {
          title: "Four Goal Game (U8 and up)",
          text: "Each team attacks two small goals, one in each corner. When the swarm piles up on one side, the far goal is wide open, and kids figure that out fast. [See the drill](/drills/four-goal-game).",
        },
        {
          title: "End Zone Game (U8 and up)",
          text: "Score by receiving a pass while you run into the end zone. Nobody can score from inside the crowd, so someone has to get away from it. [See the drill](/drills/end-zone-game).",
        },
        {
          title: "Gates Scrimmage (U8 and U10)",
          text: "Cone gates scattered all over the field instead of goals. Dribble or pass through any gate to score. The gates pull players to every part of the field. [See the drill](/drills/gates-scrimmage).",
        },
        {
          title: "Keep Away 4v2 (U8 and up)",
          text: "Four players keep the ball from two in a box. Bunch up and you lose it. Spread to the edges and it's easy. [See the drill](/drills/keep-away-4v2).",
        },
        {
          title: "Three-Pass Scrimmage (U10 and up)",
          text: "A normal game, but a goal only counts after three passes in a row. Three passes need three players in three different places. [See the drill](/drills/three-pass-scrimmage).",
        },
      ],
    },

    { type: "h2", text: "Freeze, look, move (U10 and up)" },
    {
      type: "p",
      text: "Once kids are 8 or 9, a quick freeze helps them see what you see. During a scrimmage, shout \"Freeze!\" when the team is bunched. Ask the player with the ball: \"Who could you pass to?\" Then ask one teammate: \"Where could you stand so they can pass to you?\" Let them move, then play on.",
    },
    {
      type: "p",
      text: "Keep each freeze under 30 seconds, and do it two or three times a practice at most. Any more and the game stops being a game.",
    },

    { type: "h2", text: "On game day" },
    {
      type: "list",
      items: [
        "Say less from the sideline. Kids can't listen and play at the same time.",
        "Praise good spacing out loud: \"Great job staying wide, Maya!\" Kids repeat what gets praised.",
        "Save teaching for breaks: one idea at the quarter or halftime, not five.",
        "At U6 and U8, don't park a child in front of the goal or out wide. Let them play.",
      ],
    },
    {
      type: "p",
      text: "Want a whole practice built around this? The practice builder's passing focus picks games where spacing is the way to win. For the formation side of spacing at older ages, see [7v7 positions](/guides/7v7-soccer-positions-formations) and [9v9 positions](/guides/9v9-soccer-positions-formations).",
    },
  ],
  faqs: [
    {
      q: "Why do young soccer players bunch up around the ball?",
      a: "Young kids focus on the ball and can't yet picture open space or teammates as passing options. That usually develops around age 8. Before then, bunching up is normal, not a coaching failure.",
    },
    {
      q: "At what age do kids stop bunching up in soccer?",
      a: "Most kids start to spread out on their own around ages 8 to 9, as they begin to see teammates and space. With games that reward spacing, it becomes more consistent at U10 and U12.",
    },
    {
      q: "How do I teach kids to spread out in soccer?",
      a: "Use games that reward it, like the Four Goal Game, End Zone Game or Three-Pass Scrimmage, and give specific cues such as \"if you can see the passer's face, you're open\" instead of shouting \"spread out\".",
    },
    {
      q: "Should I give U6 players positions to stop them bunching up?",
      a: "No. Five- and six-year-olds given fixed positions tend to stand still and miss out on touches. Keep teams small (3v3 or 4v4) so everyone is involved, and save positions for 7v7 at U9.",
    },
    {
      q: "What is a good soccer drill for spacing?",
      a: "The Four Goal Game is a favorite: each team attacks two goals in the corners, so the open goal is always away from the crowd. End Zone Game and Keep Away 4v2 work well too.",
    },
  ],
  cta: {
    title: "Build a practice that teaches spreading out.",
    body: "Pick your team's age and \"Passing\" as the focus. The builder picks games that reward width and moving into space, times them to your practice, and gives you the words to say.",
    href: "/practice-plan?age=u8&length=60&focus=passing",
    label: "Build the practice",
  },
  related: ["soccer-positions-for-kids", "7v7-soccer-positions-formations", "how-to-coach-u6-soccer", "how-to-coach-u8-soccer"],
};
