import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { DRILLS, getDrill } from "@/lib/coaching/drills";
import {
  PHASE_LABEL,
  ageRange,
  agesText,
  yearsText,
  drillFaq,
  drillIntro,
  phaseMinutes,
  planLinkFor,
  relatedDrills,
} from "@/lib/coaching/drill-pages";
import { faqJsonLd } from "@/lib/coaching/faq";
import { guideForAge } from "@/lib/coaching/guides";
import DrillDiagram, { DiagramLegend } from "@/components/coach/DrillDiagram";
import DrillCard from "@/components/coach/DrillCard";
import FaqSection from "@/components/coach/FaqSection";
import JsonLd from "@/components/JsonLd";
import AffiliateNote from "@/components/AffiliateNote";
import { AFFILIATE_REL, GEAR, gearForPackingList, gearLink } from "@/lib/affiliate";

const BASE = "https://playfloodlight.com";

type Params = Promise<{ slug: string }>;

/** "25 × 20 yards in front of a goal" → ["Space", "25 × 20", "yards, in front of a goal"] */
function spaceFact(space: string): [string, string, string] {
  const m = space.match(/^(\d+ × \d+) yards,?\s*(.*)$/);
  if (m) return ["Space", m[1], m[2] ? `yards, ${m[2]}` : "yards"];
  return ["Space", space, ""];
}

