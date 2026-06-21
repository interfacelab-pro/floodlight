import Link from "next/link";
import { articles } from "@/lib/articles";

export default function ArticlesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="mb-8 animate-fade-up">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">
          FIFA World Cup 2026
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Articles
        </h1>
        <p className="mt-2 text-sm text-stone-400 sm:text-base">
          News, results, analysis and fan guides.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {articles.map((article, i) => (
          <Link
            key={article.slug}
            href={`/articles/${article.slug}`}
            className="card-lift group animate-fade-up rounded-xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 hover:border-[var(--line-strong)]"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <span className="inline-flex rounded-full border border-[var(--line-strong)] bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-stone-300">
              {article.category}
            </span>
            <h2 className="mt-1.5 text-base font-bold leading-snug text-stone-100 transition-colors group-hover:text-white">
              {article.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              {article.description}
            </p>
            <div className="mt-3 flex items-center gap-3 text-xs text-stone-500">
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
