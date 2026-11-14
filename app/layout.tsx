import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";
import Wordmark from "@/components/coach/Wordmark";
import JsonLd from "@/components/JsonLd";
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
        <Script src="https://cmp.osano.com/seU4GyHYxk/967c303e-0bd1-45c8-9428-7da9109b697e/osano.js" strategy="afterInteractive" />
        <Script id="gtm" strategy="afterInteractive" dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-K6KJSGTN');`,
        }} />
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K6KJSGTN" height="0" width="0" style={{display: "none", visibility: "hidden"}}></iframe></noscript>
        <Analytics />
        <Nav />
        <main>{children}</main>
        <footer className="border-t border-[var(--line)] bg-[var(--surface-2)] print:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <div className="max-w-sm">
              <Wordmark />
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                Free practice plans for the parents who said yes to coaching. Made for U6 to U12 teams.
              </p>
              <p className="mt-2 text-xs text-[var(--muted)]">{AMAZON_DISCLOSURE}</p>
            </div>
            <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[var(--muted)]">
              <a href="/practice-plan" className="hover:text-[var(--foreground)]">Practice Plan Builder</a>
              <a href="/drills" className="hover:text-[var(--foreground)]">Drill library</a>
              <a href="/guides" className="hover:text-[var(--foreground)]">Coaching guides</a>
              <a href="/first-season" className="hover:text-[var(--foreground)]">First season kit</a>
              <a href="/playing-time" className="hover:text-[var(--foreground)]">Playing time planner</a>
              <a href="/policy" className="hover:text-[var(--foreground)]">Privacy</a>
              <span>&copy; {new Date().getFullYear()} Floodlight</span>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
