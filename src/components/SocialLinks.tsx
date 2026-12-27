import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { PROFILE } from "@/data/portfolio";

const { github, linkedin, email, x } = PROFILE.socials;

export const socialLinks = [
  { label: "GitHub", href: github, Icon: FaGithub, color: "github" },
  { label: "LinkedIn", href: linkedin, Icon: FaLinkedinIn, color: "linkedin" },
  { label: "X", href: x, Icon: FaXTwitter, color: "twitter" },
  { label: "Email", href: email, Icon: Mail, color: "mail" },
].filter(link => link.href);

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return socialLinks.map(({ label, href, Icon }) => (
    <a key={label} href={href} aria-label={label} title={compact ? label : undefined}
      target={href.startsWith("https:") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className={compact
        ? "grid size-9 place-items-center rounded-full hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
        : "inline-flex items-center gap-1.5 hover:text-[var(--accent)]"}>
      <Icon size={17} aria-hidden="true" />
      {!compact && label}
    </a>
  ));
}
