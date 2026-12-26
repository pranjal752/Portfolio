"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, Star, GitFork } from "lucide-react";
import { ProjectCover } from "./ProjectCover";
import { FaGithub } from "react-icons/fa6";
import { PROJECTS, PROJECT_SPOTLIGHT } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SkillIcon, resolveSkillIconId } from "@/components/SkillIcon";

const FILTER_TABS = ["All", "Full-Stack", "Backend & Tools"] as const;
type FilterTab = (typeof FILTER_TABS)[number];

export function ProjectsSection({ screenshots }: { screenshots: Record<string, string> }) {
  const [filter, setFilter] = useState<FilterTab>("All");
  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="portfolio-screen relative">
      <div className="w-full min-w-0">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <SectionHeader
            eyebrow="Selected Work"
            title="Projects"
            accent="."
            className="mb-0 md:mb-0"
          />

          {/* Filter Tabs */}
          <div className="flex flex-wrap max-w-full items-center gap-1 p-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] w-fit shrink-0">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={active} onClick={() => setFilter(tab)}
                  className={`relative px-2 sm:px-4 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "text-white"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-red-700 dark:bg-red-600 shadow-sm shadow-red-500/25"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filter === "All" && (
              <motion.article
                key={PROJECT_SPOTLIGHT.id}
                layout
                exit={{ opacity: 0 }}
                className="relative isolate flex min-h-60 items-center overflow-hidden rounded-3xl bg-[#100b1d] py-12 pl-[7%] text-white lg:col-span-2 lg:min-h-80"
              >
                <svg aria-hidden="true" viewBox="0 0 600 400" className="absolute -z-10 right-[-19%] sm:right-[-4%] h-full w-auto">
                  <defs>
                    <radialGradient id="utsuro-sky">
                      <stop stopColor="#ffb585" />
                      <stop offset=".34" stopColor="#de3867" />
                      <stop offset=".65" stopColor="#532463" />
                      <stop offset="1" stopColor="#100b1d" />
                    </radialGradient>
                    <linearGradient id="utsuro-light" x2="0" y2="1">
                      <stop stopColor="#ff8199" />
                      <stop offset="1" stopColor="#fff5d5" />
                    </linearGradient>
                  </defs>
                  <circle cx="300" cy="220" r="296" fill="url(#utsuro-sky)" />
                  {[118, 146, 180, 225].map(r => (
                    <circle key={r} cx="300" cy="205" r={r} fill="none" stroke="#ffbcbe" opacity=".28" />
                  ))}
                  <path d="M0 292L140 228 235 277 360 260 465 208 600 302V400H0Z" fill="#100b1d" />
                  <path d="M235 290V152a65 65 0 0 1 130 0V290Z" fill="url(#utsuro-light)" stroke="#fff3ca" strokeWidth="4" />
                  {Array.from({ length: 10 }, (_, i) => (
                    <rect key={i} x={235-i*i*1.8} y={290+i*i*1.4} width={130+i*i*3.6} height={2+i*1.7} fill="#ffa59b" opacity={.92-i*.095} />
                  ))}
                </svg>
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#100b1d] via-[#100b1d]/75 to-transparent sm:hidden" />
                <div>
                  <h3 className="text-[clamp(1.65rem,6vw,5.5rem)] font-semibold tracking-[.1em]">{PROJECT_SPOTLIGHT.title}</h3>
                  <p className="mt-1 text-xs tracking-widest text-rose-100 sm:text-lg">{PROJECT_SPOTLIGHT.tagline}</p>
                </div>
              </motion.article>
            )}
            {visibleProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="group min-w-0 rounded-3xl overflow-hidden border border-[var(--border)] bg-[var(--surface)] hover:border-red-500/45 transition-[border-color,box-shadow] duration-300 hover:shadow-2xl hover:shadow-red-950/12"
              >
                <div className="relative aspect-[2/1] bg-[var(--bg-subtle)] overflow-hidden border-b border-[var(--border)]">
                  {screenshots[project.id] ? (
                    <a href={screenshots[project.id]} target="_blank" rel="noopener noreferrer"
                      aria-label={`Open full-size ${project.title} screenshot in a new tab`}
                      className="absolute inset-0 flex items-center p-3 sm:p-5 cursor-zoom-in dark:bg-[radial-gradient(ellipse_at_top_left,#521812,transparent_75%)]">
                      <img src={screenshots[project.id]} alt={`${project.title} screenshot`} loading="lazy"
                        className="w-full max-h-full object-contain rounded-lg motion-safe:transition-transform duration-500 hover:scale-[1.03]"/>
                    </a>
                  ) : (
                    <div className="motion-safe:transition-transform duration-700 group-hover:scale-[1.025]">
                      <ProjectCover type={project.visualType} />
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className="p-5 sm:p-7 flex flex-col gap-5">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
                          {project.year} · {project.category}
                        </p>
                        <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] mt-0.5">
                          {project.title}
                        </h3>
                      </div>

                      {(project.stars !== undefined || project.forks !== undefined) && (
                        <div className="flex items-center gap-2.5 text-xs font-mono text-[var(--ink-muted)] pt-1">
                          {project.stars !== undefined && (
                            <span className="inline-flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 text-red-400" />
                              {project.stars}
                            </span>
                          )}
                          {project.forks !== undefined && (
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="w-3.5 h-3.5 text-red-400" />
                              {project.forks}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    
                    <p className="text-[15px] leading-relaxed lg:min-h-[4.9em] text-[var(--ink-secondary)]">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Pills with real brand icons */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => {
                      const iconId = resolveSkillIconId(tag);
                      return (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[11px] font-medium text-[var(--ink-secondary)]"
                        >
                          {iconId && <SkillIcon id={iconId} className="w-3 h-3" />}
                          {tag}
                        </span>
                      );
                    })}
                  </div>

                  <div className="@container relative flex flex-wrap items-start justify-between gap-3 border-t border-[var(--border)] pt-4">
                    <details className="group/details w-full">
                      <summary className="flex w-fit cursor-pointer list-none items-center gap-2 py-2.5 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] [&::-webkit-details-marker]:hidden">
                        Details
                        <ChevronDown size={16} className="group-open/details:rotate-180" />
                      </summary>
                      <div className="mt-3 space-y-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {project.workflow.map(step => (
                          <div key={step.label}>
                            <h4 className="font-semibold text-[var(--ink)]">{step.title}</h4>
                            <p>{step.detail}</p>
                          </div>
                        ))}
                        <p><strong>Stack</strong> · {project.tags.join(" · ")}</p>
                      </div>
                    </details>
                    <div className="@[16rem]:absolute right-0 top-4 flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-medium text-[var(--ink)] hover:border-red-500/50 hover:text-[var(--accent)] transition-colors"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                          Demo
                        </a>
                      )}
                      {project.repoUrl && <a href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-strong)] text-xs font-medium text-[var(--ink)] hover:border-red-500/50 hover:text-[var(--accent)] transition-colors"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        Code
                      </a>}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

