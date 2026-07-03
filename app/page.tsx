import type { Metadata } from "next";
import { getFixtures } from "@/lib/api";
import LiveFixtures from "@/components/LiveFixtures";
import NewsletterSignup from "@/components/NewsletterSignup";

export const revalidate = 30;

const BASE_URL = "https://playfloodlight.com";

export const metadata: Metadata = {
  alternates: { canonical: BASE_URL },
};

export default async function Home() {
  const fixtures = await getFixtures();
  // eslint-disable-next-line react-hooks/purity -- server component, Date.now() is safe here
  const serverTime = Date.now();

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-12 animate-fade-up">
        {/* Mobile: logo above text */}
        <div className="sm:hidden">
          <img src="/fifa-wc-2026-logo.png" alt="FIFA World Cup 2026" className="mb-3 h-12 w-auto object-contain" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
            FIFA World Cup 2026
          </span>
          <h1 className="mt-0 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)]">
            Fixtures &amp; Live Scores
          </h1>
        </div>

        {/* Desktop: side by side */}
        <div className="hidden items-start justify-between sm:flex">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">
              FIFA World Cup 2026
            </span>
            <h1 className="mt-0.5 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--foreground)]">
              Fixtures &amp; Live Scores
            </h1>
          </div>
          <img src="/fifa-wc-2026-logo.png" alt="FIFA World Cup 2026" className="h-14 w-auto object-contain" />
        </div>
      </div>
      <LiveFixtures initialFixtures={fixtures} serverTime={serverTime} />

      <div className="mt-12 animate-fade-up">
        <NewsletterSignup />
      </div>
    </div>
  );
}
