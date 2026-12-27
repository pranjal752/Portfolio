"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolioTheme } from "./ThemeProvider";
import { Moon, Sun, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Header() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, toggleTheme } = usePortfolioTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + window.innerHeight * 0.28;
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="mx-auto w-[94%] max-w-5xl px-4 sm:px-6 py-3 flex items-center justify-between gap-2 bg-white/75 text-zinc-950 border border-black/10 shadow-lg shadow-black/5 dark:bg-black/65 dark:text-white dark:border-white/20 dark:shadow-none rounded-2xl backdrop-blur-xl">
        <a href="#home" onClick={() => setMobileOpen(false)} className="flex min-h-10 shrink-0 items-center" aria-label="Pranjal Singh home">
          <img src="/pranjal.svg" alt="PRANJAL." width={108} height={18} className="h-auto w-[108px] hidden dark:block" />
          <span aria-hidden="true" className="block dark:hidden h-[17.5px] w-[108px] bg-[linear-gradient(to_right,#d82b18_13%,#141316_13%)] [mask:url(/pranjal.svg)_center/contain_no-repeat]" />
        </a>
        <nav aria-label="Primary navigation" className="hidden lg:flex gap-5 xl:gap-7">
          {NAV_ITEMS.filter(item => ["about","skills","work","projects","hackathons"].includes(item.id)).map(item => (
            <a key={item.id} href={`#${item.id}`}
              aria-current={activeSection === item.id ? "location" : undefined}
              className="text-[11px] uppercase font-bold tracking-widest text-zinc-700 hover:text-zinc-950 aria-[current=location]:text-red-700 dark:text-zinc-300 dark:hover:text-white dark:aria-[current=location]:text-red-400">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" onClick={() => setMobileOpen(false)}
            className="rounded-full text-white bg-[#dc2626] border border-transparent px-3 py-2 text-[10px] font-bold uppercase hover:bg-red-600">
            Let&rsquo;s talk
          </a>
          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-black/15 dark:border-white/20 dark:text-white hover:border-red-500/40 transition-colors cursor-pointer overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? "moon" : "sun"}
                initial={{ rotate: -65, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 65, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="flex items-center justify-center"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-red-400" />
                ) : (
                  <Moon className="w-4 h-4 text-red-700" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          {/* Mobile Menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-black/15 dark:border-white/20 dark:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden mx-4 mt-2.5 rounded-2xl glass-panel p-2 grid grid-cols-3 gap-1"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileOpen(false);
                  }}
                  className={cn(
                    "px-2.5 py-2 rounded-xl text-center text-xs font-medium transition-colors",
                    active
                      ? "bg-red-500/15 text-red-700 dark:text-red-500 border border-red-500/30"
                      : "text-[var(--ink-secondary)] hover:bg-black/5 dark:hover:bg-white/5"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

