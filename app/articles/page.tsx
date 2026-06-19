import Link from "next/link";
import { articles } from "@/lib/articles";

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <div className="mb-8">
        <h1 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
          Articles
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          World Cup 2026 news, results, analysis and fan guides
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/articles/${article.slug}`}
            className="group rounded-lg border border-stone-200 bg-white px-5 py-4 transition-shadow hover:shadow-sm"
          >
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--accent)]">
              {article.category}
            </span>
            <h2 className="mt-1.5 text-base font-bold leading-snug text-stone-800 group-hover:text-[var(--accent)] transition-colors">
              {article.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-500">
              {article.description}
            </p>
            <div className="mt-3 flex items-center gap-3 text-xs text-stone-400">
              <span>{article.publishedAt}</span>
              <span>&middot;</span>
              <span>{article.readTime} read</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
