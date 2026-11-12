import type { Drill } from "@/lib/coaching/types";
import { PHASE_LABEL, skillsText } from "@/lib/coaching/drill-pages";
import DrillDiagram from "./DrillDiagram";

/** A small preview of a drill that links to its full page. */
export default function DrillCard({ drill }: { drill: Drill }) {
  return (
    <a
      href={`/drills/${drill.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] transition-transform hover:-translate-y-1"
    >
      <DrillDiagram kind={drill.diagram} title={drill.name} />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cone-deep)]">{PHASE_LABEL[drill.phase].one}</p>
        <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight group-hover:underline">
          {drill.name}
        </h3>
        <p className="mt-1 flex-1 text-[var(--muted)]">{drill.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5 text-xs font-bold">
          {drill.ages.map((a) => (
            <span key={a} className="rounded-full bg-[var(--pitch-tint)] px-2 py-0.5 text-[var(--pitch-deep)]">{a.toUpperCase()}</span>
          ))}
          <span className="rounded-full bg-[var(--surface-2)] px-2 py-0.5 capitalize text-[var(--muted)]">{skillsText(drill)}</span>
        </div>
      </div>
    </a>
  );
}
