"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Pause, Play, X } from "lucide-react";
import styles from "./HackathonSection.module.css";
import { HACKATHONS } from "@/data/portfolio";


const control = "absolute rounded-full bg-black/70 p-3 text-white hover:bg-red-600 transition-colors cursor-pointer";

export function HackathonSection() {
  return (
    <section id="hackathons" className="portfolio-screen">
      <h2 className="mb-10 md:mb-14">
        Hackathon journey<span className="text-red-500">.</span>
      </h2>
      <div className="space-y-8 lg:space-y-12 border-l border-[var(--border-strong)] pl-5 sm:pl-9">
        {HACKATHONS.map(event => <EventGallery key={event.title} {...event} />)}
      </div>
    </section>
  );
}

function EventGallery({ title, location, photos, milestone }: (typeof HACKATHONS)[number]) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const move = (step: number) => setSelected(i => (i + step + photos.length) % photos.length);

  return (
    <article aria-label={title} className="relative">
      <span aria-hidden="true" className="absolute top-1.5 -left-[27px] sm:-left-[43px] size-3 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg)]" />
      <p className="mb-3 text-sm leading-6 text-[var(--ink-secondary)]">{milestone}</p>
      <div className={styles.panel}>
        <div className="flex items-center justify-between gap-3 px-5 pt-6 sm:px-8 lg:px-10 lg:pt-9">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <h3 className="text-2xl lg:text-3xl font-semibold tracking-tight">{title}</h3>
            <p className="flex items-center gap-2 text-sm text-[var(--ink-secondary)]">
              <MapPin size={17} className="text-[var(--accent)]" aria-hidden="true"/>{location}
            </p>
          </div>
          <button type="button" aria-label={`${paused ? "Play" : "Pause"} ${title} slideshow`}
            onClick={() => setPaused(value => !value)}
            className="glass-panel shrink-0 rounded-full p-3 cursor-pointer hover:text-[var(--accent)] motion-reduce:hidden">
            {paused ? <Play size={18}/> : <Pause size={18}/>}
          </button>
        </div>
        <div className={styles.viewport} onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.scrollLeft = 0;
        }}>
          <div className={styles.track} data-paused={paused} style={{ animationDuration: `${photos.length * 10}s` }}>
            {[0, 1].map(copy => (
              <div className={styles.strip} key={copy} aria-hidden={copy === 1}>
                {photos.map(({src, alt, ratio}, i) => (
                  <button key={src} type="button" className={styles.frame} style={{ aspectRatio: ratio }}
                    tabIndex={copy === 1 ? -1 : 0} aria-label={`Enlarge photo: ${alt}`}
                    onClick={() => { setSelected(i); dialog.current?.showModal(); }}>
                    <img src={src} alt={alt} loading="lazy" decoding="async"/>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <dialog ref={dialog} aria-label={title}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="m-auto rounded-xl bg-black backdrop:bg-black/90">
        <img src={photos[selected].src} loading="lazy" alt={photos[selected].alt} className="max-w-[92vw] max-h-[85vh] object-contain"/>
        <button aria-label="Close photo" className={control + " top-2 right-2"} onClick={() => dialog.current?.close()}><X size={20}/></button>
        <button aria-label="Previous photo" className={control + " top-1/2 -translate-y-1/2 left-2"} onClick={() => move(-1)}><ChevronLeft size={20}/></button>
        <button aria-label="Next photo" className={control + " top-1/2 -translate-y-1/2 right-2"} onClick={() => move(1)}><ChevronRight size={20}/></button>
      </dialog>
    </article>
  );
}
