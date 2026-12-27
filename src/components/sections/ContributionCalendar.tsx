"use client";

import { useEffect, useState } from "react";
import snapshot from "@/data/contributions.json";

type Day = { date: string; count: number; level: number };
const month = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

export function ContributionCalendar() {
  const [days, setDays] = useState<Day[]>(snapshot);
  const through = days === snapshot ? snapshot[snapshot.length - 1].date : null;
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

  const totals = new Map<string, number>();
  for (const day of days) {
    const key = day.date.slice(0, 7);
    totals.set(key, (totals.get(key) ?? 0) + day.count);
  }
  const peak = Math.max(1, ...totals.values());

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h3 className="text-lg font-semibold tracking-tight">
          {days.reduce((sum, day) => sum + day.count, 0)} contributions
        </h3>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          {days.filter(day => day.count).length} active days
          {through ? " in the year through " + through : " in the last year"}
        </p>
      </div>
      <ol aria-label="Monthly contributions" className="flex h-40 gap-1 sm:gap-3">
        {Array.from(totals, ([key, count], index) => {
          const label = month.format(new Date(key + "-01"));
          const summary = label + " " + key.slice(0, 4) + ": " + count + " contributions";
          return (
            <li key={key} className="min-w-0 flex-1">
              <button type="button" aria-label={summary}
                className="group relative flex h-full w-full flex-col items-center gap-2">
                <span className="flex min-h-28 w-full max-w-9 flex-1 items-end">
                  <span className="w-full rounded-t-md bg-[var(--accent)] opacity-75 transition-opacity group-hover:opacity-100 group-focus:opacity-100"
                    style={{ height: (count / peak) * 100 + "%" }} />
                </span>
                <span className={"text-[10px] text-[var(--ink-secondary)] sm:visible sm:text-xs " + (index % 2 ? "invisible" : "")}>
                  {label}
                </span>
                <span aria-hidden className={"pointer-events-none absolute bottom-full z-10 hidden whitespace-nowrap rounded-md bg-[var(--ink)] px-2 py-1 text-xs text-[var(--bg)] group-hover:block group-focus:block " + (index < 5 ? "left-0" : index >= totals.size - 5 ? "right-0" : "")}>
                  {summary}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
