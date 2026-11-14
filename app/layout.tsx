import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";
import Wordmark from "@/components/coach/Wordmark";
import JsonLd from "@/components/JsonLd";
import TrackClicks from "@/components/TrackClicks";
import { AMAZON_DISCLOSURE } from "@/lib/affiliate";

// Who we are, for search engines and AI assistants. Shown on every page.
const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://playfloodlight.com/#organization",
      name: "Floodlight",
      url: "https://playfloodlight.com",
      logo: "https://playfloodlight.com/apple-icon",
      description: "Free soccer practice plans for volunteer youth coaches (U6 to U12).",
    },
    {
      "@type": "WebSite",
      "@id": "https://playfloodlight.com/#website",
      name: "Floodlight",
      url: "https://playfloodlight.com",
      inLanguage: "en-US",
      publisher: { "@id": "https://playfloodlight.com/#organization" },
    },
  ],
};

const FOOTER_LINKS: { title: string; links: [string, string][] }[] = [
  {
    title: "Tools",
    links: [
      ["/practice-plan", "Practice plan builder"],
      ["/playing-time", "Playing time planner"],
      ["/my-team", "My team"],
    ],
  },
  {
    title: "Learn",
    links: [
      ["/drills", "Drill library"],
      ["/guides", "Coaching guides"],
      ["/first-season", "First season kit"],
      ["/soccer-gear-guide", "Gear guide"],
    ],
  },
  {
    title: "Floodlight",
    links: [
      ["/#how-it-works", "How it works"],
      ["/leagues", "For leagues and clubs"],
      ["/policy", "Privacy"],
    ],
  },
];

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Bricolage Grotesque: bold, friendly headlines. Atkinson Hyperlegible: built to stay readable
// in poor conditions, like a phone screen in full sun at the side of a field.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://playfloodlight.com"),
  title: {
    default: "Floodlight: Free Youth Soccer Practice Plans for Volunteer Coaches",
    template: "%s | Floodlight",
  },
  description:
    "Tell us your team's age, size and what to work on. Get a timed, ready-to-run soccer practice plan for U6, U8, U10 or U12. Free, no sign-up.",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title: "Floodlight: Free Youth Soccer Practice Plans",
    description: "A ready-to-run practice for your team in under a minute. Built for first-time volunteer coaches.",
    type: "website",
    siteName: "Floodlight",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Floodlight: Free Youth Soccer Practice Plans",
    description: "A ready-to-run practice for your team in under a minute. Built for first-time volunteer coaches.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-[family-name:var(--font-body)] antialiased">
        <JsonLd data={SITE_JSON_LD} />
        <TrackClicks />
        <Script src="https://cmp.osano.com/seU4GyHYxk/967c303e-0bd1-45c8-9428-7da9109b697e/osano.js" strategy="afterInteractive" />
        <Script id="gtm" strategy="afterInteractive" dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-K6KJSGTN');`,
        }} />
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K6KJSGTN" height="0" width="0" style={{display: "none", visibility: "hidden"}}></iframe></noscript>
        <Analytics />
        <Nav />
        <main>{children}</main>
        <footer className="border-t border-[var(--line)] bg-[var(--surface-2)] print:hidden">
          <div className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
              <div className="col-span-2 max-w-sm md:col-span-1">
                <Wordmark />
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  Free practice plans for the parents who said yes to coaching. Made for U6 to U12 teams.
                </p>
                <a
                  href="/practice-plan"
                  className="mt-5 inline-flex items-center rounded-full bg-[var(--pitch)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--pitch-deep)]"
                >
                  Build a practice
                </a>
              </div>
              {FOOTER_LINKS.map((col) => (
                <nav key={col.title} aria-label={col.title}>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--cone-deep)]">{col.title}</p>
                  <ul className="mt-3 space-y-2 text-sm font-semibold">
                    {col.links.map(([href, label]) => (
                      <li key={href}>
                        <a href={href} className="text-[var(--foreground)] hover:text-[var(--pitch)] hover:underline">
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-2 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
              <span>&copy; {new Date().getFullYear()} Floodlight. Free for every volunteer coach.</span>
              <span>{AMAZON_DISCLOSURE}</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
