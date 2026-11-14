import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import AffiliateNote from "@/components/AffiliateNote";
import FaqSection from "@/components/coach/FaqSection";
import JsonLd from "@/components/JsonLd";
import { AFFILIATE_REL, GEAR, gearLink, type GearKey } from "@/lib/affiliate";
import { faqJsonLd, type Faq } from "@/lib/coaching/faq";

const BASE = "https://playfloodlight.com";

export const metadata: Metadata = pageMeta({
  title: "Youth Soccer Gear Guide: What Kids and Coaches Need",
  description:
    "What a youth soccer player needs by age (ball size, shin guards, cleats), what goes in a coach's bag, and gift ideas for soccer-mad kids. Plain advice, no hype.",
  path: "/soccer-gear-guide",
  type: "article",
});

type Item = { key: GearKey; why: string };

const PLAYER: Item[] = [
  { key: "shinGuards", why: "Required by almost every league, worn under the socks. Sized by your child's height, so check the chart on the pack." },
  { key: "cleats", why: "Molded rubber or plastic studs. Many leagues don't allow metal studs. Sneakers are fine for the youngest kids in many leagues." },
  { key: "socks", why: "Long enough to cover shin guards. Leagues often hand out socks in team colors, so ask first." },
  { key: "waterBottle", why: "One the child can open by themselves, with their name on it." },
  { key: "playerBag", why: "Nice to have. Keeps the ball, shin guards and water together so nothing gets left at the field." },
];

const BALL_BY_AGE: { ages: string; size: string; key: GearKey }[] = [
  { ages: "U6 and U8 (ages 4–7)", size: "Size 3", key: "ball3" },
  { ages: "U10 and U12 (ages 8–11)", size: "Size 4", key: "ball4" },
  { ages: "U13 and up", size: "Size 5 (adult)", key: "ball4" },
];

const COACH: Item[] = [
  { key: "balls3", why: "One ball per player plus two spares. Size 3 for U6–U8." },
  { key: "balls4", why: "The same, in size 4 for U10–U12." },
  { key: "cones", why: "At least 20. Two colors make it easy to mark different areas." },
  { key: "pinnies", why: "Enough for half the team, in a color that clashes with your kit." },
  { key: "goals", why: "Pop-up goals make every small-sided game feel real. Cones work if you have none." },
  { key: "pump", why: "A soft ball ruins a drill. Keep spare needles in the bag." },
  { key: "firstAid", why: "With instant ice packs, plus your roster with parent phone numbers." },
  { key: "tacticsBoard", why: "Useful from U10, when you start talking about positions and space." },
];

const HOME: Item[] = [
  { key: "skillsBall", why: "A tiny ball for juggling and toe taps in the kitchen. Great for footwork." },
  { key: "rebounder", why: "Kicks the ball back, so a kid can practice passing and first touch alone." },
  { key: "miniGoal", why: "The most-used thing in any backyard. Pop-up versions fold flat." },
  { key: "goalieGloves", why: "Only for U10 and up, when teams start playing with goalkeepers." },
];

const GIFTS: { key: GearKey; idea: string }[] = [
  { key: "ball3", idea: "Their own ball in the right size, with their name written on it." },
  { key: "rebounder", idea: "A rebounder for the backyard. Hours of practice without needing a partner." },
  { key: "skillsBall", idea: "A mini skills ball. Small, cheap, and it never leaves their feet." },
  { key: "playerBag", idea: "A backpack with a ball pocket, so they feel like a real player." },
  { key: "medals", idea: "For coaches: end-of-season medals so every kid goes home with something." },
];

const SKIP = [
  "Expensive cleats for growing feet. Kids often outgrow them in one season.",
  "A size 5 ball before U13. It's too big and heavy for young players.",
  "Goalkeeper gloves for U6 or U8. There are no keepers in 4v4.",
  "Anything with a big promise attached. Kids improve by playing, not by gear.",
];

const FAQS: Faq[] = [
  {
    q: "What does a kid need for youth soccer?",
    a: "Shin guards, cleats (or sneakers for the youngest in many leagues), soccer socks that cover the shin guards, a ball in the right size and a water bottle. Most leagues provide the jersey, and sometimes socks and shorts, so check before you buy.",
  },
  {
    q: "What size soccer ball does my child need?",
    a: "Size 3 for U6 and U8 (ages 4 to 7), size 4 for U10 and U12 (ages 8 to 11), and size 5, the adult size, from U13. A ball that's too big makes it harder to learn control.",
  },
  {
    q: "Do kids need cleats for soccer?",
    a: "From around U8, cleats help on grass. They should have molded rubber or plastic studs, since many youth leagues don't allow metal studs. For U6, sneakers are fine in many leagues. Check your league's rules.",
  },
  {
    q: "Are shin guards required in youth soccer?",
    a: "Yes, in almost every league, for practices and games. They go under the socks. Choose by your child's height using the size chart on the packaging.",
  },
  {
    q: "What equipment does a youth soccer coach need?",
    a: "One ball per player plus spares, about 20 disc cones, pinnies for half the team, a ball pump, small goals or extra cones, a first-aid kit and water. Many leagues give coaches some of this, so ask first.",
  },
];

