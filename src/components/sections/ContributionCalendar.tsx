"use client";

import { useEffect, useRef, useState } from "react";
import snapshot from "@/data/contributions.json";

type Day = { date: string; count: number; level: number };
const colors = ["var(--border)", "var(--activity-1)", "var(--activity-2)", "var(--activity-3)", "var(--activity-4)"];
const month = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

export function ContributionCalendar() {
  const [days, setDays] = useState<Day[]>(snapshot);
  const through = days === snapshot ? snapshot[snapshot.length - 1].date : null;
  const [selected, select] = useState<Day>();
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contributions", { signal: controller.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (!controller.signal.aborted && Array.isArray(data) && data.length) setDays(data);
      })
      .catch(() => { /* Keep the dated snapshot when offline. */ });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    if (scroll.current) scroll.current.scrollLeft = scroll.current.scrollWidth;
  }, [days]);

  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  return <>
    <h3 className="text-lg font-semibold tracking-tight">
      {days.reduce((sum,d) => sum + d.count, 0)} contributions {through ? "in the year through " + through : "in the last year"}
    </h3>
    <div ref={scroll} className="overflow-x-auto py-4">
      <div className="grid gap-[3px] min-w-[630px] text-[10px] text-[var(--ink-secondary)]"
        style={{gridTemplateColumns: `repeat(${weeks}, 1fr)`, gridTemplateRows:"18px repeat(7, 1fr)"}}>
        {days.map((day,i) => {
          const col = Math.floor((i + offset)/7) + 1;
          return <div key={day.date} className="contents">
            {day.date.endsWith("-01") && col <= weeks-2 &&
              <span style={{gridColumn: col, gridRow:1}}>{month.format(new Date(day.date))}</span>}
            <button aria-label={`${day.date}, ${day.count} contributions`}
              tabIndex={day.count ? 0 : -1}
              onMouseEnter={() => select(day)} onFocus={() => select(day)} onClick={() => select(day)}
              className="aspect-square rounded-[2px] hover:outline focus-visible:outline outline-[var(--ink)]"
              style={{gridColumn:col, gridRow:(i+offset)%7+2, background:colors[day.level]}} />
          </div>;
        })}
      </div>
    </div>
    <div className="flex flex-wrap justify-between gap-3 text-xs text-[var(--ink-secondary)]">
      <span aria-live="polite">{selected ? `${selected.date} · ${selected.count} contribution${selected.count === 1 ? "" : "s"}` : `${days.filter(d => d.count).length} active days`}</span>
      <span className="flex items-center gap-1">Less {colors.map(background => <i key={background} className="size-3 rounded-sm" style={{background}}/>)} More</span>
    </div>
  </>;
}
