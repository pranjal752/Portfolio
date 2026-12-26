import { ArrowUpRight, CalendarDays, FileBadge } from "lucide-react";
import styles from "./WorkSection.module.css";
import { WORK_EXPERIENCE } from "@/data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

export function WorkSection({ cover }: { cover?: string }) {
  return (
    <section id="work" className="portfolio-screen">
      <SectionHeader eyebrow="Career" title="Experience" accent="." />
      {WORK_EXPERIENCE.map(job => (
        <article key={job.certificate} className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-solid)]">
          <header className={styles.cover}>
            {cover ? (
              <img src={cover} className={styles.backdrop} alt="" loading="lazy" />
            ) : (
            <svg className={styles.art} viewBox="0 0 520 440" aria-hidden="true">
              <defs>
                <linearGradient id="plate" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#ffb5a2" stopOpacity=".8"/>
                  <stop offset=".45" stopColor="#ff3e21" stopOpacity=".65"/>
                  <stop offset="1" stopColor="#6e0500" stopOpacity=".2"/>
                </linearGradient>
                <pattern id="nodes" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="10" cy="10" r="1.6" fill="#ffe4d9"/>
                </pattern>
              </defs>
              {[4, 3, 2, 1, 0].map(layer => (
                <g key={layer} transform={`translate(260 ${120 + layer * 49}) matrix(1 .49 -1 .49 0 0)`}
                  opacity={1 - layer * .13}>
                  <rect x="-107" y="-107" width="214" height="214" rx="18" fill="url(#plate)" stroke="#ff9985" strokeWidth="1.5"/>
                  <rect x="-92" y="-92" width="184" height="184" rx="12" fill="url(#nodes)" opacity=".65"/>
                  <path d="M-98 54v28q0 16 16 16h56" stroke="#fff1e9" strokeWidth="3" fill="none"/>
                </g>
              ))}
            </svg>
            )}
            <div className={styles.copy}>
              <p className="flex items-center gap-3 text-xs uppercase font-semibold tracking-[.2em] text-[#ff9989]">
                <span className="w-10 h-px bg-current"/> Internship
              </p>
              <h3 className={styles.role}>{job.role}<span className="text-red-500">.</span></h3>
              <p className="text-xl lg:text-3xl tracking-tight font-medium">{job.company}</p>
              <p className="mt-5 mb-8 flex items-center gap-2 text-sm text-zinc-300">
                <CalendarDays size={16} className="text-red-400" aria-hidden="true"/>
                {job.period}
              </p>
              <a href={job.certificate} target="_blank" rel="noopener noreferrer"
                className="group mt-auto inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition duration-200 ease-out hover:border-red-400 hover:bg-red-600 hover:shadow-[0_8px_24px_-8px_rgba(255,70,50,0.65)] motion-safe:hover:-translate-y-0.5 focus-visible:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400 active:translate-y-0 motion-reduce:transition-none">
                <FileBadge size={17} aria-hidden="true"/>View certificate
                <span className="sr-only"> (PDF, opens in a new tab)</span>
                <ArrowUpRight size={16} aria-hidden="true"
                  className="motion-safe:transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"/>
              </a>
            </div>
          </header>
          <div className="self-center p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h4 className="text-xl lg:text-2xl font-semibold tracking-tight">Key responsibilities</h4>
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">{job.duration}</span>
            </div>
            <ul className="mt-5 -mx-3 grid lg:grid-cols-3 gap-3">
              {job.highlights.map(item => (
                <li key={item.focus} className="group flex items-start gap-4 rounded-xl px-3 py-4 xl:py-5 xl:text-lg leading-7 text-[var(--ink-secondary)] hover:bg-blue-50 dark:hover:bg-blue-400/10 motion-safe:transition-colors">
                  <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400 ring-4 ring-blue-500/10 group-hover:ring-blue-500/20 motion-safe:transition-shadow"/>
                  <p>{item.lead} <strong className="font-semibold text-[#34598b] dark:text-[#a8c8ed]">{item.focus}</strong>{item.end}</p>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
