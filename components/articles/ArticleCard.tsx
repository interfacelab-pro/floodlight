import Image from "next/image";
import type { Article } from "@/lib/articles/types";
import { formatDate, isLive, readMinutes } from "@/lib/articles";

/** A card linking to one article: cover photo, label, headline, a line of summary and reading time. */
export default function ArticleCard({ article: a, compact = false }: { article: Article; compact?: boolean }) {
  const scheduled = !isLive(a);
  return (
    <a
      href={`/guides/${a.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] transition-transform hover:-translate-y-1"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-[var(--pitch-deep)]">
        <Image
          src={a.cover.src}
          alt={a.cover.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ objectPosition: a.cover.focus }}
        />
        {scheduled && (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--foreground)] px-3 py-1 text-xs font-bold text-white">
            Scheduled · {formatDate(a.publishOn).replace(/, \d{4}$/, "")}
          </span>
        )}
      </div>
      <div className={`flex flex-1 flex-col ${compact ? "p-5" : "p-6"}`}>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--cone-deep)]">{a.eyebrow}</p>
        <h3 className={`mt-2 font-[family-name:var(--font-display)] font-extrabold leading-tight tracking-tight group-hover:underline ${compact ? "text-xl" : "text-2xl"}`}>
          {a.title}
        </h3>
        {!compact && <p className="mt-2 flex-1 text-[var(--muted)]">{a.description}</p>}
        <p className="mt-4 text-sm font-semibold text-[var(--muted)]">{readMinutes(a)} min read</p>
      </div>
    </a>
  );
}
