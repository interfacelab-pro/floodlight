/**
 * Floodlight Season Packs: printable PDFs sold on Etsy, one per age group.
 *
 * Everything in the packs comes from the same coaching content as the website
 * (drills, age guides, the 8-week season plan, the playing-time planner), so the
 * packs stay in step with the site. Run `node scripts/season-pack/build.mjs` to
 * rebuild the PDFs and the Etsy listing photos into products/season-pack/.
 */
import { renderToStaticMarkup } from "react-dom/server";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import DrillDiagram, { hasScene } from "@/components/coach/DrillDiagram";
import {
  Ball,
  Coach as DgCoach,
  Cone as DgCone,
  Move,
  Player,
  THEME_VARS,
  type P,
} from "@/components/coach/diagram-kit";
import { DRILLS } from "@/lib/coaching/drills";
import { FOCUS_OPTIONS, getAgeGroup } from "@/lib/coaching/ages";
import {
  buildPlan,
  rankCandidates,
  SLOTS,
  type Plan,
  type PlanBlock,
} from "@/lib/coaching/plan";
import {
  buildRotation,
  FORMAT_PRESETS,
  periodName,
} from "@/lib/coaching/rotation";
import { COACH_TIPS, SEASON } from "@/lib/coaching/season";
import { GUIDES } from "@/lib/coaching/guides";
import type { Age, Drill } from "@/lib/coaching/types";
import { SIDELINE, buildCheck } from "./sideline";

// Stop the build if any drill is missing its short sideline wording or a line runs long.
buildCheck();
// Stop the build if any drill has no picture of its own.
const noPicture = DRILLS.filter((d) => !hasScene(d.slug)).map((d) => d.slug);
if (noPicture.length)
  throw new Error(
    `Drills with no picture in components/coach/drill-scenes.tsx: ${noPicture.join(", ")}`,
  );

export const AGES: Age[] = ["u6", "u8", "u10", "u12"];

/** Typical roster used for the bag lists. */
const ROSTER: Record<Age, number> = { u6: 8, u8: 8, u10: 12, u12: 14 };
/** Squad sizes that get a ready-made playing-time chart, grouped by printed page. Two to a page keeps the rows tall enough to write names in. */
const CHART_PAGES: Record<Age, number[][]> = {
  u6: [
    [5, 6],
    [7, 8],
    [9, 10],
  ],
  u8: [
    [5, 6],
    [7, 8],
    [9, 10],
  ],
  u10: [
    [8, 9],
    [10, 11],
    [12, 13],
  ],
  u12: [
    [10, 11],
    [12, 13],
    [14, 15],
  ],
};
const SQUADS: Record<Age, number[]> = Object.fromEntries(
  Object.entries(CHART_PAGES).map(([a, pages]) => [a, pages.flat()]),
) as Record<Age, number[]>;
const BALL: Record<Age, number> = { u6: 3, u8: 3, u10: 4, u12: 4 };

export const PRICE = { single: "7.99", bundle: "19.99" };

const FONTS =
  "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&display=block";

const SLOT_COLOR: Record<string, { bg: string; fg: string }> = {
  "Warm-up": { bg: "#f26a21", fg: "#fff" },
  "Activity 1": { bg: "#4fb36b", fg: "#fff" },
  "Activity 2": { bg: "#8b7cf0", fg: "#fff" },
  "Game time": { bg: "#e8557a", fg: "#fff" },
  "Water break": { bg: "#8ec5e8", fg: "#16241b" },
  Huddle: { bg: "#ffd166", fg: "#16241b" },
  "Swap-in": { bg: "#1d5a34", fg: "#fff" },
};

/** Darker shade of each slot color, for text on white. */
const SLOT_INK: Record<string, string> = {
  "Warm-up": "#b9460c",
  "Activity 1": "#2c7343",
  "Activity 2": "#5545c2",
  "Game time": "#b3304f",
  "Swap-in": "#1d5a34",
};

/** Pale shade of each slot color, behind the line to say. */
const SLOT_TINT: Record<string, string> = {
  "Warm-up": "#fdeadd",
  "Activity 1": "#e2f3e7",
  "Activity 2": "#ebe8fc",
  "Game time": "#fbe4ea",
  "Swap-in": "#e1ecd9",
};

const PHASE_LABEL: Record<Drill["phase"], string> = {
  warmup: "Warm-up",
  activity: "Activity",
  game: "Game",
};

