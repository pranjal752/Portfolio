"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { usePortfolioTheme } from "./ThemeProvider";

export function ThemeSwitch({ dockClass }: { dockClass?: string }) {
  const { resolvedTheme, toggleTheme } = usePortfolioTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = !mounted || resolvedTheme === "dark";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button type="button" aria-label={label} title={dockClass ? undefined : label}
      onClick={toggleTheme}
      className={dockClass ?? "relative grid h-9 w-16 shrink-0 cursor-pointer grid-cols-2 place-items-center rounded-full border border-black/10 bg-zinc-100 dark:border-white/20 dark:bg-zinc-900"}>
      {dockClass ? (
        <span className="bg-zinc-800 dark:bg-amber-500">
          {dark ? <Sun size={22} aria-hidden /> : <Moon size={22} aria-hidden />}
        </span>
      ) : (
        <>
          <span aria-hidden className="absolute left-0.5 size-7 rounded-full bg-white shadow-sm motion-safe:transition-transform dark:translate-x-[30px] dark:bg-zinc-700" />
          <Sun size={17} aria-hidden className="relative text-red-600 dark:text-zinc-400" />
          <Moon size={16} aria-hidden className="relative text-zinc-500 dark:text-white" />
        </>
      )}
    </button>
  );
}
