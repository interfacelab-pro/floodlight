import Image from "next/image";
import type { Guide } from "@/lib/coaching/guides";
import { getAgeGroup } from "@/lib/coaching/ages";

/**
 * A card linking to one age guide. Same family as ArticleCard (photo on top, then text), with the
 * age group set into the photo's corner, the way shop-by-age and by-age hubs lead with the age.
 * Ages and game format sit on one line under the headline, so nothing floats off to the side on a phone.
 */
export default function GuideCard({
  guide: g,
  compact = false,
  heading: H = "h3",
}: {
  guide: Guide;
  compact?: boolean;
  heading?: "h2" | "h3";
}) {
  const a = getAgeGroup(g.age);
  const summary = `${g.quickAnswer.split(". ")[0]}.`;
  return (
    <a
      href={`/guides/${g.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] transition-transform hover:-translate-y-1"
    >
      <div className={`relative overflow-hidden bg-[var(--pitch-deep)] ${compact ? "aspect-[3/2]" : "aspect-[16/10]"}`}>
        <Image
          src={g.photo.src}
          alt={g.photo.alt}
          fill
          sizes={compact ? "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" : "(min-width: 768px) 560px, 100vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ objectPosition: g.photo.focus }}
        />
        <span
          className={`absolute bottom-0 left-0 rounded-tr-3xl bg-[var(--surface)] font-[family-name:var(--font-display)] font-extrabold leading-none tracking-tight text-[var(--pitch)] ${
            compact ? "pl-5 pr-4 pt-2.5 text-3xl" : "pl-6 pr-5 pt-3 text-5xl sm:pl-8"
          }`}
        >
          {a.label}
        </span>
      </div>
      <div className={`flex flex-1 flex-col ${compact ? "px-5 pb-5 pt-2" : "px-6 pb-6 pt-3 sm:px-8 sm:pb-8"}`}>
        <H
          className={`font-[family-name:var(--font-display)] font-extrabold leading-tight tracking-tight group-hover:underline ${
            compact ? "text-xl" : "text-2xl"
          }`}
        >
          How to coach {a.label} soccer
        </H>
        <p className="mt-1 text-sm font-semibold text-[var(--muted)]">
          {a.years} · Plays {a.gameFormat}
        </p>
        {!compact && <p className="mt-2 flex-1 text-[var(--muted)]">{summary}</p>}
        <span className={`font-bold text-[var(--pitch)] ${compact ? "mt-3 text-sm" : "mt-5"}`}>Read the {a.label} guide →</span>
      </div>
    </a>
  );
}
