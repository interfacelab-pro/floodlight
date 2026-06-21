import Link from "next/link";
import { articles, type Article } from "@/lib/articles";

interface DigestItem {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  matchday: number;
  matches_played: number;
  goals_scored: number;
  best_player: string | null;
}

interface MergedItem {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  type: "digest" | "guide";
  matchday?: number;
  matchesPlayed?: number;
  goalsScored?: number;
  bestPlayer?: string | null;
}

function digestToItem(d: DigestItem): MergedItem {
  return {
    slug: d.slug,
    title: d.title,
    description: d.excerpt || `Matchday ${d.matchday} recap — ${d.matches_played} matches, ${d.goals_scored} goals.`,
    date: d.date,
    readTime: "4 min",
    category: "Daily Digest",
    type: "digest",
    matchday: d.matchday,
    matchesPlayed: d.matches_played,
    goalsScored: d.goals_scored,
    bestPlayer: d.best_player,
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

  let digests: DigestItem[] = [];
  try {
    const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
    const host = process.env.VERCEL_URL || "localhost:3000";
    const res = await fetch(`${protocol}://${host}/api/daily-digest`);
    if (res.ok) digests = await res.json();
  } catch {
    // API not available — show only static articles
  }

  let items: MergedItem[] = [
    ...digests.map(digestToItem),
    ...articles.map(articleToItem),
  ];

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
            <Link
              key={tab.label}
              href={tab.href}
              className={`inline-flex rounded-lg px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                isActive
                  ? "bg-[var(--accent)] text-white shadow-sm"
                  : "bg-[var(--surface)] text-stone-400 hover:text-stone-200 border border-[var(--line)]"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      <div className={digests.length > 0 ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        {items.map((item, i) => (
          <Link
            key={item.slug}
            href={`/articles/${item.slug}`}
            className={`card-lift group animate-fade-up rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 hover:border-[var(--line-strong)] ${
              item.type === "digest" ? "relative overflow-hidden" : ""
            }`}
            style={{ animationDelay: `${100 + i * 50}ms` }}
          >
            {item.type === "digest" && (
              <div className="pointer-events-none absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-[var(--accent)]/5 blur-2xl" />
            )}
            <span
              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider ${
                item.type === "digest"
                  ? "border-[var(--accent)]/30 bg-[var(--accent)]/10 text-red-300"
                  : "border-[var(--line-strong)] bg-white/[0.04] text-stone-300"
              }`}
            >
              {item.category}
            </span>
            {item.type === "digest" && item.matchday !== undefined && item.matchday !== null && item.matchday > 0 && (
              <span className="ml-1.5 inline-flex items-center rounded-full bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-stone-400">
                MD{item.matchday}
              </span>
            )}
            <h2 className={`mt-1.5 text-base font-bold leading-snug text-stone-100 transition-colors group-hover:text-white ${
              item.type === "digest" ? "text-red-100 group-hover:text-red-50" : ""
            }`}>
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              {item.description}
            </p>
            {item.type === "digest" && (
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-stone-500">
                {item.matchesPlayed !== undefined && (
                  <span>{item.matchesPlayed} matches</span>
                )}
                {item.goalsScored !== undefined && (
                  <span>{item.goalsScored} goals</span>
                )}
                {item.bestPlayer && (
                  <span className="text-red-400/70">★ {item.bestPlayer}</span>
                )}
              </div>
            )}
            <div className="mt-3 text-xs text-stone-500">
              {item.date}
              {item.type === "guide" && <span> &middot; {item.readTime} read</span>}
            </div>
          </Link>
        ))}
      </div>

      {items.length === 0 && (
        <p className="py-12 text-center text-sm text-stone-500">
          No articles found.
        </p>
      )}
    </div>
  );
}
