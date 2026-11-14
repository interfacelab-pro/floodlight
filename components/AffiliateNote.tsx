import { AMAZON_DISCLOSURE } from "@/lib/affiliate";

/** The short disclosure shown next to any shop links (required by the FTC and Amazon). */
export default function AffiliateNote({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <p className={`text-xs ${onDark ? "text-white/60" : "text-[var(--muted)]"} ${className}`}>
      Shop links are affiliate links: we may earn a small commission at no extra cost to you. {AMAZON_DISCLOSURE}
    </p>
  );
}
