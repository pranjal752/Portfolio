"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import type { ReactNode } from "react";
import { flushSync } from "react-dom";

let switching = false;

function visibleSection() {
  const center = window.innerHeight / 2;
  const sections = document.querySelectorAll("main > section[id]");
  for (const section of sections) {
    const { top, bottom } = section.getBoundingClientRect();
    if (top <= center && bottom > center) return section.id;
  }
  return "contact";
}

export function usePortfolioTheme() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggleTheme() {
    if (switching) return;
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }

    switching = true;
    root.dataset.themeSlide = visibleSection();
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });
    const cleanup = () => {
      delete root.dataset.themeSlide;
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
