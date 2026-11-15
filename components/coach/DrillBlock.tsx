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
    <article className="print-drill overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_1px_0_var(--line)] print:rounded-none print:border-0 print:border-t print:shadow-none">
      <header className="print-keep-next flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-3 print:px-0">
        <div className="flex items-center gap-3">
          <span className={`print-exact h-3 w-3 shrink-0 rounded-full ${blockColor(label)}`} aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
            {label} · {start}–{start + minutes} min
          </span>
        </div>
        {action}
      </header>

      <div className="print-keep-next px-5 pt-5 print:px-0">
        <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight">{drill.name}</h3>
        <p className="mt-1 text-[var(--muted)]">{drill.summary}</p>
      </div>
      <div className="grid gap-5 p-5 md:grid-cols-[1fr_15rem] print:block print:px-0 print:after:clear-both print:after:block print:after:content-['']">
        {/* First in the page order: shows first on phones, floats right when printed, right column on desktop. */}
        <aside className="print-break-avoid space-y-3 md:col-start-2 md:row-start-1 print:float-right print:mb-2 print:ml-5 print:w-48">
          <DrillDiagram kind={drill.diagram} title={drill.name} className="rounded-xl" />
          <div className="text-sm">
            <p><span className="font-bold">Space:</span> {drill.space}</p>
            <p className="mt-1"><span className="font-bold">You need:</span> <span className="text-[var(--muted)]">{drill.equipment.join(", ")}</span></p>
            <a href={`/drills/${drill.slug}`} className="mt-2 inline-block font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-4 print:hidden">
              Full drill guide →
            </a>
          </div>
        </aside>
        <div className="md:col-start-1 md:row-start-1">
          {note && (
            <p className="mb-4 rounded-lg bg-[var(--pitch-tint)] px-3 py-2 text-sm font-bold text-[var(--pitch-deep)]">{note}</p>
          )}

          <p className="text-sm"><span className="font-bold">Set up: </span>{drill.setup}</p>

          <ol className="mt-4 space-y-2">
            {drill.steps.map((s, i) => (
              <li key={i} className="print-break-avoid flex gap-3 text-[15px] leading-snug">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--foreground)] text-xs font-bold text-white print:border print:border-black print:bg-white print:text-black">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>

          <div className="print-break-avoid mt-5 rounded-xl border-2 border-dashed border-[var(--cone)] bg-[var(--cone-tint)]/50 px-4 py-3 print:flow-root print:bg-white">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cone-deep)]">Say this out loud</p>
            <ul className="mt-1.5 space-y-1 text-[15px] font-bold">
              {drill.coachSays.map((c, i) => <li key={i}>&ldquo;{c}&rdquo;</li>)}
            </ul>
          </div>

          <dl className="mt-4 space-y-1.5 text-sm">
            <div>
              <dt className="inline font-bold">Too hard? </dt>
              <dd className="inline text-[var(--muted)]">{drill.easier}</dd>
            </div>
            <div>
              <dt className="inline font-bold">Too easy? </dt>
              <dd className="inline text-[var(--muted)]">{drill.harder}</dd>
            </div>
          </dl>
        </div>

      </div>
    </article>
  );
}
