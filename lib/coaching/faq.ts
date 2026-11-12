import { AGE_GROUPS } from "./ages";

export interface Faq {
  q: string;
  a: string;
}

// Answers lead with the direct answer in the first sentence, so search engines and
// AI assistants can quote them as-is. Keep them accurate and short.

const formats = AGE_GROUPS.map(
  (a) => `${a.label} (${a.years.toLowerCase()}) plays ${a.gameFormat.replace(" with goalkeepers", "")}${a.goalkeepers ? " with goalkeepers" : ", no goalkeepers"}`,
).join("; ");

// e.g. "Size 3 for U6 and U8, size 4 for U10 and U12"
const balls = [...new Set(AGE_GROUPS.map((a) => a.ballSize))]
  .map((size, i) => `${i === 0 ? "Size" : "size"} ${size} for ${AGE_GROUPS.filter((a) => a.ballSize === size).map((a) => a.label).join(" and ")}`)
  .join(", ");

export const HOME_FAQ: Faq[] = [
  {
    q: "How long should a youth soccer practice be?",
    a: "About 45 minutes for U6 and 60 to 75 minutes for U8 to U12. Young players learn by touching the ball, not by listening, so a shorter, busy session beats a long one with lines and lectures.",
  },
  {
    q: "What should a youth soccer practice include?",
    a: "A warm-up with a ball, two short activities on one skill, a real game, and a quick closing huddle, with water breaks in between. That shape works at every age from U6 to U12, and Floodlight times each part to fit your session length.",
  },
  {
    q: "How many players per side do kids play at each age?",
    a: `${formats}. These follow US Soccer's small-sided game standards, which keep teams small so every child touches the ball more.`,
  },
  {
    q: "What size soccer ball do kids use?",
    a: `${balls}. Most US leagues follow this, but check your league's rules if you're unsure.`,
  },
  {
    q: "I've never coached soccer. Where do I start?",
    a: "Start with a written plan you can read off your phone, arrive 15 minutes early to set out cones, keep every explanation under 30 seconds, and always finish with a game. Floodlight gives you the plan, the exact words to say, and how to make each drill easier or harder.",
  },
  {
    q: "What equipment do I need to coach youth soccer?",
    a: "One ball per player plus two spares, 8 to 20 disc cones, pinnies (bibs) for half the team, and two small goals or cones to make them. Floodlight's packing list works out the exact numbers for your team size.",
  },
  {
    q: "How do I stop kids standing in lines at soccer practice?",
    a: "Pick games where every child has a ball or is involved every few seconds, and split big groups into two smaller games. Every drill in Floodlight was chosen so nobody waits in a line.",
  },
  {
    q: "Is Floodlight free?",
    a: "Yes. Building, printing, sharing and emailing practice plans is free, and there's no account to create.",
  },
];

export const BUILDER_FAQ: Faq[] = [
  {
    q: "How does the soccer practice plan builder work?",
    a: "Pick your team's age group (U6, U8, U10 or U12), how many kids usually come, how long practice is (45, 60 or 75 minutes) and one thing to work on. You get a timed plan with a warm-up, two activities, water breaks, a game and a huddle, each with a field diagram and coaching tips.",
  },
  {
    q: "Can I change a drill I don't like?",
    a: "Yes. Tap \"Swap drill\" on any drill to get the next best one for your age group and focus, or tap \"New mix\" for a whole new set. The plan's timings stay the same.",
  },
  {
    q: "What if more or fewer kids show up than expected?",
    a: "Change the number of players and rebuild. Floodlight only picks drills that work with that many kids, adjusts the game at the end, and updates how many balls, cones and pinnies to bring.",
  },
  {
    q: "Can I print or share the practice plan?",
    a: "Yes. Print it on one sheet for the field, share a link with your assistant coach, or email it to yourself. The link keeps your exact plan, so it opens the same every time.",
  },
];

/** schema.org FAQPage data for a list of questions. */
export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
