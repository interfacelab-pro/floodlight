"use client";

export default function LocalTimeDisplay({ utcDate, date, time }: { utcDate: string; date: string; time: string }) {
  let formatted: string | null = null;
  if (utcDate) {
    try {
      const d = new Date(utcDate);
      const localDate = d.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
      const localTime = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
      formatted = `${localDate} \u00b7 ${localTime}`;
    } catch {
      formatted = null;
    }
  }

  if (formatted) {
    return <span suppressHydrationWarning>{formatted}</span>;
  }
  return <span suppressHydrationWarning>{date} &middot; {time}</span>;
}
