import Link from "next/link";
import Wordmark from "@/components/coach/Wordmark";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--background)]/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="Floodlight home" className="shrink-0">
          <Wordmark />
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/#how-it-works"
            className="hidden rounded-full px-3 py-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--foreground)] sm:inline-flex"
          >
            How it works
          </Link>
          <Link
            href="/practice-plan"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--pitch)] px-4 py-2 text-sm font-bold text-white shadow-[0_2px_0_var(--pitch-deep)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Build a practice
          </Link>
        </nav>
      </div>
    </header>
  );
}
