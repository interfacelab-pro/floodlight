"use client";

export default function LocalTimeDisplay({ utcDate, date, time, live }: { utcDate: string; date: string; time: string; live?: boolean }) {
  if (utcDate) {
    try {
      const d = new Date(utcDate);
      const localTime = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
      if (live) {
        return <span suppressHydrationWarning>Started at {localTime}</span>;
      }
      const localDate = d.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
      return <span suppressHydrationWarning>{localDate} &middot; {localTime}</span>;
    } catch {
      // fall through
    }
  }

  if (live) return <span suppressHydrationWarning>Started at {time}</span>;
  return <span suppressHydrationWarning>{date} &middot; {time}</span>;
}
