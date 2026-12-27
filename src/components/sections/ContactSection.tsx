"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, UserRound } from "lucide-react";
import styles from "./ContactSection.module.css";
import { PROFILE } from "@/data/portfolio";

const topics = ["Internship", "Full-time role", "Freelance", "Other"];

export function ContactSection() {
  const [topic, setTopic] = useState("");
  const [feedback, setFeedback] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setFeedback("Email copied");
    } catch {
      setFeedback("Select the address to copy it manually.");
    }
  }

  function draft(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`${topic || "Portfolio inquiry"} from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-[1260px] px-4 sm:px-8 pt-28 pb-28">
      <div className={styles.panel}>
        <div className={styles.intro}>
          <svg className={styles.cover} viewBox="0 0 600 200" aria-hidden="true">
            <defs>
              <linearGradient id="contact-sun" x2="0" y2="1">
                <stop stopColor="#ff6948" />
                <stop offset="1" stopColor="#ffb781" />
              </linearGradient>
            </defs>
            <circle cx="470" cy="131" r="72" fill="url(#contact-sun)" />
            <path fill="#f78d70" opacity=".38" d="M0 135 83 99 146 132 256 93 331 125 399 100 472 129 600 67V200H0Z" />
            <path fill="#e85139" opacity=".72" d="M0 118 101 155 207 129 293 153 388 125 453 142 600 91V200H0Z" />
            <path fill="#ae2525" d="M0 151 95 178 163 160 280 182 417 149 479 158 600 115V200H0Z" />
            <path fill="#611922" d="M0 172 131 189 198 182 316 200 432 174 501 178 600 145V200H0Z" />
            <path d="M-8 73C108 40 178 130 206 79C233 29 153 49 188 80S285 75 330 45"
              fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
            <g transform="translate(340 4)">
              <path fill="#ec3927" d="M0 29 94 0 57 65 35 42Z" />
              <path fill="#921621" d="M31 40 94 0 41 46 31 61Z" />
              <path fill="#ff8060" d="M31 61 41 46 48 52Z" />
              <path fill="#ff6243" d="M0 29 94 0 31 40Z" />
            </g>
          </svg>
          <p className={styles.status}><span />Open to opportunities</p>
          <h2 id="contact-heading" className={styles.title}>
            Let&rsquo;s <em>talk.</em>
          </h2>
          <p className={styles.summary}>
            Hiring for your team or planning a project? Tell me what you&rsquo;re building and how I can help.
          </p>
          <div className={styles.details}>
            <div className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-[var(--accent)]" aria-hidden="true"/>
              <a href={PROFILE.socials.email} className="min-w-0 [overflow-wrap:anywhere] text-sm xl:text-base font-semibold hover:underline underline-offset-4">
                {PROFILE.email}
              </a>
              <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address"
                className="shrink-0 rounded-full p-3 border border-[var(--border-strong)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] cursor-pointer">
                {feedback === "Email copied" ? <Check size={16}/> : <Copy size={16}/>}
              </button>
            </div>
            <p role="status" className="text-sm text-[var(--accent)]">{feedback}</p>
            <p className="mt-3 flex items-center gap-3 text-sm text-[var(--ink-secondary)]">
              <MapPin size={18} aria-hidden="true"/>{PROFILE.location}
            </p>
          </div>
        </div>
        <form onSubmit={draft} className={styles.form}>
          <fieldset className={styles.topics}>
            <legend>What would you like to discuss?</legend>
            {topics.map(item => (
              <button key={item} type="button" aria-pressed={topic === item}
                onClick={() => setTopic(topic === item ? "" : item)}>{item}</button>
            ))}
          </fieldset>
          <div className={styles.fields}>
            <label>Name
              <UserRound size={17} aria-hidden="true" />
              <input autoComplete="name" name="name" placeholder="Your name" required/>
            </label>
            <label>Email
              <Mail size={17} aria-hidden="true" />
              <input autoComplete="email" name="email" type="email" placeholder="you@company.com" required/>
            </label>
          </div>
          <label>Message
            <textarea name="message" placeholder={topic === "Freelance" ? "What would you like to build, and when?" : topic && topic !== "Other" ? "Tell me about the team, role and start date." : "Share a few details about your idea or opportunity."} rows={4} required/>
          </label>
          <button type="submit" aria-describedby="draft-note"
            className="group flex items-center justify-center gap-3 bg-[#dc2626] text-white hover:bg-[#b91c1c] px-5 py-4 rounded-xl font-semibold transition-colors cursor-pointer">
            Create email draft
            <ArrowUpRight size={18} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"/>
          </button>
          <p id="draft-note" className="-mt-2 text-center text-xs leading-5 text-[var(--ink-secondary)]">
            Review and send the message in your email app.
          </p>
        </form>
      </div>
    </section>
  );
}
