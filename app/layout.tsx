import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Floodlight — FIFA World Cup 2026 Live Scores",
    template: "%s",
  },
  description: "Live scores, fixtures, and group standings for the FIFA World Cup 2026. Fast, mobile-friendly, always current.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Floodlight — FIFA World Cup 2026 Live Scores",
    description: "Live scores, fixtures, and group standings for the FIFA World Cup 2026. Fast, mobile-friendly, always current.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="font-[family-name:var(--font-body)] antialiased">
        <Script src="https://cmp.osano.com/seU4GyHYxk/967c303e-0bd1-45c8-9428-7da9109b697e/osano.js" strategy="afterInteractive" />
        <Script id="gtm" strategy="afterInteractive" dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-K6KJSGTN');`,
        }} />
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K6KJSGTN" height="0" width="0" style={{display: "none", visibility: "hidden"}}></iframe></noscript>
        <Analytics />
        <Nav />
        <main>{children}</main>
        <footer className="border-t border-[var(--line)] py-8 text-center text-xs text-stone-400">
          <div className="mx-auto max-w-4xl px-4">
            <div className="mb-2 flex items-center justify-center">
              <img src="/floodlight-logo.png" alt="Floodlight" className="h-5 w-auto object-contain opacity-90" />
            </div>
            <p>FIFA World Cup 2026 &middot; Live scores, fixtures &amp; standings</p>
            <p className="mt-1">
              &copy; {new Date().getFullYear()} Floodlight &middot;{" "}
              <Link href="/policy" className="text-stone-400 hover:text-stone-200 transition-colors">Privacy Policy</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
