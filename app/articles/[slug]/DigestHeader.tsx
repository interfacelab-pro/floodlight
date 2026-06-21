interface DigestRow {
  slug: string;
  title: string;
  date: string;
  content: string;
  excerpt: string;
  matchday: number;
  matches_played: number;
  goals_scored: number;
  best_player: string | null;
  best_player_team: string | null;
  attendance: string | null;
}

export default function DigestHeader({ digest }: { digest: DigestRow }) {
  return (
    <div className="relative border-b border-[var(--line)] bg-gradient-to-b from-[var(--accent)]/[0.06] to-transparent px-5 pb-5 pt-6 sm:px-6 sm:pb-6 sm:pt-8">
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--accent)]/10 blur-3xl" />

      <div className="relative">
        <div className="flex items-center gap-2">
          <span className="inline-flex rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-0.5 text-xs font-bold tracking-wider text-red-300">
            Daily Digest
          </span>
          <span className="inline-flex items-center rounded-full border border-[var(--line-strong)] bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-stone-400">
            Matchday {digest.matchday}
          </span>
        </div>

        <h1 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl">
          {digest.title}
        </h1>

        <p className="mt-3 text-sm text-stone-500">{digest.date}</p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
          <StatBox label="Matches" value={String(digest.matches_played)} />
          <StatBox label="Goals" value={String(digest.goals_scored)} />
          {digest.best_player && (
            <StatBox
              label="Best Player"
              value={digest.best_player}
              highlight
            />
          )}
          {digest.attendance && (
            <StatBox label="Attendance" value={digest.attendance} />
          )}
        </div>
      </div>
    </div>
  );
}

function StatBox({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border px-3 py-2 ${
        highlight
          ? "border-[var(--accent)]/20 bg-[var(--accent)]/5"
          : "border-[var(--line)] bg-white/[0.03]"
      }`}
    >
      <div className="text-[10px] font-semibold uppercase tracking-widest text-stone-500">
        {label}
      </div>
      <div
        className={`mt-0.5 font-[family-name:var(--font-display)] text-sm font-bold leading-tight ${
          highlight ? "text-red-300" : "text-stone-200"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
