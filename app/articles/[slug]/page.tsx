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
    <div className="mx-auto max-w-4xl px-4 py-6">
      <Link
        href="/articles"
        className="inline-flex items-center gap-1 text-sm text-stone-400 hover:text-stone-700 transition-colors"
      >
        &larr; All articles
      </Link>

      <article className="mt-6">
        <header>
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            {article.category}
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            {article.title}
          </h1>
          <div className="mt-3 flex items-center gap-3 text-sm text-stone-400">
            <span>{article.author}</span>
            <span>&middot;</span>
            <span>{article.publishedAt}</span>
            <span>&middot;</span>
            <span>{article.readTime} read</span>
          </div>
        </header>

        <div className="prose prose-stone prose-sm max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {article.content}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  );
}
