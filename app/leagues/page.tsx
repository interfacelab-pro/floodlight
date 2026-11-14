import type { Metadata } from "next";
import CopyBox from "@/components/coach/CopyBox";

export const metadata: Metadata = {
  title: "Free Coaching Tools for Youth Soccer Leagues and Clubs",
  description:
    "Give every new volunteer coach in your league free practice plans, a fair playing-time planner, 40 drills and age guides. No sign-up, nothing to sell. Copy our blurb or print the flyer.",
  alternates: { canonical: "/leagues" },
};

const CONTACT = "hello@playfloodlight.com";

const BLURB = `New to coaching this season? Floodlight (playfloodlight.com) is free and made for volunteer coaches like you:

- Practice Plan Builder: pick your team's age, how many kids and how long practice is, and get a full, timed practice with field diagrams and exactly what to say.
- Playing Time Planner: type in your players and get a fair sub rotation for game day.
- First Season Kit: a checklist, a welcome email for parents, a gear list and an 8-week season plan.
- Coaching guides for U6, U8, U10 and U12, and 40 drills with diagrams.

No account needed. Start here: https://playfloodlight.com/first-season`;

const GIVES: [string, string, string][] = [
  ["Practice Plan Builder", "A full, timed practice in under a minute, with diagrams and what to say.", "/practice-plan"],
  ["Playing Time Planner", "Fair minutes for every child, with a sub card for game day.", "/playing-time"],
  ["First Season Kit", "Checklist, parent welcome email, gear list and an 8-week plan.", "/first-season"],
  ["Coaching guides", "What to expect and what to teach at U6, U8, U10 and U12.", "/guides"],
];

const PROMISES = [
  "Free for every coach. No account, no sign-up wall.",
  "Built around US Soccer's small-sided game formats.",
  "Nothing aimed at children, and no information about children collected.",
  "Player names in the playing-time planner never leave the coach's device.",
];

const H2 = "font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl";

export default function LeaguesPage() {
  return (
    <div className="paper-grain">
      <header className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">For leagues and clubs</p>
        <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
          Help your new volunteer coaches from day one.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
          Floodlight gives every coach in your league free practice plans, a fair playing-time planner, drills and age guides. Share it in
          your coach welcome email or hand out the flyer at your coach meeting. There&apos;s nothing to sign up for and nothing to sell.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#email-blurb" className="inline-flex items-center rounded-full bg-[var(--cone)] px-5 py-3 font-bold text-white shadow-[0_3px_0_var(--cone-deep)] hover:-translate-y-0.5">
            Copy the email blurb
          </a>
          <a href="/leagues/flyer" className="inline-flex items-center rounded-full border-2 border-[var(--line)] bg-[var(--surface)] px-5 py-3 font-bold hover:border-[var(--line-strong)]">
            Print the flyer
          </a>
        </div>
      </header>

      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className={H2}>What your coaches get</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GIVES.map(([t, b, href]) => (
              <a key={href} href={href} className="group rounded-2xl border border-[var(--line)] bg-[var(--background)] p-5 hover:-translate-y-0.5">
                <p className="font-[family-name:var(--font-display)] text-xl font-extrabold group-hover:underline">{t}</p>
                <p className="mt-1 text-[var(--muted)]">{b}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="email-blurb" className="mx-auto grid max-w-6xl scroll-mt-24 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className={H2}>Paste this into your coach welcome email</h2>
          <p className="mt-3 text-lg text-[var(--muted)]">Edit it however you like. It works in an email, a newsletter or a team app post.</p>
        </div>
        <CopyBox text={BLURB} label="Copy blurb" />
      </section>

      <section className="mown-stripes bg-[var(--pitch-deep)] text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center">
          <div>
            <h2 className={H2}>Coach meeting coming up?</h2>
            <p className="mt-3 text-lg text-white/80">
              Print the one-page flyer. It has a QR code that takes coaches straight to the First Season Kit on their phone.
            </p>
            <a href="/leagues/flyer" className="mt-5 inline-flex items-center rounded-full bg-[var(--cone)] px-5 py-3 font-bold text-white">
              Open the printable flyer →
            </a>
          </div>
          <ul className="space-y-2">
            {PROMISES.map((p) => (
              <li key={p} className="flex gap-3 rounded-2xl bg-[var(--surface)] p-4 text-[var(--foreground)]">
                <span aria-hidden className="font-extrabold text-[var(--pitch)]">✓</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className={H2}>Questions or ideas?</h2>
        <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">
          If your league plays a different format, uses its own curriculum, or wants something changed for your coaches, email{" "}
          <a href={`mailto:${CONTACT}`} className="font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-4">
            {CONTACT}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
