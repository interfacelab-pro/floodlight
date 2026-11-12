import type { Faq } from "@/lib/coaching/faq";

/** Questions coaches ask, with short direct answers. Answers stay in the page so search engines can read them. */
export default function FaqSection({ faqs, title, eyebrow = "Coach questions" }: { faqs: Faq[]; title: string; eyebrow?: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20 print:hidden">
      <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">{eyebrow}</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight tracking-tight">{title}</h2>
        </div>
        <div className="divide-y divide-[var(--line)] rounded-3xl border border-[var(--line)] bg-[var(--surface)]">
          {faqs.map((f) => (
            <details key={f.q} className="group px-5 py-4 sm:px-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span aria-hidden className="mt-1 shrink-0 text-xl leading-none text-[var(--cone)] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-[var(--muted)]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
