import type { Metadata } from "next";
import SeasonChecklist, { type ChecklistGroup } from "@/components/coach/SeasonChecklist";
import CopyBox from "@/components/coach/CopyBox";
import AffiliateNote from "@/components/AffiliateNote";
import { AFFILIATE_REL, gearLink } from "@/lib/affiliate";
import FaqSection from "@/components/coach/FaqSection";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd, type Faq } from "@/lib/coaching/faq";
import { FOCUS_OPTIONS } from "@/lib/coaching/ages";
import type { Focus } from "@/lib/coaching/types";
import { SEASON } from "@/lib/coaching/season";

const BASE = "https://playfloodlight.com";

export const metadata: Metadata = {
  title: "First Season Coaching Kit: Youth Soccer Checklist",
  description:
    "Just volunteered to coach youth soccer? A free first-season kit: checklist, parent welcome email template, gear list, an 8-week practice plan and a game-day routine.",
  alternates: { canonical: "/first-season" },
};

const CHECKLIST: ChecklistGroup[] = [
  {
    title: "Before the season",
    items: [
      { id: "rules", text: "Find your league's rules: game format, game length, sub rules and heading rule." },
      { id: "guide", text: "Read the guide for your age group.", href: "/guides", linkText: "Age guides" },
      { id: "roster", text: "Get your roster and every parent's contact details from the league." },
      { id: "safety", text: "Finish any background check or safety course your league needs." },
      { id: "assistant", text: "Ask one parent to be your assistant coach. You'll want a second adult at every practice." },
      { id: "email", text: "Send the welcome email to parents (template below)." },
    ],
  },
  {
    title: "Before practice one",
    items: [
      { id: "gear", text: "Pack your coach bag (list below)." },
      { id: "plan1", text: "Build your first practice plan.", href: "/practice-plan", linkText: "Build it" },
      { id: "field", text: "Check where you're practicing and how much space you get." },
      { id: "names", text: "Learn names. Masking tape on shirts works on day one." },
      { id: "early", text: "Plan to arrive 15 minutes early to set out cones." },
    ],
  },
  {
    title: "Before game one",
    items: [
      { id: "subs", text: "Plan fair playing time and subs.", href: "/playing-time", linkText: "Playing time planner" },
      { id: "kit", text: "Confirm kit colors, game time, field and arrival time with parents." },
      { id: "warmup", text: "Pick a 10-minute warm-up the kids already know." },
      { id: "snacks", text: "Sort out a snack rota, if your league does snacks." },
      { id: "one-goal", text: "Choose one simple goal for the team (\"Try a move to beat someone\")." },
    ],
  },
];

const WELCOME_EMAIL = `Subject: Welcome to [Team name]!

Hi everyone,

I'm [Your name], and I'll be coaching [Team name] this season. I'm a parent volunteer, so I'm learning too, and I'm excited to get started.

Practice: [Day] at [Time], [Location]. Please arrive 5 minutes early.
First game: [Date and time], [Location].

What to bring to every practice and game:
- A size [3 or 4] ball with your child's name on it
- Shin guards (under socks) and cleats or sneakers
- A full water bottle

What we're about: every child plays, every child gets better, and everyone has fun. Players get fair playing time in every game.

On game days, please cheer for everyone and leave the coaching to me. It helps the kids more than you'd think.

If your child has any medical needs or allergies, please reply and let me know privately.

Could anyone help as assistant coach? It's mostly setting out cones and an extra pair of eyes. Just reply to this email.

See you at practice!
[Your name]
[Your phone number]`;

