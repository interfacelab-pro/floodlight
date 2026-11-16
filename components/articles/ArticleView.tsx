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
import TableOfContents from "./TableOfContents";

/** The reading column: 720px of text, like the best article pages (Nike, REI, Healthline). */
const COLUMN = "mx-auto w-full max-w-[768px] px-4 sm:px-6";

/** The full page for one article in /guides/{slug}. */
export default function ArticleView({ article: a }: { article: Article }) {
  const url = `${SITE_URL}/guides/${a.slug}`;
  const updated = a.updated ?? a.publishOn;
  const toc = a.body
    .filter((b) => b.type === "h2")
    .map((b) => (b as { text: string }).text)
    .map((text) => ({ id: headingId(text), text: text.replace(/\*\*/g, "") }));
  const scheduled = !isLive(a);
  const checked = !!a.sources?.length;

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

      {/*
        Layout follows the best how-to pages (Nike, REI Expert Advice, Healthline, Figma, Ahrefs):
        one reading column, title then byline then a big photo, the answer straight after,
        and a contents list in the left margin on wide screens.
      */}
      <header className={`${COLUMN} pt-8 sm:pt-12`}>
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-[var(--muted)]">
          <a href="/guides" className="hover:text-[var(--foreground)] hover:underline">Guides</a>
          <span aria-hidden className="mx-2 text-[var(--line-strong)]">/</span>
          <span>{a.eyebrow.split(" · ")[0]}</span>
        </nav>
        <p className="mt-6 text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--cone-deep)]">{a.eyebrow}</p>
        <h1 className="mt-3 text-balance font-[family-name:var(--font-display)] text-[34px] font-extrabold leading-[1.06] tracking-tight sm:text-[46px]">{a.title}</h1>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
          <div className="flex items-center gap-3">
            <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)]">
              <svg width="20" height="20" viewBox="0 0 26 26">
                <path d="M13 2 L21.5 21 H4.5 Z" fill="var(--cone)" />
                <path d="M9.6 12.5 h6.8 l1.3 3 H8.3 Z" fill="#fff" opacity="0.9" />
                <rect x="2" y="21" width="22" height="3" rx="1.5" fill="var(--cone-deep)" />
              </svg>
            </span>
            <p className="text-sm leading-snug">
              <span className="font-bold">By Floodlight</span>
              <span className="block text-[var(--muted)]">
                {a.updated ? "Updated" : "Published"} <time dateTime={updated}>{formatDate(updated)}</time> · {readMinutes(a)} min read
              </span>
            </p>
          </div>
          {checked && (
            <a href="#sources" className="inline-flex items-center gap-1.5 rounded-full border border-[var(--pitch)]/30 bg-[var(--pitch-tint)] px-3 py-1.5 text-[13px] font-bold text-[var(--pitch)] hover:border-[var(--pitch)]">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Checked against U.S. Soccer rules
            </a>
          )}
        </div>

        <figure className="-mx-4 mt-8 sm:mx-0 lg:-mx-20">
          <div className="relative aspect-[3/2] overflow-hidden bg-[var(--pitch-deep)] sm:rounded-2xl lg:aspect-[16/9]">
            <Image
              src={a.cover.src}
              alt={a.cover.alt}
              fill
              priority
              sizes="(min-width: 1024px) 880px, 100vw"
              className="object-cover"
              style={{ objectPosition: a.cover.focus }}
            />
          </div>
          <figcaption className="mt-2 px-4 text-right text-xs text-[var(--muted)] sm:px-0">
            Photo: <a href={a.cover.creditUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[var(--foreground)]">{a.cover.credit}</a> on Unsplash
          </figcaption>
        </figure>

        {/* ── The short answer (Healthline's "Quick answer" box) ── */}
        <section aria-label="The short answer" className="mt-8 rounded-2xl bg-[var(--pitch-tint)] px-5 py-5 sm:px-7 sm:py-6">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--pitch)]">The short answer</p>
          <p className="mt-2 text-[18px] leading-[1.6] text-[var(--foreground)] sm:text-[19px]">
            <RichText text={a.answer} />
          </p>
        </section>

        {a.facts && (
          <div className="mt-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--muted)]">At a glance</p>
            <dl className="mt-3 grid grid-cols-2 border-t-2 border-[var(--foreground)] sm:grid-cols-3">
              {a.facts.map((f) => (
                <div key={f.label} className="border-b border-[var(--line)] py-3 pr-4">
                  <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--muted)]">{f.label}</dt>
                  <dd className="mt-1 text-[16px] font-bold leading-snug sm:text-[17px]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Phones and tablets: a fold-out contents list instead of the side rail. */}
        {toc.length > 2 && (
          <details className="group mt-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] xl:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
              <span className="font-bold">On this page</span>
              <span className="flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
                {toc.length} sections
                <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true">
                  <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </summary>
            <ol className="border-t border-[var(--line)] px-5 py-3">
              {toc.map((t, i) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="flex gap-3 py-2 font-semibold leading-snug hover:text-[var(--pitch)]">
                    <span className="tabular-nums text-[var(--line-strong)]">{String(i + 1).padStart(2, "0")}</span>
                    {t.text}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        )}
      </header>

      {/* ── Body, with the contents rail in the left margin on wide screens ── */}
      <div className="mx-auto mt-12 pb-20 xl:grid xl:max-w-[1440px] xl:grid-cols-[minmax(0,1fr)_768px_minmax(0,1fr)]">
        <aside className="hidden xl:block">
          <div className="sticky top-28 ml-auto mr-8 w-[208px] space-y-8 2xl:mr-12 2xl:w-[240px]">
            {toc.length > 2 && <TableOfContents items={toc} />}
            <div className="rounded-2xl bg-[var(--pitch-deep)] p-5 text-white">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-white/70">Free coaching tool</p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-extrabold leading-tight">{a.cta.title}</p>
              <a href={a.cta.href} className="mt-4 inline-flex rounded-full bg-[var(--cone)] px-4 py-2 text-sm font-bold text-white shadow-[0_3px_0_var(--cone-deep)] transition-transform hover:-translate-y-0.5">
                {a.cta.label} →
              </a>
            </div>
          </div>
        </aside>

        <article className={`${COLUMN} min-w-0 xl:max-w-none`}>
          <ArticleBody blocks={a.body} />

          {a.sources && a.sources.length > 0 && (
            <div id="sources" className="mt-14 scroll-mt-24 border-t border-[var(--line)] pt-6">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--muted)]">Sources</h2>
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
