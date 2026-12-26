"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  accent,
  subtitle,
  className = "",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 md:mb-14 ${className}`}
    >
      <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.18em] text-[var(--accent)]">
        <span className="h-px w-10 bg-current" />
        {eyebrow}
      </div>
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.055em] leading-[1.08] text-[var(--ink)]">
        {title}
        {accent && <span className="text-red-500">{accent}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3.5 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[var(--ink-muted)]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