function ShopLink({ k, children }: { k: GearKey; children?: React.ReactNode }) {
  return (
    <a
      href={gearLink(k)}
      target="_blank"
      rel={AFFILIATE_REL}
      className="inline-flex items-center rounded-full bg-[var(--pitch)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--pitch-deep)]"
    >
      {children ?? `Shop ${GEAR[k].label.toLowerCase()}`} →
    </a>
  );
}

function ItemList({ items }: { items: Item[] }) {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {items.map((it) => (
        <li key={it.key} className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <p className="font-[family-name:var(--font-display)] text-xl font-extrabold">{GEAR[it.key].label}</p>
          <p className="mt-1 flex-1 text-[var(--muted)]">{it.why}</p>
          <div className="mt-4">
            <ShopLink k={it.key}>See options on Amazon</ShopLink>
          </div>
        </li>
      ))}
    </ul>
  );
}

const H2 = "font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl";

export default function GearGuidePage() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Youth Soccer Gear Guide: What Kids and Coaches Need",
    description: metadata.description,
    datePublished: "2026-11-14",
    dateModified: "2026-11-15",
    image: `${BASE}/opengraph-image`,
    inLanguage: "en-US",
    mainEntityOfPage: `${BASE}/soccer-gear-guide`,
    author: { "@type": "Organization", name: "Floodlight", url: BASE },
    publisher: { "@id": `${BASE}/#organization` },
  };

  return (
    <div className="paper-grain">
      <JsonLd data={article} />
      <JsonLd data={faqJsonLd(FAQS)} />

      <header className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">Gear guide</p>
        <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
          What youth soccer players and coaches actually need.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
          Every player needs shin guards, cleats or sneakers, socks that cover the shin guards, a ball in the right size and a water bottle. That&apos;s
          it. Most leagues provide the jersey, and many give coaches a bag of balls and cones, so check what you&apos;ll get before you buy.
        </p>
        <nav className="mt-6 flex flex-wrap gap-2 text-sm font-bold">
          {[
            ["#players", "For players"],
            ["#ball-size", "Ball size"],
            ["#coaches", "For coaches"],
            ["#home", "Practice at home"],
            ["#gifts", "Gift ideas"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 hover:border-[var(--line-strong)]">
              {label}
            </a>
          ))}
        </nav>
        <AffiliateNote className="mt-4" />
      </header>

      <section id="players" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6">
        <h2 className={H2}>For every player</h2>
        <ItemList items={PLAYER} />
      </section>

      <section id="ball-size" className="scroll-mt-24 border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className={H2}>Which ball size?</h2>
            <p className="mt-3 text-lg text-[var(--muted)]">A ball that&apos;s too big makes it harder to learn control. Match it to the age group.</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[var(--line)]">
            {BALL_BY_AGE.map((b, i) => (
              <div key={b.ages} className={`flex flex-wrap items-center justify-between gap-3 px-5 py-4 ${i > 0 ? "border-t border-[var(--line)]" : ""}`}>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[var(--pitch)]">{b.size}</p>
                  <p className="text-sm font-bold text-[var(--muted)]">{b.ages}</p>
                </div>
                {b.size !== "Size 5 (adult)" && <ShopLink k={b.key}>{`Shop ${b.size.toLowerCase()} balls`}</ShopLink>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="coaches" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6">
        <h2 className={H2}>For the coach&apos;s bag</h2>
        <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">
          Ask your league first. Most give coaches balls and cones. Here&apos;s what&apos;s worth having if they don&apos;t.{" "}
          <a href="/first-season" className="font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-4">
            The full first-season checklist
          </a>{" "}
          covers everything else.
        </p>
        <ItemList items={COACH} />
      </section>

      <section id="home" className="scroll-mt-24 border-t border-[var(--line)] bg-[var(--surface-2)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className={H2}>For practice at home</h2>
          <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">Ten minutes with a ball in the backyard beats any gadget. These make it more fun.</p>
          <ItemList items={HOME} />
        </div>
      </section>

      <section id="gifts" className="mown-stripes scroll-mt-24 bg-[var(--pitch-deep)] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className={H2}>Gift ideas for a soccer-mad kid</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GIFTS.map((g) => (
              <li key={g.key + g.idea} className="flex flex-col rounded-2xl bg-[var(--surface)] p-5 text-[var(--foreground)]">
                <p className="font-[family-name:var(--font-display)] text-xl font-extrabold">{GEAR[g.key].label}</p>
                <p className="mt-1 flex-1 text-[var(--muted)]">{g.idea}</p>
                <div className="mt-4">
                  <ShopLink k={g.key}>See options on Amazon</ShopLink>
                </div>
              </li>
            ))}
          </ul>
          <AffiliateNote onDark className="mt-4" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className={H2}>What you can skip</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {SKIP.map((t) => (
            <li key={t} className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <span aria-hidden className="font-extrabold text-[var(--cone-deep)]">✕</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="border-t border-[var(--line)] bg-[var(--surface-2)]">
        <FaqSection faqs={FAQS} title="Gear questions parents ask." eyebrow="Questions" />
      </div>
    </div>
  );
}
