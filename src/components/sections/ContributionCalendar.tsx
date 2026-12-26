"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";

type Day = { date: string; count: number; level: number };
const colors = ["var(--border)", "var(--activity-1)", "var(--activity-2)", "var(--activity-3)", "var(--activity-4)"];
const month = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

export function ContributionCalendar() {
  const [days, setDays] = useState<Day[]>();
  const [selected, select] = useState<Day>();
  const scroll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contributions", { signal: controller.signal })
      .then(res => res.ok ? res.json() : [])
      .then(setDays)
      .catch(() => { if (!controller.signal.aborted) setDays([]); });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    if (scroll.current) scroll.current.scrollLeft = scroll.current.scrollWidth;
  }, [days]);

  if (!days) return <p role="status">Loading GitHub activity…</p>;
  if (!days.length) return <p>Calendar unavailable. <a className="underline" href={PROFILE.socials.github}>View activity on GitHub ↗</a></p>;
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  return <>
    <h3 className="text-lg font-semibold tracking-tight">
      {days.reduce((sum,d) => sum + d.count, 0)} contributions in the last year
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
