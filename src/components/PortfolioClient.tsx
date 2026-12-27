"use client";

import { useCallback, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Preloader } from "@/components/Preloader";
import { Header } from "@/components/Header";
import { FloatingDock } from "@/components/FloatingDock";
import { ResumeModal } from "@/components/ResumeModal";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { HackathonSection } from "@/components/sections/HackathonSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";

export function PortfolioClient({ portrait, screenshots, internshipCover }: {
  internshipCover?: string;
  portrait: string;
  screenshots: Record<string, string>;
}) {
  const [ready, setReady] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const handleLoaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  return (
    <>
      <Preloader onComplete={handleLoaderComplete} />

      {/* Top razor-thin orange scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-red-600 via-red-400 to-red-300 pointer-events-none"
      />

      {/* Subtle architectural background layers */}
      <div className="fixed inset-0 -z-20 bg-[var(--bg)] transition-colors duration-300" />
      <div className="fixed inset-0 -z-10 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)] pointer-events-none" />
      <div className="fixed inset-0 -z-10 bg-noise opacity-35 dark:opacity-25 pointer-events-none" />

      <Header />

      <main className="relative z-10">
        <HeroSection ready={ready} portrait={portrait} onOpenResume={() => setResumeOpen(true)} />
        <AboutSection screenshots={screenshots} />
        <SkillsSection />
        <WorkSection cover={internshipCover} />
        <EducationSection />
        <HackathonSection />
        <ProjectsSection screenshots={screenshots} />
        <GitHubSection />
        <ContactSection />
      </main>

      <Footer />

      <FloatingDock />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}


