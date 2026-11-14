"use client";

import { track } from "@/lib/track";

/** A button that opens the browser's print dialog. */
export default function PrintButton({ label = "Print", event, className = "" }: { label?: string; event?: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (event) track(event);
        window.print();
      }}
      className={className}
    >
      {label}
    </button>
  );
}
