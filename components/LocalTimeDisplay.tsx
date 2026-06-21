"use client";

import { useState, useEffect } from "react";

export default function LocalTimeDisplay({ utcDate, date, time, live }: { utcDate: string; date: string; time: string; live?: boolean }) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    if (!utcDate) {
      setDisplay(live ? `Started at ${time}` : `${date} \u00b7 ${time}`);
      return;
    }
    try {
      const d = new Date(utcDate);
      const localTime = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
      if (live) {
        setDisplay(`Started at ${localTime}`);
      } else {
        const localDate = d.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
        setDisplay(`${localDate} \u00b7 ${localTime}`);
      }
    } catch {
      setDisplay(live ? `Started at ${time}` : `${date} \u00b7 ${time}`);
    }
  }, [utcDate, date, time, live]);

  return <span>{display || "\u00A0"}</span>;
}
