import type { Article } from "../types";
import cover from "@/public/photos/articles/brave-on-ball.webp";

export const braveOnTheBall: Article = {
  slug: "help-shy-kids-soccer",
  title: "How to help shy kids be braver on the ball",
  seoTitle: "How to Help Shy Kids in Soccer Be More Confident (and Aggressive)",
  description:
    "Why some kids hang back in soccer games, and how coaches can build confidence on the ball: 1v1 games, the right praise, small-sided play and what to say to parents.",
  eyebrow: "Common problems · All ages",
  publishOn: "2026-12-22",
  ages: ["u6", "u8", "u10", "u12"],
  cover: {
    src: cover,
    share: "/photos/articles/brave-on-ball-share.jpg",
    alt: "A girl in glasses and an orange kit dribbling the ball confidently on a turf field",
    credit: "Emilio Geremia",
    creditUrl: "https://unsplash.com/photos/bsASlyUiVzw",
    focus: "50% 40%",
  },
  answer:
    "Shy kids get braver with the ball through lots of touches in small, low-pressure games, not through being told to \"be aggressive\". Give them 1v1 and 2v2 games where they can't hide, praise trying (not just winning the ball), give them a small job they can succeed at, and let confidence build over weeks. Most hesitant players are cautious, not unhappy.",
  body: [
    { type: "h2", text: "Why some kids hang back" },
    {
      type: "p",
      text: "Every team has one: the child who jogs near the action but never quite gets there. Parents often call it shy or \"not aggressive\". Usually it's one of these:",
    },
    {
      type: "list",
      items: [
        "**They're afraid of getting it wrong.** Losing the ball in front of everyone feels worse than never having it.",
        "**They're afraid of getting hurt.** Contact and flying elbows are scary when you're smaller or newer than the others.",
        "**They're still learning the game.** Kids who started later don't know where to go, so they hang back to be safe.",
        "**They're just cautious by nature.** Some kids watch first and join later, in soccer and everywhere else.",
      ],
    },
    {
      type: "p",
      text: "None of these is fixed by shouting \"Get in there!\" from the sideline. That usually makes the fear bigger. What works is making the ball feel safe, one small win at a time.",
    },

    { type: "h2", text: "Six things that work" },
    {
      type: "steps",
      items: [
        {
          title: "Give them a ball, a lot",
          text: "Confidence comes from touches. Pick practice games where every child has a ball, like [Sharks and Minnows](/drills/sharks-and-minnows) or [Pirate Ship](/drills/pirate-ship) for younger kids. A child who touches the ball 500 times in a practice starts to feel like it belongs to them.",
        },
        {
          title: "Play small games where they can't hide",
          text: "In a 7v7 scrimmage, a hesitant child can go the whole time without a touch. In 1v1 or 2v2, they have to get involved, and the stakes feel smaller. Try [1v1 to the End Line](/drills/one-v-one-to-line) or [Steal the Bacon](/drills/steal-the-bacon).",
        },
        {
          title: "Praise the try, not the result",
          text: "\"Great job going for it!\" when they challenge for the ball, even if they don't win it. Kids repeat what gets noticed. If you only praise goals and tackles, the cautious kids never get a turn.",
        },
        {
          title: "Give them a job they can win",
          text: "\"Your job this game: every time their keeper has the ball, get behind the line fast\" or \"Try to touch the ball five times this half.\" Small, specific, achievable. Then celebrate it at halftime.",
        },
        {
          title: "Match them up fairly",
          text: "In practice, pair a hesitant child with someone of similar size and confidence for 1v1s, not your strongest player. Early success matters more than a tough challenge.",
        },
        {
          title: "Let them take a risk with no cost",
          text: "Make a rule: in this game, losing the ball after trying a move is worth a point. Suddenly trying is the goal, and losing it is fine.",
        },
      ],
    },

    { type: "h2", text: "What to say (and what not to)" },
    {
      type: "table",
      head: ["Instead of…", "Try…"],
      rows: [
        ["\"Be more aggressive!\"", "\"Try to get your foot on the ball once this half.\""],
        ["\"Why didn't you go for it?\"", "\"What could you try next time it comes near you?\""],
        ["\"Get in there!\"", "\"Stay close to number 7 and see if you can win it.\""],
        ["\"You need to want it more.\"", "\"I loved how you chased back. That's brave.\""],
      ],
    },
    {
      type: "callout",
      tone: "say",
      text: "\"Brave doesn't mean winning the ball every time. Brave means trying. If you try something and lose it, I'll be cheering.\"",
    },

    { type: "h2", text: "Teaching kids to win the ball (safely)" },
    {
      type: "p",
      text: "Some hesitant players simply don't know how to challenge for the ball without getting hurt. Teach it: get close, stay on your feet, get your body between the player and your goal, and wait for a heavy touch before you poke the ball away. U10 and U12 players can practice this in the [Defending Channel](/drills/one-v-one-defending-channel), where the goal is to be patient, not to lunge.",
    },
    {
      type: "p",
      text: "A child who knows what to do is far braver than one who's just been told to try harder.",
    },

    { type: "h2", text: "Talking to parents" },
    {
      type: "p",
      text: "Parents of hesitant kids often worry more than the child does. Tell them what you're seeing, what you're doing about it, and ask them to help in the same way: notice effort in the car on the way home, not goals or mistakes. The most useful line many coaches use with parents is simple: \"I loved watching you play.\"",
    },
    {
      type: "p",
      text: "And be patient. Confidence grows over a season, not a game. A child who touches the ball twice in week one and eight times in week eight has made huge progress, even if nobody else noticed.",
    },
    {
      type: "callout",
      tone: "tip",
      text: "If a child seems truly unhappy (crying before practice, not wanting to come), talk to their parents privately. Sometimes a break, a friend on the team or a different sport is the right answer, and that's okay.",
    },
  ],
  faqs: [
    {
      q: "How do I help a shy child in soccer?",
      a: "Give them lots of touches in small, low-pressure games, praise their effort rather than results, give them small jobs they can succeed at, and be patient. Confidence usually builds over weeks.",
    },
    {
      q: "How do you teach a child to be more aggressive in soccer?",
      a: "Teach them how to challenge for the ball safely (get close, stay on your feet, wait for a heavy touch), then practice it in 1v1 games with players of similar size. Praise every attempt, not just wins.",
    },
    {
      q: "Why does my child avoid the ball in soccer games?",
      a: "Usually because they're worried about making a mistake, getting hurt, or not knowing where to go. It's common and it usually improves with more touches and encouragement.",
    },
    {
      q: "What drills build confidence on the ball?",
      a: "Games where every child has a ball, like Sharks and Minnows or Pirate Ship, and small 1v1 games like 1v1 to the End Line or Steal the Bacon, where there's no place to hide but the stakes are low.",
    },
    {
      q: "Should I tell a shy player to be more aggressive?",
      a: "No. It usually adds pressure. Give them one specific, small goal instead, such as touching the ball five times in a half, and celebrate when they do it.",
    },
  ],
  cta: {
    title: "Build a practice full of 1v1 games.",
    body: "Pick your team's age and \"Dribbling\". The builder picks games where every child has a ball or is in a small battle, so hesitant players get far more touches.",
    href: "/practice-plan?focus=dribbling",
    label: "Build a dribbling practice",
  },
  related: ["first-soccer-practice-plan", "how-to-stop-kids-bunching-up-soccer", "soccer-positions-for-kids", "how-to-coach-u8-soccer"],
};
