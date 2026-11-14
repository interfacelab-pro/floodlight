import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy: Nothing Collected About Children",
  description:
    "How Floodlight handles data: no accounts, nothing collected about children, player names stay on your device, and how to get your email deleted.",
  path: "/policy",
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight">{title}</h2>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  );
}

export default function PolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
      <p className="mt-1 text-sm text-[var(--muted)]">Last updated: November 12, 2026</p>

      <div className="mt-8 space-y-8 leading-relaxed text-[var(--foreground)]">
        <Section title="What we collect">
          <p>
            Floodlight is a free practice-planning tool for volunteer youth soccer coaches. You don&apos;t need an account to use it.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Your email address, only if you give it to us.</strong> If you ask us to email you a practice plan, we use your
              address to send that one email. If you also tick &ldquo;send me a fresh plan each week&rdquo; or join the weekly list,
              we store your address so we can send those emails.
            </li>
            <li>
              <strong>Your practice settings.</strong> The age group, number of players, session length and drills you pick are kept in
              the page link so you can share or bookmark it. We don&apos;t store them against your name.
            </li>
            <li>
              <strong>Your team and player names.</strong> &ldquo;My team&rdquo; (team name, age group, team size, practice length and player
              names) and the names you type into the playing-time planner are saved only in your own browser so they&apos;re there next time.
              They&apos;re never sent to us, and these tools are hidden from our analytics recordings. Your first-season checklist ticks and
              season-plan progress are saved the same way.
            </li>
            <li>
              <strong>Usage data.</strong> Anonymous page views and interactions through Google Tag Manager (which loads Google Analytics
              and Microsoft Clarity), so we can see which pages help coaches.
            </li>
            <li>
              <strong>Basic technical data.</strong> Browser type, device and IP address, used briefly to keep the site running and to stop
              our email form being used for spam.
            </li>
          </ul>
        </Section>

        <Section title="We don't collect information about children">
          <p>
            Floodlight is for adults who coach. We never ask for players&apos; names, ages, photos or any other details about the
            children on your team. Please don&apos;t send us any.
          </p>
        </Section>

        <Section title="Services we use">
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Resend</strong>: sends our emails.</li>
            <li><strong>Supabase</strong>: stores the email addresses of people on the weekly list.</li>
            <li><strong>Google Tag Manager, Google Analytics, Microsoft Clarity</strong>: anonymous site analytics.</li>
            <li><strong>Our hosting provider</strong>: serves the website.</li>
          </ul>
          <p>These services handle data under their own privacy policies.</p>
        </Section>

        <Section title="Cookies">
          <p>
            We don&apos;t use advertising cookies on our own pages. Analytics tools may set cookies, and you can control them through the cookie
            banner or your browser settings. If you click a shop link and go to Amazon, Amazon may set its own cookies to track the referral
            under its own privacy policy.
          </p>
        </Section>

        <Section title="Affiliate links">
          <p>
            Some links to equipment, like balls, cones and pinnies, are affiliate links. If you buy through them, we may earn a small commission
            at no extra cost to you. It never changes what we recommend: we always suggest checking what your league provides first. As an Amazon
            Associate, Floodlight earns from qualifying purchases.
          </p>
        </Section>

        <Section title="Sharing and selling">
          <p>We never sell your email address or share it for anyone else&apos;s marketing.</p>
        </Section>

        <Section title="Unsubscribing and deleting your data">
          <p>
            Every weekly email has a one-click unsubscribe link. To have your email address deleted completely, email us and we&apos;ll remove it.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Questions about this policy? Email{" "}
            <a href="mailto:ahmed@jaryah.com" className="font-bold text-[var(--pitch)] underline">ahmed@jaryah.com</a>.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>If we change this policy, we&apos;ll post the new version here with an updated date.</p>
        </Section>
      </div>
    </div>
  );
}
