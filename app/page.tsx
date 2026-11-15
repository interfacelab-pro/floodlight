import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import coachHuddle from "@/public/photos/coach-huddle.webp";
import firstKick from "@/public/photos/first-kick.webp";
import youngTeam from "@/public/photos/young-team.webp";
import sunnyPark from "@/public/photos/sunny-park.webp";
import { AGE_GROUPS } from "@/lib/coaching/ages";
import { guideForAge } from "@/lib/coaching/guides";
import { buildPlan, planToSearch, type PlanInput } from "@/lib/coaching/plan";
import { getDrill } from "@/lib/coaching/drills";
import { DRILLS } from "@/lib/coaching/drills";
import DrillDiagram from "@/components/coach/DrillDiagram";
import PlanTimeline, { blockColor } from "@/components/coach/PlanTimeline";
import WeeklySignup from "@/components/coach/WeeklySignup";
import FaqSection from "@/components/coach/FaqSection";
import JsonLd from "@/components/JsonLd";
import { HOME_FAQ, faqJsonLd } from "@/lib/coaching/faq";

export const metadata: Metadata = pageMeta({
  title: "Free Youth Soccer Practice Plans for Coaches | Floodlight",
  absoluteTitle: true,
  description:
    "Tell us your team's age, size and what to work on. Get a timed, ready-to-run soccer practice plan for U6, U8, U10 or U12. Free, no sign-up.",
  path: "/",
});

const SAMPLE_INPUT: PlanInput = { age: "u8", players: 10, length: 60, focus: "dribbling" };
const SAMPLE_DRILLS = ["body-part-dribble", "sharks-and-minnows", "gates-dribbling", "dribble-in-to-score"];

const PROMISES = [
  { title: "Nobody waits in a line", body: "Every kid touches the ball within seconds." },
  { title: "The words, not just the drill", body: "Three short things to say for every activity." },
  { title: "A fix for every face", body: "An easier and a harder version under each drill." },
];

