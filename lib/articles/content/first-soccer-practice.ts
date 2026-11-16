import type { Article } from "../types";
import cover from "@/public/photos/articles/first-practice.webp";

export const firstPractice: Article = {
  slug: "first-soccer-practice-plan",
  title: "Your first soccer practice: a minute-by-minute plan",
  seoTitle: "First Soccer Practice Plan: Minute by Minute (U6–U12)",
  description:
    "A minute-by-minute plan for your first youth soccer practice: what to bring, how to learn names, which games to play, what to say, and the 2-minute parent talk at the end.",
  eyebrow: "Practice plans · All ages",
  publishOn: "2026-12-11",
  ages: ["u6", "u8", "u10", "u12"],
  cover: {
    src: cover,
    share: "/photos/articles/first-practice-share.jpg",
    alt: "Two young children standing together on a field, one holding a soccer ball",
    credit: "Adrià Crehuet Cano",
    creditUrl: "https://unsplash.com/photos/zideC_21IyY",
    focus: "35% 68%",
  },
  answer:
    "Make your first practice mostly games, with a ball for every child. A simple 60-minute plan: a 5-minute welcome and name game, a 10-minute warm-up game, two 10-minute activities on one skill with a drink break in between, a 15-minute scrimmage and a 5-minute huddle. Arrive 15 minutes early to set up, and keep every explanation under 30 seconds.",
  body: [
    { type: "h2", text: "What to bring" },
    {
      type: "list",
      items: [
        "**One ball per child, plus two spares,** pumped up. Size 3 for U6 and U8, size 4 for U10 and U12. Ask parents to bring one too.",
        "**About 20 disc cones** to mark out areas.",
        "**Pinnies (bibs)** for half the team.",
        "**Masking tape and a marker** for name tags.",
        "**Water, a small first aid kit, and an ice pack.**",
        "**Your plan on your phone or a printed sheet,** plus your roster with parent phone numbers.",
      ],
    },
    {
      type: "p",
      text: "If your league hands you a coach's bag, check it the night before. The [First Season kit](/first-season) has a full checklist for the weeks before practice one.",
    },

    { type: "h2", text: "The plan, minute by minute" },
    {
      type: "p",
      text: "This is a 60-minute practice for a team of about 10 kids aged 6 to 9. For U6, cut each part a little to make 45 minutes. For U10 and U12, stretch the activities and the scrimmage to make 75.",
    },
    {
      type: "steps",
      items: [
        {
          label: "−15",
          title: "Set up before anyone arrives",
          text: "Mark one big square (about 25 × 20 yards) with cones. Put the balls in a pile, not in the bag. As kids arrive, write their name on tape on their shirt and hand them a ball: \"Show me how many times you can tap it with the bottom of your foot.\"",
        },
        {
          label: "0–5",
          title: "Welcome huddle",
          text: "Introduce yourself, then go round the circle: everyone says their name and their favorite animal. Give three team rules and stop there: listen when the ball is stopped, be kind, try your best.",
        },
        {
          label: "5–15",
          title: "Warm-up game with a ball each",
          text: "[Red Light, Green Light](/drills/red-light-green-light) for ages 4 to 7 or [Ball Tag](/drills/ball-tag) for older kids. Everyone dribbling, nobody in a line.",
        },
        {
          label: "15–25",
          title: "Activity 1: Sharks and Minnows",
          text: "The game every kid already half-knows. Minnows dribble across, sharks try to kick their balls out. [How to run it](/drills/sharks-and-minnows).",
        },
        {
          label: "25–28",
          title: "Drink break",
          text: "Three minutes. Use it to praise two or three kids by name for something specific: \"Leo kept the ball really close.\"",
        },
        {
          label: "28–38",
          title: "Activity 2: Gates Dribbling",
          text: "Cone gates all over the square. How many can you dribble through in 60 seconds? Then try to beat your score. [How to run it](/drills/gates-dribbling).",
        },
        {
          label: "38–55",
          title: "Scrimmage",
          text: "A real game in your age group's format: 3v3 or 4v4 for little kids, bigger for older ones. With more than 8 kids, run two small games side by side so everyone touches the ball. Say very little. Let them play.",
        },
        {
          label: "55–60",
          title: "Huddle and cheer",
          text: "Ask one question (\"What was your favorite game today?\"), tell them when the next practice is, and finish with a team cheer. Kids should leave wanting more.",
        },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      text: "Write the plan on one card or keep it on your phone. Floodlight's \"Run it at the field\" view shows one activity at a time in big text, with a timer for each part.",
    },

    { type: "h2", text: "How to talk to a group of kids" },
    {
      type: "list",
      items: [
        "**Under 30 seconds per explanation.** If it takes longer, the game is too complicated. Start it and fix it as you go.",
        "**Show, don't tell.** Walk through the game once with a couple of kids instead of describing it.",
        "**Get down to their height** and have them face away from the sun and away from distractions (like the playground).",
        "**Use names constantly.** It's the quickest way to make a nervous child feel part of the team.",
        "**Praise effort out loud,** and save corrections for a quiet word.",
      ],
    },
    {
      type: "callout",
      tone: "say",
      text: "\"Everybody put a foot on your ball. Look at me. This game is called Sharks and Minnows. Here's how it works...\" A foot on the ball means hands free and eyes up, and it works at every age.",
    },

    { type: "h2", text: "If a child won't join in" },
    {
      type: "p",
      text: "Some kids cling to a parent at the first practice. That's normal. Let them watch from right next to you, give them a job (\"Can you hold the cones for me?\"), and invite them in every few minutes without pressure. Most join by the second activity. If they don't, there's always next week. The [guide to shy kids](/guides/help-shy-kids-soccer) has more ideas.",
    },

    { type: "h2", text: "The 2-minute parent talk" },
    {
      type: "p",
      text: "Parents are usually standing on the sideline at the end, so take two minutes with them:",
    },
    {
      type: "list",
      items: [
        "When and where practices and games are, and how you'll send updates (team app, group text or email).",
        "How playing time works: everyone plays, everyone tries every position.",
        "That you'd love an assistant coach, and someone to organize snacks.",
        "What kids should bring: shin guards, water, a ball, and cleats if they have them.",
      ],
    },
    {
      type: "p",
      text: "It's even easier if you've already sent a welcome email. Our [welcome letter template](/guides/soccer-coach-welcome-letter-to-parents) covers all of it, ready to copy.",
    },
  ],
  faqs: [
    {
      q: "What should I do at my first soccer practice?",
      a: "Learn names, set three simple rules, and play games where every child has a ball: a warm-up game, two short activities on one skill, a scrimmage and a closing huddle. Keep talking to a minimum.",
    },
    {
      q: "How long should the first soccer practice be?",
      a: "About 45 minutes for U6, 60 minutes for U8, and 60 to 75 minutes for U10 and U12. A short, busy practice beats a long one with lines and lectures.",
    },
    {
      q: "What do I need to bring to my first practice as a coach?",
      a: "One ball per child plus two spares, about 20 disc cones, pinnies for half the team, masking tape and a marker for name tags, water, a first aid kit, your plan and your roster with parent phone numbers.",
    },
    {
      q: "How do I learn the kids' names quickly?",
      a: "Write each child's name on masking tape on their shirt, do a name game in the first huddle, and use names every time you speak to a player.",
    },
    {
      q: "What if a child won't join in at practice?",
      a: "Let them watch next to you, give them a small job like holding cones, and invite them in every few minutes without pressure. Most children join within the first practice or two.",
    },
  ],
  cta: {
    title: "Get your first practice, timed and ready.",
    body: "Pick your team's age, how many kids and how long practice is. Floodlight builds the whole plan, with a field picture and the words to say for every activity, and you can run it from your phone at the field.",
    href: "/practice-plan",
    label: "Build my first practice",
  },
  related: ["soccer-coach-welcome-letter-to-parents", "help-shy-kids-soccer", "how-to-coach-u6-soccer", "how-to-coach-u8-soccer"],
};
