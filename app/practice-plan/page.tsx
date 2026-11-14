import type { Metadata } from "next";
import PlanBuilder from "@/components/coach/PlanBuilder";
import { normaliseDrills, parsePlanParams } from "@/lib/coaching/plan";
import { DRILLS } from "@/lib/coaching/drills";
import { BUILDER_FAQ, faqJsonLd } from "@/lib/coaching/faq";
import FaqSection from "@/components/coach/FaqSection";
import JsonLd from "@/components/JsonLd";

const APP_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Floodlight Practice Plan Builder",
  url: "https://playfloodlight.com/practice-plan",
  applicationCategory: "SportsApplication",
  operatingSystem: "Any (works in a web browser)",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: `Free youth soccer practice plan builder for U6, U8, U10 and U12 teams. Choose age, team size, session length and focus to get a timed plan from ${DRILLS.length} drills, with field diagrams, coaching cues and easier or harder versions.`,
  audience: { "@type": "Audience", audienceType: "Volunteer youth soccer coaches" },
  publisher: { "@type": "Organization", name: "Floodlight", url: "https://playfloodlight.com" },
};

export const metadata: Metadata = {
  title: "Soccer Practice Plan Builder for U6, U8, U10 & U12",
  description:
    "Build a free, timed youth soccer practice plan in under a minute. Pick age, number of kids, length and focus. Get drills with diagrams, what to say, and easier or harder options.",
  alternates: { canonical: "/practice-plan" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function PracticePlanPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const { input, drills, hasPlan } = parsePlanParams(params);
  const initialDrills = hasPlan ? normaliseDrills(input, drills) : null;
  // If the link sets the team details, use them; otherwise the builder can use the coach's saved team.
  const fromUrl = ["age", "players", "length"].some((k) => params[k] !== undefined);

  return (
    <div className="paper-grain">
      <JsonLd data={APP_JSON_LD} />
      <JsonLd data={faqJsonLd(BUILDER_FAQ)} />
      <div className="mx-auto max-w-6xl px-4 pb-6 pt-10 sm:px-6 sm:pt-14 print:hidden">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">Practice Plan Builder</p>
        <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
          {initialDrills ? "Your practice is ready." : "A full practice in under a minute."}
        </h1>
        {!initialDrills && (
          <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">
            Timed, with field pictures and the exact words to use. Every kid keeps moving, nobody waits in a line.
          </p>
        )}
      </div>
      <PlanBuilder key={initialDrills?.join(",") ?? "new"} initialInput={input} initialDrills={initialDrills} fromUrl={fromUrl} />
      <FaqSection faqs={BUILDER_FAQ} title="How the practice plan builder works." eyebrow="Good to know" />
    </div>
  );
}