export default function Home() {
  const sample = buildPlan(SAMPLE_INPUT, SAMPLE_DRILLS);
  const sampleLink = `/practice-plan?${planToSearch(SAMPLE_INPUT, SAMPLE_DRILLS)}`;
  const hero = getDrill("sharks-and-minnows")!;

  return (
    <div className="overflow-x-clip">
      <JsonLd data={faqJsonLd(HOME_FAQ)} />
      {/* ── Hero ── */}
      <section className="paper-grain relative">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-10 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pb-24 md:pt-20">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-sm font-bold">
              <span className="h-2 w-2 rounded-full bg-[var(--cone)]" /> For U6 to U12 volunteer coaches
            </p>
            <h1 className="mt-5 font-[family-name:var(--font-display)] text-[2.75rem] font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              You said yes to coaching.
              <span className="mt-2 block text-[var(--pitch)]">We&apos;ve got Tuesday&apos;s practice.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
              A timed practice with field pictures and the words to say. Ready in a minute. Free, no account.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/practice-plan"
                className="inline-flex items-center justify-center rounded-full bg-[var(--cone)] px-7 py-4 text-lg font-extrabold text-[var(--foreground)] shadow-[0_4px_0_var(--cone-deep)] transition-transform hover:-translate-y-0.5"
              >
                Build my practice →
              </a>
              <a href={sampleLink} className="inline-flex items-center justify-center rounded-full px-5 py-4 font-bold underline decoration-[var(--cone)] decoration-2 underline-offset-4">
                See an example plan
              </a>
            </div>

          </div>

          {/* A real coach and team, with a peek at the plan Floodlight builds */}
          <div className="relative animate-fade-up [animation-delay:120ms]">
            <div className="absolute -right-5 -top-5 z-10 hidden h-20 w-20 rotate-12 md:block" aria-hidden="true">
              <svg viewBox="0 0 26 26" className="h-full w-full drop-shadow-md">
                <path d="M13 2 L21.5 21 H4.5 Z" fill="var(--cone)" />
                <path d="M9.6 12.5 h6.8 l1.3 3 H8.3 Z" fill="#fff" opacity="0.9" />
                <rect x="2" y="21" width="22" height="3" rx="1.5" fill="var(--cone-deep)" />
              </svg>
            </div>
            <Image
              src={coachHuddle}
              alt="A youth soccer coach in a huddle with a team of young players"
              priority
              placeholder="blur"
              sizes="(min-width: 768px) 45vw, 100vw"
              className="aspect-[4/3] w-full rounded-[28px] object-cover object-[50%_50%] shadow-[0_24px_50px_-20px_rgba(22,36,27,0.45)] md:aspect-square"
            />
            {/* Sits just under the photo (never over it), so the kids' feet stay visible at every size. */}
            <div className="relative mx-4 -mt-4 -rotate-1 rounded-2xl bg-[var(--surface)] p-4 shadow-[0_16px_40px_-12px_rgba(22,36,27,0.5)] sm:mr-auto sm:w-72 md:-ml-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">U8 · 60 min · Dribbling</p>
              <div className="mt-2"><PlanTimeline blocks={sample.blocks} total={60} /></div>
              <ol className="mt-2 space-y-1 text-sm">
                {sample.blocks.filter((b) => b.type === "drill").map((b, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${blockColor(b.label)}`} />
                    <span className="font-bold">{b.type === "drill" ? b.drill.name : ""}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="scroll-mt-20 border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">How it works</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight tracking-tight">
                From the car park to kick-off in about a minute.
              </h2>
              <ol className="mt-8 space-y-6">
                {[
                  ["Pick four things", "Age, team size, practice length and what to work on."],
                  ["Get a timed practice", "Warm-up, two activities, a game and a huddle, with water breaks."],
                  ["Swap, print or share", "Don't like a drill? Swap it. Then print it or send it to your phone."],
                ].map(([t, b], i) => (
                  <li key={t} className="flex gap-5">
                    <span className="font-[family-name:var(--font-display)] text-5xl font-extrabold leading-none text-[var(--cone)]">{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-bold">{t}</h3>
                      <p className="mt-1 text-[var(--muted)]">{b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Clipboard preview of a real plan */}
            <div className="relative mx-auto w-full max-w-md">
            <div className="relative -rotate-1 rounded-[28px] bg-[#8a6a43] p-3 shadow-[0_24px_50px_-20px_rgba(22,36,27,0.45)]">
                <div className="absolute left-1/2 top-0 h-7 w-28 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-[#b8bcc0] shadow-inner" aria-hidden="true" />
                <div className="rounded-[20px] bg-[var(--surface)] p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">U8 · 10 players · 60 min · Dribbling</p>
                  <div className="mt-3"><PlanTimeline blocks={sample.blocks} total={60} /></div>
                  <ol className="mt-3 space-y-1.5 text-sm">
                    {sample.blocks.filter((b) => b.type === "drill").map((b, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${blockColor(b.label)}`} />
                        <span className="w-12 tabular-nums text-[var(--muted)]">{b.start}–{b.start + b.minutes}</span>
                        <span className="font-bold">{b.type === "drill" ? b.drill.name : ""}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-4 overflow-hidden rounded-xl">
                    <DrillDiagram kind={hero.diagram} title={hero.name} />
                  </div>
                  <p className="mt-3 rounded-lg border-2 border-dashed border-[var(--cone)] bg-[var(--cone-tint)]/60 px-3 py-2 text-sm font-bold">
                    &ldquo;{hero.coachSays[0]}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Promises ── */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-[0.8fr_1fr] md:py-24">
        <Image
          src={firstKick}
          alt="A young player kicking a soccer ball during a game"
          placeholder="blur"
          sizes="(min-width: 768px) 40vw, 100vw"
          className="aspect-[4/3] w-full rounded-[28px] object-cover object-[50%_50%] md:aspect-[4/5] md:object-[38%_50%]"
        />
        <div>
          <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight tracking-tight">
            Written for the parent holding the bag of balls.
          </h2>
          <ul className="mt-8 grid gap-6">
          {PROMISES.map((p) => (
            <li key={p.title} className="border-l-4 border-[var(--cone)] pl-4">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight">{p.title}</h3>
              <p className="mt-1 text-[var(--muted)]">{p.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 font-bold">
          <a href="/drills" className="underline decoration-[var(--cone)] decoration-2 underline-offset-4">
            Browse all {DRILLS.length} drills →
          </a>
        </p>
        </div>
      </section>

      {/* ── Age groups ── */}
      <section className="border-t border-[var(--line)] bg-[var(--surface-2)]">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 md:py-20">
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight">What to expect at each age</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AGE_GROUPS.map((a) => (
              <a key={a.id} href={`/guides/${guideForAge(a.id).slug}`} className="group flex flex-col rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--line-strong)]">
                <div className="flex items-baseline justify-between">
                  <span className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[var(--pitch)]">{a.label}</span>
                  <span className="text-sm font-bold text-[var(--muted)]">{a.years}</span>
                </div>
                <p className="mt-3 text-sm font-bold">Plays {a.gameFormat}</p>
                <p className="mt-2 flex-1 text-sm text-[var(--muted)]">{a.bigIdea}</p>
                <span className="mt-4 text-sm font-bold text-[var(--pitch)] group-hover:underline">{a.label} coaching guide →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── First season + playing time ── */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 md:pt-24">
        <div className="grid gap-4 md:grid-cols-2">
          <a href="/first-season" className="group overflow-hidden rounded-[32px] border border-[var(--line)] bg-[var(--surface)] transition-transform hover:-translate-y-1">
            <Image
              src={youngTeam}
              alt="Young players chasing the ball together in a game"
              placeholder="blur"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-[16/9] w-full object-cover object-[50%_50%]"
            />
            <div className="p-8 pt-6">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">First season kit</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight group-hover:underline">
              Just volunteered? Start here.
            </h2>
            <p className="mt-2 text-[var(--muted)]">A checklist, a welcome email for parents, the gear list and an 8-week plan.</p>
            </div>
          </a>
          <a href="/playing-time" className="group flex flex-col justify-end rounded-[32px] bg-[var(--pitch)] p-8 text-white transition-transform hover:-translate-y-1">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">Playing time planner</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight group-hover:underline">
              Fair minutes for every kid, sorted before kick-off.
            </h2>
            <p className="mt-2 text-white/80">Type your players&apos; names. Get a sub card for game day. Keepers rotate too.</p>
          </a>
        </div>
      </section>

      {/* ── Questions coaches ask (also used for Google and AI answers) ── */}
      <FaqSection faqs={HOME_FAQ} title="Answers for first-time youth soccer coaches." />

      {/* ── Weekly email ── */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-24">
        {/* Photo as its own panel (not a background), so the kids are never cropped out on wide screens. */}
        <div className="grid overflow-hidden rounded-[32px] bg-[var(--pitch-deep)] text-white lg:grid-cols-[1.1fr_1fr]">
          <div className="order-2 p-8 md:p-12 lg:order-1">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              A fresh practice in your inbox every week of the season.
            </h2>
            <p className="mt-3 text-white/80">One email a week, one ready-to-run plan. Unsubscribe with one click.</p>
            <div className="mt-6"><WeeklySignup /></div>
          </div>
          <Image
            src={sunnyPark}
            alt="Kids playing soccer together in a sunny park"
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="order-1 aspect-[16/10] h-full w-full object-cover object-[54%_70%] lg:order-2 lg:aspect-auto"
          />
        </div>
      </section>
    </div>
  );
}