export function generateStaticParams() {
  return DRILLS.map((d) => ({ slug: d.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const d = getDrill((await params).slug);
  if (!d) return {};
  // Lead with the drill's own one-line summary; add what the page offers only when it fits (~155 characters).
  const base = `${d.name}: a ${PHASE_LABEL[d.phase].one} for ${agesText(d)}. ${d.summary}`;
  const tail = " With a diagram, steps and what to say.";
  return pageMeta({
    title: `${d.name} Soccer Drill for ${ageRange(d)}`,
    description: base.length + tail.length <= 155 ? base + tail : base,
    path: `/drills/${d.slug}`,
    type: "article",
  });
}

export default async function DrillPage({ params }: { params: Params }) {
  const d = getDrill((await params).slug);
  if (!d) notFound();

  const [lo, hi] = phaseMinutes(d.phase);
  const faqs = drillFaq(d);
  const related = relatedDrills(d);
  const planLink = planLinkFor(d);
  const drillGear = gearForPackingList(d.equipment, d.ages.includes("u6") || d.ages.includes("u8") ? 3 : 4).filter((k) => k !== "pump");
  const url = `${BASE}/drills/${d.slug}`;

  const facts: [string, string, string][] = [
    ["Ages", ageRange(d), yearsText(d)],
    ["Players", `${d.minPlayers}+`, "works for a full team"],
    ["Time", `${lo}–${hi} min`, "in one practice"],
    spaceFact(d.space),
  ];

  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to run ${d.name} (youth soccer drill)`,
    description: drillIntro(d),
    totalTime: `PT${hi}M`,
    supply: d.equipment.map((e) => ({ "@type": "HowToSupply", name: e })),
    step: [
      { "@type": "HowToStep", name: "Set up", text: d.setup },
      ...d.steps.map((s, i) => ({ "@type": "HowToStep", name: `Step ${i + 1}`, text: s })),
    ],
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Soccer drills", item: `${BASE}/drills` },
      { "@type": "ListItem", position: 3, name: d.name, item: url },
    ],
  };

  return (
    <div className="paper-grain">
      <JsonLd data={howTo} />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqJsonLd(faqs)} />

      <div className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pt-12">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-[var(--muted)] print:hidden">
          <a href="/drills" className="hover:text-[var(--foreground)]">Soccer drills</a>
          <span className="mx-2">/</span>
          <span className="text-[var(--foreground)]">{d.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
          {/* ── Left: the drill ── */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">
              Youth soccer {PHASE_LABEL[d.phase].one}
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl">
              {d.name}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">{drillIntro(d)}</p>

            <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-4">
              {facts.map(([k, v, sub]) => (
                <div key={k} className="bg-[var(--surface)] px-4 py-3">
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">{k}</dt>
                  <dd className={`mt-1 font-[family-name:var(--font-display)] font-extrabold leading-none ${v.length > 9 ? "text-lg leading-tight" : "text-2xl"}`}>{v}</dd>
                  {sub && <dd className="mt-1 text-xs text-[var(--muted)]">{sub}</dd>}
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-[var(--muted)]">
              New to coaching?{" "}
              {d.ages.map((a, i) => (
                <span key={a}>
                  {i > 0 && " · "}
                  <a href={`/guides/${guideForAge(a).slug}`} className="font-bold text-[var(--pitch)] hover:underline">
                    {a.toUpperCase()} guide
                  </a>
                </span>
              ))}
            </p>

            <section className="mt-10">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">How to set it up</h2>
              <p className="mt-3 text-lg">{d.setup}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {d.equipment.map((e) => (
                  <li key={e} className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-sm font-bold">
                    {e}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-[var(--muted)]">
                Need gear?{" "}
                {drillGear.map((k, i) => (
                  <span key={k}>
                    {i > 0 && " · "}
                    <a href={gearLink(k)} target="_blank" rel={AFFILIATE_REL} className="font-bold text-[var(--pitch)] hover:underline">
                      {GEAR[k].label}
                    </a>
                  </span>
                ))}
              </p>
              <AffiliateNote className="mt-1" />
            </section>

            <section className="mt-10">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">How to play {d.name}</h2>
              <ol className="mt-4 space-y-3">
                {d.steps.map((s, i) => (
                  <li key={i} className="flex gap-4 text-lg leading-snug">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--foreground)] font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-10 rounded-2xl border-2 border-dashed border-[var(--cone)] bg-[var(--cone-tint)]/50 p-5">
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--cone-deep)]">What to say out loud</h2>
              <ul className="mt-2 space-y-1.5 text-xl font-bold">
                {d.coachSays.map((c) => <li key={c}>&ldquo;{c}&rdquo;</li>)}
              </ul>
            </section>

            <section className="mt-10">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">Make it easier or harder</h2>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-[var(--surface-2)] p-4">
                  <dt className="font-bold">Too hard? Make it easier</dt>
                  <dd className="mt-1 text-[var(--muted)]">{d.easier}</dd>
                </div>
                <div className="rounded-2xl bg-[var(--surface-2)] p-4">
                  <dt className="font-bold">Too easy? Make it harder</dt>
                  <dd className="mt-1 text-[var(--muted)]">{d.harder}</dd>
                </div>
              </dl>
            </section>
          </div>

          {/* ── Right: diagram + plan CTA, sticky on big screens ── */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[0_2px_0_var(--line)]">
              <DrillDiagram kind={d.diagram} title={d.name} className="rounded-2xl" />
              <div className="mt-3 px-1">
                <DiagramLegend />
              </div>
            </div>
            <div className="mt-4 rounded-3xl bg-[var(--pitch-deep)] p-6 text-white print:hidden">
              <p className="font-[family-name:var(--font-display)] text-2xl font-extrabold leading-tight">
                Run {d.name} at your next practice.
              </p>
              <p className="mt-2 text-white/80">
                Get a full, timed plan built around it: warm-up, activities, water breaks and a game.
              </p>
              <a
                href={planLink}
                data-track="drill_plan_clicked"
                data-track-label={d.slug}
                className="mt-5 inline-flex items-center rounded-full bg-[var(--cone)] px-5 py-3 font-bold text-white shadow-[0_3px_0_var(--cone-deep)] transition-transform hover:-translate-y-0.5"
              >
                Build a practice with this drill →
              </a>
            </div>
          </aside>
        </div>
      </div>

      <div className="border-t border-[var(--line)] bg-[var(--surface-2)]">
        <FaqSection faqs={faqs} title={`${d.name}: common questions.`} eyebrow="Questions" />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 print:hidden">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">More drills like this</h2>
          <a href="/drills" className="font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-4">
            See all {DRILLS.length} drills
          </a>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {related.map((r) => <DrillCard key={r.slug} drill={r} />)}
        </div>
      </section>
    </div>
  );
}
