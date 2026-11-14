import Wordmark from "@/components/coach/Wordmark";

const LINKS: [string, string][] = [
  ["/practice-plan", "Practice builder"],
  ["/drills", "Drills"],
  ["/guides", "Age guides"],
  ["/playing-time", "Playing time"],
  ["/first-season", "First season kit"],
  ["/my-team", "My team"],
];

const linkClass =
  "items-center rounded-full px-3 py-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--foreground)]";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--background)]/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="/" aria-label="Floodlight home" className="shrink-0">
          <Wordmark />
        </a>
        <nav className="flex items-center gap-1 sm:gap-2">
          <a href="/drills" className={`${linkClass} hidden md:inline-flex`}>Drills</a>
          <a href="/guides" className={`${linkClass} hidden md:inline-flex`}>Age guides</a>
          <a href="/playing-time" className={`${linkClass} hidden md:inline-flex`}>Playing time</a>
          <a
            href="/practice-plan"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--pitch)] px-4 py-2 text-sm font-bold text-white shadow-[0_2px_0_var(--pitch-deep)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span className="sm:hidden">Build a plan</span>
            <span className="hidden sm:inline">Build a practice</span>
          </a>
          {/* Phone menu: a plain <details>, so it works without any JavaScript. */}
          <details className="group relative md:hidden">
            <summary
              aria-label="Menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] [&::-webkit-details-marker]:hidden"
            >
              <svg viewBox="0 0 20 20" className="h-5 w-5 group-open:hidden" aria-hidden="true">
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg viewBox="0 0 20 20" className="hidden h-5 w-5 group-open:block" aria-hidden="true">
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </summary>
            <ul className="absolute right-0 top-12 w-56 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2 shadow-[0_16px_40px_-12px_rgba(22,36,27,0.35)]">
              {LINKS.map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="block rounded-xl px-4 py-3 font-bold hover:bg-[var(--surface-2)]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </nav>
      </div>
    </header>
  );
}
