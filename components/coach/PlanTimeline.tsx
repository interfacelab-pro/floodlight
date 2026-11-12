import type { PlanBlock } from "@/lib/coaching/plan";

const COLORS: Record<string, string> = {
  "Warm-up": "bg-[var(--cone)]",
  "Activity 1": "bg-[var(--pitch)]",
  "Activity 2": "bg-[#2f7a4a]",
  "Game time": "bg-[var(--pitch-deep)]",
  "Water break": "bg-[#8ec5e8]",
  Huddle: "bg-[#ffd166]",
};

/** A bar showing how the session's minutes are split up. */
export default function PlanTimeline({ blocks, total, onDark = false }: { blocks: PlanBlock[]; total: number; onDark?: boolean }) {
  return (
    <div>
      <div className="flex h-4 w-full overflow-hidden rounded-full border border-[var(--line)] bg-[var(--surface-2)] print:h-3">
        {blocks.map((b, i) => (
          <div
            key={i}
            className={`${COLORS[b.label] ?? "bg-[var(--muted)]"} h-full border-r border-white/60 last:border-r-0`}
            style={{ width: `${(b.minutes / total) * 100}%` }}
            title={`${b.label}: ${b.minutes} min`}
          />
        ))}
      </div>
      <div className={`mt-2 flex justify-between text-[11px] font-bold uppercase tracking-wider ${onDark ? "text-white/70 print:text-black" : "text-[var(--muted)]"}`}>
        <span>0 min</span>
        <span>{total} min</span>
      </div>
    </div>
  );
}

export function blockColor(label: string): string {
  return COLORS[label] ?? "bg-[var(--muted)]";
}
