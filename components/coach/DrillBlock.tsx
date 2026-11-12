import type { Drill } from "@/lib/coaching/types";
import DrillDiagram from "./DrillDiagram";
import { blockColor } from "./PlanTimeline";

interface Props {
  drill: Drill;
  label: string;
  start: number;
  minutes: number;
  note?: string;
  action?: React.ReactNode;
}

/** One drill inside a practice plan: timing, picture, steps, what to say, and how to adjust. */
export default function DrillBlock({ drill, label, start, minutes, note, action }: Props) {
  return (
    <article className="print-break-avoid overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_1px_0_var(--line)] print:rounded-none print:border-0 print:border-t print:shadow-none">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-3 print:px-0">
        <div className="flex items-center gap-3">
          <span className={`h-3 w-3 rounded-full ${blockColor(label)}`} aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
            {label} · {start}–{start + minutes} min
          </span>
        </div>
        {action}
      </header>

      <div className="grid gap-5 p-5 md:grid-cols-[1fr_15rem] print:grid-cols-[1fr_12rem] print:gap-4 print:px-0">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight">{drill.name}</h3>
          <p className="mt-1 text-[var(--muted)]">{drill.summary}</p>

          {note && (
            <p className="mt-3 rounded-lg bg-[var(--pitch-tint)] px-3 py-2 text-sm font-bold text-[var(--pitch-deep)]">{note}</p>
          )}

          <p className="mt-4 text-sm"><span className="font-bold">Set up: </span>{drill.setup}</p>

          <ol className="mt-4 space-y-2">
            {drill.steps.map((s, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-snug">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--foreground)] text-xs font-bold text-white print:border print:border-black print:bg-white print:text-black">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>

          <div className="mt-5 rounded-xl border-2 border-dashed border-[var(--cone)] bg-[var(--cone-tint)]/50 px-4 py-3 print:bg-white">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cone-deep)]">Say this out loud</p>
            <ul className="mt-1.5 space-y-1 text-[15px] font-bold">
              {drill.coachSays.map((c, i) => <li key={i}>&ldquo;{c}&rdquo;</li>)}
            </ul>
          </div>

          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-lg bg-[var(--surface-2)] px-3 py-2">
              <dt className="font-bold">Too hard? Make it easier</dt>
              <dd className="mt-0.5 text-[var(--muted)]">{drill.easier}</dd>
            </div>
            <div className="rounded-lg bg-[var(--surface-2)] px-3 py-2">
              <dt className="font-bold">Too easy? Make it harder</dt>
              <dd className="mt-0.5 text-[var(--muted)]">{drill.harder}</dd>
            </div>
          </dl>
        </div>

        <aside className="space-y-3">
          <DrillDiagram kind={drill.diagram} title={drill.name} className="rounded-xl" />
          <div className="text-sm">
            <p><span className="font-bold">Space:</span> {drill.space}</p>
            <p className="mt-1 font-bold">You need:</p>
            <ul className="mt-0.5 list-disc pl-5 text-[var(--muted)]">
              {drill.equipment.map((e) => <li key={e}>{e}</li>)}
            </ul>
            <a href={`/drills/${drill.slug}`} className="mt-3 inline-block font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-4 print:hidden">
              Full drill guide →
            </a>
          </div>
        </aside>
      </div>
    </article>
  );
}
