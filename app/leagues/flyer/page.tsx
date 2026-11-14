import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import QRCode from "qrcode";
import Wordmark from "@/components/coach/Wordmark";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = pageMeta({
  title: "Printable Flyer for New Coaches",
  description: "A one-page flyer for league coach meetings: free practice plans and playing-time tools for volunteer youth soccer coaches.",
  path: "/leagues/flyer",
  // A print version of /leagues: keep it out of search so it doesn't compete with that page.
  noindex: true,
});

// The QR code adds ?ref=flyer so we can see how many coaches arrive from printed flyers.
const TARGET = "https://playfloodlight.com/first-season?ref=flyer";

const POINTS: [string, string][] = [
  ["A full practice in a minute", "Pick age, number of kids and practice length. Get a timed plan with field pictures and what to say."],
  ["Fair playing time, sorted", "Type your players' names. Get a sub card for game day."],
  ["40 drills kids love", "No lines, no laps. Easier and harder versions for every one."],
  ["Your first season, step by step", "Checklist, parent email, gear list and an 8-week plan."],
];

export default async function FlyerPage() {
  const qr = await QRCode.toString(TARGET, { type: "svg", margin: 0, color: { dark: "#123a22", light: "#ffffff" } });

  return (
    <div className="bg-[var(--surface-2)] px-4 py-8 print:bg-white print:p-0">
      <div className="mx-auto mb-6 flex max-w-[8.5in] flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="text-sm text-[var(--muted)]">Prints on one US Letter or A4 page. Use your browser&apos;s print dialog, or save as PDF.</p>
        <PrintButton
          label="Print this flyer"
          event="flyer_printed"
          className="inline-flex items-center rounded-full bg-[var(--pitch)] px-5 py-2.5 font-bold text-white hover:bg-[var(--pitch-deep)]"
        />
      </div>

      <article className="mx-auto flex max-w-[8.5in] flex-col rounded-2xl bg-white p-10 shadow-[0_2px_0_var(--line)] print:max-w-none print:rounded-none print:p-0 print:shadow-none sm:p-14">
        <Wordmark />
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[var(--cone-deep)]">For volunteer coaches · U6 to U12</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl">
          New to coaching? Your practices are sorted.
        </h1>
        <p className="mt-4 max-w-xl text-xl text-[var(--muted)]">Free, ready-to-run soccer practice plans. No account, nothing to buy.</p>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 print:grid-cols-2">
          {POINTS.map(([t, b]) => (
            <li key={t} className="flex gap-3">
              <svg width="22" height="22" viewBox="0 0 26 26" aria-hidden className="mt-1 shrink-0">
                <path d="M13 2 L21.5 21 H4.5 Z" fill="var(--cone)" />
                <rect x="2" y="21" width="22" height="3" rx="1.5" fill="var(--cone-deep)" />
              </svg>
              <div>
                <p className="text-lg font-bold">{t}</p>
                <p className="text-[var(--muted)]">{b}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center gap-6 rounded-2xl bg-[var(--pitch-deep)] p-8 text-white sm:flex-row print:flex-row">
          <div className="h-36 w-36 shrink-0 rounded-xl bg-white p-3" dangerouslySetInnerHTML={{ __html: qr }} aria-label="QR code to playfloodlight.com" role="img" />
          <div>
            <p className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight">Scan to start your first season</p>
            <p className="mt-2 text-lg text-white/80">or go to</p>
            <p className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[var(--cone)]">playfloodlight.com</p>
          </div>
        </div>

        <p className="mt-8 text-sm text-[var(--muted)]">Free for every coach. We never collect information about children.</p>
      </article>
    </div>
  );
}
