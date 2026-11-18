import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import { GUIDES, getGuide } from "@/lib/coaching/guides";
import { getAgeGroup } from "@/lib/coaching/ages";
import { DRILLS } from "@/lib/coaching/drills";
import { buildPlan, pickDrills, planToSearch, type PlanInput } from "@/lib/coaching/plan";
import { faqJsonLd } from "@/lib/coaching/faq";
import { blockColor } from "@/components/coach/PlanTimeline";
import DrillCard from "@/components/coach/DrillCard";
import FaqSection from "@/components/coach/FaqSection";
import JsonLd from "@/components/JsonLd";
import AffiliateNote from "@/components/AffiliateNote";
import { AFFILIATE_REL, GEAR, gearLink, type GearKey } from "@/lib/affiliate";
import { ARTICLES, canShow, getArticle, liveAt, visibleArticles } from "@/lib/articles";
import ArticleView from "@/components/articles/ArticleView";
import ArticleCard from "@/components/articles/ArticleCard";
import GuideCard from "@/components/articles/GuideCard";

const BASE = "https://playfloodlight.com";
const PUBLISHED = "2026-11-13";
const UPDATED = "2026-11-19";

type Params = Promise<{ slug: string }>;

// Age guides and articles share /guides/. Scheduled articles are built ahead of time but show
// "not found" until their publish day; the page is re-checked every hour, so each one appears
// on its own within an hour of 8:00 am Eastern on its day.
export function generateStaticParams() {
  return [...GUIDES.map((g) => ({ slug: g.slug })), ...ARTICLES.map((a) => ({ slug: a.slug }))];
}

export const dynamicParams = false;
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const slug = (await params).slug;
  const g = getGuide(slug);
  if (g)
    return pageMeta({
      title: g.title,
      absoluteTitle: true,
      description: g.description,
      path: `/guides/${g.slug}`,
      type: "article",
      image: { url: g.photo.share, width: 1200, height: 630, alt: g.photo.alt },
    });
  const a = getArticle(slug);
  if (!a || !canShow(a)) return {};
  return pageMeta({
    title: a.seoTitle ?? a.title,
    description: a.description,
    path: `/guides/${a.slug}`,
    type: "article",
    image: { url: a.cover.share, width: 1200, height: 630, alt: a.cover.alt },
    published: liveAt(a).toISOString(),
    modified: a.updated ? `${a.updated}T13:00:00Z` : undefined,
  });
}

const H2 = "font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl";

