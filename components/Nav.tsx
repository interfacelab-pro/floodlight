import Wordmark from "@/components/coach/Wordmark";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--background)]/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="/" aria-label="Floodlight home" className="shrink-0">
          <Wordmark />
        </a>
        <nav className="flex items-center gap-1 sm:gap-2">
          <a
            href="/drills"
            className="inline-flex items-center rounded-full px-2 py-2 sm:px-3 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            Drills
          </a>
          <a
            href="/guides"
            className="hidden items-center rounded-full px-3 py-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--foreground)] md:inline-flex"
          >
            Age guides
          </a>
          <a
            href="/#how-it-works"
            className="hidden items-center rounded-full px-3 py-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--foreground)] md:inline-flex"
          >
            How it works
          </a>
          <a
            href="/practice-plan"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--pitch)] px-4 py-2 text-sm font-bold text-white shadow-[0_2px_0_var(--pitch-deep)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span className="sm:hidden">Build a plan</span>
            <span className="hidden sm:inline">Build a practice</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