const GEAR: { item: string; note: string; shop?: { label: string; href: string }[] }[] = [
  {
    item: "Balls",
    note: "One per player plus two spares. Size 3 for U6 and U8, size 4 for U10 and U12.",
    shop: [
      { label: "Size 3 balls", href: gearLink("balls3") },
      { label: "Size 4 balls", href: gearLink("balls4") },
    ],
  },
  { item: "Disc cones", note: "At least 20, in two colors if you can.", shop: [{ label: "Disc cones", href: gearLink("cones") }] },
  { item: "Pinnies (bibs)", note: "Enough for half the team, in a color that clashes with your kit.", shop: [{ label: "Pinnies", href: gearLink("pinnies") }] },
  { item: "Ball pump and needle", note: "A soft ball ruins a drill.", shop: [{ label: "Ball pumps", href: gearLink("pump") }] },
  { item: "Small goals", note: "Pop-up goals are handy. Cones work if you don't have them.", shop: [{ label: "Pop-up goals", href: gearLink("goals") }] },
  { item: "First-aid kit and ice packs", note: "Plus your roster with parent phone numbers.", shop: [{ label: "First-aid kits", href: gearLink("firstAid") }] },
  { item: "Water", note: "Spare bottles for the kid who forgets theirs." },
  { item: "Your plan", note: "On your phone or printed. A tactics board helps for U10 and up.", shop: [{ label: "Tactics boards", href: gearLink("tacticsBoard") }] },
];


const FAQS: Faq[] = [
  {
    q: "What do I need to do before my first practice as a youth soccer coach?",
    a: "Learn your league's rules, email the parents with practice times and what to bring, pack a bag (balls, cones, pinnies, pump, first aid, water) and have a written plan for the first practice. Arrive 15 minutes early to set up.",
  },
  {
    q: "What should a coach say in a welcome email to parents?",
    a: "Who you are, when and where practice is, what to bring (ball, shin guards, water), how you'll handle playing time, a request that parents cheer rather than coach, and how to reach you. Ask for an assistant coach too. There's a copy-and-paste template on this page.",
  },
  {
    q: "What equipment does a youth soccer coach need?",
    a: "One ball per player plus spares, about 20 disc cones, pinnies for half the team, a ball pump, small goals or extra cones, a first-aid kit and water. Most leagues give coaches some of this, so check before you buy.",
  },
  {
    q: "How do I plan a whole youth soccer season?",
    a: "Give each week one theme and build from simple to harder: dribbling first, then turns, shooting, passing and defending, with a fun week to start and finish. Repeat favourite games so kids get better at them. There's an 8-week plan on this page.",
  },
  {
    q: "How do I handle parents who coach from the sideline?",
    a: "Set the expectation early, in your welcome email and at the first game: parents cheer, coaches coach. If it keeps happening, have a friendly private word and explain that two sets of instructions confuse the kids.",
  },
];

const H2 = "font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl";

function focusLabel(f: Focus) {
  return FOCUS_OPTIONS.find((o) => o.id === f)?.label ?? f;
}

