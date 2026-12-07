import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { GUIDES } from "@/lib/coaching/guides";
import JsonLd from "@/components/JsonLd";
import ArticleCard from "@/components/articles/ArticleCard";
import GuideCard from "@/components/articles/GuideCard";
import { isLive, visibleArticles } from "@/lib/articles";

const BASE = "https://playfloodlight.com";

export const metadata: Metadata = pageMeta({
  title: "Youth Soccer Coaching Guides: Ages, Rules & Positions",
  description:
    "Plain-English guides for new youth soccer coaches: what to teach at U6, U8, U10 and U12, 4v4, 7v7 and 9v9 rules, positions, playing time and first practices.",
  path: "/guides",
});

// New articles appear on their own on their publish day, so this list is re-checked every hour.
export const revalidate = 3600;

export default function GuidesPage() {
  const articles = visibleArticles();
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Youth soccer coaching guides",
    itemListElement: [
      ...GUIDES.map((g) => ({ name: g.title, url: `${BASE}/guides/${g.slug}` })),
      ...articles.filter((a) => isLive(a)).map((a) => ({ name: a.title, url: `${BASE}/guides/${a.slug}` })),
    ].map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })),
  };

  return (
    <div className="paper-grain">
      <JsonLd data={itemList} />
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
          Just said yes to coaching? Start with your age group.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
          Each guide covers what kids that age are like, what to teach, how their games work, how long practice should be, and the mistakes new
          coaches make. Ten minutes to read, and written for parents, not pro coaches.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {GUIDES.map((g) => (
            <GuideCard key={g.slug} guide={g} heading="h2" />
          ))}
        </div>

        {articles.length > 0 && (
          <section className="mt-20">
            <h2 className="max-w-3xl font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Rules, positions and the problems every team has.
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
              Each one answers a question coaches ask before their first game, in plain English, with the US Soccer rules where they matter.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
