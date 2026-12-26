"use client";

import type { PointerEvent } from "react";
import { motion, useReducedMotion, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { SiReact, SiTypescript, SiNodedotjs } from "react-icons/si";
import { ArrowDownRight, FileText, Mail, MapPin } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { PROFILE } from "@/data/portfolio";
import styles from "./HeroSection.module.css";

interface HeroProps {
  ready: boolean;
  portrait: string;
  onOpenResume: () => void;
}

const spring = { stiffness: 170, damping: 24 };

function Portrait({ src }: { src: string }) {
  const reduced = useReducedMotion();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const rotateX = useTransform(y, [-1, 1], [6, -6]);
  const rotateY = useTransform(x, [-1, 1], [-7, 7]);
  const lightX = useTransform(x, [-1, 1], [0, 100]);
  const lightY = useTransform(y, [-1, 1], [0, 100]);
  const highlight = useMotionTemplate`radial-gradient(circle at ${lightX}% ${lightY}%, #ffddc935, transparent 43%)`;
  const offsetX = useTransform(x, [-1, 1], [12, -12]);
  const offsetY = useTransform(y, [-1, 1], [12, -12]);

  function track(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(2 * (event.clientX - bounds.left) / bounds.width - 1);
    y.set(2 * (event.clientY - bounds.top) / bounds.height - 1);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className={styles.art} onPointerMove={track} onPointerLeave={reset} onPointerCancel={reset}>
      <svg className={styles.orbit} viewBox="0 0 500 500" fill="none" aria-hidden>
        <circle cx="250" cy="250" r="265" stroke="currentColor" strokeOpacity=".35" />
        <circle cx="250" cy="250" r="289" stroke="currentColor" strokeOpacity=".45" strokeDasharray="1 9" strokeWidth="3" />
        <ellipse cx="250" cy="250" rx="338" ry="146" transform="rotate(-35 250 250)" stroke="currentColor" strokeOpacity=".45" />
        <circle cx="31" cy="101" r="6" fill="currentColor" />
        <path d="M463 54Q465 79 488 81Q465 83 463 108Q461 83 438 81Q461 79 463 54Z" fill="currentColor" />
      </svg>
      <motion.div className={styles.frame} style={{ rotateX, rotateY }}>
        <img src={src} alt={PROFILE.name} fetchPriority="high" />
        <motion.div className={styles.highlight} style={{ background: highlight }} />
      </motion.div>
      <motion.div className={styles.tools} style={{ x: offsetX, y: offsetY }} aria-hidden>
        <span><SiReact /></span>
        <span><SiTypescript /></span>
        <span><SiNodedotjs /></span>
      </motion.div>
      <span className={styles.location}><MapPin size={16} aria-hidden />{PROFILE.location}</span>
    </div>
  );
}

export function HeroSection({ ready, portrait, onOpenResume }: HeroProps) {
  const reduced = useReducedMotion();
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.stage}>
        <Portrait src={portrait} />
        <motion.div className={styles.copy} initial={false}
          animate={{ opacity: ready ? 1 : 0, y: ready || reduced ? 0 : 14 }}
          transition={{ duration: reduced ? 0 : 0.5 }}>
          <div className={styles.meta}>
            <span className={styles.status}>{PROFILE.availability}</span>
          </div>
          <h1 id="hero-name">{PROFILE.firstName} <em>{PROFILE.lastName}</em><span>.</span></h1>
          <p className={styles.role}>{PROFILE.role} <span>&amp;</span> Software Engineer</p>
          <p className={styles.bio}>
            I build scalable web applications and intelligent software solutions using React, Node.js, and modern technologies, with a focus on solving real-world problems through clean design and efficient engineering.
          </p>
          <div className={styles.actions}>
            <a href="#projects">View projects <ArrowDownRight size={18} aria-hidden /></a>
            <button type="button" onClick={onOpenResume} aria-haspopup="dialog">
              <FileText size={17} aria-hidden /> Resume
            </button>
          </div>
          <div className={styles.links}>
            <a href="#contact"><Mail size={17} aria-hidden /> Get in touch</a>
            <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
              <FaGithub size={17} aria-hidden /> GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