export default function FirstSeasonPage() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "First Season Coaching Kit for Youth Soccer",
    description: metadata.description,
    datePublished: "2026-11-13",
    mainEntityOfPage: `${BASE}/first-season`,
    author: { "@type": "Organization", name: "Floodlight", url: BASE },
    publisher: { "@id": `${BASE}/#organization` },
  };

  return (
    <div className="paper-grain">
      <JsonLd data={article} />
      <JsonLd data={faqJsonLd(FAQS)} />

      <header className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">First season kit</p>
        <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
          You said yes. Here&apos;s everything for your first season.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
          Before the season: learn your league&apos;s rules, email the parents and find an assistant. Before practice one: pack a bag and build a plan.
          Before game one: plan fair playing time. Tick it off below, then grab the parent email, gear list and an 8-week plan.
        </p>
        <nav className="mt-6 flex flex-wrap gap-2 text-sm font-bold">
          {[
            ["#checklist", "Checklist"],
            ["#parent-email", "Parent email"],
            ["#gear", "Gear list"],
            ["#season-plan", "8-week plan"],
            ["#game-day", "Game day"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 hover:border-[var(--line-strong)]">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="checklist" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-14 sm:px-6">
        <h2 className={H2}>Your first-season checklist</h2>
        <div className="mt-6">
          <SeasonChecklist groups={CHECKLIST} />
        </div>
      </section>

      <section id="parent-email" className="scroll-mt-24 border-y border-[var(--line)] bg-[var(--surface-2)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className={H2}>The welcome email to parents</h2>
            <p className="mt-3 text-lg text-[var(--muted)]">
              Send it as soon as you get your roster. It answers the questions parents would otherwise text you one by one, and it sets
              expectations about playing time and sideline behavior before the first game.
            </p>
            <p className="mt-3 text-[var(--muted)]">Copy it, then fill in the parts in [brackets].</p>
          </div>
          <CopyBox text={WELCOME_EMAIL} label="Copy email" />
        </div>
      </section>

      <section id="gear" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6">
        <h2 className={H2}>What&apos;s in a coach&apos;s bag</h2>
        <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">
          Many leagues hand coaches a bag of balls and cones, so check before you buy anything. For what players need, see the{" "}
          <a href="/soccer-gear-guide" className="font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-4">
            full gear guide
          </a>
          .
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {GEAR.map((g) => (
            <li key={g.item} className="flex gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
              <svg width="22" height="22" viewBox="0 0 26 26" aria-hidden className="mt-0.5 shrink-0">
                <path d="M13 2 L21.5 21 H4.5 Z" fill="var(--cone)" />
                <rect x="2" y="21" width="22" height="3" rx="1.5" fill="var(--cone-deep)" />
              </svg>
              <div>
                <p className="font-bold">{g.item}</p>
                <p className="text-[var(--muted)]">{g.note}</p>
                {g.shop && (
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {g.shop.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel={AFFILIATE_REL} className="font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-2">
                        Shop {l.label.toLowerCase()} on Amazon →
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <AffiliateNote className="mt-4" />
      </section>

      <section id="season-plan" className="mown-stripes scroll-mt-24 bg-[var(--pitch-deep)] text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className={H2}>An 8-week season plan</h2>
          <p className="mt-3 max-w-2xl text-lg text-white/80">
            One theme a week, simple to harder. Tap a week to build that practice for your team. Repeat favourite games: kids get better at
            games they already know.
          </p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SEASON.map((w) => (
              <li key={w.week}>
                <a
                  href={`/practice-plan?focus=${w.focus}`}
                  data-track="season_week_clicked"
                  data-track-label={`week ${w.week}`}
                  className="group flex h-full flex-col rounded-2xl bg-[var(--surface)] p-5 text-[var(--foreground)] shadow-[0_4px_0_rgba(0,0,0,0.25)] transition-transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--cone-deep)]">Week {w.week}</span>
                    <span className="rounded-full bg-[var(--pitch-tint)] px-2.5 py-0.5 text-xs font-bold text-[var(--pitch-deep)]">
                      {focusLabel(w.focus)}
                    </span>
                  </div>
                  <span className="mt-4 font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight">{w.theme}</span>
                  <span className="mt-1 flex-1 text-[15px] leading-snug text-[var(--muted)]">{w.idea}</span>
                  <span className="mt-5 flex items-center justify-between rounded-full border border-[var(--line)] px-4 py-2 text-sm font-bold text-[var(--pitch)] transition-colors group-hover:border-[var(--pitch)] group-hover:bg-[var(--pitch)] group-hover:text-white">
                    Build week {w.week}
                    <span aria-hidden>→</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="game-day" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6">
        <h2 className={H2}>A simple game-day routine</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["Before", ["Arrive 30 minutes early.", "Run a 10-minute warm-up they already know.", "Give the team one simple goal.", "Have your sub card ready."]],
            ["During", ["Cheer effort and brave tries, not just goals.", "Stick to your sub plan so minutes stay fair.", "Say one thing at a time, and not constantly.", "At halftime: water, snack, one encouraging line."]],
            ["After", ["Name one thing the team did well.", "Thank the referee, win or lose.", "Shake hands or high-five the other team.", "Note one thing to practice this week."]],
          ].map(([title, items]) => (
            <div key={title as string} className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold">{title as string}</h3>
              <ul className="mt-3 space-y-2">
                {(items as string[]).map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden className="font-extrabold text-[var(--pitch)]">✓</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <a
          href="/playing-time"
          className="mt-6 inline-flex items-center rounded-full bg-[var(--cone)] px-5 py-3 font-bold text-white shadow-[0_3px_0_var(--cone-deep)] transition-transform hover:-translate-y-0.5"
        >
          Plan fair playing time →
        </a>
      </section>

      <div className="border-t border-[var(--line)] bg-[var(--surface-2)]">
        <FaqSection faqs={FAQS} title="First-season questions." eyebrow="Questions" />
      </div>
    </div>
  );
}
