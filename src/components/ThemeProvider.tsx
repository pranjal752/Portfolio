"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import type { MouseEvent, ReactNode } from "react";
import { flushSync } from "react-dom";

let switching = false;

export function usePortfolioTheme() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    if (switching) return;
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }

    switching = true;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--bubble-origin", x + "px " + y + "px");
    root.style.setProperty("--bubble-radius", Math.ceil(radius) + "px");
    root.dataset.themeBubble = "";
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
    const cleanup = () => {
      delete root.dataset.themeBubble;
      root.style.removeProperty("--bubble-origin");
      root.style.removeProperty("--bubble-radius");
      switching = false;
    };
    transition.finished.then(cleanup, cleanup);
  }

  return { resolvedTheme, toggleTheme };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
