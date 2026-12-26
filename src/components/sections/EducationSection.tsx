import { ArrowUpRight, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

export function EducationSection() {
  const college = EDUCATION[0];
  return (
    <section id="education" className="portfolio-screen">
      <SectionHeader eyebrow="Academic background" title="Education" accent="."/>
      <article className="grid md:grid-cols-[1.15fr_1fr] overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface-solid)]">
        <figure className="relative min-h-64 sm:min-h-80 overflow-hidden">
          <img src="/rkgit.jpg" alt="The garden and academic building at RKGIT" loading="lazy"
            className="absolute inset-0 size-full object-cover"/>
          <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/85 to-transparent px-7 pb-7 pt-24 text-sm text-white">
            <MapPin size={17}/>{college.location}
          </figcaption>
        </figure>
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="font-mono">{college.period}</span>
            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">{college.status}</span>
          </div>
          <h3 className="my-8 text-3xl lg:text-[clamp(2.25rem,3.2vw,3.25rem)] font-semibold leading-[1.1] tracking-[-.045em]">
            <a href="https://rkgit.edu.in/" className="hover:text-[var(--accent)]">
              {college.institution} <ArrowUpRight className="inline text-[var(--accent)]" aria-label="College website"/>
            </a>
          </h3>
          <div className="border-l-2 border-red-500 pl-5">
            <p className="text-sm text-[var(--ink-secondary)]">{college.degree}</p>
            <p className="text-xl font-medium tracking-tight">{college.field}</p>
          </div>
        </div>
      </article>
    </section>
  );
}
