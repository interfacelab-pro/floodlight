import type { Metadata } from "next";
import Image from "next/image";
import drillCircle from "@/public/photos/drill-circle.webp";
import { DRILLS } from "@/lib/coaching/drills";
import { PHASES, PHASE_LABEL } from "@/lib/coaching/drill-pages";
import DrillLibrary from "@/components/coach/DrillLibrary";
import JsonLd from "@/components/JsonLd";

const BASE = "https://playfloodlight.com";

export const metadata: Metadata = {
  title: `${DRILLS.length} Youth Soccer Drills for U6 to U12 (Free, With Diagrams)`,
  description: `Free youth soccer drills for U6, U8, U10 and U12: warm-ups, skill activities and small-sided games for dribbling, passing, shooting and defending. Each has a diagram, steps and what to say.`,
  alternates: { canonical: "/drills" },
};

export default function DrillsPage() {
  const counts = PHASES.map((p) => `${DRILLS.filter((d) => d.phase === p).length} ${PHASE_LABEL[p].many.toLowerCase()}`);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Youth soccer drills",
    numberOfItems: DRILLS.length,
    itemListElement: DRILLS.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.name, url: `${BASE}/drills/${d.slug}` })),
  };

  return (
    <div className="paper-grain">
      <JsonLd data={itemList} />
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 sm:pt-10">
        <Image
          src={drillCircle}
          alt="Young players spread around a circle drill on a soccer field, seen from above"
          priority
          placeholder="blur"
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="mb-8 aspect-[2/1] w-full rounded-[28px] object-cover object-[50%_50%] sm:aspect-[12/5]"
        />
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">Drill library</p>
        <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
          {DRILLS.length} youth soccer drills that keep every kid moving.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
          Free drills for U6 to U12: {counts[0]}, {counts[1]} and {counts[2]}. Each has a diagram, the steps, what to say, and easier or harder versions.
        </p>
        <a
          href="/practice-plan"
          className="mt-6 inline-flex items-center rounded-full bg-[var(--cone)] px-5 py-3 font-bold text-white shadow-[0_3px_0_var(--cone-deep)] transition-transform hover:-translate-y-0.5"
        >
          Or get a full practice plan →
        </a>

        <div className="mt-10">
          <DrillLibrary drills={DRILLS} />
        </div>
      </div>
    </div>
  );
}
