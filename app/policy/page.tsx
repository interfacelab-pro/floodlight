import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Floodlight",
  description: "Floodlight privacy policy. Learn how we collect, use, and protect your data.",
  alternates: { canonical: "https://playfloodlight.com/policy" },
};

export default function PolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-stone-100">Privacy Policy</h1>
      <p className="mt-1 text-sm text-stone-400">Last updated: June 21, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-stone-300">
        <section>
          <h2 className="text-base font-semibold text-stone-100">Information We Collect</h2>
          <p className="mt-2">
            Floodlight is a live scores website for the FIFA World Cup 2026. We collect minimal data and do not require user accounts.
          </p>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li><strong>Usage Data:</strong> Anonymous page views and interactions via Google Tag Manager (which loads Google Analytics and Microsoft Clarity) to understand how visitors use the site.</li>
            <li><strong>Device Information:</strong> Browser type, operating system, and screen size for analytics and responsive design improvements.</li>
            <li><strong>Location (optional):</strong> Your timezone is detected client-side to display match times in your local time. This data never leaves your browser.</li>
            <li><strong>Poll Votes:</strong> When you participate in match prediction polls, we store your vote (which team you predict will win) and an anonymous identifier stored in your browser to prevent duplicate voting. This cannot be traced back to you personally.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-100">How We Use Your Information</h2>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>To display live scores, fixtures, and standings</li>
            <li>To convert match times to your local timezone</li>
            <li>To improve site performance and user experience</li>
            <li>To monitor for errors and technical issues</li>
            <li>To display match prediction poll results</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-100">Third-Party Services</h2>
          <p className="mt-2">We use the following third-party services:</p>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li><strong>Google Tag Manager</strong> — Used to load Google Analytics and Microsoft Clarity for site analytics and visitor behavior insights</li>
            <li><strong>football-data.org</strong> — To fetch live match data, standings, and statistics</li>
            <li><strong>Vercel</strong> — To host and serve the website</li>
            <li><strong>Supabase</strong> — To store match prediction poll votes. We use Supabase&rsquo;s managed PostgreSQL database. Only anonymous poll data is stored (match ID, vote choice, anonymous voter ID).</li>
          </ul>
          <p className="mt-2">
            These services may collect anonymized usage data in accordance with their own privacy policies.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-100">Cookies</h2>
          <p className="mt-2">
            Floodlight uses minimal cookies. Google Tag Manager, Google Analytics, and Microsoft Clarity may set cookies for analytics purposes. We do not use advertising cookies or any form of cross-site tracking.
          </p>
          <p className="mt-2">
            You can disable cookies in your browser settings at any time.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-100">Data Sharing</h2>
          <p className="mt-2">
            We do not sell, trade, or share your personal data with third parties except as necessary to operate the website (hosting, analytics, data feeds). We never share data for advertising or marketing purposes.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-100">Data Retention</h2>
          <p className="mt-2">
            Anonymous analytics data is retained for a maximum of 26 months. No personal data is stored on our servers beyond what is temporarily cached for site performance.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-100">Children&apos;s Privacy</h2>
          <p className="mt-2">
            Floodlight does not knowingly collect data from children under 13. The site is a general audience sports information service.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-100">Contact</h2>
          <p className="mt-2">
            If you have questions about this privacy policy, contact us at <a href="mailto:ahmed@jaryah.com" className="text-stone-300 hover:underline">ahmed@jaryah.com</a>.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-stone-100">Changes to This Policy</h2>
          <p className="mt-2">
            We may update this privacy policy from time to time. Changes will be posted on this page with an updated date.
          </p>
        </section>
      </div>
    </div>
  );
}