const clock = (m: number) =>
  `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
const focusLabel = (f: string) =>
  FOCUS_OPTIONS.find((o) => o.id === f)?.label ?? f;
const guideFor = (age: Age) => GUIDES.find((g) => g.age === age)!;
const formatLabel = (age: Age) => FORMAT_PRESETS[age].label.split(" · ")[1];

// ───────────────────────────── Season content ─────────────────────────────

export interface Week {
  week: (typeof SEASON)[number];
  plan: Plan;
  /** For drills the team has played before: slot → the week it first appeared. */
  back: Record<number, number>;
}

/** Eight practices for one age group. Each week uses fresh drills where it can; week 8 brings back their favorites. */
export function seasonPlans(age: Age): { weeks: Week[]; swapIns: Drill[] } {
  const length = guideFor(age).practiceLength;
  const players = ROSTER[age];
  const used = new Set<string>();
  const first = new Map<string, number>(); // slug → week it first appeared
  const last = new Map<string, number>(); // slug → week it last appeared
  const weeks = SEASON.map((wk) => {
    const input = { age, players, length, focus: wk.focus };
    const picks: string[] = [];
    SLOTS.forEach(({ phase }) => {
      const ranked = rankCandidates(phase, input).filter(
        (d) => !picks.includes(d.slug),
      );
      let choice: Drill | undefined;
      if (wk.week === 8)
        choice = [...ranked]
          .filter((d) => used.has(d.slug))
          .sort((a, b) => b.fun - a.fun)[0];
      // A fresh drill if there is one. If the age has run out, bring back the one
      // played longest ago, so repeats are spread out instead of back to back.
      choice ??=
        ranked.find((d) => !used.has(d.slug)) ??
        [...ranked].sort(
          (a, b) => (last.get(a.slug) ?? 0) - (last.get(b.slug) ?? 0),
        )[0];
      picks.push(choice.slug);
    });
    const back: Record<number, number> = {};
    picks.forEach((slug, slot) => {
      const seen = first.get(slug);
      if (seen) back[slot] = seen;
      else first.set(slug, wk.week);
      last.set(slug, wk.week);
      if (wk.week !== 8) used.add(slug);
    });
    return { week: wk, plan: buildPlan(input, picks), back };
  });
  const order = { warmup: 0, activity: 1, game: 2 };
  const swapIns = DRILLS.filter(
    (d) => d.ages.includes(age) && !used.has(d.slug),
  )
    .sort((a, b) => b.fun - a.fun || order[a.phase] - order[b.phase])
    .slice(0, 6)
    .sort((a, b) => order[a.phase] - order[b.phase]);
  return { weeks, swapIns };
}

// ───────────────────────────── Building blocks ─────────────────────────────

function Cone({
  size = 22,
  light = false,
}: {
  size?: number;
  light?: boolean;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <path d="M13 2 L21.5 21 H4.5 Z" fill="var(--cone)" />
      <path d="M9.6 12.5 h6.8 l1.3 3 H8.3 Z" fill="#fff" opacity="0.9" />
      <rect
        x="2"
        y="21"
        width="22"
        height="3"
        rx="1.5"
        fill={light ? "#ffb487" : "var(--cone-deep)"}
      />
    </svg>
  );
}

function Wordmark({
  size = 13,
  light = false,
}: {
  size?: number;
  light?: boolean;
}) {
  return (
    <span
      className="wordmark"
      style={{ fontSize: `${size}pt`, color: light ? "#fff" : "var(--ink)" }}
    >
      <Cone size={size * 1.45} light={light} />
      Floodlight
    </span>
  );
}

function Page({
  n,
  kicker,
  section,
  children,
  className = "",
}: {
  n: number;
  kicker: string;
  section: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`page ${className}`} data-page={n} id={`p${n}`}>
      <header className="ph">
        <span>{kicker}</span>
        <span>{section}</span>
      </header>
      <div className="pb">{children}</div>
      <footer className="pf">
        <Wordmark size={8.5} />
        <span>
          More practices and free coaching tools at{" "}
          <a href="https://playfloodlight.com">playfloodlight.com</a>
        </span>
        <span className="pn">{n}</span>
      </footer>
    </section>
  );
}

/** Small line icons for the "you need" list, so it scans like a recipe's ingredients. */
function NeedIcon({ text }: { text: string }) {
  const t = text.toLowerCase();
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.4 };
  let shape: ReactNode;
  const thing = /ball|cone|disc|marker|goal|net|pinnie/.test(t);
  if (
    /yard|\byd\b/.test(t) ||
    (!thing && /space|field|area|half|grid|channel|lane|box|triangle/.test(t))
  )
    shape = (
      <>
        <rect x="1.5" y="3" width="13" height="10" rx="1" {...stroke} />
        <path d="M8 3v10" {...stroke} />
      </>
    );
  else if (/ball/.test(t))
    shape = (
      <>
        <circle cx="8" cy="8" r="5.6" {...stroke} />
        <path d="M8 5.2l2.4 1.8-.9 2.8H6.5l-.9-2.8z" fill="currentColor" />
      </>
    );
  else if (/cone|disc|marker/.test(t))
    shape = <path d="M8 2.5L12.5 13h-9z" {...stroke} />;
  else if (/goal|net/.test(t)) shape = <path d="M2 13V4h12v9" {...stroke} />;
  else if (/^groups? of|players|pairs? of/.test(t))
    shape = (
      <>
        <circle cx="5.5" cy="5.5" r="2.2" {...stroke} />
        <circle cx="11" cy="5.5" r="2.2" {...stroke} />
        <path d="M1.8 13c.4-2.6 1.8-4 3.7-4s3.3 1.4 3.7 4M8.6 11.2c.5-1.4 1.3-2.2 2.4-2.2 1.9 0 3.2 1.4 3.6 4" {...stroke} />
      </>
    );
  else if (/pinnie|bib|vest|shirt/.test(t))
    shape = <path d="M5 2.5l3 1.5 3-1.5 3 2.5-2 2v7H4V7L2 5z" {...stroke} />;
  else shape = <circle cx="8" cy="8" r="2.2" fill="currentColor" />;
  return (
    <svg className="ni" viewBox="0 0 16 16" aria-hidden="true">
      {shape}
    </svg>
  );
}

/** Letters that point at the parts of the example card on the "How it works" page. */
const CALLOUTS = "ABCDEFGH";

function DrillCard({
  drill,
  label,
  minutes,
  start,
  back,
  callouts = false,
}: {
  drill: Drill;
  label: string;
  minutes?: number;
  start?: number;
  /** Week this drill first appeared, if the team has played it before. */
  back?: number;
  /** Show the A–H letters used on the "How it works" page. */
  callouts?: boolean;
}) {
  const color = (SLOT_COLOR[label] ?? SLOT_COLOR["Swap-in"]).bg;
  const ink = SLOT_INK[label] ?? SLOT_INK["Swap-in"];
  const tint = SLOT_TINT[label] ?? SLOT_TINT["Swap-in"];
  const timed = start != null && minutes != null;
  const side = SIDELINE[drill.slug];
  const co = (i: number) =>
    callouts ? <i className="co">{CALLOUTS[i]}</i> : null;
  return (
    <article
      className="drill"
      style={
        { "--slot": color, "--slot-ink": ink, "--slot-tint": tint } as CSSProperties
      }
    >
      <header className="dh">
        <div className="when">
          {co(0)}
          <b className={timed ? undefined : "word"}>
            {timed ? clock(start) : PHASE_LABEL[drill.phase]}
          </b>
          <span>{timed ? label : "Swap-in"}</span>
          {timed ? <span>{minutes} min</span> : null}
        </div>
        <div className="what">
          {co(1)}
          <h3>
            {drill.name}
            {back ? <span className="again">Back from week {back}</span> : null}
          </h3>
          <p className="sum">{side.sum}</p>
        </div>
        <p className="hit">
          {co(7)}
          <span className="box" />
          Kids loved it
        </p>
      </header>
      <div className="db">
        <div className="setup">
          <div className="diagram">
            {co(2)}
            <DrillDiagram slug={drill.slug} title={drill.name} theme="paper" />
          </div>
          <div className="gear">
            {co(3)}
            <ul className="need">
              {side.gear.map((e) => (
                <li key={e}>
                  <NeedIcon text={e} />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="run">
          <div className="do">
            {co(4)}
            <ol className="steps">
              {side.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </div>
          <div className="say">
            {co(5)}
            <span>Say</span>
            <p>“{side.say}”</p>
          </div>
          <div className="change">
            {co(6)}
            <dl className="adj">
              <div>
                <dt>Too hard?</dt>
                <dd>{side.easier}</dd>
              </div>
              <div>
                <dt>Too easy?</dt>
                <dd>{side.harder}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </article>
  );
}

function Drop() {
  return (
    <svg className="drop" viewBox="0 0 12 14" aria-hidden="true">
      <path
        d="M6 1C6 1 1.6 6.2 1.6 9a4.4 4.4 0 0 0 8.8 0C10.4 6.2 6 1 6 1z"
        fill="currentColor"
      />
    </svg>
  );
}

const listOf = (xs: string[]) =>
  xs.length > 1
    ? `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`
    : (xs[0] ?? "");

function Timeline({ plan }: { plan: Plan }) {
  const total = plan.blocks.reduce((t, b) => t + b.minutes, 0);
  const water = plan.blocks.filter((b) => b.label === "Water break");
  const huddle = plan.blocks.find((b) => b.label === "Huddle");
  return (
    <div className="timeline">
      <div className="strip">
        {plan.blocks.map((b, i) => {
          const c = SLOT_COLOR[b.label] ?? SLOT_COLOR["Swap-in"];
          const wide = b.minutes / total >= 0.12;
          return (
            <div
              key={i}
              className={wide ? "blk" : "blk slim"}
              style={{ flex: b.minutes, background: c.bg, color: c.fg }}
            >
              {wide ? (
                <>
                  <b>{b.label}</b>
                  <span>{b.minutes} min</span>
                </>
              ) : b.label === "Water break" ? (
                <Drop />
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="ticks">
        {plan.blocks.map((b, i) => (
          <span key={i} style={{ flex: b.minutes }}>
            {b.type === "drill" ? clock(b.start) : ""}
          </span>
        ))}
        <span className="end">{clock(total)}</span>
      </div>
      <p className="tl-note">
        {water.length ? (
          <>
            <Drop /> Water {water.length === 1 ? "break" : "breaks"} at{" "}
            {listOf(water.map((b) => clock(b.start)))} ·{" "}
          </>
        ) : null}
        {huddle ? `Huddle at ${clock(huddle.start)} · ` : ""}
        Times count from the start of practice
      </p>
    </div>
  );
}

const drillBlocks = (plan: Plan) =>
  plan.blocks.filter(
    (b): b is Extract<PlanBlock, { type: "drill" }> => b.type === "drill",
  );

/**
 * Lines to write on. With `auto` the page adds as many as fit the room left
 * (see the script in doc()), so a page never ends in a blank gap.
 */
function Lines({ n = 1, auto = false }: { n?: number; auto?: boolean }) {
  return (
    <div className={auto ? "lines auto" : "lines"}>
      {Array.from({ length: auto ? 0 : n }).map((_, i) => (
        <div key={i} />
      ))}
    </div>
  );
}

/** A field with a label and a line to write on. */
function Field({ label }: { label: string }) {
  return (
    <span>
      {label} <i />
    </span>
  );
}

function KeySwatch({ w = 34, children }: { w?: number; children: ReactNode }) {
  return (
    <svg
      className="ks"
      viewBox={`0 0 ${w} 14`}
      style={{ ...THEME_VARS.paper, width: `${w * 0.92}pt` }}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/** What the shapes and lines in the drill pictures mean. */
function DiagramKey() {
  const line: P[] = [
    [1, 7],
    [33, 7],
  ];
  return (
    <div className="key">
      <span className="label">Reading the pictures</span>
      <ul>
        <li>
          <KeySwatch w={14}>
            <Player at={[7, 7]} />
          </KeySwatch>
          <span>
            <b>Your players</b>
          </span>
        </li>
        <li>
          <KeySwatch w={14}>
            <Player at={[7, 7]} team="b" />
          </KeySwatch>
          <span>
            <b>The other team</b>, a defender or a tagger
          </span>
        </li>
        <li>
          <KeySwatch w={14}>
            <Player at={[7, 7]} team="c" />
          </KeySwatch>
          <span>
            <b>A third team</b>, or players waiting
          </span>
        </li>
        <li>
          <KeySwatch w={14}>
            <DgCoach at={[7, 7]} />
          </KeySwatch>
          <span>
            <b>You</b>, the coach
          </span>
        </li>
        <li>
          <KeySwatch w={14}>
            <DgCone at={[7, 8]} />
          </KeySwatch>
          <span>
            <b>Cone</b>
          </span>
        </li>
        <li>
          <KeySwatch w={14}>
            <Ball at={[7, 7]} />
          </KeySwatch>
          <span>
            <b>Ball</b>
          </span>
        </li>
        <li>
          <KeySwatch>
            <Move pts={line} />
          </KeySwatch>
          <span>
            <b>Dribble</b>: moving with the ball
          </span>
        </li>
        <li>
          <KeySwatch>
            <Move kind="pass" pts={line} />
          </KeySwatch>
          <span>
            <b>Pass or shot</b>: the ball travels
          </span>
        </li>
        <li>
          <KeySwatch>
            <Move kind="run" pts={line} />
          </KeySwatch>
          <span>
            <b>Run</b>: moving without the ball
          </span>
        </li>
      </ul>
    </div>
  );
}

function Check({ children }: { children: ReactNode }) {
  return (
    <li className="check">
      <span className="box" />
      <span>{children}</span>
    </li>
  );
}

// ───────────────────────────── Pages ─────────────────────────────

interface PageDef {
  toc?: string;
  render: (n: number, ctx: Ctx) => ReactNode;
}
interface Ctx {
  pageOf: (toc: string) => number;
  has: (toc: string) => boolean;
  total: number;
}

function cover(age: Age, pageCount: number, compact = false): ReactNode {
  const g = getAgeGroup(age);
  const guide = guideFor(age);
  const squads = SQUADS[age];
  return (
    <section className={`page cover ${compact ? "compact" : ""}`}>
      <svg
        className="cover-field"
        viewBox="0 0 816 1056"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <rect
            key={i}
            x="0"
            y={i * 120}
            width="816"
            height="60"
            fill="#fff"
            opacity="0.035"
          />
        ))}
      </svg>
      <div className="cover-in">
        <Wordmark size={15} light />
        <div className="cover-main">
          <p className="cover-kicker">Season Pack · {g.years}</p>
          <h1 className="cover-age">{g.label}</h1>
          <h2 className="cover-title">Soccer practices, ready to run</h2>
          <p className="cover-sub">
            Eight {guide.practiceLength}-minute practices for volunteer coaches.
            Every minute planned, every drill drawn, and the words to say.
          </p>
        </div>
        <ul className="cover-list">
          <li>
            <b>8</b> timed practices with field diagrams
          </li>
          <li>
            <b>{squads.length}</b> playing-time charts ({squads[0]}–
            {squads[squads.length - 1]} players)
          </li>
          <li>
            <b>Plus</b> game-day sheet, roster, parent email and awards
          </li>
        </ul>
        <p className="cover-foot">
          {pageCount} pages · US Letter · Print at home or use on your phone
        </p>
      </div>
    </section>
  );
}

function packPages(age: Age): { pages: PageDef[]; weeks: Week[] } {
  const g = getAgeGroup(age);
  const guide = guideFor(age);
  const { weeks, swapIns } = seasonPlans(age);
  const kicker = `${g.label} Season Pack`;
  const years = g.years.toLowerCase();
  const pages: PageDef[] = [];

  // Start here
  pages.push({
    toc: "Start here",
    render: (n, ctx) => (
      <Page n={n} kicker={kicker} section="Start here">
        <h1>You said yes. Here’s your season.</h1>
        <p className="lede">
          This pack covers the whole season for {g.label} ({years}): what to do
          before the first practice, eight ready-to-run practices, and what to
          bring on game day. You don’t need to know soccer. Follow the page.
        </p>
        <div className="steps3">
          <div>
            <span className="num">1</span>
            <h3>Before the season</h3>
            <p>
              Read about your players on page {ctx.pageOf("Your players")}, work
              through the checklist on page {ctx.pageOf("Checklist")} and send
              the parent email on page {ctx.pageOf("Parent email")}.
            </p>
          </div>
          <div>
            <span className="num">2</span>
            <h3>Every week</h3>
            <p>
              Print that week’s two pages on one sheet, front and back. Arrive
              15 minutes early, set out the cones, and follow the times on the
              page.
            </p>
          </div>
          <div>
            <span className="num">3</span>
            <h3>Game day</h3>
            <p>
              Count the kids who showed up, find that chart on pages{" "}
              {ctx.pageOf("Playing time")}–{ctx.pageOf("Game day sheet") - 1}{" "}
              and write their names next to the numbers.
            </p>
          </div>
        </div>
        <h2 className="mt">What’s inside</h2>
        <ol className="toc">
          {[
            [
              "Your players",
              `What ${years.replace("ages ", "")}-year-olds are like, and what to teach`,
            ],
            [
              "Season at a glance",
              "The eight weeks, your game schedule and the games they loved",
            ],
            [
              "Checklist",
              "Before the season, before practice one, before game one",
            ],
            ["How it works", "How to read a practice page, and how to print it"],
            ...weeks.map((w) => [
              `Week ${w.week.week}`,
              `${w.week.theme}${/[?!]$/.test(w.week.theme) ? "" : ":"} ${w.week.idea}`,
            ]),
            [
              "Swap-in games",
              `${swapIns.length === 1 ? "One more game" : `${swapIns.length} more games`} for when you want a change`,
            ],
            ["Game day", "A simple routine and what to say"],
            ["Playing time", "Fair subs, already worked out"],
            ["Game day sheet", "Fill in one per game"],
            ["Roster", "Players and parent contacts"],
            ["Snack sign-up", "One family per game, and a helper at practice"],
            ["Parent email", "A welcome email and two texts, ready to send"],
            ["What if", "Fixes for the moments that go wrong"],
            ["Blank practice plan", "Make your own"],
            ["Awards", "End-of-season ideas and a certificate"],
          ]
            .filter(([t]) => ctx.has(t))
            .map(([t, d]) => (
              <li key={t}>
                <a href={`#p${ctx.pageOf(t)}`}>
                  <span className="t">{t}</span>
                  <span className="d">{d}</span>
                  <span className="p">{ctx.pageOf(t)}</span>
                </a>
              </li>
            ))}
        </ol>
      </Page>
    ),
  });

  // Your players
  pages.push({
    toc: "Your players",
    render: (n) => (
      <Page n={n} kicker={kicker} section="Your players" className="spread">
        <div>
          <h1>Coaching {g.label}</h1>
          <p className="lede">{guide.quickAnswer}</p>
        </div>
        <div className="facts">
          {guide.facts.map((f) => (
            <div key={f.label}>
              <span className="label">{f.label}</span>
              <b>{f.value}</b>
            </div>
          ))}
        </div>
        <div className="big-idea">
          <span className="label">The big idea</span>
          <p>{g.bigIdea}</p>
        </div>
        <div className="two players">
          <div>
            <h3>What they’re like</h3>
            <ul className="dots">
              {guide.whatTheyreLike.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h3 className="mt-s">Skip these</h3>
            <p className="skip">
              {guide.skip.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </p>
          </div>
          <div>
            <h3>What to work on</h3>
            <dl className="work">
              {guide.workOn.map((w) => (
                <div key={w.title}>
                  <dt>{w.title}</dt>
                  <dd>{w.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mistakes-box">
          <h3>Mistakes almost every new coach makes</h3>
          <dl className="mistakes">
            {guide.mistakes.map((m) => (
              <div key={m.title}>
                <dt>{m.title}</dt>
                <dd>{m.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Page>
    ),
  });

  // Season at a glance
  pages.push({
    toc: "Season at a glance",
    render: (n, ctx) => (
      <Page n={n} kicker={kicker} section="Season at a glance">
        <h1>Eight weeks on one page</h1>
        <p className="lede">
          Each week builds on the last. Write in your practice dates and your
          games, and keep this page at the front of your binder. Week 8 brings
          back the games your team liked best, so note the hits as you go.
        </p>
        <div className="grow col season-wrap">
          <table className="season">
            <thead>
              <tr>
                <th>Week</th>
                <th>Date</th>
                <th>Theme</th>
                <th>What it’s about</th>
                <th>Page</th>
              </tr>
            </thead>
            <tbody>
              {weeks.map((w) => (
                <tr key={w.week.week}>
                  <td className="wk">{w.week.week}</td>
                  <td className="blank">
                    <i />
                  </td>
                  <td className="th">
                    <b>{w.week.theme}</b>
                    <span className="focus">{focusLabel(w.week.focus)}</span>
                  </td>
                  <td>
                    {w.week.idea}
                    <span className="games">
                      {drillBlocks(w.plan)
                        .map((b) => b.drill.name)
                        .join(" · ")}
                    </span>
                  </td>
                  <td className="pg">
                    <a href={`#p${ctx.pageOf(`Week ${w.week.week}`)}`}>
                      {ctx.pageOf(`Week ${w.week.week}`)}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="under">
          <div>
            <span className="label">Our games</span>
            <table className="grid sched">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Opponent</th>
                  <th>Field</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i}>
                    <td />
                    <td />
                    <td />
                    <td />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="col">
            <span className="label">Games they loved</span>
            <Lines auto />
          </div>
        </div>
      </Page>
    ),
  });

  // Checklist + bag
  pages.push({
    toc: "Checklist",
    render: (n, ctx) => (
      <Page n={n} kicker={kicker} section="Checklist">
        <h1>Before the first whistle</h1>
        <div className="two grow checklist">
          <div className="col spread">
            <div>
              <h3>Before the season</h3>
              <ul className="checks">
                <Check>
                  Find your league’s rules: game format, game length, sub rules
                  and heading rule.
                </Check>
                <Check>
                  Get your roster and every parent’s contact details from the
                  league. Fill in page {ctx.pageOf("Roster")}.
                </Check>
                <Check>
                  Finish any background check or safety course your league
                  needs.
                </Check>
                <Check>
                  Ask one parent to be your assistant coach. You’ll want a
                  second adult at every practice.
                </Check>
                <Check>
                  Send the welcome email to parents (page{" "}
                  {ctx.pageOf("Parent email")}).
                </Check>
              </ul>
            </div>
            <div>
              <h3>Before practice one</h3>
              <ul className="checks">
                <Check>Pack your coach bag (list on the right).</Check>
                <Check>
                  Print week 1 (page {ctx.pageOf("Week 1")}) and read it once.
                </Check>
                <Check>
                  Check where you’re practicing and how much space you get.
                </Check>
                <Check>
                  Learn names. Masking tape on shirts works on day one.
                </Check>
                <Check>Plan to arrive 15 minutes early to set out cones.</Check>
              </ul>
            </div>
            <div>
              <h3>Before game one</h3>
              <ul className="checks">
                <Check>
                  Print the playing-time charts (page{" "}
                  {ctx.pageOf("Playing time")}) and a game day sheet.
                </Check>
                <Check>
                  Confirm uniform colors, game time, field and arrival time
                  with parents.
                </Check>
                <Check>Pick a 10-minute warm-up the kids already know.</Check>
                <Check>
                  Pass around the snack sign-up (page{" "}
                  {ctx.pageOf("Snack sign-up")}), if your league does snacks.
                </Check>
                <Check>
                  Choose one simple goal for the team, like “Try a move to beat
                  someone.”
                </Check>
              </ul>
            </div>
          </div>
          <div className="bag col">
            <h3>The coach bag</h3>
            <ul className="checks">
              <Check>
                <b>Balls.</b> One per player plus two spares. Size {BALL[age]}{" "}
                for {g.label}.
              </Check>
              <Check>
                <b>Disc cones.</b> At least 20, in two colors if you can.
              </Check>
              <Check>
                <b>Pinnies.</b> Enough for half the team, in a color that
                stands out from your uniforms.
              </Check>
              <Check>
                <b>Ball pump and needle.</b> A soft ball ruins a drill.
              </Check>
              <Check>
                <b>Small goals.</b> Pop-up goals are handy. Cones work if you
                don’t have them.
              </Check>
              <Check>
                <b>First-aid kit and ice packs,</b> plus your roster with parent
                phone numbers.
              </Check>
              <Check>
                <b>Water.</b> Spare bottles for the kid who forgets theirs.
              </Check>
              <Check>
                <b>A watch or phone timer.</b> The plans run on minutes.
              </Check>
              <Check>
                <b>This week’s plan</b> on a clipboard, with a pen for notes.
              </Check>
            </ul>
            <div className="tip">
              <span className="label">Good to know</span>
              <p>
                Masking tape and a marker make instant name tags, and a whistle
                is optional. A loud “Freeze!” works better with young kids.
              </p>
            </div>
          </div>
        </div>
        <div className="band">
          <p className="band-head">
            <b className="label">No laps. No lines. No lectures.</b> A rule of
            thumb youth coaches swear by. When a practice feels flat, one of
            these is usually why.
          </p>
          <div className="band-cols three">
            <div>
              <h3>No laps</h3>
              <p>
                Warm up with a ball at every foot. Running laps teaches nothing
                and bores them.
              </p>
            </div>
            <div>
              <h3>No lines</h3>
              <p>
                Kids standing in line aren’t playing. More than two waiting?
                Make a second group.
              </p>
            </div>
            <div>
              <h3>No lectures</h3>
              <p>
                Explain in 30 seconds, show it once, then say “Go!” They learn
                by playing.
              </p>
            </div>
          </div>
        </div>
      </Page>
    ),
  });

  // How it works. Sits on an even page so each week starts on a right-hand page
  // and prints as one sheet, front and back.
  const example = drillBlocks(weeks[0].plan)[0];
  pages.push({
    toc: "How it works",
    render: (n, ctx) => (
      <Page n={n} kicker={kicker} section="How it works" className="how-page spread">
        <div>
          <h1>How a practice page works</h1>
          <p className="lede">
            Every practice is two pages with four games, in the order you’ll
            run them. Each game is one card. Here is the first card from week
            1, with a letter on each part.
          </p>
        </div>
        <DrillCard
          drill={example.drill}
          label={example.label}
          minutes={example.minutes}
          start={example.start}
          callouts
        />
        <ol className="parts">
          {[
            [
              "When",
              "Minutes from the start of practice, and how long to play. 0:15 means 15 minutes in.",
            ],
            ["What", "The name of the game and what it is, in one line."],
            ["The picture", "How to set it up, seen from above."],
            [
              "What you need",
              "Space first, then gear. Set it out before the kids arrive.",
            ],
            ["Do this", "Three short steps. Say them, show them, then “Go!”"],
            ["Say this", "One line to call out while they play."],
            [
              "Change it",
              "Too hard or too easy? Change one thing and keep playing.",
            ],
            [
              "Kids loved it",
              "Check the box when a game is a hit. Week 8 is for favorites.",
            ],
          ].map(([t, d], i) => (
            <li key={t}>
              <i className="co">{CALLOUTS[i]}</i>
              <span>
                <b>{t}.</b> {d}
              </span>
            </li>
          ))}
        </ol>
        <div className="how-two">
          <DiagramKey />
          <div className="tip print">
            <span className="label">Printing</span>
            <ul>
              <li>
                Use US Letter paper and print at 100%, or “Actual size.”
              </li>
              <li>
                Print double-sided and each practice is one sheet: the plan on
                the front, the last two games and your notes on the back.
              </li>
              <li>Black and white is fine. Nothing depends on color.</li>
              <li>
                To save ink, skip page 1 (the cover) and page {ctx.total}.
              </li>
              <li>The margins leave room for a three-hole punch.</li>
              <li>
                On a phone or tablet? Tap any line on page{" "}
                {ctx.pageOf("Start here")} to jump to it.
              </li>
            </ul>
          </div>
        </div>
      </Page>
    ),
  });

  // Weeks: two pages each
  weeks.forEach((w) => {
    const blocks = drillBlocks(w.plan);
    const huddle = w.plan.blocks.find((b) => b.label === "Huddle");
    const section = `Week ${w.week.week} of 8`;
    pages.push({
      toc: `Week ${w.week.week}`,
      render: (n) => (
        <Page n={n} kicker={kicker} section={section} className="wk">
          <div className="wk-head">
            <div className="wk-badge" aria-hidden="true">
              <span>Week</span>
              <b>{w.week.week}</b>
            </div>
            <div className="wk-title">
              <h1>
                <span className="vh">Week {w.week.week}: </span>
                {w.week.theme}
              </h1>
              <p className="lede">{w.week.idea}</p>
            </div>
            <div className="wk-meta">
              <p className="date">
                Date <i />
              </p>
              <p className="wk-num">
                {focusLabel(w.week.focus)} · {w.plan.input.length} minutes
              </p>
            </div>
          </div>
          <Timeline plan={w.plan} />
          <div className="bring">
            <b>Bring</b>
            <ul>
              {w.plan.equipment.map((e) => (
                <li key={e}>
                  <NeedIcon text={e} />
                  {e}
                </li>
              ))}
            </ul>
          </div>
          {blocks.slice(0, 2).map((b) => (
            <DrillCard
              key={b.slot}
              drill={b.drill}
              label={b.label}
              minutes={b.minutes}
              start={b.start}
              back={w.back[b.slot]}
            />
          ))}
        </Page>
      ),
    });
    pages.push({
      render: (n) => (
        <Page
          n={n}
          kicker={kicker}
          section={`${section} · continued`}
          className="wk"
        >
          {blocks.slice(2).map((b) => (
            <DrillCard
              key={b.slot}
              drill={b.drill}
              label={b.label}
              minutes={b.minutes}
              start={b.start}
              back={w.back[b.slot]}
            />
          ))}
          <div className="wk-foot">
            <div className="col">
              {huddle ? (
                <div className="huddle">
                  <div className="when">
                    <b>{clock(huddle.start)}</b>
                    <span>Huddle</span>
                    <span>{huddle.minutes} min</span>
                  </div>
                  <p>{huddle.type === "break" ? huddle.note : ""}</p>
                </div>
              ) : null}
              <div className="tip">
                <span className="label">Coach tip</span>
                <p>{COACH_TIPS[(w.week.week - 1) % COACH_TIPS.length]}</p>
              </div>
              <p className="small">
                <b>Teams for the game, with {w.plan.input.players} players:</b>{" "}
                {w.plan.gameNote}
              </p>
            </div>
            <div className="col after">
              <span className="label">After practice</span>
              <p className="q">How did it go? What would you change?</p>
              <Lines auto />
            </div>
          </div>
        </Page>
      ),
    });
  });

  // Swap-ins
  for (let i = 0; i < swapIns.length; i += 2) {
    const pair = swapIns.slice(i, i + 2);
    pages.push({
      toc: i === 0 ? "Swap-in games" : undefined,
      render: (n) => (
        <Page n={n} kicker={kicker} section="Swap-in games" className="swap">
          {i === 0 ? (
            <>
              <h1>Swap-in games</h1>
              <p className="lede">
                Got a game the kids don’t like, or want something new? Swap one
                of these in: a warm-up for a warm-up, an activity for an
                activity, a game for the end-of-practice game.
              </p>
            </>
          ) : null}
          {pair.map((d) => (
            <DrillCard key={d.slug} drill={d} label="Swap-in" />
          ))}
          {i === 0 ? (
            <div className="band">
              <p className="band-head">
                <b className="label">Change any game in ten seconds.</b> Coaches
                call it STEP. Too hard, too easy or going flat? Change one of
                these and play on.
              </p>
              <div className="band-cols four step">
                <div>
                  <h3>Space</h3>
                  <p>Bigger is easier. Smaller is harder.</p>
                </div>
                <div>
                  <h3>Task</h3>
                  <p>A new rule: a time limit, or other foot only.</p>
                </div>
                <div>
                  <h3>Equipment</h3>
                  <p>More balls or goals keep more kids busy.</p>
                </div>
                <div>
                  <h3>People</h3>
                  <p>Change the numbers: 3v2 helps the attackers.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="col grow notes">
              <span className="label">
                Tried one? Note the week and how it went
              </span>
              <Lines auto />
            </div>
          )}
        </Page>
      ),
    });
  }

  // Game day routine
  pages.push({
    toc: "Game day",
    render: (n, ctx) => (
      <Page n={n} kicker={kicker} section="Game day">
        <h1>Game day, start to finish</h1>
        <p className="lede">
          {g.label} games are {g.gameFormat} on a field {g.fieldSize}, with a
          size {BALL[age]} ball. Your league sets the exact rules, so check them
          once before game one.
        </p>
        <ol className="routine grow">
          <li>
            <b>30 minutes before</b>
            <span>
              Arrive, check the field and goals, and set out cones for the
              warm-up.
            </span>
          </li>
          <li>
            <b>20 minutes before</b>
            <span>
              Run a warm-up the kids already know. A favorite from practice
              beats anything new.
            </span>
          </li>
          <li>
            <b>5 minutes before</b>
            <span>
              Huddle. Count heads, pick your playing-time chart and give one
              simple goal for the day.
            </span>
          </li>
          <li>
            <b>During the game</b>
            <span>
              Sub from your chart when each block of minutes ends. Cheer effort
              and brave choices, not just goals.
            </span>
          </li>
          <li>
            <b>Halftime</b>
            <span>
              Water first. Then one thing they did well and one thing to try.
              Keep it under a minute.
            </span>
          </li>
          <li>
            <b>After the final whistle</b>
            <span>
              High fives with the other team, then tell each child one thing
              they did well.
            </span>
          </li>
        </ol>
        <div className="two sideline">
          <div>
            <h3>Rules of thumb for {g.label}</h3>
            <ul className="dots">
              {guide.gameDay.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="col">
            <div className="shout">
              <h3>On the sideline</h3>
              <p>
                Kids can’t play and listen at the same time. Cheer what they
                just did. Let them decide what to do next.
              </p>
              <div className="shout-two">
                <div>
                  <span className="label">Cheer</span>
                  <p>“Great try!”</p>
                  <p>“So brave!”</p>
                  <p>“Go again!”</p>
                </div>
                <div className="no">
                  <span className="label">Skip</span>
                  <p>“Pass it!”</p>
                  <p>“Shoot!”</p>
                  <p>“Get rid of it!”</p>
                </div>
              </div>
            </div>
            <div className="tip">
              <span className="label">Before your first game</span>
              <p>
                Print the chart for each squad size you might have (pages{" "}
                {ctx.pageOf("Playing time")}–{ctx.pageOf("Game day sheet") - 1}
                ). Kids get sick and arrive late, so the next size down saves
                you doing math on the sideline.
              </p>
            </div>
          </div>
        </div>
      </Page>
    ),
  });

  // Playing time charts. Rows are as tall as the page allows, so names are easy to write and to read mid-game.
  CHART_PAGES[age].forEach((group, i) => {
    const rows = group.reduce((t, c) => t + c, 0);
    const room = 672 - (i === 0 ? 104 : 0) - group.length * 64;
    const row = Math.max(17, Math.min(40, Math.floor((room / rows) * 2) / 2));
    pages.push({
      toc: i === 0 ? "Playing time" : undefined,
      render: (n) => (
        <Page n={n} kicker={kicker} section="Playing time" className="charts spread">
          {i === 0 ? (
            <div>
              <h1>Fair playing time</h1>
              <p className="lede">
                Already worked out for {formatLabel(age)}. Count the kids who
                showed up and use that chart. Write names next to the numbers,
                in a new order each game. A filled square means on the field
                {FORMAT_PRESETS[age].goalkeeper ? ", GK means in goal" : ""}.
                Each column is a block of minutes: sub when it ends.
              </p>
            </div>
          ) : null}
          {group.map((count) => (
            <RotationChart key={count} age={age} count={count} row={row} />
          ))}
        </Page>
      ),
    });
  });

  // Game day sheet
  pages.push({
    toc: "Game day sheet",
    render: (n) => <GameSheet n={n} kicker={kicker} age={age} />,
  });

  // Roster
  pages.push({
    toc: "Roster",
    render: (n) => (
      <Page n={n} kicker={kicker} section="Roster">
        <h1>Team roster</h1>
        <div className="form-grid">
          {[
            "Team name",
            "Practice day and time",
            "Practice field",
            "Assistant coach",
            "Phone",
            "League contact",
          ].map((f) => (
            <Field key={f} label={f} />
          ))}
        </div>
        <div className="grow col tbl">
          <table className="grid roster">
            <thead>
              <tr>
                <th>#</th>
                <th>Player</th>
                <th>Parent or guardian</th>
                <th>Phone</th>
                <th>Allergies, medical, notes</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 16 }).map((_, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td />
                  <td />
                  <td />
                  <td />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small">
          Keep this page in your bag with the first-aid kit. It’s the one you’ll
          need if a child gets hurt.
        </p>
      </Page>
    ),
  });

  // Snacks and helpers
  pages.push({
    toc: "Snack sign-up",
    render: (n, ctx) => (
      <Page n={n} kicker={kicker} section="Snack sign-up">
        <h1>Snacks and helpers</h1>
        <p className="lede">
          Pass this around at the first practice, or text parents a photo of
          it. One family brings the snack for each game, and one extra adult at
          practice makes your job much easier.
        </p>
        <div className="grow col tbl">
          <table className="grid snack">
            <thead>
              <tr>
                <th>Game</th>
                <th>Date</th>
                <th>Snack family</th>
                <th>Phone</th>
                <th>Helper at practice that week</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 10 }).map((_, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td />
                  <td />
                  <td />
                  <td />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="band">
          <p className="band-head">
            <b className="label">Snacks that work.</b> Simple, not sticky, and
            fine after an hour in a warm car.
          </p>
          <div className="band-cols three">
            <div>
              <h3>Easy wins</h3>
              <p>Orange slices, apple slices, pretzels or cheese sticks.</p>
            </div>
            <div>
              <h3>Drinks</h3>
              <p>Water. Kids this age don’t need sports drinks.</p>
            </div>
            <div>
              <h3>Check first</h3>
              <p>
                Read the allergy column on your roster (page{" "}
                {ctx.pageOf("Roster")}). Skip anything with nuts.
              </p>
            </div>
          </div>
        </div>
      </Page>
    ),
  });

  // Parent email
  pages.push({
    toc: "Parent email",
    render: (n) => (
      <Page n={n} kicker={kicker} section="Parent email">
        <h1>The welcome email</h1>
        <p className="lede">
          Send this as soon as you get your roster. Fill in the parts in
          [brackets]. It answers the questions parents would otherwise text you
          one at a time, and it asks for an assistant coach.
        </p>
        <div className="letter grow">
          <p>
            <b>Subject:</b> Welcome to [Team name]!
          </p>
          <p>Hi everyone,</p>
          <p>
            I’m [Your name], and I’ll be coaching [Team name] this season. I’m a
            parent volunteer, so I’m learning too, and I’m excited to get
            started.
          </p>
          <p>
            <b>Practice:</b> [Day] at [Time], [Location]. Please arrive 5
            minutes early.
            <br />
            <b>First game:</b> [Date and time], [Location].
          </p>
          <p>What to bring to every practice and game:</p>
          <ul>
            <li>A size {BALL[age]} ball with your child’s name on it</li>
            <li>Shin guards (under socks) and cleats or sneakers</li>
            <li>A full water bottle</li>
          </ul>
          <p>
            What we’re about: every child plays, every child gets better, and
            everyone has fun. Players get fair playing time in every game.
          </p>
          <p>
            On game days, please cheer for everyone and leave the coaching to
            me. It helps the kids more than you’d think.
          </p>
          <p>
            If your child has any medical needs or allergies, please reply and
            let me know privately.
          </p>
          <p>
            Could anyone help as assistant coach? It’s mostly setting out cones
            and an extra pair of eyes. Just reply to this email.
          </p>
          <p>
            See you at practice!
            <br />
            [Your name]
            <br />
            [Your phone number]
          </p>
        </div>
        <div className="texts">
          <span className="label">Two texts to copy</span>
          <div>
            <p>
              <b>The night before a game.</b> Game tomorrow! [Time] at [Field].
              Please arrive by [Time]. We’re wearing [Color]. Bring a ball, shin
              guards and a full water bottle. See you there!
            </p>
            <p>
              <b>When practice is rained out.</b> No practice today because of
              the weather. Stay dry, and see you [Day] at [Time]!
            </p>
          </div>
        </div>
      </Page>
    ),
  });

  // What if
  pages.push({
    toc: "What if",
    render: (n) => (
      <Page n={n} kicker={kicker} section="What if">
        <h1>What if…</h1>
        <p className="lede">
          Every coach hits these. None of them mean you’re doing it wrong.
        </p>
        <dl className="whatif grow">
          {whatIfs(age).map(([q, a]) => (
            <div key={q}>
              <dt>{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </Page>
    ),
  });

  // Blank plan
  pages.push({
    toc: "Blank practice plan",
    render: (n) => (
      <Page n={n} kicker={kicker} section="Blank practice plan">
        <h1>My practice plan</h1>
        <div className="form-grid">
          {["Date", "Focus", "Players"].map((f) => (
            <Field key={f} label={f} />
          ))}
        </div>
        {["Warm-up", "Activity 1", "Activity 2", "Game time"].map((label) => (
          <div
            key={label}
            className="blank-block"
            style={
              {
                "--slot": SLOT_COLOR[label].bg,
                "--slot-ink": SLOT_INK[label],
              } as CSSProperties
            }
          >
            <div className="bb-left">
              <p className="bb-tag">
                <b>{label}</b>
                <span>
                  Minutes <i />
                </span>
              </p>
              <div className="sketch" />
            </div>
            <div className="bb-right">
              <p className="wline">
                <span>Game</span>
                <i />
              </p>
              <p className="wline">
                <span>How it works</span>
                <i />
              </p>
              <Lines n={2} />
              <p className="wline">
                <span>Say</span>
                <i />
              </p>
            </div>
          </div>
        ))}
        <p className="small">
          Draw the setup in each box: triangles for cones, circles for players.
          Water breaks go after Activity 1 and before the game. End with a
          3-minute huddle.
        </p>
      </Page>
    ),
  });

  // Awards
  pages.push({
    toc: "Awards",
    render: (n, ctx) => (
      <Page n={n} kicker={kicker} section="Awards">
        <h1>End-of-season awards</h1>
        <p className="lede">
          Give every player an award, said out loud in front of the team. Pick
          one that’s true and specific. Kids remember these for years.
        </p>
        <div className="awards grow">
          {AWARDS.map(([t, d]) => (
            <div key={t}>
              <b>{t}</b>
              <span>{d}</span>
            </div>
          ))}
        </div>
        <div className="tip">
          <span className="label">How to run it</span>
          <p>
            Last practice or last game. Everyone sits in a circle. Call each
            name, say the award and one sentence about a moment you saw, then
            hand over the certificate. It’s on page {ctx.pageOf("Awards") + 1}:
            print one per player.
          </p>
        </div>
      </Page>
    ),
  });
  pages.push({ render: (n) => <Certificate age={age} n={n} /> });

  return { pages, weeks };
}

function RotationChart({
  age,
  count,
  row,
}: {
  age: Age;
  count: number;
  /** Height of each player's row, in points. */
  row: number;
}) {

  const s = FORMAT_PRESETS[age];
  const r = buildRotation(count, s);
  const mins = r.players.map((p) => p.minutes);
  const lo = Math.min(...mins);
  const hi = Math.max(...mins);
  const periods = Array.from({ length: s.periods }, (_, p) =>
    r.segments.filter((seg) => seg.period === p),
  );
  return (
    <div className="chart" style={{ "--row": `${row}pt` } as CSSProperties}>
      <div className="chart-head">
        <h2>{count} players</h2>
        <span>
          {formatLabel(age)} · everyone plays{" "}
          {lo === hi ? `${lo}` : `${lo}–${hi}`} of {r.totalMinutes} minutes
        </span>
      </div>
      <table className="grid rot">
        <thead>
          <tr>
            <th rowSpan={2} className="name">
              Player
            </th>
            {periods.map((segs, p) => (
              <th key={p} colSpan={segs.length} className="period">
                {periodName(s.periods, p)}
              </th>
            ))}
            <th rowSpan={2} className="mins">
              Min
            </th>
          </tr>
          <tr>
            {r.segments.map((seg) => (
              <th
                key={seg.index}
                className={`win ${seg.start === 0 ? "ps" : ""}`}
              >
                {seg.start}–{seg.end}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {r.players.map((p) => (
            <tr key={p.index}>
              <td className="name">
                <b>{p.index + 1}</b>
                <i />
              </td>
              {r.segments.map((seg) => {
                const gk = seg.keeper === p.index;
                const on = seg.on.includes(p.index);
                return (
                  <td
                    key={seg.index}
                    className={`${seg.start === 0 ? "ps" : ""} ${gk ? "gk" : on ? "on" : ""}`}
                  >
                    {gk ? "GK" : ""}
                  </td>
                );
              })}
              <td className="mins">{p.minutes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GameSheet({
  n,
  kicker,
  age,
}: {
  n: number;
  kicker: string;
  age: Age;
}) {
  const s = FORMAT_PRESETS[age];
  const cols = Array.from({ length: s.periods }, (_, p) =>
    periodName(s.periods, p),
  );
  return (
    <Page n={n} kicker={kicker} section="Game day sheet">
      <h1>Game day sheet</h1>
      <div className="form-grid four">
        {[
          "Opponent",
          "Date",
          "Kickoff",
          "Arrive by",
          "Field",
          "Our color",
          "Snacks",
          "Final score",
        ].map((f) => (
          <Field key={f} label={f} />
        ))}
      </div>
      <div className="goal-box">
        <span className="label">Today’s one goal for the team</span>
        <Lines n={1} />
      </div>
      <div className="grow col tbl">
        <table className="grid sheet">
          <thead>
            <tr>
              <th>#</th>
              <th>Player</th>
              {cols.map((c) => (
                <th key={c}>{c}</th>
              ))}
              <th>Something they did well</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: SQUADS[age][SQUADS[age].length - 1] }).map(
              (_, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td />
                  {cols.map((c) => (
                    <td key={c} />
                  ))}
                  <td />
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
      <div className="two notes2">
        <div>
          <span className="label">Halftime: one thing to say</span>
          <Lines n={4} />
        </div>
        <div>
          <span className="label">Work on at the next practice</span>
          <Lines n={4} />
        </div>
      </div>
    </Page>
  );
}

function Certificate({ age, n }: { age: Age; n: number }) {
  const g = getAgeGroup(age);
  return (
    <section className="page cert" id={`p${n}`}>

      <div className="cert-in">
        <Cone size={54} />
        <p className="cert-kicker">{g.label} Soccer · Season Award</p>
        <p className="cert-small">This award goes to</p>
        <div className="cert-line" />
        <p className="cert-small">for being our team’s</p>
        <div className="cert-line" />
        <p className="cert-why">Because</p>
        <div className="cert-line thin" />
        <div className="cert-line thin" />
        <div className="cert-sign">
          <div>
            <div className="cert-line thin" />
            <span>Coach</span>
          </div>
          <div>
            <div className="cert-line thin" />
            <span>Team</span>
          </div>
          <div>
            <div className="cert-line thin" />
            <span>Season</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const AWARDS: [string, string][] = [
  ["Bravest dribbler", "Took players on, even when it didn’t work"],
  ["Best teammate", "First to help someone up"],
  ["Never-give-up award", "Kept chasing every ball"],
  ["Most improved", "Look how far they came"],
  ["Super stopper", "Won the ball back again and again"],
  ["Loudest cheerleader", "Cheered from the bench every game"],
  ["Sharpshooter", "Always looking for the goal"],
  ["Best listener", "Heard it once, tried it right away"],
  ["Ball magnet", "Somehow always near the ball"],
  ["Biggest smile", "Made practice more fun for everyone"],
  ["Fearless defender", "Stood up to the fastest attackers"],
  ["Coach’s helper", "Carried cones without being asked"],
  ["Speedy feet", "First to every loose ball"],
  ["Kindest player", "Looked after every new teammate"],
  ["Trick master", "Tried every new move we learned"],
  ["Best passer", "Always found a teammate"],
];

function whatIfs(age: Age): [string, string][] {
  const young = age === "u6" || age === "u8";
  return [
    [
      "Half the team doesn’t show up",
      "Every plan still works. Run the activities as one group, make the end game smaller (2v2 or 3v3), and join the smaller team yourself.",
    ],
    [
      "More kids show up than you planned",
      "Split into two groups and run the same activity twice, side by side. Ask a parent to watch the second group. Nobody should be waiting in a line.",
    ],
    [
      "A child won’t join in",
      "Don’t force it. Give them a job next to you, like ball keeper or cone collector, and invite them back every few minutes. Most join within a week or two.",
    ],
    young
      ? [
          "They all chase the ball in one big bunch",
          "That’s normal at this age, not a coaching failure. Play smaller games so there’s more ball to go around: two games of 3v3 beat one game of 6v6.",
        ]
      : [
          "Everyone crowds around the ball",
          "Freeze the game and ask, “Where’s the space?” Let them point, move into it, then play on. One question works better than a speech.",
        ],
    [
      "A game isn’t working",
      "Give it two minutes, then change one rule: a bigger or smaller area, more balls, or turn it into a race. Don’t stop to lecture.",
    ],
    [
      "They mess around while you explain",
      "Explain in under 30 seconds, show it once, and say “Go!” Long explanations are what lose them, not the kids.",
    ],
    [
      "A parent coaches from the sideline",
      "Before the next game, ask parents to cheer for effort and leave the instructions to you. Most parents just need asking.",
    ],
    [
      "A child gets hurt",
      "Stop play, check on them and call their parent over. If you think it might be a head injury, they sit out for the rest of the day and you tell the parent. Follow your league’s injury rules.",
    ],
    [
      "Thunder or lightning",
      "Everyone off the field and into cars or a building right away. Follow your league’s weather rule for when it’s safe to go back.",
    ],
    [
      "You run out of time",
      "Cut an activity short, never the end game. The game is the part they’ll remember and come back for.",
    ],
    [
      "A child cries or wants to go home",
      "Let them sit with their parent and watch. No fuss, no pressure. Invite them back for the next game. Most rejoin once it looks fun.",
    ],
    young
      ? [
          "You lose every game",
          "Many leagues don’t even keep score at this age. Give the team a goal they can hit whatever the result, like five brave dribbles, and celebrate that.",
        ]
      : [
          "You lose every game",
          "Scores swing wildly at this age. Give the team a goal they can hit whatever the result, like ten passes in a row, and celebrate that.",
        ],
  ];
}

// ───────────────────────────── Documents ─────────────────────────────

const CSS = String.raw`
@page { size: 8.5in 11in; margin: 0; }
:root { --pitch:#1d5a34; --pitch-deep:#123a22; --pitch-tint:#e1ecd9; --grass:#cfe2c3; --cone:#f26a21; --cone-deep:#b9460c; --cone-tint:#fde4d3; --ink:#16241b; --muted:#56645a; --line:#ddd5c2; --rule:#b3a88e; --paper:#f6f3ea; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { font-family: "Atkinson Hyperlegible", system-ui, sans-serif; color: var(--ink); font-size: 9.5pt; line-height: 1.36; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
a { color: inherit; text-decoration: none; }
/* Side margins leave room for a three-hole punch on either edge, so double-sided prints work too. */
.page { width: 8.5in; height: 11in; padding: 0.42in 0.62in 0.36in; display: flex; flex-direction: column; break-after: page; overflow: hidden; position: relative; background: #fff; }
.page:last-child { break-after: auto; }
.ph { display: flex; justify-content: space-between; font-size: 7.5pt; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); font-weight: 700; border-bottom: 1.5px solid var(--ink); padding-bottom: 5pt; }
/* Each page is a column. Anything marked "grow" stretches, so the page ends at the bottom margin instead of in a gap. */
.pb { flex: 1; min-height: 0; overflow: hidden; padding: 12pt 0 5pt; display: flex; flex-direction: column; }
.pb > * { flex-shrink: 0; }
.pf { display: flex; justify-content: space-between; align-items: center; gap: 12pt; font-size: 7.5pt; color: var(--muted); border-top: 1px solid var(--line); padding-top: 5pt; }
.pf a { font-weight: 700; color: var(--ink); }
.pn { font-weight: 700; color: var(--ink); font-size: 8.5pt; min-width: 18pt; text-align: right; }
.wordmark { display: inline-flex; align-items: center; gap: .3em; font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; letter-spacing: -0.02em; line-height: 1; }
h1, h2, h3 { font-family: "Bricolage Grotesque", sans-serif; margin: 0; letter-spacing: -0.015em; line-height: 1.05; }
h1 { font-size: 27pt; font-weight: 800; }
h2 { font-size: 16pt; font-weight: 800; }
h3 { font-size: 12pt; font-weight: 800; margin-bottom: 4pt; }
p { margin: 0; }
/* Printed too small to see, so bookmarks and copied text read "Week 1: Lots of touches". */
.vh { position: absolute; margin-left: -5pt; font-size: 1pt; line-height: 1; color: #fff; white-space: pre; }
.lede { font-size: 11pt; line-height: 1.42; color: #2d3a31; margin-top: 6pt; max-width: 6.8in; }
.label { font-family: "Bricolage Grotesque", sans-serif; font-size: 10pt; font-weight: 800; color: var(--pitch); }
.small { font-size: 8.5pt; line-height: 1.35; color: var(--muted); margin-top: 6pt; }
.small b { color: var(--ink); }
.mt { margin-top: 16pt; } .mt-s { margin-top: 12pt; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 20pt; margin-top: 14pt; }
.col { display: flex; flex-direction: column; }
.col.spread { justify-content: space-between; }
.grow { flex: 1 0 auto; min-height: 0; }
.col > table { flex: 1; height: 100%; }
.spread .pb { justify-content: space-between; }
ul.dots { margin: 0; padding-left: 12pt; } ul.dots li { margin: 4pt 0; font-size: 10pt; line-height: 1.38; }
.lines > div { border-bottom: 1px solid var(--rule); height: 22pt; }
.lines.auto { flex: 1 0 22pt; display: flex; flex-direction: column; }
.lines.auto > div { flex: 1; height: auto; }
.tip { background: var(--cone-tint); border-radius: 8pt; padding: 9pt 11pt; margin-top: 12pt; }
.tip .label { color: var(--cone-deep); }
.tip p { font-size: 10pt; margin-top: 2pt; }
.box { flex: 0 0 auto; width: 11pt; height: 11pt; border: 1.4px solid var(--ink); border-radius: 2.5pt; }

/* Start here */
.steps3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12pt; margin-top: 16pt; }
.steps3 > div { background: var(--pitch-tint); border-radius: 10pt; padding: 12pt; }
.steps3 p { font-size: 10pt; }
.steps3 .num { display: inline-grid; place-items: center; width: 20pt; height: 20pt; border-radius: 50%; background: var(--pitch); color: #fff; font-weight: 700; font-size: 10pt; margin-bottom: 6pt; }
ol.toc { list-style: none; margin: 8pt 0 0; padding: 0; flex: 1 0 auto; display: flex; flex-direction: column; }
ol.toc li { flex: 1; display: flex; border-bottom: 1px solid var(--line); }
ol.toc a { flex: 1; display: grid; grid-template-columns: 1.5in 1fr 0.35in; gap: 8pt; align-items: center; padding: 2pt 0; }
ol.toc .t { font-weight: 700; font-size: 10pt; } ol.toc .d { color: var(--muted); font-size: 9pt; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } ol.toc .p { text-align: right; font-weight: 700; }

/* Your players */
.facts { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6pt; margin-top: 14pt; }
.facts > div { border: 1.2px solid var(--line); border-radius: 8pt; padding: 7pt 8pt; display: flex; flex-direction: column; gap: 2pt; }
.facts .label { font-size: 9pt; }
.facts b { font-size: 10pt; line-height: 1.15; }
.big-idea { margin-top: 12pt; background: var(--pitch); color: #fff; border-radius: 10pt; padding: 11pt 14pt; }
.big-idea .label { color: var(--grass); }
.big-idea p { font-family: "Bricolage Grotesque", sans-serif; font-weight: 700; font-size: 15pt; line-height: 1.15; margin-top: 2pt; }
.two.players { margin-top: 0; }
.two.players ul.dots li, dl.work dd { font-size: 10.5pt; }
.skip { display: flex; flex-wrap: wrap; gap: 4pt; }
.skip span { border: 1.2px solid var(--line); border-radius: 99pt; padding: 2pt 8pt; text-decoration: line-through; text-decoration-color: var(--cone); color: var(--muted); }
dl { margin: 0; } dt { font-weight: 700; } dd { margin: 1pt 0 0; color: #2d3a31; }
dl.work > div { margin-bottom: 8pt; }
dl.work dd, dl.mistakes dd { font-size: 10pt; line-height: 1.38; }
.mistakes-box { border-top: 1.5px solid var(--ink); padding-top: 9pt; margin-top: 4pt; }
dl.mistakes { display: grid; grid-template-columns: 1fr 1fr; gap: 8pt 20pt; margin-top: 4pt; }

/* Season */
table { border-collapse: collapse; width: 100%; }
.season-wrap { margin-top: 12pt; }
table.season th { height: 1pt; text-align: left; font-size: 8pt; text-transform: uppercase; letter-spacing: .09em; color: var(--muted); padding: 0 6pt 5pt; border-bottom: 1.5px solid var(--ink); }
table.season td { padding: 3pt 6pt; border-bottom: 1px solid var(--line); vertical-align: middle; font-size: 10pt; line-height: 1.28; }
table.season .wk { font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 19pt; color: var(--pitch); width: 0.42in; line-height: 1; }
table.season .blank { width: 0.75in; vertical-align: bottom; padding-bottom: 8pt; }
table.season .blank i { display: block; border-bottom: 1px solid var(--rule); }
table.season .th { width: 1.32in; }
table.season td b { display: block; font-size: 10.5pt; }
table.season .focus { display: inline-block; margin-top: 2pt; font-size: 8pt; text-transform: uppercase; letter-spacing: .08em; font-weight: 700; color: var(--cone-deep); }
table.season .games { display: block; margin-top: 1.5pt; font-size: 8.5pt; color: var(--muted); }
table.season .pg { text-align: right; font-weight: 700; width: 0.34in; }
.under { display: grid; grid-template-columns: 1.6fr 1fr; gap: 20pt; margin-top: 12pt; }
table.grid th, table.grid td { border: 1px solid #cfc7b3; }
table.sched { margin-top: 4pt; }
table.sched th, table.roster th, table.sheet th, table.snack th { font-size: 8pt; text-transform: uppercase; letter-spacing: .07em; color: #fff; background: var(--pitch); border-color: var(--pitch); padding: 4pt 5pt; text-align: left; height: 1pt; }
table.sched td { height: 18.5pt; }
table.sched th:nth-child(1) { width: 18%; } table.sched th:nth-child(2) { width: 16%; }
.under .label { display: block; }
.under .col .lines { margin-top: 0; }

/* Checklist */
ul.checks { list-style: none; margin: 0; padding: 0; }
li.check { display: grid; grid-template-columns: 14pt 1fr; gap: 6pt; margin: 6pt 0; font-size: 10pt; line-height: 1.36; }
li.check .box { margin-top: 1pt; }
.checklist { margin-top: 12pt; }
.bag { background: #faf8f2; border: 1.2px solid var(--line); border-radius: 10pt; padding: 12pt; }
.bag ul.checks { flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
.bag li.check { margin: 3pt 0; }
.bag .tip { margin-top: 8pt; }
/* A tinted band with a one-line idea and three or four short columns under it. */
.band { margin-top: 12pt; background: var(--pitch-tint); border-radius: 10pt; padding: 10pt 14pt 11pt; }
.band-head { font-size: 10pt; line-height: 1.36; }
.band-head .label { font-size: 12.5pt; margin-right: 3pt; }
.band-cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14pt; margin-top: 8pt; }
.band-cols.four { grid-template-columns: repeat(4, 1fr); gap: 12pt; }
.band-cols > div { border-top: 1.5px solid rgba(29,90,52,.3); padding-top: 5pt; }
.band-cols h3 { font-size: 11.5pt; margin: 0; }
.band-cols p { font-size: 9.5pt; line-height: 1.33; margin-top: 2pt; }
.band-cols.step h3::first-letter { color: var(--cone-deep); font-size: 15pt; }

/* How it works */
.how-page .drill { margin-top: 12pt; padding-left: 20pt; }
.how-page .db { grid-template-columns: 2.85in 1fr; column-gap: 22pt; }
.how-page .dh { column-gap: 22pt; }
ol.parts { list-style: none; margin: 12pt 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 6pt 20pt; }
ol.parts li { display: grid; grid-template-columns: 14pt 1fr; gap: 7pt; font-size: 10pt; line-height: 1.34; }
ol.parts .co { position: static; margin-top: 1pt; }
.how-two { display: grid; grid-template-columns: 1.05fr 1fr; gap: 16pt; margin-top: 12pt; }
.key { border: 1.2px solid var(--line); border-radius: 10pt; padding: 10pt 12pt; }
.key ul { list-style: none; margin: 5pt 0 0; padding: 0; }
.key li { display: grid; grid-template-columns: 34pt 1fr; gap: 8pt; align-items: center; font-size: 10pt; line-height: 1.25; padding: 3.2pt 0; }
.key li + li { border-top: 1px solid var(--line); }
.key .ks { height: 12.9pt; justify-self: center; display: block; }
.tip.print { margin-top: 0; }
.tip.print ul { margin: 4pt 0 0; padding-left: 13pt; }
.tip.print li { font-size: 10pt; line-height: 1.34; margin-top: 3.5pt; }

/* Week */
.wk-head { display: grid; grid-template-columns: auto 1fr auto; gap: 12pt; align-items: center; }
.wk-badge { width: 46pt; height: 46pt; border-radius: 10pt; background: var(--pitch); color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1; }
.wk-badge span { font-size: 7pt; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; opacity: .9; }
.wk-badge b { font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 25pt; letter-spacing: -0.03em; margin-top: 1pt; }
.wk-title h1 { font-size: 25pt; }
.wk-title .lede { margin-top: 3pt; font-size: 10.5pt; line-height: 1.3; }
.wk-meta { align-self: stretch; display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end; padding: 2pt 0; }
.date { display: flex; align-items: flex-end; gap: 5pt; font-size: 9pt; font-weight: 700; color: var(--muted); }
.date i { width: 1in; height: 15pt; border-bottom: 1px solid var(--rule); }
.wk-num { font-size: 9pt; font-weight: 700; color: var(--pitch); white-space: nowrap; }
.timeline { margin-top: 9pt; }
.strip { display: flex; height: 27pt; border-radius: 6pt; overflow: hidden; gap: 1.5pt; }
.blk { display: flex; flex-direction: column; justify-content: center; padding: 0 6pt; font-size: 8pt; line-height: 1.12; overflow: hidden; white-space: nowrap; }
.blk b { font-size: 8.5pt; }
.blk.slim { padding: 0; align-items: center; }
.drop { width: 7pt; height: 8.2pt; display: inline-block; vertical-align: -1pt; }
.ticks { display: flex; font-size: 8pt; font-weight: 700; color: var(--ink); margin-top: 2.5pt; line-height: 1.2; }
.ticks span { overflow: visible; white-space: nowrap; }
.ticks .end { flex: 0 0 auto; margin-left: -16pt; }
.tl-note { font-size: 8.5pt; color: var(--muted); margin-top: 1.5pt; }
.tl-note .drop { color: #5aa7d6; }
.bring { display: flex; align-items: center; gap: 12pt; margin-top: 7pt; background: var(--paper); border-radius: 7pt; padding: 5.5pt 10pt; }
.bring > b { font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 10.5pt; color: var(--pitch); }
.bring ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 2pt 14pt; font-size: 9.5pt; line-height: 1.25; }
.bring li { display: inline-flex; align-items: center; gap: 4pt; }

/* Drill card */
.drill { position: relative; border: 1.2px solid var(--line); border-left: 4.5pt solid var(--slot); border-radius: 9pt; padding: 10pt 11pt; display: flex; flex-direction: column; overflow: hidden; break-inside: avoid; }
.pb > .drill { margin-top: 8pt; }
.pb > .drill:first-child { margin-top: 0; }
.wk .pb > .drill { flex: 1 0 auto; }
.dh { display: grid; grid-template-columns: 0.8in 1fr auto; gap: 10pt; align-items: start; }
.when, .what, .hit, .diagram, .gear, .do, .say, .change { position: relative; }
.hit { display: flex; align-items: center; gap: 5pt; font-size: 8.5pt; font-weight: 700; color: var(--muted); white-space: nowrap; padding-top: 2pt; }
.hit .box { width: 10.5pt; height: 10.5pt; border-color: var(--muted); }
.hit .co { left: -17pt; top: 1.5pt; }
.when b { display: block; font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 20pt; line-height: .95; letter-spacing: -0.03em; color: var(--slot-ink); }
.when span { display: block; margin-top: 2pt; font-size: 8.5pt; font-weight: 700; line-height: 1.15; color: var(--slot-ink); }
.when b.word { font-size: 13pt; line-height: 1.05; letter-spacing: -0.01em; padding-top: 2pt; }
.when span + span { margin-top: 0; font-weight: 400; color: var(--muted); }
.dh h3 { margin: 0; font-size: 15pt; line-height: 1.05; }
.again { font-family: "Atkinson Hyperlegible", sans-serif; font-size: 8pt; font-weight: 700; letter-spacing: 0; color: var(--muted); border: 1px solid var(--line); border-radius: 99pt; padding: 1pt 6pt; margin-left: 7pt; vertical-align: 3pt; white-space: nowrap; }
.sum { color: var(--muted); margin-top: 3pt; font-size: 10.5pt; line-height: 1.3; }
.db { flex: 1; display: grid; grid-template-columns: 3.05in 1fr; gap: 14pt; margin-top: 9pt; }
.setup { display: flex; flex-direction: column; justify-content: space-between; }
.diagram svg { width: 100%; height: auto; display: block; border-radius: 5pt; }
ul.need { list-style: none; margin: 0; padding: 0; }
/* The bottom row of every card: what you need on the left, how to change it on the right. */
.gear, .change { border-top: 1px solid var(--line); padding-top: 6pt; min-height: 37pt; }
.gear ul.need { display: grid; grid-template-columns: 1fr 1fr; gap: 3pt 10pt; font-size: 9.5pt; line-height: 1.25; }
.gear ul.need li { display: inline-flex; align-items: center; gap: 4pt; }
.ni { flex: 0 0 auto; width: 11pt; height: 11pt; color: var(--pitch); }
.run { display: flex; flex-direction: column; justify-content: space-between; gap: 8pt; }
ol.steps { list-style: none; counter-reset: s; margin: 0; padding: 0; }
ol.steps li { counter-increment: s; position: relative; padding-left: 22pt; font-size: 11pt; line-height: 1.3; }
ol.steps li + li { margin-top: 7.5pt; }
ol.steps li::before { content: counter(s); position: absolute; left: 0; top: 0; width: 15pt; height: 15pt; border-radius: 50%; background: var(--slot); color: #fff; font-size: 8.5pt; font-weight: 700; line-height: 15pt; text-align: center; }
.say { background: var(--slot-tint); border-radius: 7pt; padding: 6pt 10pt 7pt; }
.say > span { display: block; font-size: 7.5pt; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--slot-ink); }
.say p { font-family: "Bricolage Grotesque", sans-serif; font-weight: 700; font-size: 13pt; line-height: 1.15; margin-top: 1pt; }
dl.adj > div { display: grid; grid-template-columns: 0.7in 1fr; gap: 6pt; font-size: 10pt; line-height: 1.3; align-items: baseline; }
dl.adj > div + div { margin-top: 3.5pt; }
dl.adj dd { margin: 0; color: #2d3a31; }
.co { position: absolute; left: -15.5pt; top: 0; z-index: 2; width: 12pt; height: 12pt; border-radius: 3pt; background: var(--ink); color: #fff; font-style: normal; font-weight: 700; font-size: 8pt; line-height: 12pt; text-align: center; font-family: "Atkinson Hyperlegible", sans-serif; }
.what .co { left: -16pt; top: 2.5pt; }
.run .co { left: -17pt; top: 1.5pt; }
.gear .co { top: 6pt; left: -15.5pt; }
.change .co { top: 7pt; left: -17pt; }

/* Week, page two */
.wk-foot { display: grid; grid-template-columns: 1.32fr 1fr; gap: 18pt; margin-top: 10pt; }
.huddle { --slot-ink: #7a5800; display: grid; grid-template-columns: 0.8in 1fr; gap: 10pt; border-left: 4.5pt solid #ffd166; padding: 1pt 0 1pt 10.5pt; }
.huddle p { font-size: 10.5pt; line-height: 1.34; }
.wk-foot .tip { margin-top: 9pt; padding: 7pt 10pt 8pt; }
.wk-foot .tip p { font-size: 10pt; line-height: 1.34; }
.after .q { font-size: 9.5pt; color: var(--muted); margin-top: 1pt; }
.after .lines.auto { flex-basis: 88pt; }

/* Swap-in games */
.swap .lede { margin-bottom: 2pt; }
.swap .band { margin-top: 8pt; padding: 8pt 14pt 9pt; }
.notes { margin-top: 12pt; }

/* Game day */
ol.routine { list-style: none; margin: 14pt 0 0; padding: 0; border-left: 3pt solid var(--pitch); display: flex; flex-direction: column; }
ol.routine li { flex: 1; display: grid; grid-template-columns: 1.85in 1fr; gap: 10pt; align-items: center; padding: 7pt 0 7pt 12pt; border-bottom: 1px solid var(--line); font-size: 10.5pt; line-height: 1.38; }
ol.routine b { font-family: "Bricolage Grotesque", sans-serif; font-size: 12.5pt; }
.sideline { margin-top: 14pt; }
.shout { border: 1.2px solid var(--line); border-radius: 10pt; padding: 10pt 12pt; }
.shout > p { font-size: 10pt; line-height: 1.36; }
.shout-two { display: grid; grid-template-columns: 1fr 1fr; gap: 10pt; margin-top: 7pt; }
.shout-two p { font-family: "Bricolage Grotesque", sans-serif; font-weight: 700; font-size: 11.5pt; line-height: 1.3; }
.shout-two .no .label { color: var(--cone-deep); }
.shout-two .no p { color: var(--muted); text-decoration: line-through; text-decoration-color: var(--cone); }
.sideline .tip { margin-top: 10pt; }

/* Rotation charts */
.chart { break-inside: avoid; margin-top: 10pt; }
.chart-head { display: flex; align-items: baseline; gap: 10pt; margin-bottom: 5pt; }
.chart-head span { color: var(--muted); font-size: 9pt; }
table.rot th { font-size: 8pt; font-weight: 700; color: var(--muted); padding: 3pt 2pt; text-align: center; }
table.rot th.period { background: var(--pitch); color: #fff; text-transform: uppercase; letter-spacing: .06em; border-color: var(--pitch); }
table.rot th.win { font-weight: 400; color: var(--ink); }
table.rot td { height: var(--row, 20pt); text-align: center; font-size: 8pt; font-weight: 700; }
table.rot td.on { background: #4fb36b; }
table.rot td.gk { background: var(--cone); color: #fff; }
table.rot .ps { border-left: 2px solid var(--ink); }
table.rot td.name { width: 2in; text-align: left; padding: 0 6pt; white-space: nowrap; }
table.rot td.name b { display: inline-block; width: 15pt; font-size: 9.5pt; }
table.rot td.name i { display: inline-block; width: 1.5in; border-bottom: 1px solid var(--rule); height: 10pt; vertical-align: -3pt; }
table.rot th.name { text-align: left; padding-left: 6pt; width: 2in; }
table.rot .mins { width: 0.45in; font-weight: 700; font-size: 9.5pt; color: var(--ink); }

/* Forms */
.form-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6pt 16pt; margin-top: 10pt; }
.form-grid.four { grid-template-columns: repeat(4, 1fr); }
.form-grid span { display: flex; align-items: flex-end; gap: 5pt; font-size: 8.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); white-space: nowrap; }
.form-grid i { flex: 1; border-bottom: 1px solid var(--rule); height: 21pt; }
.tbl { margin-top: 12pt; }
table.roster td, table.sheet td, table.snack td { height: 24pt; padding: 0 5pt; font-size: 9pt; color: var(--muted); }
table.roster td:first-child, table.sheet td:first-child, table.snack td:first-child { width: 0.3in; text-align: center; font-weight: 700; color: var(--ink); }
table.roster th:nth-child(2) { width: 22%; } table.roster th:nth-child(3) { width: 22%; } table.roster th:nth-child(4) { width: 17%; }
table.sheet th:nth-child(2) { width: 1.8in; }
table.snack th:nth-child(1) { width: 0.6in; text-align: center; } table.snack th:nth-child(2) { width: 1.05in; } table.snack th:nth-child(3) { width: 1.95in; } table.snack th:nth-child(4) { width: 1.35in; }
table.sheet th:not(:nth-child(2)):not(:last-child) { text-align: center; width: 0.5in; }
table.sheet th:first-child { width: 0.3in; }
.goal-box { margin-top: 10pt; background: var(--cone-tint); border-radius: 8pt; padding: 8pt 11pt 6pt; }
.goal-box .label { color: var(--cone-deep); }
.goal-box .lines > div { border-color: #d9a07c; }
.notes2 { margin-top: 10pt; }

/* Letter */
.letter { margin-top: 12pt; border: 1.2px solid var(--line); border-radius: 10pt; padding: 16pt 20pt; font-size: 11pt; line-height: 1.46; background: #fcfbf7; display: flex; flex-direction: column; justify-content: space-between; }
.letter p, .letter ul { margin: 0; }
.letter ul { padding-left: 16pt; }
.texts { margin-top: 10pt; background: var(--pitch-tint); border-radius: 10pt; padding: 10pt 14pt 11pt; }
.texts > div { display: grid; grid-template-columns: 1.45fr 1fr; gap: 16pt; margin-top: 3pt; }
.texts p { font-size: 10pt; line-height: 1.4; }
.texts p + p { border-left: 1.5px solid rgba(29,90,52,.3); padding-left: 14pt; }

/* What if */
dl.whatif { display: grid; grid-template-columns: 1fr 1fr; gap: 0 24pt; margin-top: 12pt; align-content: space-between; }
dl.whatif > div { border-top: 1.5px solid var(--ink); padding: 7pt 0 8pt; }
dl.whatif dt { font-family: "Bricolage Grotesque", sans-serif; font-size: 14pt; font-weight: 800; line-height: 1.1; }
dl.whatif dd { margin-top: 4pt; font-size: 11pt; line-height: 1.42; }

/* Blank plan */
.blank-block { flex: 1 0 auto; display: grid; grid-template-columns: 2.5in 1fr; gap: 16pt; margin-top: 10pt; padding-top: 9pt; border-top: 2pt solid var(--slot); }
.bb-left, .bb-right { display: flex; flex-direction: column; }
.bb-tag { display: flex; justify-content: space-between; align-items: flex-end; }
.bb-tag b { font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 13pt; line-height: 1; color: var(--slot-ink); }
.bb-tag span, .wline span { display: flex; align-items: flex-end; gap: 5pt; font-size: 8.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); white-space: nowrap; }
.bb-tag i { width: 0.5in; border-bottom: 1px solid var(--rule); height: 12pt; }
.sketch { flex: 1; min-height: 1.15in; margin-top: 6pt; border-radius: 7pt; border: 1.2px solid rgba(29,90,52,.35); background: repeating-linear-gradient(90deg, #eef5e9 0 20pt, #f6faf3 20pt 40pt); }
.bb-right { justify-content: space-between; }
.wline { display: flex; align-items: flex-end; gap: 6pt; height: 22pt; }
.wline i { flex: 1; border-bottom: 1px solid var(--rule); height: 22pt; }

/* Awards */
.awards { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 1fr; gap: 7pt 10pt; margin-top: 14pt; }
.awards > div { border: 1.2px solid var(--line); border-radius: 10pt; padding: 6pt 12pt; display: flex; flex-direction: column; justify-content: center; gap: 1pt; }
.awards b { font-family: "Bricolage Grotesque", sans-serif; font-size: 12.5pt; }
.awards span { color: var(--muted); font-size: 10pt; }

/* Certificate */
.page.cert { padding: 0.4in; }
.cert-in { flex: 1; border: 3pt solid var(--pitch); outline: 1.5pt solid var(--cone); outline-offset: -9pt; border-radius: 14pt; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0.8in; }
.cert-kicker { font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 26pt; color: var(--pitch); margin-top: 14pt; letter-spacing: -0.01em; }
.cert-small { font-size: 12pt; color: var(--muted); margin-top: 34pt; }
.cert-why { font-size: 12pt; color: var(--muted); margin-top: 26pt; }
.cert-line { width: 5.2in; border-bottom: 1.5px solid var(--ink); height: 40pt; }
.cert-line.thin { height: 28pt; border-bottom-width: 1px; }
.cert-sign { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18pt; width: 5.6in; margin-top: 46pt; }
.cert-sign .cert-line { width: 100%; }
.cert-sign span { display: block; font-size: 8.5pt; text-transform: uppercase; letter-spacing: .1em; color: var(--muted); margin-top: 4pt; }

/* Cover */
.page.cover { background: var(--pitch-deep); color: #fff; padding: 0.6in; }
.cover-field { position: absolute; inset: 0; width: 100%; height: 100%; }
.cover-in { position: relative; flex: 1; display: flex; flex-direction: column; }
.cover-main { margin-top: 1.1in; }
.cover-kicker { font-size: 11pt; text-transform: uppercase; letter-spacing: .14em; font-weight: 700; color: #ffb487; }
.cover-age { font-size: 170pt; line-height: .82; font-weight: 800; letter-spacing: -0.05em; margin-top: 14pt; color: #fff; }
.cover-title { font-size: 34pt; line-height: 1.02; margin-top: 18pt; max-width: 5.6in; color: #fff; }
.cover-sub { font-size: 13pt; line-height: 1.45; margin-top: 14pt; max-width: 5.4in; color: #dcebd5; }
.cover-list { list-style: none; padding: 0; margin: auto 0 0; display: grid; gap: 8pt; }
.cover-list li { display: flex; align-items: baseline; gap: 10pt; font-size: 12.5pt; border-top: 1px solid rgba(255,255,255,.22); padding-top: 8pt; }
.cover-list b { font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; color: #ffb487; min-width: 0.95in; font-size: 14pt; }
.cover-foot { margin-top: 16pt; font-size: 9pt; color: #a9c4a0; letter-spacing: .04em; }

/* Back */
.page.back { background: var(--paper); padding: 0.7in 0.8in 0.55in; }
.back h1 { font-size: 30pt; max-width: 5.5in; white-space: pre-wrap; }
.back .tools { display: grid; grid-template-columns: 1fr 1fr; gap: 10pt; margin-top: 20pt; }
.back .tools a { display: flex; flex-direction: column; background: #fff; border: 1.2px solid var(--line); border-radius: 10pt; padding: 13pt 15pt 12pt; font-size: 10.5pt; line-height: 1.42; }
.back .tools b { font-family: "Bricolage Grotesque", sans-serif; font-size: 14.5pt; line-height: 1.1; display: block; margin-bottom: 4pt; }
.back .tools span { margin-top: auto; padding-top: 10pt; font-weight: 700; font-size: 9.5pt; color: var(--pitch); }
.back .ages { margin-top: 18pt; background: var(--pitch-deep); color: #fff; border-radius: 12pt; padding: 17pt 18pt 18pt; }
.back .ages h3 { margin: 0; font-size: 16pt; color: #fff; }
.back .ages p { margin-top: 4pt; font-size: 10.5pt; color: #dcebd5; }
.back .ages ul { list-style: none; margin: 13pt 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 8pt; }
.back .ages li { border: 1px solid rgba(255,255,255,.3); border-radius: 8pt; padding: 9pt 11pt 8pt; }
.back .ages li b { display: block; font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 22pt; line-height: 1; letter-spacing: -0.02em; }
.back .ages li span { display: block; margin-top: 3pt; font-size: 9pt; color: #dcebd5; }
.back .ages li.me { background: #fff; border-color: #fff; color: var(--ink); }
.back .ages li.me span { color: var(--cone-deep); font-weight: 700; }
.back .favor { margin-top: 12pt; background: var(--cone-tint); border-radius: 12pt; padding: 14pt 18pt; display: grid; grid-template-columns: 1.1in 1fr; gap: 16pt; align-items: center; }
.back .favor svg { width: 100%; display: block; }
.back .favor p { margin: 0; font-size: 11pt; line-height: 1.42; }
.back .favor b { font-family: "Bricolage Grotesque", sans-serif; font-size: 12.5pt; }
.back .fine { margin-top: auto; padding-top: 14pt; font-size: 8pt; color: var(--muted); line-height: 1.45; }
`;

function backCover(age: Age): ReactNode {
  const tools: [string, string, string][] = [
    [
      "Practice plan builder",
      "Pick your age group, team size and what to work on. Get a timed plan in two minutes.",
      "/practice-plan",
    ],
    [
      "Playing-time planner",
      "Type in tonight’s players and get fair subs for your exact game format.",
      "/playing-time",
    ],
    [
      "Drill library",
      `${DRILLS.length} games with pictures, sorted by age and by skill.`,
      "/drills",
    ],
    [
      "The Monday email",
      "A ready-made practice for your age group, every week of the season.",
      "",
    ],
  ];
  return (
    <section className="page back">
      <Wordmark size={16} />
      <h1 style={{ marginTop: "0.42in" }}>Your season doesn’t stop at week 8</h1>
      <p className="lede">
        When you need a ninth practice, a rainy-day plan or subs for a different
        number of kids, these free tools on our website pick up where the pack
        leaves off. No account needed.
      </p>
      <div className="tools">
        {tools.map(([name, text, path]) => (
          <a key={name} href={`https://playfloodlight.com${path}`}>
            <b>{name}</b>
            {text}
            <span>playfloodlight.com{path}</span>
          </a>
        ))}
      </div>
      <div className="ages">
        <h3>Coaching a different age next season?</h3>
        <p>
          There’s a Season Pack for each age group, built the same way, and a
          bundle with all four.
        </p>
        <ul>
          {AGES.map((a) => {
            const g = getAgeGroup(a);
            return (
              <li key={a} className={a === age ? "me" : undefined}>
                <b>{g.label}</b>
                <span>{a === age ? "This pack" : g.years}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="favor">
        <svg viewBox="0 0 86 16" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((k) => (
            <path
              key={k}
              transform={`translate(${k * 17.5} 0)`}
              d="M8 1.2l2.1 4.3 4.7.7-3.4 3.3.8 4.7L8 12l-4.2 2.2.8-4.7L1.2 6.2l4.7-.7z"
              fill="var(--cone)"
            />
          ))}
        </svg>
        <p>
          <b>Did the pack help?</b> A short review on Etsy takes a minute and
          helps the next volunteer coach find it. Thank you for coaching.
        </p>
      </div>
      <p className="fine">
        For personal and team use. Please don’t resell or share this file. If
        another coach in your league wants a copy, point them to our shop.
        <br />
        Floodlight is independent and not affiliated with US Soccer, US Youth
        Soccer, AYSO or any league. Game formats follow US Soccer’s small-sided
        recommendations; your league’s rules come first. Always supervise
        children and adapt activities to your space and players.
      </p>
    </section>
  );
}

/**
 * Scripts that run in the page before it is printed.
 *
 * FILL_LINES: write-on areas marked "auto" get as many lines as fit the room left on their page,
 * never tighter than 22pt, so no page ends in a blank gap.
 *
 * CHECKS (only in the build's test pass): reports anything that runs off a page, any page that
 * stops well short of the bottom margin, and any drill-card line that wraps onto a second line.
 */
/** Keeps the PDF's bookmark panel to one entry per page: only page titles count as headings. */
const OUTLINE = `document.querySelectorAll('h2,h3,h4,.cover h1').forEach(function(el){el.setAttribute('role','presentation');});`;
const FILL_LINES = `document.querySelectorAll('.lines.auto').forEach(function(el){var n=Math.max(1,Math.floor(el.clientHeight/(22*96/72)));el.innerHTML=new Array(n+1).join('<div></div>');});`;
const CHECKS = `
var pbs=[].slice.call(document.querySelectorAll('.pb'));
var bad=pbs.filter(function(b){return b.scrollHeight>b.clientHeight+1}).map(function(b){return b.parentElement.dataset.page+':'+(b.scrollHeight-b.clientHeight)});
document.body.setAttribute('data-overflow',bad.join(',')||'none');
var short=pbs.map(function(b){var r=b.getBoundingClientRect(),m=r.top;[].forEach.call(b.children,function(c){m=Math.max(m,c.getBoundingClientRect().bottom)});return [b.parentElement.dataset.page,Math.round(r.bottom-m)]}).filter(function(x){return x[1]>40}).map(function(x){return x.join(':')});
document.body.setAttribute('data-short',short.join(',')||'none');
document.body.setAttribute('data-pages',document.querySelectorAll('.page').length);
var wrap=[].slice.call(document.querySelectorAll('.drill ol.steps li,.drill .adj dd,.drill .say p')).filter(function(e){return e.getBoundingClientRect().height>parseFloat(getComputedStyle(e).lineHeight)*1.5}).map(function(e){return e.textContent.trim()});
document.body.setAttribute('data-wrapped',encodeURIComponent(JSON.stringify(wrap.filter(function(t,i){return wrap.indexOf(t)===i}))));
`;

/**
 * The ink-saver copy of a pack: the same pages in black and white, with outlines where the color
 * copy has filled boxes. Home printers and school copiers are why this exists: color fills are the
 * most common complaint about printables.
 *
 * INK_CSS handles the parts that need a different drawing (pictures, charts, the cover).
 * INK_SCRIPT then walks every element: any filled background becomes white with an outline, and
 * every color becomes a gray of the same darkness. Nothing changes size, so page numbers match.
 */
const INK_CSS = String.raw`
body.ink * { background-image: none !important; }
body.ink ol.steps li::before { background: #fff; color: #111; box-shadow: inset 0 0 0 1pt #333; }
body.ink .cert-in { outline-color: #8a8a8a; }
body.ink .cover-field { display: none; }
body.ink .page svg { --dg-field: #fff !important; --dg-stripe: transparent !important; --dg-edge: #8a8a8a !important; --dg-line: #5c5c5c !important; --dg-zone: rgba(0,0,0,.09) !important; }
body.ink table.rot td.on::after { content: ""; display: inline-block; vertical-align: middle; width: 9pt; height: 9pt; border-radius: 1.5pt; background: #2b2b2b; }
body.ink table.rot td.gk { font-size: 9pt; }
body.ink .sketch { border-color: #8a8a8a; }
`;
const INK_SCRIPT = `
(function(){
function parse(c){var m=/rgba?\\(([^)]+)\\)/.exec(c||'');if(!m)return null;var p=m[1].split(',').map(parseFloat);return{r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1};}
function lum(c){return(0.2126*c.r+0.7152*c.g+0.0722*c.b)/255;}
function gray(v,a){v=Math.round(Math.max(0,Math.min(1,v))*255);return'rgba('+v+','+v+','+v+','+a+')';}
var todo=[];
[].forEach.call(document.querySelectorAll('.page, .page *'),function(el){
  if(el.classList.contains('vh'))return;
  var cs=getComputedStyle(el),set=[];
  if(el instanceof SVGElement){
    ['fill','stroke'].forEach(function(k){var v=parse(cs[k]);if(v&&v.a>0)set.push([k,gray(lum(v),v.a)]);});
  }else{
    var bg=parse(cs.backgroundColor);
    if(bg&&bg.a>0&&!(bg.r>250&&bg.g>250&&bg.b>250)){
      set.push(['background-color',el.tagName==='TD'||el.tagName==='TH'?'transparent':'#fff']);
      var bordered=['Top','Right','Bottom','Left'].some(function(s){return parseFloat(cs['border'+s+'Width'])>0;});
      if(!bordered&&!el.classList.contains('page')&&el.tagName!=='TD'&&el.tagName!=='TH')set.push(['box-shadow','inset 0 0 0 0.75pt #8a8a8a']);
    }
    var col=parse(cs.color);
    if(col){var L=lum(col);set.push(['color',L>0.6?'#111':gray(Math.min(L,0.3),1)]);}
    ['Top','Right','Bottom','Left'].forEach(function(s){
      var bc=parse(cs['border'+s+'Color']);
      if(bc&&bc.a>0&&parseFloat(cs['border'+s+'Width'])>0)set.push(['border-'+s.toLowerCase()+'-color',gray(Math.min(lum(bc),0.6),bc.a)]);
    });
  }
  if(set.length)todo.push([el,set]);
});
todo.forEach(function(t){t[1].forEach(function(kv){t[0].style.setProperty(kv[0],kv[1],'important');});});
})();
`;

function doc(
  body: ReactNode,
  extraCss = "",
  check = false,
  title = "Floodlight Season Pack",
  ink = false,
): string {
  const html = renderToStaticMarkup(<>{body}</>);
  const script = `<script>document.fonts.ready.then(function(){${OUTLINE}${FILL_LINES}${ink ? INK_SCRIPT : ""}${check ? CHECKS : ""}});</script>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${FONTS}"><style>${CSS}${extraCss}${ink ? INK_CSS : ""}</style></head><body${ink ? ' class="ink"' : ""}>${html}${script}</body></html>`;
}

/** Every page of one pack, in order, as React nodes. */
export function packNodes(age: Age): ReactNode[] {
  const { pages } = packPages(age);
  // cover + body pages + back cover
  const total = pages.length + 2;
  const firstPage = new Map<string, number>();
  pages.forEach((p, i) => {
    if (p.toc && !firstPage.has(p.toc)) firstPage.set(p.toc, i + 2);
  });
  const ctx: Ctx = {
    total,
    has: (t) => firstPage.has(t),
    pageOf: (t) => {
      const n = firstPage.get(t);
      if (n == null) throw new Error(`No page for "${t}"`);
      return n;
    },
  };
  return [
    <Fragment key="cover">{cover(age, total)}</Fragment>,
    ...pages.map((p, i) => <Fragment key={i}>{p.render(i + 2, ctx)}</Fragment>),
    <Fragment key="back">{backCover(age)}</Fragment>,
  ];
}

export function packHtml(age: Age, check = false, ink = false): string {
  const g = getAgeGroup(age);
  // The title shows in the PDF reader's tab and in a phone's file list.
  return doc(
    packNodes(age),
    "",
    check,
    `${g.label} Soccer Season Pack${ink ? " (ink-saver)" : ""}: 8 Practice Plans | Floodlight`,
    ink,
  );
}

export function pageCount(age: Age): number {
  return packNodes(age).length;
}

// ───────────────────────────── Etsy listing photos ─────────────────────────────
// 2000 × 2500 px (4:5, the shape Etsy shows in search). Real pages from the pack, scaled down.

const LCSS = String.raw`
body { width: 2000px; height: 2500px; overflow: hidden; background: var(--paper); }
.L { position: relative; width: 2000px; height: 2500px; overflow: hidden; padding: 140px 130px; display: flex; flex-direction: column; }
.L.dark { background: var(--pitch-deep); color: #fff; }
.L > h1 { font-size: 150px; line-height: .95; letter-spacing: -0.035em; font-weight: 800; }
.L > h2 { font-size: 92px; line-height: 1; letter-spacing: -0.03em; }
.L > .kick { font-size: 44px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--cone-deep); }
.L.dark > .kick { color: #ffb487; }
.L > .sub { font-size: 54px; line-height: 1.3; color: #2d3a31; margin-top: 34px; max-width: 1650px; }
.L.dark > .sub { color: #dcebd5; }
.thumb { color: var(--ink); text-align: left; position: absolute; width: 816px; height: 1056px; transform-origin: top left; box-shadow: 0 30px 80px rgba(18,58,34,.28), 0 6px 18px rgba(18,58,34,.18); border-radius: 6px; overflow: hidden; background: #fff; }
.thumb > .page { break-after: auto; }
.badge { position: absolute; width: 330px; height: 330px; border-radius: 50%; background: var(--cone); color: #fff; display: grid; place-items: center; text-align: center; font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 50px; line-height: 1; box-shadow: 0 16px 40px rgba(185,70,12,.35); transform: rotate(-8deg); }
.badge b { display: block; font-size: 120px; letter-spacing: -0.04em; }
.strip-b { position: absolute; left: 0; right: 0; bottom: 0; background: var(--pitch); color: #fff; font-size: 46px; font-weight: 700; padding: 46px 130px; display: flex; justify-content: space-between; }
.cap { position: absolute; font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 48px; line-height: 1.1; }
.call { z-index: 5; color: var(--ink); position: absolute; display: flex; align-items: center; gap: 26px; background: #fff; border-radius: 26px; padding: 26px 34px; box-shadow: 0 18px 40px rgba(18,58,34,.2); font-size: 46px; font-weight: 700; max-width: 640px; line-height: 1.15; }
.call .n { flex: 0 0 auto; width: 76px; height: 76px; border-radius: 50%; background: var(--cone); color: #fff; display: grid; place-items: center; font-size: 42px; }
.how { display: grid; gap: 40px; margin-top: 90px; }
.how > div { display: flex; gap: 44px; align-items: flex-start; background: #fff; border-radius: 34px; padding: 50px 56px; border: 3px solid var(--line); }
.how .n { flex: 0 0 auto; width: 120px; height: 120px; border-radius: 50%; background: var(--pitch); color: #fff; display: grid; place-items: center; font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 64px; }
.how b { display: block; font-family: "Bricolage Grotesque", sans-serif; font-size: 66px; line-height: 1.05; letter-spacing: -0.02em; }
.how span { display: block; font-size: 44px; line-height: 1.35; color: var(--muted); margin-top: 12px; }
.lfacts { position: absolute; left: 130px; right: 130px; bottom: 140px; background: var(--pitch-deep); color: #fff; border-radius: 34px; padding: 64px 70px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
.lfacts b { display: block; font-family: "Bricolage Grotesque", sans-serif; font-weight: 800; font-size: 150px; line-height: .9; letter-spacing: -0.04em; color: #ffb487; }
.lfacts span { display: block; font-size: 44px; line-height: 1.25; margin-top: 16px; color: #dcebd5; }
`;

function Thumb({
  node,
  x,
  y,
  w,
  rotate = 0,
  z = 1,
}: {
  node: ReactNode;
  x: number;
  y: number;
  w: number;
  rotate?: number;
  z?: number;
}) {
  const s = w / 816;
  return (
    <div
      className="thumb"
      style={{
        left: x,
        top: y,
        transform: `rotate(${rotate}deg) scale(${s})`,
        zIndex: z,
      }}
    >
      {node}
    </div>
  );
}

/** The listing photos for one age group, in Etsy upload order. */
export function listingImages(age: Age): { name: string; html: string }[] {
  const g = getAgeGroup(age);
  const nodes = packNodes(age);
  const total = nodes.length;
  const { pages } = packPages(age);
  const idx = (toc: string) => pages.findIndex((p) => p.toc === toc) + 1; // +1 for the cover
  const wk = idx("Week 3");
  const rot = idx("Playing time");
  const squads = SQUADS[age];

  const hero = (
    <div className="L">
      <p className="kick">
        {g.label} soccer · {g.years}
      </p>
      <h1 style={{ marginTop: 30 }}>
        Practice plans
        <br />
        for the whole season
      </h1>
      <p className="sub">
        8 ready-to-run practices for volunteer coaches. Every minute planned.
      </p>
      <Thumb node={nodes[0]} x={110} y={1160} w={780} rotate={-7} z={1} />
      <Thumb
        node={nodes[rot + 1] ?? nodes[rot]}
        x={1120}
        y={1180}
        w={780}
        rotate={6}
        z={1}
      />
      <Thumb node={nodes[wk]} x={545} y={1060} w={910} rotate={0} z={2} />
      <div className="badge" style={{ right: 110, top: 820, zIndex: 3 }}>
        <span>
          <b>{total}</b>pages
        </span>
      </div>
    </div>
  );

  const inside = (
    <div className="L">
      <p className="kick">What’s inside</p>
      <h2 style={{ marginTop: 24 }}>Everything for your {g.label} season</h2>
      {[
        [nodes[wk], "8 timed practices"],
        [nodes[wk + 1], "A diagram for every drill"],
        [nodes[rot], "Playing-time charts"],
        [nodes[idx("Game day sheet")], "Game day sheet"],
        [nodes[idx("Parent email")], "Parent welcome email"],
        [nodes[idx("Awards")], "End-of-season awards"],
      ].map(([node, cap], i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 130 + col * 600;
        const y = 560 + row * 960;
        return (
          <div key={i}>
            <Thumb node={node as ReactNode} x={x} y={y} w={540} />
            <p className="cap" style={{ left: x, top: y + 720, width: 540 }}>
              {cap as string}
            </p>
          </div>
        );
      })}
    </div>
  );

  const practice = (
    <div className="L dark">
      <p className="kick">Week by week</p>
      <h2 style={{ marginTop: 24, maxWidth: 1500 }}>
        Print it the night before. Follow the page.
      </h2>
      <Thumb node={nodes[wk]} x={130} y={700} w={1180} />
      <div className="call" style={{ left: 1300, top: 840 }}>
        <span className="n">1</span>Timed to the minute
      </div>
      <div className="call" style={{ left: 1300, top: 1340 }}>
        <span className="n">2</span>A field diagram for every drill
      </div>
      <div className="call" style={{ left: 1300, top: 1840 }}>
        <span className="n">3</span>Exactly what to say
      </div>
    </div>
  );

  const playing = (
    <div className="L">
      <p className="kick">Game day</p>
      <h2 style={{ marginTop: 24, maxWidth: 1600 }}>
        Fair playing time, already worked out
      </h2>
      <p className="sub" style={{ fontSize: 48 }}>
        Charts for {squads[0]} to {squads[squads.length - 1]} players,{" "}
        {formatLabel(age)}. Write names next to the numbers and sub at every
        line.
      </p>
      <Thumb node={nodes[rot]} x={200} y={900} w={1600} />
    </div>
  );

  const how = (
    <div className="L">
      <p className="kick">How it works</p>
      <h2 style={{ marginTop: 24 }}>No soccer experience needed</h2>
      <div className="how">
        <div>
          <span className="n">1</span>
          <div>
            <b>Download it right after you buy</b>
            <span>
              {total} pages, US Letter size, in full color and in an ink-saver
              copy.
            </span>
          </div>
        </div>
        <div>
          <span className="n">2</span>
          <div>
            <b>Print the week you need</b>
            <span>
              Or open it on your phone at the field. Two pages per practice.
            </span>
          </div>
        </div>
        <div>
          <span className="n">3</span>
          <div>
            <b>Run practice with confidence</b>
            <span>
              Warm-up, two activities, water breaks, a game and a huddle. Every
              minute planned.
            </span>
          </div>
        </div>
        <div>
          <span className="n">4</span>
          <div>
            <b>Game day is covered too</b>
            <span>
              Subs, a game-day sheet and a routine from arrival to the final
              whistle.
            </span>
          </div>
        </div>
        <div>
          <span className="n">5</span>
          <div>
            <b>Easy on your printer</b>
            <span>
              The ink-saver copy is black and white, with outlines instead of
              filled boxes.
            </span>
          </div>
        </div>
      </div>
      <div className="lfacts">
        <div>
          <b>8</b>
          <span>practices, each on two pages</span>
        </div>
        <div>
          <b>{CHART_PAGES[age].flat().length}</b>
          <span>playing-time charts</span>
        </div>
        <div>
          <b>{total}</b>
          <span>pages in one instant download</span>
        </div>
      </div>
    </div>
  );

  const extraCss = LCSS;
  return [
    { name: `${age}-1-hero`, html: doc(hero, extraCss) },
    { name: `${age}-2-inside`, html: doc(inside, extraCss) },
    { name: `${age}-3-practice`, html: doc(practice, extraCss) },
    { name: `${age}-4-playing-time`, html: doc(playing, extraCss) },
    { name: `${age}-5-how`, html: doc(how, extraCss) },
  ];
}

/** Hero photo for the all-ages bundle listing. */
export function bundleImages(): { name: string; html: string }[] {
  const covers = AGES.map((a) => packNodes(a)[0]);
  const pages = AGES.reduce((t, a) => t + pageCount(a), 0);
  const hero = (
    <div className="L">
      <p className="kick">U6 · U8 · U10 · U12</p>
      <h1 style={{ marginTop: 30 }}>
        Every age.
        <br />
        Every practice.
      </h1>
      <p className="sub">
        Four season packs: 32 ready-to-run practices, playing-time charts and
        game-day sheets for ages 4 to 11.
      </p>
      {covers.map((c, i) => (
        <Thumb
          key={i}
          node={c}
          x={130 + i * 400}
          y={1150 + (i % 2) * 70}
          w={620}
          rotate={-6 + i * 4}
          z={i + 1}
        />
      ))}
      <div className="badge" style={{ right: 110, top: 860, zIndex: 9 }}>
        <span>
          <b>{pages}</b>pages
        </span>
      </div>
    </div>
  );
  return [{ name: "bundle-1-hero", html: doc(hero, LCSS) }];
}

// ───────────────────────────── Etsy listing text ─────────────────────────────
// Plain text, ready to paste into Etsy. Counts come from the packs themselves, so they stay right.

export interface EtsyListing {
  folder: string;
  name: string;
  price: string;
  title: string;
  tags: string[];
  description: string;
  pdfs: string[];
  photos: string[];
}

const TAG_10: Record<Age, string> = {
  u6: "preschool soccer",
  u8: "kids soccer",
  u10: "7v7 soccer",
  u12: "9v9 soccer",
};

const weekList = () =>
  SEASON.map((w) => `Week ${w.week}: ${w.theme}`).join("\n");

/** The bundle's four ink-saver PDFs travel as one zip: Etsy takes five files per listing. */
export const INK_ZIP = "floodlight-ink-saver-all-ages.zip";

const goodToKnow = [
  "GOOD TO KNOW",
  "• Instant download from your Etsy Purchases page.",
  "• For your own coaching and your own team. Please don't resell or share the file.",
  "• Colors may look slightly different on your printer.",
  "• Designed by Floodlight, with help from AI tools.",
].join("\n");

function singleListing(age: Age, n: number): EtsyListing {
  const g = getAgeGroup(age);
  const guide = guideFor(age);
  const { swapIns } = seasonPlans(age);
  const squads = SQUADS[age];
  const charts = squads.length;
  const fmt = formatLabel(age);
  const years = g.years.toLowerCase();
  const items = [
    `• 8 timed practices (${guide.practiceLength} minutes each), two pages per practice`,
    "• Every game on one card: a picture of the setup, 3 short steps and one line to say",
    "• An easier and a harder version of every game",
    "• A one-page guide to reading a practice page, with a key to the pictures",
    ...(swapIns.length
      ? [`• ${swapIns.length} swap-in games for when a game isn't working`]
      : []),
    `• What ${g.label} players are like, and what to work on with them`,
    "• Season at a glance: one theme a week, building from simple to harder",
    `• ${charts} playing-time charts for ${squads[0]} to ${squads[squads.length - 1]} players (${fmt})`,
    "• Game-day routine and a game-day sheet",
    "• Team roster, and a snack and helper sign-up sheet",
    "• Parent welcome email and two texts, ready to copy and send",
    `• “What if…” fixes for the ${whatIfs(age).length} things that go wrong at practice`,
    "• First-week checklist and coach bag list",
    "• Blank practice plan for your own ideas",
    `• ${AWARDS.length} end-of-season award ideas and a player certificate`,
    "• Each practice prints on one sheet, front and back",
    "• Tap-to-jump contents and bookmarks, so it works on a phone at the field",
  ];
  const total = pageCount(age);
  const description = [
    `Eight ready-to-run ${g.label} soccer practices for volunteer coaches (${years}). Every minute is planned, every drill is drawn, and each page tells you what to say. Print it and go.`,
    "",
    "This is a digital download. Nothing will be shipped.",
    "",
    "WHAT YOU GET",
    `Two PDFs of the same ${total} pages, US Letter size (8.5 × 11 in):`,
    "• Full color, for your phone, tablet or a color printer",
    "• Ink-saver, in black and white with outlines instead of filled boxes, for home printers",
    "",
    "INSIDE",
    ...items,
    "",
    "WHO IT'S FOR",
    `New and volunteer coaches of ${g.label} teams (${years}) in rec leagues, community programs and school clubs. No soccer experience needed.`,
    "",
    "HOW IT WORKS",
    "1. Buy, then download the PDFs right away from your Etsy Purchases page.",
    "2. Print the week you need, or open it on your phone at the field.",
    "3. Run practice, then jot notes in the “After practice” lines.",
    "",
    "THE 8 WEEKS",
    weekList(),
    "",
    goodToKnow,
    "",
    `Coaching more than one age group? The all-ages bundle has U6, U8, U10 and U12 for $${PRICE.bundle}.`,
  ].join("\n");
  return {
    folder: `${n}-${g.label}-season-pack`,
    name: `${g.label} Season Pack`,
    price: PRICE.single,
    title: `${g.label} Soccer Practice Plans, Full Season | 8 Printable Practices with Drill Diagrams & Playing Time Charts | ${g.years.replace("–", "-")} Coach PDF`,
    tags: [
      "soccer practice plan",
      "youth soccer coach",
      `${age} soccer`,
      "soccer coach gift",
      "soccer drills",
      "coaching binder",
      "soccer printable",
      "playing time chart",
      "soccer lineup sheet",
      TAG_10[age],
      "rec soccer coach",
      "soccer season plan",
      "volunteer coach",
    ],
    description,
    pdfs: [
      `floodlight-${age}-season-pack.pdf`,
      `floodlight-${age}-season-pack-ink-saver.pdf`,
    ],
    photos: [
      `${age}-1-hero`,
      `${age}-2-inside`,
      `${age}-3-practice`,
      `${age}-4-playing-time`,
      `${age}-5-how`,
    ],
  };
}

function bundleListing(): EtsyListing {
  const total = AGES.reduce((t, a) => t + pageCount(a), 0);
  const separate = (Number(PRICE.single) * AGES.length).toFixed(2);
  const saving = (Number(separate) - Number(PRICE.bundle)).toFixed(2);
  const lines = AGES.map((a) => {
    const g = getAgeGroup(a);
    const sq = SQUADS[a];
    return `• ${g.label} (${g.years.toLowerCase()}): 8 practices of ${guideFor(a).practiceLength} minutes, playing-time charts for ${sq[0]} to ${sq[sq.length - 1]} players (${formatLabel(a)}), ${pageCount(a)} pages`;
  });
  const description = [
    `All four Floodlight season packs in one download: U6, U8, U10 and U12. That's 32 ready-to-run soccer practices for volunteer coaches, with every minute planned, every drill drawn, and the words to say.`,
    "",
    "This is a digital download. Nothing will be shipped.",
    "",
    "WHAT YOU GET",
    `Four full-color PDFs, ${total} pages in all, US Letter size (8.5 × 11 in), plus a zip file with an ink-saver (black and white) copy of each pack for home printers.`,
    "",
    ...lines,
    "",
    "EVERY PACK INCLUDES",
    "• 8 timed practices, two pages each, with a picture of the setup for every game",
    "• “Say this” lines, plus an easier and a harder version of every game",
    "• Playing-time charts so every child gets fair minutes",
    "• Game-day routine, game-day sheet, team roster and snack sign-up",
    "• Parent welcome email, “What if…” fixes and a first-week checklist",
    "• A guide to reading a practice page, tap-to-jump contents and bookmarks",
    "• End-of-season award ideas and a player certificate",
    "",
    "WHO IT'S FOR",
    "Club and league coordinators who hand out plans to new coaches, parents coaching two kids in different age groups, and coaches moving up with their team next season.",
    "",
    `Bought separately the four packs cost $${separate}. The bundle saves you $${saving}.`,
    "",
    "THE 8 WEEKS (same themes at every age, with age-right drills)",
    weekList(),
    "",
    goodToKnow,
  ].join("\n");
  return {
    folder: "5-all-ages-bundle",
    name: "All-Ages Bundle",
    price: PRICE.bundle,
    title:
      "Youth Soccer Practice Plans Bundle, U6 U8 U10 U12 | 32 Printable Practices with Drill Diagrams & Playing Time Charts | Coach PDF",
    tags: [
      "soccer practice plan",
      "youth soccer coach",
      "soccer club coach",
      "soccer coach gift",
      "soccer drills",
      "coaching binder",
      "soccer printable",
      "playing time chart",
      "soccer lineup sheet",
      "kids soccer",
      "rec soccer coach",
      "soccer season plan",
      "volunteer coach",
    ],
    description,
    pdfs: [...AGES.map((a) => `floodlight-${a}-season-pack.pdf`), INK_ZIP],
    photos: [
      "bundle-1-hero",
      ...AGES.map((a) => `${a}-1-hero`),
      "u8-3-practice",
      "u10-4-playing-time",
    ],
  };
}

/** Every Etsy listing, in the order to create them. Throws if a title or tag breaks Etsy's limits. */
export function etsyListings(): EtsyListing[] {
  const all = [...AGES.map((a, i) => singleListing(a, i + 1)), bundleListing()];
  for (const l of all) {
    const problems: string[] = [];
    if (l.title.length > 140)
      problems.push(`title is ${l.title.length} characters (max 140)`);
    for (const ch of ["&", "%", ":"]) {
      if (l.title.split(ch).length - 1 > 1)
        problems.push(`title uses "${ch}" more than once`);
    }
    if (l.tags.length !== 13)
      problems.push(`${l.tags.length} tags (Etsy allows 13)`);
    for (const t of l.tags)
      if (t.length > 20) problems.push(`tag "${t}" is over 20 characters`);
    if (new Set(l.tags).size !== l.tags.length) problems.push("duplicate tags");
    if (problems.length) throw new Error(`${l.name}: ${problems.join("; ")}`);
  }
  return all;
}

export function listingText(l: EtsyListing): string {
  return [
    `FLOODLIGHT ${l.name.toUpperCase()}: ETSY LISTING`,
    "",
    `PRICE: $${l.price}`,
    "",
    "TITLE (paste into Title)",
    l.title,
    "",
    "TAGS (paste all 13 into Tags)",
    l.tags.join(", "),
    "",
    "DESCRIPTION (paste everything between the lines into Description)",
    "────────────────────────",
    l.description,
    "────────────────────────",
    "",
    "PHOTOS",
    `Upload photo-1 to photo-${l.photos.length} in order. Photo 1 is what shoppers see in search.`,
    "",
    "DIGITAL FILES",
    `Upload ${l.pdfs.join(", ")}.`,
    "",
    "OTHER SETTINGS",
    "• Type: Digital files",
    "• Who made it: I did. What is it: A finished product. When was it made: the newest option.",
    "• Quantity: 999. Renewal: Automatic.",
    "• Category: type “planner” or “soccer” and pick the closest printable or planner match.",
  ].join("\n");
}
