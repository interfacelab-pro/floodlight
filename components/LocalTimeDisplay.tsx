"use client";

export default function LocalTimeDisplay({ utcDate, date, time }: { utcDate: string; date: string; time: string }) {
  if (!utcDate) {
    return <>{date} &middot; {time}</>;
  }
  try {
    const d = new Date(utcDate);
    const localDate = d.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
    const localTime = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
    return <>{localDate} &middot; {localTime}</>;
  } catch {
    return <>{date} &middot; {time}</>;
  }
}
