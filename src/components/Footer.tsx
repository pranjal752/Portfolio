import { ArrowUp } from "lucide-react";
import { SocialLinks } from "./SocialLinks";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 sm:px-6 pb-[calc(8rem+env(safe-area-inset-bottom))]">
      <div className="border-t border-[var(--border-strong)] pt-7 flex flex-wrap items-center justify-between gap-5">
        <p className="text-sm text-[var(--ink-secondary)]">
          &copy; {new Date().getFullYear()} <a href="#home" className="font-semibold text-[var(--ink)]">{PROFILE.name}<span className="text-red-500">.</span></a>
        </p>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 sm:gap-8 text-sm font-medium">
          <a className="hover:text-[var(--accent)]" href="#projects">Projects</a>
          <SocialLinks />
        </nav>
      </div>
    </footer>
  );
}
