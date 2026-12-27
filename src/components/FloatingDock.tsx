import { ArrowUp, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { PROFILE } from "@/data/portfolio";

export function FloatingDock() {
  return (
    <nav aria-label="Quick links" className="glass-panel fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 gap-1 rounded-full p-1.5">
      {[
        { label: "GitHub activity", href: "#github", Icon: FaGithub },
        { label: "Email Pranjal", href: PROFILE.socials.email, Icon: Mail },
        { label: "Back to top", href: "#home", Icon: ArrowUp },
      ].map(({ label, href, Icon }) => (
        <a key={href} href={href} aria-label={label} title={label}
          className="grid size-10 place-items-center rounded-full transition-colors duration-300 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]">
          <Icon size={18} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
