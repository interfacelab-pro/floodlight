"use client";

import { useState } from "react";
import { track } from "@/lib/track";

/** A block of text with a "Copy" button, for templates coaches paste into email or a team chat. */
export default function CopyBox({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      track("template_copied", { label });
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <div className="relative rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
      <button
        type="button"
        onClick={copy}
        className="absolute right-3 top-3 rounded-full bg-[var(--pitch)] px-4 py-1.5 text-sm font-bold text-white print:hidden"
      >
        {copied ? "Copied!" : label}
      </button>
      <pre className="whitespace-pre-wrap p-5 pt-14 font-[family-name:var(--font-body)] text-[15px] leading-relaxed sm:pt-5 sm:pr-28">{text}</pre>
    </div>
  );
}
