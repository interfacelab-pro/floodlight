import { notFound } from "next/navigation";
import Link from "next/link";
import { getArticleBySlug } from "@/lib/articles";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: `${article.title} — Floodlight`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
      <Link
        href="/articles"
        className="inline-flex items-center gap-1 text-sm text-stone-500 transition-colors hover:text-stone-200"
      >
        &larr; All articles
      </Link>

      <article className="mt-6 animate-fade-up rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-5 sm:px-6 sm:py-6">
        <header>
          <span className="inline-flex rounded-full border border-[var(--line-strong)] bg-white/[0.04] px-3 py-0.5 text-xs font-semibold tracking-wider text-stone-300">
            {article.category}
          </span>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl">
            {article.title}
          </h1>
          <div className="mt-3 flex items-center gap-3 text-sm text-stone-500">
            <span>{article.author}</span>
            <span>&middot;</span>
            <span>{article.publishedAt}</span>
            <span>&middot;</span>
            <span>{article.readTime} read</span>
          </div>
        </header>

        <div className="prose prose-stone prose-invert prose-sm mt-8 max-w-none prose-headings:font-[family-name:var(--font-display)] prose-headings:text-stone-100 prose-a:text-stone-300 prose-strong:text-stone-100 prose-code:text-stone-200">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {article.content}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  );
}
