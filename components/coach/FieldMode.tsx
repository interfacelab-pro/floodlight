"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PlanBlock } from "@/lib/coaching/plan";
import DrillDiagram from "./DrillDiagram";
import { blockColor } from "./PlanTimeline";
import { track } from "@/lib/track";

interface Props {
  blocks: PlanBlock[];
  title: string;
  age: string;
  onClose: () => void;
}

type WakeLock = { release: () => Promise<void> };

/** Keeps the phone screen on while the field view is open (where the browser allows it). */
function useWakeLock() {
  useEffect(() => {
    let lock: WakeLock | null = null;
    const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<WakeLock> } };
    const request = async () => {
      try {
        if (nav.wakeLock && document.visibilityState === "visible") lock = await nav.wakeLock.request("screen");
      } catch {
        /* not allowed or not supported: the view still works */
      }
    };
    request();
    document.addEventListener("visibilitychange", request);
    return () => {
      document.removeEventListener("visibilitychange", request);
      lock?.release().catch(() => {});
    };
  }, []);
}

function fmt(sec: number) {
  const m = Math.floor(Math.abs(sec) / 60);
  const s = Math.abs(sec) % 60;
  return `${sec < 0 ? "+" : ""}${m}:${String(s).padStart(2, "0")}`;
}

/** A countdown for one block. Tap to start or pause. Goes past zero so you can see how far over you are. */
function BlockTimer({ minutes }: { minutes: number }) {
  const [left, setLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);
  const buzzed = useRef(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (left <= 0 && !buzzed.current) {
      buzzed.current = true;
      try {
        navigator.vibrate?.([200, 100, 200]);
      } catch {}
    }
  }, [left]);

  const over = left <= 0;
  return (
    <button
      type="button"
      onClick={() => setRunning((r) => !r)}
      aria-label={running ? "Pause timer" : "Start timer"}
      className={`flex min-w-[7.5rem] items-center justify-center gap-2 rounded-full px-4 py-2 font-[family-name:var(--font-display)] text-2xl font-extrabold tabular-nums ${
        over ? "bg-[var(--cone)] text-[var(--foreground)]" : running ? "bg-white text-[var(--pitch-deep)]" : "bg-white/15 text-white"
      }`}
    >
      <span aria-hidden="true" className="text-base">{running ? "❚❚" : "▶"}</span>
      {fmt(left)}
    </button>
  );
}

/** "At the field": the plan one block per screen, big text, swipe or tap to move, screen kept on. */
export default function FieldMode({ blocks, title, age, onClose }: Props) {
  const [i, setI] = useState(0);
  const touchX = useRef<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  useWakeLock();

  const go = useCallback(
    (d: number) => {
      setI((cur) => Math.min(blocks.length - 1, Math.max(0, cur + d)));
      scroller.current?.scrollTo({ top: 0 });
    },
    [blocks.length],
  );

  useEffect(() => {
    track("field_view_opened", { age });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [go, onClose, age]);

  const b = blocks[i];
  const next = blocks[i + 1];
  const isLast = i === blocks.length - 1;

  // Rendered straight into <body>, so it covers the pinned top bar too.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Practice plan, at the field"
      className="fixed inset-0 z-[100] flex flex-col bg-[var(--pitch-deep)] text-white print:hidden"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
      }}
    >
      {/* Top: where you are, and the way out */}
      <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <p className="truncate text-sm font-bold text-white/70">{title}</p>
        <button type="button" onClick={onClose} className="shrink-0 rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
          Close
        </button>
      </div>
      <div className="flex gap-1 px-4" aria-hidden="true">
        {blocks.map((x, n) => (
          <span key={n} className={`h-1.5 flex-1 rounded-full ${n === i ? "bg-white" : n < i ? "bg-white/50" : "bg-white/15"}`} />
        ))}
      </div>

      {/* The block itself */}
      <div ref={scroller} className="flex-1 overflow-y-auto px-4 pb-6 pt-5">
        <div className="mx-auto max-w-xl" key={i}>
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-white/70">
              <span className={`h-3 w-3 rounded-full ${blockColor(b.label)}`} aria-hidden="true" />
              {b.label} · {b.minutes} min
            </p>
            <BlockTimer key={i} minutes={b.minutes} />
          </div>

          {b.type === "drill" ? (
            <>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight tracking-tight">{b.drill.name}</h2>
              <div className="mt-4 overflow-hidden rounded-2xl bg-white">
                <DrillDiagram kind={b.drill.diagram} title={b.drill.name} />
              </div>
              <ol className="mt-5 space-y-3">
                {b.drill.steps.map((s, n) => (
                  <li key={n} className="flex gap-3 text-xl leading-snug">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-base font-bold text-[var(--pitch-deep)]">{n + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-5 rounded-2xl border-2 border-dashed border-[var(--cone)] px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cone)]">Say this</p>
                <ul className="mt-1.5 space-y-1.5 text-xl font-bold">
                  {b.drill.coachSays.map((c, n) => <li key={n}>&ldquo;{c}&rdquo;</li>)}
                </ul>
              </div>
              <p className="mt-4 text-lg text-white/80"><span className="font-bold text-white">Too hard?</span> {b.drill.easier}</p>
              <p className="mt-1 text-lg text-white/80"><span className="font-bold text-white">Too easy?</span> {b.drill.harder}</p>
            </>
          ) : (
            <>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-tight tracking-tight">{b.label}</h2>
              <p className="mt-4 text-2xl leading-snug">{b.note}</p>
            </>
          )}
        </div>
      </div>

      {/* Bottom: big buttons within thumb reach */}
      <div className="border-t border-white/10 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
        {next && <p className="mb-2 truncate text-center text-sm text-white/60">Next: {next.type === "drill" ? next.drill.name : next.label}</p>}
        <div className="mx-auto grid max-w-xl grid-cols-[auto_1fr] gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={i === 0}
            aria-label="Previous"
            className="h-14 w-16 rounded-2xl bg-white/15 text-2xl font-bold disabled:opacity-30"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => (isLast ? onClose() : go(1))}
            className="h-14 rounded-2xl bg-[var(--cone)] text-lg font-extrabold text-[var(--foreground)]"
          >
            {isLast ? "Finish practice ✓" : "Next →"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
