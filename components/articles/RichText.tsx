import { Fragment } from "react";
import { canShow, getArticle } from "@/lib/articles";

/**
 * Turns the two bits of markup articles use into real text:
 *   **bold words**  and  [link text](/path)
 * Internal links are plain <a> tags (the cookie banner breaks Next.js <Link>).
 * A link to an article that isn't live yet shows as plain text until its publish day.
 */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i} className="font-bold text-[var(--foreground)]">{part.slice(2, -2)}</strong>;
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const target = href.startsWith("/guides/") ? getArticle(href.slice(8).split(/[?#]/)[0]) : undefined;
          if (target && !canShow(target)) return <Fragment key={i}>{label}</Fragment>;
          const external = !href.startsWith("/") && !href.startsWith("#");
          return (
            <a
              key={i}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener" } : {})}
              className="font-bold text-[var(--pitch)] underline decoration-[var(--cone)] decoration-2 underline-offset-4 hover:text-[var(--pitch-deep)]"
            >
              {label}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
