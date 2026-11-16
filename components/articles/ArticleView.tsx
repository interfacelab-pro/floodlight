import Image from "next/image";
import type { Article } from "@/lib/articles/types";
import { canShow, formatDate, getArticle, headingId, isLive, liveAt, readMinutes } from "@/lib/articles";
import { GUIDES } from "@/lib/coaching/guides";
import { getAgeGroup } from "@/lib/coaching/ages";
import { faqJsonLd } from "@/lib/coaching/faq";
import { SITE_URL } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import FaqSection from "@/components/coach/FaqSection";
import ArticleBody from "./ArticleBody";
import ArticleCard from "./ArticleCard";
import RichText from "./RichText";

/** The full page for one article in /guides/{slug}. */
export default function ArticleView({ article: a }: { article: Article }) {
  const url = `${SITE_URL}/guides/${a.slug}`;
  const updated = a.updated ?? a.publishOn;
  const headings = a.body.filter((b) => b.type === "h2").map((b) => (b as { text: string }).text);
  const scheduled = !isLive(a);

  const relatedArticles = a.related.map((s) => getArticle(s)).filter((r): r is Article => !!r && canShow(r));
  const relatedGuides = a.related.map((s) => GUIDES.find((g) => g.slug === s)).filter((g) => !!g);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.seoTitle ?? a.title,
    description: a.description,
    image: `${SITE_URL}${a.cover.share}`,
    datePublished: liveAt(a).toISOString(),
    dateModified: a.updated ? `${a.updated}T13:00:00Z` : liveAt(a).toISOString(),
    inLanguage: "en-US",
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Floodlight", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Coaching guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: a.title, item: url },
    ],
  };

  return (
    <div className="paper-grain">
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbs} />
      <JsonLd data={faqJsonLd(a.faqs)} />

      {scheduled && (
        <div className="bg-[var(--foreground)] px-4 py-2.5 text-center text-sm font-bold text-white">
          Preview only. This article goes live on {formatDate(a.publishOn)} at 8:00 am Eastern.
        </div>
      )}

      {/* ── Header ── */}
      <header className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-[var(--muted)]">
          <a href="/guides" className="hover:text-[var(--foreground)]">Coaching guides</a>
          <span className="mx-2">/</span>
          <span className="text-[var(--foreground)]">{a.eyebrow.split(" · ")[0]}</span>
        </nav>
        <div className="mt-6 max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">{a.eyebrow}</p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-extrabold leading-[1.02] tracking-tight sm:text-6xl">{a.title}</h1>
          <p className="mt-4 text-sm font-semibold text-[var(--muted)]">
            By Floodlight · {a.updated ? "Updated" : "Published"} <time dateTime={updated}>{formatDate(updated)}</time> · {readMinutes(a)} min read
          </p>
        </div>
      </header>

      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        {/* ── The short answer ── */}
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-stretch">
          <div className="flex flex-col justify-center rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--pitch)]">The short answer</p>
            <p className="mt-2 text-xl leading-relaxed sm:text-[22px]">
              <RichText text={a.answer} />
            </p>
          </div>
          <figure className="relative min-h-[240px] overflow-hidden rounded-3xl bg-[var(--pitch-deep)] sm:min-h-[320px]">
            <Image
              src={a.cover.src}
              alt={a.cover.alt}
              fill
              priority
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
              style={{ objectPosition: a.cover.focus }}
            />
            <figcaption className="absolute bottom-2 right-3 rounded-full bg-black/45 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              Photo: <a href={a.cover.creditUrl} target="_blank" rel="noopener" className="underline">{a.cover.credit}</a> / Unsplash
            </figcaption>
          </figure>
        </div>

        {a.facts && (
          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3 lg:grid-cols-6">
            {a.facts.map((f) => (
              <div key={f.label} className="bg-[var(--surface)] px-4 py-3">
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">{f.label}</dt>
                <dd className="mt-1 font-bold leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {/* ── Body + side column ── */}
      <div className="mx-auto mt-12 grid max-w-6xl gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0 max-w-[700px]">
          <ArticleBody blocks={a.body} />

          {a.sources && a.sources.length > 0 && (
            <div className="mt-12 border-t border-[var(--line)] pt-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[var(--muted)]">Sources</h2>
              <ul className="mt-3 space-y-1.5 text-[15px]">
                {a.sources.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener" className="text-[var(--pitch)] underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-[var(--cone)]">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-[var(--muted)]">Leagues can change these rules for their own games. If your league&apos;s handbook says something different, follow your league.</p>
            </div>
          )}
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            {headings.length > 2 && (
              <nav aria-label="On this page" className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--muted)]">On this page</p>
                <ul className="mt-3 space-y-2 text-[15px] font-semibold leading-snug">
                  {headings.map((h) => (
                    <li key={h}>
                      <a href={`#${headingId(h)}`} className="text-[var(--foreground)] hover:text-[var(--pitch)] hover:underline">
                        {h}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className="rounded-3xl bg-[var(--pitch-deep)] p-5 text-white">
              <p className="font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight">{a.cta.title}</p>
              <a href={a.cta.href} className="mt-4 inline-flex rounded-full bg-[var(--cone)] px-4 py-2.5 text-sm font-bold text-white shadow-[0_3px_0_var(--cone-deep)] hover:-translate-y-0.5">
                {a.cta.label} →
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* ── The tool this article leads to ── */}
      <section className="mown-stripes bg-[var(--pitch-deep)] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{a.cta.title}</h2>
            <p className="mt-3 text-lg text-white/85">{a.cta.body}</p>
          </div>
          <a
            href={a.cta.href}
            className="inline-flex shrink-0 self-start rounded-full bg-[var(--cone)] px-6 py-3.5 font-bold text-white shadow-[0_3px_0_var(--cone-deep)] transition-transform hover:-translate-y-0.5 md:self-center"
          >
            {a.cta.label} →
          </a>
        </div>
      </section>

      <FaqSection faqs={a.faqs} title="Quick answers." eyebrow="Questions coaches ask" />

      {/* ── Keep reading ── */}
      {(relatedArticles.length > 0 || relatedGuides.length > 0) && (
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--muted)]">Keep reading</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.slice(0, 3).map((r) => (
              <ArticleCard key={r.slug} article={r} compact />
            ))}
            {relatedGuides.slice(0, Math.max(1, 3 - relatedArticles.length)).map((g) => {
              const ag = getAgeGroup(g.age);
              return (
                <a key={g.slug} href={`/guides/${g.slug}`} className="group flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-transform hover:-translate-y-1">
                  <span className="font-[family-name:var(--font-display)] text-5xl font-extrabold text-[var(--pitch)]">{ag.label}</span>
                  <span>
                    <span className="mt-6 block text-xs font-bold uppercase tracking-[0.16em] text-[var(--cone-deep)]">Age guide · {ag.years}</span>
                    <span className="mt-1 block font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight group-hover:underline">How to coach {ag.label} soccer</span>
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
