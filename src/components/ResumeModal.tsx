"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ExternalLink, FileText, CheckCircle2 } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [hasPdf, setHasPdf] = useState<boolean | null>(null);

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetch(PROFILE.resumePath, { method: "HEAD" })
      .then((res) => {
        if (active) setHasPdf(res.ok);
      })
      .catch(() => {
        if (active) setHasPdf(false);
      });
    return () => {
      active = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl glass-panel overflow-hidden border border-[var(--border-strong)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-500/15 text-red-500">
                  <FileText className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--ink)]">
                    {PROFILE.name} — Resume
                  </h3>
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    {PROFILE.role} · {PROFILE.location}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] hover:border-red-500/40 text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-5">
              {hasPdf ? (
                <div className="rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-subtle)] h-[420px]">
                  <iframe
                    src={PROFILE.resumePath}
                    title="Resume PDF"
                    className="w-full h-full"
                  />
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-red-500/25 bg-red-500/[0.06] p-4 text-xs text-[var(--ink-secondary)] leading-relaxed">
                    <p className="font-semibold text-red-500 mb-1">
                      Resume PDF Slot Ready
                    </p>
                    Drop your PDF file at{" "}
                    <code className="px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/10 font-mono text-[11px]">
                      public/resume.pdf
                    </code>{" "}
                    and this modal will automatically display and download your live PDF.
                  </div>

                  {/* Sleek mini-snapshot preview */}
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-solid)] p-5 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[var(--border)]">
                      <div>
                        <h4 className="text-lg font-bold tracking-tight text-[var(--ink)]">
                          {PROFILE.name}
                        </h4>
                        <p className="text-xs text-red-500 font-medium">
                          {PROFILE.role} · github.com/{PROFILE.handle}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-[var(--ink-muted)]">
                        {PROFILE.location}
                      </span>
                    </div>

                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                        Core Stack
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        Next.js · React · TypeScript · JavaScript · Tailwind CSS · Framer Motion · Node.js · Express · Supabase · PostgreSQL · MongoDB · Socket.IO · Mapbox GL · Gemini AI
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-2">
                        Highlighted Projects
                      </p>
                      <ul className="space-y-2">
                        {PROJECTS.slice(0, 3).map((p) => (
                          <li
                            key={p.id}
                            className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-[var(--ink)]">{p.title}</strong> —{" "}
                              {p.tagline}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-[var(--border)] bg-[var(--bg-subtle)]/50">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-red-500 transition-colors"
              >
                View GitHub Profile
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center gap-2">
                {hasPdf ? (
                  <>
                    <a
                      href={PROFILE.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-medium text-[var(--ink)] hover:border-red-500/40 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open Tab
                    </a>
                    <a
                      href={PROFILE.resumePath}
                      download
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-red-500 text-white text-xs font-semibold shadow-md shadow-red-500/25 hover:brightness-110 transition-all"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download PDF
                    </a>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-red-500 text-white text-xs font-semibold shadow-md shadow-red-500/25 hover:brightness-110 transition-all cursor-pointer"
                  >
                    Got it
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
