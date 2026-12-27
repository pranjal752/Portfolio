"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const STATUS_MESSAGES = [
  "INITIALIZING WORKSPACE",
  "LOADING VISUAL SYSTEMS",
  "CRAFTING MICRO-INTERACTIONS",
  "READY",
];

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setProgress(100);
      setDone(true);
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 1350;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth easeOutExpo curve
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 280);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const statusIndex =
    progress < 30 ? 0 : progress < 65 ? 1 : progress < 95 ? 2 : 3;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070709] text-white overflow-hidden select-none"
          aria-label="Loading portfolio"
        >
          {/* Ambient orange radial aura */}
          <motion.div
            animate={{
              scale: [1, 1.18, 1],
              opacity: [0.32, 0.52, 0.32],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute w-[480px] h-[480px] rounded-full bg-red-500/25 blur-[110px]"
          />

          {/* Subtle grid lines */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />

          {/* Center Monogram */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex items-center justify-center w-24 h-24 mb-8">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <motion.rect
                  x="8"
                  y="8"
                  width="84"
                  height="84"
                  rx="24"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                />
                <motion.rect
                  x="8"
                  y="8"
                  width="84"
                  height="84"
                  rx="24"
                  fill="none"
                  stroke="#ff4632"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: progress / 100, opacity: 1 }}
                  transition={{ duration: 0.08, ease: "linear" }}
                />
              </svg>
              <motion.span
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute text-2xl font-bold tracking-[-0.06em]"
              >
                {PROFILE.initials}
                <span className="text-red-500">.</span>
              </motion.span>
            </div>

            {/* Name */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="text-sm font-medium tracking-[0.22em] uppercase text-white/85"
            >
              {PROFILE.name}
            </motion.p>

            {/* Status ticker */}
            <div className="mt-3 h-5 overflow-hidden flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={statusIndex}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-[11px] font-mono tracking-[0.18em] text-red-400/95"
                >
                  {STATUS_MESSAGES[statusIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Progress bar */}
            <div className="mt-7 w-56 sm:w-64">
              <div className="h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-red-600 via-red-400 to-red-300 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-white/45 tabular-nums">
                <span>PORTFOLIO / 2026</span>
                <span className="text-white/80 font-medium">
                  {String(progress).padStart(3, "0")}%
                </span>
              </div>
            </div>
          </div>

          {/* Skip button */}
          <button
            type="button"
            onClick={() => {
              setDone(true);
              onComplete?.();
            }}
            className="absolute bottom-7 right-7 z-20 text-[11px] font-mono uppercase tracking-[0.16em] text-white/40 hover:text-red-400 transition-colors cursor-pointer"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