export default async function GuidePage({ params }: { params: Params }) {
  const slug = (await params).slug;
  const g = getGuide(slug);
  if (!g) {
    const a = getArticle(slug);
    if (!a || !canShow(a)) notFound();
    return <ArticleView article={a} />;
  }

  const age = getAgeGroup(g.age);
  const input: PlanInput = { age: g.age, players: 10, length: g.practiceLength, focus: g.focus };
  const sampleDrills = pickDrills(input, 7);
  const plan = buildPlan(input, sampleDrills);
  const planLink = `/practice-plan?${planToSearch(input, sampleDrills)}`;
  const builderLink = `/practice-plan?age=${g.age}&length=${g.practiceLength}`;
  const bestDrills = DRILLS.filter((d) => d.ages.includes(g.age))
    .sort((a, b) => b.fun - a.fun || a.ages.length - b.ages.length || a.slug.localeCompare(b.slug))
    .slice(0, 6);
  const others = GUIDES.filter((o) => o.slug !== g.slug);
  const guideGear: GearKey[] = [
    age.ballSize >= 4 ? "balls4" : "balls3",
    "cones",
    "pinnies",
    "goals",
    "shinGuards",
    ...(age.ballSize >= 4 ? (["ladder", "tacticsBoard"] as GearKey[]) : []),
  ];
  const url = `${BASE}/guides/${g.slug}`;
  // Articles written for this age first (like 7v7 rules on the U10 guide), then ones for every age, newest first.
  const ageArticles = visibleArticles()
    .filter((x) => x.ages.includes(g.age))
    .sort((x, y) => x.ages.length - y.ages.length || y.publishOn.localeCompare(x.publishOn))
    .slice(0, 6);

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    image: `${BASE}${g.photo.share}`,
    inLanguage: "en-US",
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Floodlight", url: BASE },
    publisher: { "@id": `${BASE}/#organization` },
    about: `Coaching ${age.label} youth soccer (${age.years.toLowerCase()})`,
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Coaching guides", item: `${BASE}/guides` },
      { "@type": "ListItem", position: 3, name: `How to coach ${age.label} soccer`, item: url },
    ],
  };

  return (
    <div className="paper-grain">
      <JsonLd data={article} />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqJsonLd(g.faqs)} />

      {/* ── Header ── */}
      <header className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-[var(--muted)]">
          <a href="/guides" className="hover:text-[var(--foreground)]">Coaching guides</a>
          <span className="mx-2">/</span>
          <span className="text-[var(--foreground)]">{age.label}</span>
        </nav>
        {/* Title, then a big photo, then the answer: the same order as the article pages. */}
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">
          {age.label} guide · {age.years}
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-extrabold leading-[1.02] tracking-tight sm:text-[56px]">
          How to coach {age.label} soccer
        </h1>
        <figure className="-mx-4 mt-7 sm:mx-0">
          <div className="relative aspect-[3/2] overflow-hidden bg-[var(--pitch-deep)] sm:aspect-[16/9] sm:rounded-3xl">
            <Image
              src={g.photo.src}
              alt={g.photo.alt}
              fill
              priority
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="object-cover"
              style={{ objectPosition: g.photo.focus }}
            />
          </div>
          <figcaption className="mt-2 px-4 text-right text-xs text-[var(--muted)] sm:px-0">
            Photo:{" "}
            <a href={g.photo.creditUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[var(--foreground)]">
              {g.photo.credit}
            </a>{" "}
            on Unsplash
          </figcaption>
        </figure>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start lg:gap-12">
          <p className="max-w-2xl text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{g.quickAnswer}</p>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)]">
            {g.facts.map((f) => (
              <div key={f.label} className="bg-[var(--surface)] px-4 py-3">
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">{f.label}</dt>
                <dd className="mt-1 font-bold leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* ── What they're like ── */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-[0.8fr_1.2fr]">
          <h2 className={H2}>What {age.label} players are like</h2>
          <ul className="space-y-3">
            {g.whatTheyreLike.map((t) => (
              <li key={t} className="flex gap-3 text-lg leading-snug">
                <span aria-hidden className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--cone)]" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── What to work on ── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className={H2}>What to work on with {age.label} players</h2>
        <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">The big idea at this age: {age.bigIdea.toLowerCase()}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {g.workOn.map((w, i) => (
            <div key={w.title} className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <span className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[var(--cone)]">{i + 1}</span>
              <h3 className="mt-2 text-xl font-bold">{w.title}</h3>
              <p className="mt-1 text-[var(--muted)]">{w.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-3xl bg-[var(--surface-2)] p-6">
          <h3 className="font-bold">Skip these for now</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {g.skip.map((s) => (
              <li key={s} className="rounded-full border border-[var(--line-strong)] px-3 py-1 text-sm font-bold text-[var(--muted)] line-through decoration-[var(--cone)] decoration-2">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h3 className="font-bold">Gear for a {age.label} team</h3>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Check what your league provides first. Many hand coaches a bag of balls and cones.{" "}
            <a href="/soccer-gear-guide" className="font-bold text-[var(--pitch)] hover:underline">Full gear guide →</a>
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {guideGear.map((k) => (
              <li key={k}>
                <a href={gearLink(k)} target="_blank" rel={AFFILIATE_REL} className="inline-flex items-center rounded-full bg-[var(--pitch-tint)] px-3 py-1.5 text-sm font-bold text-[var(--pitch-deep)] hover:bg-[var(--grass)]">
                  {GEAR[k].label} →
                </a>
              </li>
            ))}
          </ul>
          <AffiliateNote className="mt-3" />
        </div>
      </section>

      {/* ── A practice, minute by minute ── */}
      <section className="mown-stripes bg-[var(--pitch-deep)] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className={H2}>A {g.practiceLength}-minute {age.label} practice</h2>
            <p className="mt-3 text-lg text-white/80">
              Every practice can follow the same shape: warm up with a ball, two short activities on one skill, a real game, and a huddle.
              Here&apos;s an example for a team of 10.
            </p>
            <p className="mt-3 text-white/80">{age.attention}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={planLink} className="rounded-full bg-[var(--cone)] px-5 py-3 font-bold text-white shadow-[0_3px_0_var(--cone-deep)] transition-transform hover:-translate-y-0.5">
                Open this plan →
              </a>
              <a href={builderLink} className="rounded-full border border-white/40 px-5 py-3 font-bold text-white hover:bg-white/10">
                Build your own {age.label} practice
              </a>
            </div>
          </div>
          <ol className="space-y-2">
            {plan.blocks.map((b, i) => (
              <li key={i} className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.13] px-4 py-3">
                <span className={`h-3.5 w-3.5 shrink-0 rounded-full ring-2 ring-white/80 ${blockColor(b.label)}`} aria-hidden />
                <span className="w-20 shrink-0 text-sm font-bold text-white/80">{b.start}–{b.start + b.minutes} min</span>
                <span className="flex-1">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white/75">{b.label}</span>
                  {b.type === "drill" ? (
                    <a href={`/drills/${b.drill.slug}`} className="font-bold underline decoration-[var(--cone)] decoration-2 underline-offset-4">
                      {b.drill.name}
                    </a>
                  ) : (
                    <span className="font-bold">{b.label === "Huddle" ? "Team talk and cheer" : "Drinks"}</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Game day + mistakes ── */}
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className={H2}>{age.label} game day</h2>
          <ul className="mt-6 space-y-3">
            {g.gameDay.map((t) => (
              <li key={t} className="flex gap-3 leading-snug">
                <span aria-hidden className="mt-0.5 font-extrabold text-[var(--pitch)]">✓</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <a
            href="/playing-time"
            className="mt-6 inline-flex items-center rounded-full bg-[var(--pitch)] px-5 py-3 font-bold text-white hover:bg-[var(--pitch-deep)]"
          >
            Plan fair {age.label} playing time →
          </a>
        </div>
        <div>
          <h2 className={H2}>Mistakes new {age.label} coaches make</h2>
          <div className="mt-6 space-y-3">
            {g.mistakes.map((m) => (
              <div key={m.title} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <h3 className="font-bold">{m.title}</h3>
                <p className="mt-1 text-[var(--muted)]">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Best drills ── */}
      <section className="border-t border-[var(--line)] bg-[var(--surface-2)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className={H2}>Favourite {age.label} drills</h2>
            <a href="/drills" className="font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-4">
              See all {DRILLS.length} drills
            </a>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bestDrills.map((d) => <DrillCard key={d.slug} drill={d} />)}
          </div>
        </div>
      </section>

      <FaqSection faqs={g.faqs} title={`${age.label} soccer: common questions.`} eyebrow="Questions" />

      {/* ── Articles for this age ── */}
      {ageArticles.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
          <h2 className={H2}>More for {age.label} coaches</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ageArticles.map((x) => <ArticleCard key={x.slug} article={x} compact />)}
          </div>
        </section>
      )}

      {/* ── Other ages ── */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Other age groups</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {others.map((o) => (
            <GuideCard key={o.slug} guide={o} compact />
          ))}
        </div>
      </section>
    </div>
  );
}
