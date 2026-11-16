"use client";

import { useEffect, useState } from "react";

type Item = { id: string; text: string };

/**
 * The "On this page" list in the left margin on wide screens. It highlights the section
 * you're reading, like the contents rails on Ahrefs and Figma's guides.
 */
export default function TableOfContents({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    if (!headings.length) return;
    const onScroll = () => {
      // The last heading whose top has passed a line a third of the way down the screen.
      const line = window.innerHeight * 0.33;
      let current = headings[0].id;
      for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  return (
    <nav aria-label="On this page">
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--muted)]">On this page</p>
      <ol className="mt-4 border-l border-[var(--line)]">
        {items.map((item, i) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-px flex gap-2.5 border-l-2 py-1.5 pl-4 text-[14px] leading-snug transition-colors ${
                  on ? "border-[var(--pitch)] font-bold text-[var(--foreground)]" : "border-transparent font-semibold text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <span className={`tabular-nums ${on ? "text-[var(--pitch)]" : "text-[var(--line-strong)]"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span>{item.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
