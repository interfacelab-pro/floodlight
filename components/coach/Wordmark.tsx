/** Floodlight wordmark: a training cone + the name. Works on light backgrounds and in print. */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <path d="M13 2 L21.5 21 H4.5 Z" fill="var(--cone)" />
        <path d="M9.6 12.5 h6.8 l1.3 3 H8.3 Z" fill="#fff" opacity="0.9" />
        <rect x="2" y="21" width="22" height="3" rx="1.5" fill="var(--cone-deep)" />
      </svg>
      <span className="font-[family-name:var(--font-display)] text-[1.35rem] font-extrabold leading-none tracking-tight text-[var(--foreground)]">
        Floodlight
      </span>
    </span>
  );
}
