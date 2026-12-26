"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PROJECTS, SKILLS, SKILL_CATEGORIES, type SkillCategory, type SkillItem } from "@/data/portfolio";
import { SkillIcon } from "@/components/SkillIcon";
import styles from "./SkillsSection.module.css";

type Filter = SkillCategory | "Core stack";

const filters: Filter[] = ["Core stack", ...SKILL_CATEGORIES];

function skillsFor(filter: Filter) {
  if (filter === "All") return SKILLS;
  if (filter === "Core stack") return SKILLS.filter(skill => skill.level === "Core");
  return SKILLS.filter(skill => skill.category === filter);
}

function SkillCard({ skill }: { skill: SkillItem }) {
  const examples = skill.usedIn.split(", ").map(name => name === "VAYU" ? "VAYU 1.0" : name);
  const monochrome = ["nextjs", "express", "github", "vercel", "socketio"].includes(skill.id);

  return (
    <details className={styles.skill}>
      <summary>
        <span className={styles.logo} aria-hidden="true">
          <SkillIcon id={skill.id} color={monochrome ? "white" : skill.brandColor} />
        </span>
        <span>
          <strong>{skill.name}</strong>
          <span className={styles.role}>{skill.role}</span>
        </span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className={styles.detail}>
        <p>{skill.category} &middot; {skill.level}</p>
        <div className={styles.examples}>
          {examples.map(name => {
            const project = PROJECTS.find(item => item.title === name);
            return project?.repoUrl ? (
              <a key={name} href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                {name}<ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only"> repository on GitHub</span>
              </a>
            ) : <span key={name}>{name}</span>;
          })}
        </div>
      </div>
    </details>
  );
}

export function SkillsSection() {
  const [filter, setFilter] = useState<Filter>("Core stack");
  const skills = skillsFor(filter);

  return (
    <section id="skills" aria-labelledby="toolkit-heading" className={`portfolio-screen ${styles.section}`}>
      <div>
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.18em] text-[var(--accent)]">
          <span className="h-px w-10 bg-current" /> Skills
        </p>
        <h2 id="toolkit-heading">Technical toolkit<span className="text-red-500">.</span></h2>
        <div className={styles.filters} role="group" aria-label="Filter skills">
          {filters.map(item => (
            <button key={item} type="button" aria-pressed={filter === item}
              onClick={() => setFilter(item)}>
              {item} <span>{skillsFor(item).length}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{filter}, {skills.length} skills</p>
        <div className={styles.grid} key={filter}>
          {skills.map(skill => <SkillCard key={skill.id} skill={skill} />)}
        </div>
      </div>
    </section>
  );
}
