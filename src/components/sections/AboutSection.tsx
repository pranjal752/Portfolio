"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Download, MapPin, Maximize2, Check } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { PROFILE, PROJECTS, SKILLS } from "@/data/portfolio";
import { SkillIcon, resolveSkillIconId } from "../SkillIcon";
import { ProjectCover } from "./ProjectCover";
import styles from "./AboutSection.module.css";

const showcase = [
  { ...PROJECTS.find(p => p.id === "vayu")!, title: "VAYU", features: ["Local AQI", "Satellite fire maps"] },
  { ...PROJECTS.find(p => p.id === "nebula")!, features: ["Hidden test cases", "Live rankings"] },
  {
    id: "kirova", title: "Kirova AI", tags: ["React", "TypeScript", "Node.js", "Express", "Vite"],
    description: "Matches equipment fault reports with past repairs so technicians can decide what to inspect, repair or replace.",
    features: ["Voice reports", "Repair history"], liveUrl: "https://kirova-ai.vercel.app",
    repoUrl: "https://github.com/Nihal-Tomar/Kirova-AI",
  },
];

export function AboutSection({ screenshots }: { screenshots: Record<string, string> }) {
  const [active, setActive] = useState(0);
  const [tech, setTech] = useState("");
  const project = showcase[active];
  const preview = screenshots[project.id];
  function select(index: number) {
    setTech("");
    setActive(index);
  }
  function projectLink(index: number) {
    return <a href="#showcase" onClick={() => select(index)}>{showcase[index].title}</a>;
  }

  return (
    <section id="about" aria-labelledby="about-heading" className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.bio}>
          <h2 id="about-heading">About <em>me</em><span>.</span></h2>
          <div className={styles.meta}>
            <span><MapPin size={16} />{PROFILE.location}</span>
            <a href="#contact"><i />Open to opportunities</a>
          </div>
          <p className={styles.lead}>I’m Pranjal Singh, a Full-Stack Developer passionate about building intelligent and intuitive digital experiences.</p>
          <p>Currently pursuing a <a href="#education">B.Tech in Information Technology</a>, I specialize in <a href="#skills">React, TypeScript and Node.js</a>. I enjoy transforming complex problems into practical, user-friendly applications.</p>
          <p>From real-time air quality monitoring with {projectLink(0)} to competitive programming with {projectLink(1)} and industrial maintenance with {projectLink(2)}, I build technology that addresses real-world problems.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#projects">Explore Projects <ArrowDownRight size={17} /></a>
            <a href={PROFILE.resumePath} download="Pranjal-Singh-Resume.pdf"><Download size={16} /> Download Résumé</a>
          </div>
          <div className={styles.links}>
            <a href="#github"><FaGithub /> GitHub activity</a>
            <a href="#hackathons">Hackathon journey <ArrowDownRight size={15} /></a>
          </div>
        </div>

        <article id="showcase" aria-label="Project showcase" className={styles.card}>
          <div className={styles.tabs} role="group" aria-label="Select a project">
            {showcase.map((item, i) => <button key={item.id} type="button" aria-pressed={i === active}
              aria-controls="project-preview" onClick={() => select(i)}>{item.title}</button>)}
          </div>
          <div id="project-preview" key={project.id} className={styles.panel}>
            {preview ? (
              <a className={styles.preview} href={preview} target="_blank" rel="noopener noreferrer">
                <img src={preview} alt={project.title + " screenshot"} width={1440} height={810} loading="lazy" />
                <Maximize2 size={32} aria-label="Enlarge screenshot" />
              </a>
            ) : "visualType" in project && <div className={styles.preview}><ProjectCover type={project.visualType} /></div>}
            <p aria-live="polite">{project.description}</p>
            <div className={styles.features}>{project.features.map(f => <span key={f}><Check size={15} />{f}</span>)}</div>
            <div className={styles.stack} role="group" aria-label="Explore technologies">
              {project.tags.slice(0, 5).map(tag => (
                <button type="button" key={tag} title={tag} aria-label={tag} aria-pressed={tech === tag}
                  onClick={() => setTech(tech === tag ? "" : tag)}>
                  <SkillIcon id={resolveSkillIconId(tag) ?? tag} className="size-5" />
                </button>
              ))}
              <span aria-live="polite">{tech || "Tech stack"}</span>
            </div>
            {tech && <p className={styles.role}>{SKILLS.find(skill => skill.id === resolveSkillIconId(tech))?.role ?? tech}</p>}
            <div className={styles.actions}>
              {project.liveUrl && <a className={styles.primary} href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={16} /></a>}
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer"><FaGithub /> GitHub</a>
            </div>
          </div>
        </article>
      </div>
      <div className={styles.notes}>
        <p><strong>Currently building</strong> This portfolio in Next.js, with interactive project previews and a monthly GitHub activity chart.</p>
        <p><strong>Beyond coding</strong> I meet other developers at hackathons and work in teams on challenges like industrial maintenance at Hack Front.</p>
      </div>
    </section>
  );
}

