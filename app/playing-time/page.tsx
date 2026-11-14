import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import RotationTool from "@/components/coach/RotationTool";
import FaqSection from "@/components/coach/FaqSection";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd, type Faq } from "@/lib/coaching/faq";

export const metadata: Metadata = pageMeta({
  title: "Youth Soccer Playing Time Calculator & Sub Rotation",
  description:
    "Free youth soccer substitution planner. Enter your players and get a fair rotation, a sub card for game day and minutes for every child. Keepers rotate too.",
  path: "/playing-time",
});

const FAQS: Faq[] = [
  {
    q: "How do I give equal playing time in youth soccer?",
    a: "Plan your subs before the game. Decide how often you'll sub (every 5 minutes works well for younger teams), then rotate so whoever has played least goes on next and nobody sits twice in a row. Floodlight's playing-time planner does this for you and shows each child's minutes.",
  },
  {
    q: "How often should you sub in youth soccer?",
    a: "Every 5 to 10 minutes, or at each quarter or half if your league only allows subs then. Shorter shifts keep young players fresh and make it easier to share minutes fairly. Check your league's substitution rules.",
  },
  {
    q: "How much should each player play in a youth soccer game?",
    a: "Share the minutes as evenly as you can. Multiply the players on the field by the game length, then divide by how many kids showed up. For example, 7 on the field for 50 minutes with 10 players is 35 minutes each. Many recreational leagues require every player to play at least half the game.",
  },
  {
    q: "Should every kid play goalkeeper?",
    a: "At U10 and U12, rotating the keeper is a good idea. Every player learns the position, nobody gets stuck there, and you'll find out who enjoys it. The planner rotates keepers automatically, and you can pick a keeper for any half.",
  },
  {
    q: "Does this tool save my players' names?",
    a: "Only on your own device, so they're there next time. Names are never sent to Floodlight or anyone else.",
  },
];

const app = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Floodlight Playing Time Planner",
  url: "https://playfloodlight.com/playing-time",
  applicationCategory: "SportsApplication",
  operatingSystem: "Any (works in a web browser)",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: "Free youth soccer substitution and playing-time planner. Builds a fair rotation with a sub card and minutes for every player.",
};

export default function PlayingTimePage() {
  return (
    <div className="paper-grain">
      <JsonLd data={app} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
        <div className="print:hidden">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">Playing time planner</p>
          <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
            Fair minutes for every kid, sorted before kick-off.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
            Type your players&apos; names and get a sub card: who starts, who comes on and off at every whistle, and how many minutes each child
            plays. Keepers rotate too. Print it or keep it on your phone.
          </p>
        </div>
        <div className="mt-10">
          <RotationTool />
        </div>
      </div>
      <div className="border-t border-[var(--line)] bg-[var(--surface-2)] print:hidden">
        <FaqSection faqs={FAQS} title="Playing time, fairly." eyebrow="Questions" />
      </div>
    </div>
  );
}
