import { notFound } from "next/navigation";
import { getArticleBySlug } from "@/lib/articles";
import { getDailyDigestBySlug, type DailyDigest } from "@/lib/daily-digest";
import type { Article } from "@/lib/articles";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import DigestHeader from "./DigestHeader";
import NewsletterSignup from "@/components/NewsletterSignup";
import ClientLink from "@/components/ClientLink";

const BASE_URL = "https://playfloodlight.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const url = `${BASE_URL}/articles/${slug}`;

  const article = getArticleBySlug(slug);
  if (article) {
    const title = `${article.title} — Floodlight`;
    const description = article.description;
    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: {
        title,
        description,
        type: "article",
        url,
        publishedTime: article.publishedAt,
        siteName: "Floodlight",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  const digest = await getDailyDigestBySlug(slug);
  if (digest) {
    const title = `${digest.title} — Floodlight`;
    const description = digest.excerpt || "FIFA World Cup 2026 daily recap.";
    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: {
        title,
        description,
        type: "article",
        url,
        publishedTime: digest.createdAt,
        siteName: "Floodlight",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  }

  return { title: "Article Not Found — Floodlight" };
}

function articleJsonLd(article: Article): object {
  const url = `${BASE_URL}/articles/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: { "@type": "Organization", name: article.author },
    publisher: {
      "@type": "Organization",
      name: "Floodlight",
      logo: { "@type": "ImageObject", url: `${BASE_URL}/floodlight-logo.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: "FIFA World Cup 2026",
  };
}

function digestJsonLd(digest: DailyDigest): object {
  const url = `${BASE_URL}/articles/${digest.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: digest.title,
    description: digest.excerpt || "FIFA World Cup 2026 daily recap.",
    url,
    datePublished: digest.createdAt,
    dateModified: digest.updatedAt || digest.createdAt,
    author: { "@type": "Organization", name: "Floodlight" },
    publisher: {
      "@type": "Organization",
      name: "Floodlight",
      logo: { "@type": "ImageObject", url: `${BASE_URL}/floodlight-logo.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: "FIFA World Cup 2026",
    articleSection: "Daily Recap",
    ...(digest.bestPlayer && {
      mention: { "@type": "Person", name: digest.bestPlayer },
    }),
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = getArticleBySlug(slug);
  if (article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article)) }}
        />
        <ClientLink
          href="/articles"
          className="inline-flex items-center gap-1 text-sm text-stone-400 transition-colors hover:text-stone-200"
        >
          &larr; All articles
        </ClientLink>
        <article className="mt-6 animate-fade-up rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-5 sm:px-6 sm:py-6">
          <header>
            <span className="inline-flex rounded-full border border-[var(--line-strong)] bg-white/[0.04] px-3 py-0.5 text-xs font-semibold tracking-wider text-stone-300">
              {article.category}
            </span>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl">
              {article.title}
            </h1>
            <div className="mt-3 text-sm leading-relaxed text-stone-400">
              {article.author} &middot; {article.publishedAt} &middot; {article.readTime} read
            </div>
          </header>
          <div className="prose prose-stone prose-invert prose-sm mt-8 max-w-none prose-headings:font-[family-name:var(--font-display)] prose-headings:text-stone-100 prose-a:text-stone-300 prose-strong:text-stone-100 prose-code:text-stone-200">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {article.content}
            </ReactMarkdown>
          </div>
        </article>

        <div className="mt-8 animate-fade-up">
          <NewsletterSignup />
        </div>
      </div>
    );
  }

  const digest = await getDailyDigestBySlug(slug);
  if (!digest) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(digestJsonLd(digest)) }}
      />
      <ClientLink
        href="/articles"
        className="inline-flex items-center gap-1 text-sm text-stone-400 transition-colors hover:text-stone-200"
      >
        &larr; All articles
      </ClientLink>

      <article className="mt-6 animate-fade-up overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
        <DigestHeader digest={digest} />

        <div className="px-5 pb-6 sm:px-6 sm:pb-8">
          <div className="prose prose-stone prose-invert prose-sm mt-6 max-w-none prose-headings:font-[family-name:var(--font-display)] prose-headings:text-stone-100 prose-a:text-stone-300 prose-strong:text-stone-100 prose-code:text-stone-200">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {digest.content}
            </ReactMarkdown>
          </div>
        </div>

        <div className="mt-8 animate-fade-up px-5 pb-6 sm:px-6 sm:pb-8">
          <NewsletterSignup />
        </div>
      </article>
    </div>
  );
}
