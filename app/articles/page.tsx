import type { Metadata } from "next";
import { articles, type Article } from "@/lib/articles";
import { getDailyDigests } from "@/lib/daily-digest";
import NewsletterSignup from "@/components/NewsletterSignup";
import ClientLink from "@/components/ClientLink";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "World Cup 2026 Archive: Articles & Daily Recaps",
    description: "Floodlight's World Cup 2026 coverage: match recaps, player stories and daily digests from the tournament.",
    alternates: { canonical: "https://playfloodlight.com/articles" },
  };
}

// Convert digest date like "June 23–24, 2026" or "June 25, 2026" to sortable Date.
// Uses the last date in a range so multi-day recaps sort by their end date.
function parseSortDate(dateStr: string): Date {
  // Handle ranges: "June 23–24, 2026" → extract end date
  const dash = dateStr.indexOf("\u2013");
  if (dash !== -1) {
    const afterDash = dateStr.slice(dash + 1).trim(); // "24, 2026"
    const month = dateStr.split(/\s/)[0];             // "June"
    return new Date(`${month} ${afterDash}`);
  }
  return new Date(dateStr);
}

interface MergedItem {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  type: "digest" | "guide";
  matchesPlayed?: number;
  goalsScored?: number;
  bestPlayer?: string | null;
}

function digestToItem(d: Awaited<ReturnType<typeof getDailyDigests>>[number]): MergedItem {
  return {
    slug: d.slug,
    title: d.title,
    description: d.excerpt || `Matchday ${d.matchday} recap — ${d.matchesPlayed} matches, ${d.goalsScored} goals.`,
    date: d.date,
    readTime: "4 min",
    category: "Daily Digest",
    type: "digest",
    matchesPlayed: d.matchesPlayed,
    goalsScored: d.goalsScored,
    bestPlayer: d.bestPlayer,
  };
}

function articleToItem(a: Article): MergedItem {
  return {
    slug: a.slug,
    title: a.title,
    description: a.description,
    date: a.publishedAt,
    readTime: a.readTime,
    category: a.category,
    type: "guide",
  };
}

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;

  const digests = await getDailyDigests().catch(() => []);

  let items: MergedItem[] = [
    ...digests.map(digestToItem),
    ...articles.map(articleToItem),
  ];

  items.sort((a, b) => parseSortDate(b.date).getTime() - parseSortDate(a.date).getTime());

  if (filter === "digests") {
    items = items.filter((i) => i.type === "digest");
  } else if (filter === "guides") {
    items = items.filter((i) => i.type === "guide");
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-6 animate-fade-up">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Articles
        </h1>
        <p className="mt-2 text-sm text-stone-400 sm:text-base">
          Daily recaps, analysis, and fan guides.
        </p>
      </div>

      <div className="mt-12 mb-10 flex animate-fade-up gap-2" style={{ animationDelay: "50ms" }}>
        {[
          { label: "All", href: "/articles" },
          { label: "Daily Recaps", href: "/articles?filter=digests" },
          { label: "Guides & Analysis", href: "/articles?filter=guides" },
        ].map((tab) => {
          const isActive =
            (tab.href === "/articles" && !filter) ||
            tab.href === `/articles?filter=${filter}`;
          return (
            <ClientLink
              key={tab.label}
              href={tab.href}
              className={`inline-flex rounded-lg px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                isActive
                  ? "bg-[var(--accent)] text-white shadow-sm"
                  : "bg-[var(--surface)] text-stone-400 hover:text-stone-200 border border-[var(--line)]"
              }`}
            >
              {tab.label}
            </ClientLink>
          );
        })}
      </div>

      <div className={digests.length > 0 ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        {items.map((item, i) => (
          <ClientLink
            key={item.slug}
            href={`/articles/${item.slug}`}
            className={`card-lift group flex flex-col justify-between animate-fade-up rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 hover:border-[var(--line-strong)] ${
              item.type === "digest" ? "relative overflow-hidden" : ""
            }`}
            style={{ animationDelay: `${100 + i * 50}ms` }}
          >
            {item.type === "digest" && (
              <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-[var(--accent)]/5 blur-2xl" />
            )}
            <div className="flex-1">
            <span
              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider ${
                item.type === "digest"
                  ? "border-[var(--accent)]/30 bg-[var(--accent)]/10 text-red-300"
                  : "border-[var(--line-strong)] bg-white/[0.04] text-stone-300"
              }`}
            >
              {item.category}
            </span>

            <h2 className={`mt-1.5 text-base font-bold leading-snug text-stone-100 transition-colors group-hover:text-white ${
              item.type === "digest" ? "text-red-100 group-hover:text-red-50" : ""
            }`}>
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              {item.description}
            </p>
            {item.type === "digest" && item.bestPlayer && (
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-stone-400">
                <span className="text-red-400/70">★ {item.bestPlayer}</span>
              </div>
            )}
            </div>
            <div className="mt-4 text-xs text-stone-400">
              {item.date}
              {item.type === "guide" && <span> &middot; {item.readTime} read</span>}
            </div>
          </ClientLink>
        ))}
      </div>

      {items.length === 0 && (
        <p className="py-12 text-center text-sm text-stone-400">
          No articles found.
        </p>
      )}

      {items.length > 0 && (
        <div className="mt-10 animate-fade-up">
          <NewsletterSignup />
        </div>
      )}
    </div>
  );
}
