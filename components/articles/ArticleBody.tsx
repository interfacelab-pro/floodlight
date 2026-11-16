import type { Block } from "@/lib/articles/types";
import { headingId } from "@/lib/articles";
import RichText from "./RichText";
import PitchDiagram from "./PitchDiagram";
import CopyBox from "@/components/coach/CopyBox";

const CALLOUT = {
  tip: { title: "Coach's tip", box: "border-[var(--pitch)] bg-[var(--pitch-tint)]", label: "text-[var(--pitch)]" },
  league: { title: "Check your league", box: "border-[var(--cone)] bg-[var(--cone-tint)]", label: "text-[var(--cone-deep)]" },
  say: { title: "What to say", box: "border-[var(--foreground)] bg-[var(--surface)]", label: "text-[var(--foreground)]" },
} as const;

/** Renders an article's body: headings, paragraphs, lists, tables, tips, steps, field pictures and copy boxes. */
export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-[17px] leading-[1.7] text-[#26352b] sm:text-lg">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2
                key={i}
                id={headingId(b.text)}
                className="mt-12 scroll-mt-24 font-[family-name:var(--font-display)] text-[28px] font-extrabold leading-tight tracking-tight text-[var(--foreground)] first:mt-0 sm:text-3xl"
              >
                {b.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mt-8 text-xl font-bold leading-snug text-[var(--foreground)]">
                {b.text}
              </h3>
            );
          case "p":
            return (
              <p key={i} className="mt-4">
                <RichText text={b.text} />
              </p>
            );
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag key={i} className="mt-4 space-y-2.5">
                {b.items.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    {b.ordered ? (
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--pitch)] text-xs font-extrabold text-white">{j + 1}</span>
                    ) : (
                      <span aria-hidden className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-[var(--cone)]" />
                    )}
                    <span>
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </Tag>
            );
          }
          case "table":
            return (
              <figure key={i} className="my-8">
                {b.caption && <figcaption className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-[var(--muted)]">{b.caption}</figcaption>}
                <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
                  <table className="w-full min-w-[520px] border-collapse text-left text-[15px] leading-snug">
                    <thead>
                      <tr className="bg-[var(--surface-2)]">
                        {b.head.map((h, j) => (
                          <th key={j} scope="col" className="px-4 py-3 font-extrabold text-[var(--foreground)]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {b.rows.map((row, r) => (
                        <tr key={r} className="border-t border-[var(--line)] align-top">
                          {row.map((cell, c) =>
                            c === 0 ? (
                              <th key={c} scope="row" className="px-4 py-3 font-bold text-[var(--foreground)]">
                                <RichText text={cell} />
                              </th>
                            ) : (
                              <td key={c} className="px-4 py-3">
                                <RichText text={cell} />
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.note && <p className="mt-2 text-sm text-[var(--muted)]"><RichText text={b.note} /></p>}
              </figure>
            );
          case "callout": {
            const c = CALLOUT[b.tone];
            return (
              <aside key={i} className={`my-7 rounded-2xl border-l-4 px-5 py-4 ${c.box}`}>
                <p className={`text-xs font-extrabold uppercase tracking-[0.16em] ${c.label}`}>{b.title ?? c.title}</p>
                <p className={`mt-1.5 ${b.tone === "say" ? "font-semibold italic" : ""}`}>
                  <RichText text={b.text} />
                </p>
              </aside>
            );
          }
          case "steps":
            return (
              <ol key={i} className="my-7 space-y-3">
                {b.items.map((s, j) => (
                  <li key={j} className="flex gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
                    <span className="flex h-auto min-w-[3.25rem] shrink-0 items-start justify-center font-[family-name:var(--font-display)] text-lg font-extrabold leading-tight text-[var(--cone-deep)]">
                      {s.label ?? j + 1}
                    </span>
                    <span>
                      <span className="block font-bold text-[var(--foreground)]">{s.title}</span>
                      <span className="mt-1 block text-[16px] leading-relaxed">
                        <RichText text={s.text} />
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            );
          case "pitch":
            return (
              <PitchDiagram
                key={i}
                format={b.format}
                formation={b.formation}
                labels={b.labels}
                buildOut={b.buildOut}
                opponentsBehindLine={b.opponentsBehindLine}
                offsideZones={b.offsideZones}
                caption={b.caption}
              />
            );
          case "copy":
            return (
              <div key={i} className="my-8">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-[var(--muted)]">{b.title}</p>
                <CopyBox text={b.text} label="Copy letter" />
              </div>
            );
        }
      })}
    </div>
  );
}
